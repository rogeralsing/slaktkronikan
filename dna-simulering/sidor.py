"""Korsprova Giske via Signe i stället för Line, samt Rekdal via två systrar.
Kör python3 -B dna-simulering/sidor.py tmp/simulering. Inga verkliga genotyper.
"""
import csv
from collections import defaultdict
from pathlib import Path
import sys

BASE = Path(__file__).resolve().parent
MODELS = ("Signe","MaritF","MaritM")
N = 2000

def people(model, k):
    codes = ["41","42","43","44" if model=="Signe" else "51"]
    return [f"{model}{k}_g{g}-b{b}-i1" for g,b in codes]

def verify():
    by_id = {}
    for line in (BASE/'sidor-everyone.fam').read_text().splitlines():
        _, who, f, m, sex, include = line.split()
        by_id[who] = (f,m,sex,include)
    for model in MODELS:
        def parents(i):
            return by_id[i][:2]
        d, m, x, y = people(model,1)
        assert parents(d)==parents(m)
        assert all(by_id[i][3]=='1' for i in [d,m,x,y])
        candidate = parents(parents(d)[1])[0]
        if model=="Signe":
            # Kontroll via Odd och Signe. Den andra matchningen gäller bara Doris.
            p = parents(parents(x)[0])[0]
            q = parents(parents(y)[1])[0]
            assert by_id[x][2]=='1'
        else:
            p = parents(parents(x)[1])[1]
            link = parents(y)[1 if model=='MaritF' else 0]
            q = parents(parents(link)[1])[1]
        assert parents(candidate)==parents(p)==parents(q)!=('0','0')
        assert len({candidate,p,q})==3 and by_id[candidate][2]=='1'

def samples(file):
    lookup = {}
    families = []
    for model in MODELS:
        for i in range(1,N+1):
            d,m,x,y=people(model,i)
            pairs=[(d,x),(m,x),(d,y)]
            if model!='Signe':
                pairs.append((m,y))
            data=[[] for _ in pairs]
            families.append((model,data))
            for (p,q),seg in zip(pairs,data):
                lookup[p,q]=lookup[q,p]=seg
    with file.open() as f:
        for line in f:
            p,q,rest=line.split('\t',2)
            seg=lookup.get((p,q))
            if seg is not None:
                fields=rest.split()
                assert fields[3]=='IBD1'
                seg.append(float(fields[-1]))
    return families

def run(directory):
    verify()
    rows=defaultdict(lambda:[0,0.,0.,0,0,0,0,0,0])
    for i in range(5):
        for model,data in samples(directory/f'sidor{i}.seg'):
            a,b=(82.5,37.6) if model=='Signe' else (48.95,16.15)
            for cut in (0,6,8):
                t=[sum(x for x in pair if x>=cut) for pair in data]
                x,y=sum(t[:2])/2,sum(t[2:])/len(t[2:])
                visible=min(t)>=8
                for factor in (1,1.25):
                    both=x<=a*factor and y<=b*factor
                    row=rows[model,cut,factor]
                    for j,v in enumerate([1,x,y,x<=a*factor,y<=b*factor,both,visible,visible and both,
                                          max(t[:2])<=a*factor and max(t[2:])<=b*factor]):
                        row[j]+=v
    with (BASE/'sidor.csv').open('w',newline='') as f:
        writer=csv.writer(f)
        writer.writerow(['modell','golv','faktor','antal','medel1','medel2','laga1','laga2','bada','synliga','bada_synliga','bada_max'])
        for key,row in rows.items():
            n=row[0]
            assert n==10000
            for j in (1,2):
                row[j]=round(row[j]/n,3)
                expected=3346.29889/(32 if j==2 and key[0]!='Signe' else 16)
                if key[1]==0:
                    assert abs(row[j]/expected-1)<0.04
            writer.writerow([*key,*row])
            if key[1]==6:
                print(*key,*row)

if __name__=="__main__":
    run(Path(sys.argv[1]))
