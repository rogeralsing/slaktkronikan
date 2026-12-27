"""Ped-sim. Båda systrarna mot Peder på Molnes. Endast simulerade segment."""
import csv
from collections import defaultdict
from pathlib import Path
import sys

BASE = Path(__file__).resolve().parent
# Kön från Nille till systrarna, och från Elias till Peder. 1 = man, 2 = kvinna.
PATHS = {"Karl": "222122", "Bror": "22122", "Kusin": "21122"}
PEDER = "1221"


def ids(model, n):
    k = len(PATHS[model])+1
    return tuple(f"{model}{n}_g{gen}-b{branch}-i1" for gen,branch in ((k,1),(k,2),(5,2)))


def check():
    people = {}
    for line in (BASE/'molnes-everyone.fam').read_text().splitlines():
        _, who, father, mother, sex, include = line.split()
        people[who] = (father, mother, sex, include)
    for model, path in PATHS.items():
        d,m,p = ids(model,1)
        assert people[d][:2]==people[m][:2]
        for who, chain in ((d,path),(m,path),(p,PEDER)):
            assert people[who][-1]=='1'
            for i in range(len(chain)-1,-1,-1):
                assert people[who][2]==chain[i]
                if i:
                    who=people[who][int(chain[i-1])-1]
            assert people[who][:2]==(model+'1_g1-b1-i1',model+'1_g1-b1-s1')


def collect(folder):
    results = defaultdict(lambda: [0]*8)
    for r in range(10):
        families, pairs = [], {}
        for model in PATHS:
            for n in range(1,2001):
                d,m,p = ids(model,n)
                a,b=[],[]
                families.append((model,a,b))
                pairs[d,p]=pairs[p,d]=a
                pairs[m,p]=pairs[p,m]=b
        with (folder/f'molnes{r}.seg').open() as source:
            for line in source:
                x,y,rest=line.split('\t',2)
                if (x,y) in pairs:
                    assert rest.split()[3]=='IBD1'
                    pairs[x,y].append(float(rest.split()[-1]))
        for model,a,b in families:
            for cut in (0,6,8):
                x,y=[sum(v for v in group if v>=cut) for group in (a,b)]
                visible = min(x,y)>=8
                both = max(x,y)>=50 and min(x,y)>=44.9
                total = x+y>=94.9
                row = results[model,cut]
                for j,v in enumerate([1,(x+y)/2,visible,both,total,total and visible,
                                     min(x,y)>=35.92 and max(x,y)>=40,
                                     min(x,y)>=53.88 and max(x,y)>=60]):
                    row[j]+=v
    return results


def write(results):
    with (BASE/'molnes.csv').open('w',newline='') as f:
        writer=csv.writer(f)
        writer.writerow(['modell','golv','antal','medel','synliga','bada','summa','summa_synlig','bada_80','bada_120'])
        for (model,cut),row in results.items():
            n=row[0]
            assert n==20000 and row[7]<=row[3]<=row[6] and row[3]<=row[5]<=row[2]
            row[1]=round(row[1]/n,3)
            expected=3346.29889*4/(2**(len(PATHS[model])+len(PEDER)))
            if cut==0:
                assert abs(row[1]/expected-1)<0.06, (model,row[1],expected)
            writer.writerow([model,cut,*row])
            print(model,cut,*row)


if __name__ == '__main__':
    check()
    write(collect(Path(sys.argv[1])))
