"""Ny avläsning av segmentsummorna utan tabellerna och funktionen samples i led.py."""
from collections import defaultdict, Counter
import csv
import gzip
from pathlib import Path
import sys

HERE = Path(__file__).resolve().parent

def verify(folder):
    # Identifiera generationerna från faktiska föräldrakolumner, inte positioner i led.py.
    trees = defaultdict(dict)
    for line in (HERE/'led-everyone.fam').read_text().splitlines():
        family,x,f,m,_,flag=line.split()
        if flag=='1' and x.endswith('-i1'):
            trees[family[:-1]][x.split('_')[1]]=(f.split('_')[-1],m.split('_')[-1])
    totals=Counter()
    for model,tree in trees.items():
        sisters=[x for x in tree if sum(p==tree[x] for p in tree.values())==2]
        assert len(sisters)==2
        keys = ['g5-b2-i1', 'g6-b4-i1' if model=='Karl' else 'g6-b1-i1',
                'g5-b4-i1','g5-b5-i1','g5-b6-i1']
        ids={}
        for name,x in zip('AKLGT',keys):
            parent,=[w for w in tree[x] if w in tree]
            child,=[w for w in tree if x in tree[w]]
            ids[name]={-1:parent,0:x,1:child}
        totals[model]=(sisters,ids)
    checks=Counter()
    cases=list(csv.DictReader((HERE/'led.csv').open()))
    for r in range(2):
        pairs=defaultdict(Counter)
        seen=Counter()
        with gzip.open(folder/f'led{r}.seg.gz','rb') as lines:
            for line in lines:
                if b'-s1\t' in line or b'-s2\t' in line:
                    continue
                a,b,*rest=line.split()
                fam,x=a.decode().split('_')
                fam2,y=b.decode().split('_')
                assert fam==fam2
                model=fam.rstrip('0123456789')
                sisters,_=totals[model]
                if x not in sisters:
                    x,y=y,x
                if x not in sisters:
                    continue
                if y in sisters:
                    seen[fam]+=1
                    continue
                # Mikro-cM för kontroll utan flyttalsavrundning vid gränserna.
                length=round(float(rest[-1])*1_000_000)
                if length>=6_000_000:
                    pairs[fam][x,y]+=length
        assert len(seen)==6000
        for row in cases:
            model,mask,shift=row['modell'],row['gren'],int(row['led'])
            sisters,ids=totals[model]
            targets=[options[shift if k in mask else 0] for k,options in ids.items()]
            for i in range(1,2001):
                matches=pairs[model+str(i)]
                values=[[matches[x,y] for x in sisters] for y in targets]
                a,k,l,g,t=map(sum,values)
                ok=all(7*v<=10*x<=13*v for x,v in zip((a,k+l,g+t),(310000000,243000000,276500000)))
                minimum=min(min(p) for p in values)
                for name,hit in [('alla',True),('träff',ok),('synliga',minimum>=8000000),
                                 ('starka',minimum>=8000000 and all(max(p)>=40000000 for p in values))]:
                    if hit:
                        checks[model,mask,shift,name]+=1
                        if ok and name in ('synliga','starka'):
                            checks[model,mask,shift,'inom' if name=='synliga' else 'inom40']+=1
    for row in cases:
        for key in ('alla','träff','synliga','inom','starka','inom40'):
            assert int(row[key])==checks[row['modell'],row['gren'],int(row['led']),key], (row,key)
    print(len(cases),'rader, alla sex antal stämmer i den separata beräkningen.')

if __name__=='__main__':
    verify(Path(sys.argv[1]))
