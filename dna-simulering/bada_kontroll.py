"""Ny avläsning av simulerade segment, oberoende av summeringskoden i bada.py."""
from collections import Counter
import csv,gzip,sys
from pathlib import Path
BASE=Path(__file__).resolve().parent
assert len(sys.argv)==2
folder=Path(sys.argv[1])
def score(vec,fac):
    aa,bb,cc,dd,ee,ff,gg,hh,ii,jj=vec
    return all((1-fac)*ref-1e-6 <= sim <= (1+fac)*ref+1e-6 for ref,sim in [(310,aa+bb),(243,cc+dd+ee+ff),(276.5,gg+hh+ii+jj)])
out=Counter()
observed=Counter()
selected=Counter()
# Båda systrarna måste vara synliga. En syster per profil måste nå gränsen.
for run in range(10):
    names={}
    people={}
    for i in range(1,2001):
        for model in ('Karl','Bror','Bernhard'):
            family=(model,i)
            people[family]=[0.]*10
            roles=['5-b2','6-b3' if model=='Karl' else '6-b1','5-b4','5-b5','5-b7']
            sisters=['6-b1','6-b2'] if model=='Karl' else ['5-b1','5-b11']
            for j,who in enumerate(roles):
                for k,sis in enumerate(sisters):
                    a,b=[f"{model}{i}_g{x}-i1".encode() for x in (who,sis)]
                    names[a,b]=names[b,a]=(people[family],j*2+k)
    with gzip.open(folder/f'bada{run}.seg.gz') as data:
        for line in data:
            bits=line.split()
            val=names.get((bits[0],bits[1]))
            if val and float(bits[-1])>=6:
                totals,pos=val
                totals[pos]+=float(bits[-1])
    for (model,i),v in people.items():
        seen=min(v)>=8
        for cond in ('Alla','Alla avlästa') if seen else ('Alla',):
            out[model,cond,'antal']+=1
            for b in (20,30,40,50):
                if score(v,b/100):out[model,cond,f'inom{b}']+=1
        if seen:
            peak=min(max(v[j:j+2]) for j in range(0,10,2))
            for limit in (8,20,30,40,50):
                if peak>=limit:
                    selected[model,limit,0]+=1
                    selected[model,limit,1]+=int(score(v,.3))
        if seen and score(v,.3):
            observed[model,run]+=1
    print(run,flush=True)
rows=list(csv.DictReader((BASE/'bada.csv').open()))
for model in ['Karl','Bror','Bernhard']:
    for cond in ('Alla','Alla avlästa'):
        row=next(x for x in rows if x['urval']=='Huvud' and x['modell']==model and x['golv']=='6' and x['synlighet']==cond)
        for k in ('antal','inom20','inom30','inom40','inom50'):
            assert int(row[k])==out[model,cond,k],(model,cond,k,row[k],out[model,cond,k])
        if cond=='Alla avlästa':
            assert all(int(row[f'omgang{r}_30'])==observed[model,r] for r in range(10))
        print(model,cond,row['antal'],row['inom30'])
with (BASE/'bada-urval.csv').open('w') as f:
    w=csv.writer(f,lineterminator='\n')
    w.writerow(['modell','minst_en_per_profil','antal','inom30'])
    for model in ['Karl','Bror','Bernhard']:
        assert selected[model,8,1]==out[model,'Alla avlästa','inom30']
        assert selected[model,8,0]==out[model,'Alla avlästa','antal']
        for limit in (8,20,30,40,50):
            w.writerow([model,limit,selected[model,limit,0],selected[model,limit,1]])
