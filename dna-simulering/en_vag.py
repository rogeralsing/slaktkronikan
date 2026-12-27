from collections import defaultdict
from statistics import mean, correlation
from pathlib import Path
import csv

# Varje rad ger antal led från en dotter respektive jämförelsepersonen
# till samma ana samt hur många anor på det avståndet de har gemensamt.
MODELS = {'Karl': (4,3,1), 'Bror': (3,3,1), 'Par43': (4,3,2),
          'Par44': (4,4,2), 'Par54': (5,4,2), 'Halv54': (5,4,1), 'Halv44': (4,4,1)}
GENOME = 3346.298892538693
N = 2000

def check_pedigrees(fam):
    # Kontrollera varje sista generation mot de båda föräldrarna i --fam.
    data = defaultdict(dict)
    for line in Path(fam).read_text().splitlines():
        p, person, dad, mom, sex, include = line.split()
        data[p][person] = (dad, mom, sex, include)
    for label, (a,b,founders) in MODELS.items():
        p = label+'1'
        people=data[p]
        def branch(g,br):
            return p+f'_g{g+1}-b{br}-i1'
        x,y,z = branch(a,1), branch(a,2), branch(b,2 if a!=b else 3)
        assert set(k for k,v in people.items() if v[3]=='1')=={x,y,z}
        assert all(people[id_][2]=='2' for id_ in (x,y,z))
        assert people[x][:2]==people[y][:2]
        assert people[x][1]==branch(a-1,1) and people[z][1]==branch(b-1,2)
        def ancestors(k):
            if k=='0':return {}
            return {k:0, **{rel:d+1 for par in people[k][:2] for rel,d in ancestors(par).items()}}
        side1,side2=ancestors(x),ancestors(z)
        common=set(side1)&set(side2)
        assert len(common)==founders and all((side1[k],side2[k])==(a,b) for k in common)
        assert people[branch(0,1)][2]=='1'
        if label in ('Karl','Bror'):
            assert people[branch(1,1)][2]==('2' if label=='Karl' else '1')
            assert people[branch(1,2)][2]=='2'
        if label in ('Karl','Par43'):
            assert people[branch(2,1)][2]=='1'

def covered(segs):
    total = 0.0
    prev, end = None, 0
    for chrom,start,stop,_ in sorted(segs):
        if chrom!=prev:
            prev, end = chrom, 0
        total += max(0.0, stop-max(start,end))
        end = max(end,stop)
    return total

def analyse(batch):
    # Ange även familjer där ingen av systrarna delar DNA med den tredje.
    samples, target = {}, {}
    pairs = {}
    for label,(a,b,_) in MODELS.items():
        for i in range(1,N+1):
            p=label+str(i)
            x,y,z = (p+f'_g{g+1}-b{r}-i1' for g,r in [(a,1),(a,2),(b,2 if a!=b else 3)])
            samples[p]=(label,[],[])
            target[z]=p
            pairs[x]=(p,1)
            pairs[y]=(p,2)
    with open(batch) as infile:
        for line in infile:
            first, second, rest=line.split('\t',2)
            if second in target:
                first,second=second,first
            if first not in target:
                continue   # Syskonens inbördes segment
            p,j = pairs[second]
            assert target[first]==p
            c,_,_,kind,start,stop,length=rest.split()
            assert kind=='IBD1'
            start,stop,length=map(float,(start,stop,length))
            assert abs(stop-start-length)<0.0001 and stop>=start
            samples[p][j].append((int(c),start,stop,length))
    for label,one,two in samples.values():
        u,v=(covered(s) for s in (one,two))
        segs=one+two
        union=covered(segs)
        biggest=[s for s in segs if s[3]>=10]
        long_union=covered(biggest)
        no7=covered(s for s in biggest if s[0]!=7)
        assert max(u,v)<=union+1e-4 and union<=u+v+1e-4
        yield label,(u,v,union,long_union,no7)

def summary(o,files):
    check_pedigrees('trial-everyone.fam')
    assert covered([(2,1,7,6),(1,3,7,4),(1,2,6,4),(1,4,5,1)])==11
    rows=defaultdict(list)
    for path in files:
        for tag,data in analyse(path):
            rows[tag].append(data)
    with open(o,'w',newline='') as f:
        writer=csv.writer(f)
        writer.writerow(['modell','antal','medel_en_teori','medel_en','medel_union_teori','medel_union','korrelation','minst_185_7_utan_filter','minst_146_6_10cm','minst_84_4_10cm_ej7','inom_20_procent_146_6_10cm'])
        for label,(a,b,founders) in MODELS.items():
            first,second,union,filtered,no7=zip(*rows[label])
            expected=2*GENOME*founders/2**(a+b)
            n=len(first)
            assert n==N*len(files)
            assert abs(mean(first+second)/expected-1)<0.065
            assert abs(mean(union)/(1.5*expected)-1)<0.065
            values=[label,n,round(expected,2),round(mean(first+second),2),round(expected*1.5,2),round(mean(union),2),
                    round(correlation(first,second),3),sum(x>=185.7 for x in union),sum(x>=146.6 for x in filtered),
                    sum(x>=84.4 for x in no7),sum(0.8*146.6<=x<=1.2*146.6 for x in filtered)]
            writer.writerow(values)
            print(*values,flush=True)
