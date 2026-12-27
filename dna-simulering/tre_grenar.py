from collections import defaultdict
from pathlib import Path
import csv

# Roller i de syntetiska träden. Ordning för varje träff blir Bjørg, Kristin, Barbara.
ROLES = {'Karl':('51','52','43','53','42'),
         'Bror':('41','42','44','51','43'),
         'Richard':('41','42','44','51','43')}
TESTS = ((134.5,74.0,135.0),(87.2,71.1,175.0))
N=2000

def keys(label,i):
    return [label+str(i)+f'_g{g}-b{b}-i1' for g,b in ROLES[label]]

def verify():
    by_id={}
    for line in Path('familj-everyone.fam').read_text().splitlines():
        p,who,f,m,sex,include=line.split()
        by_id[who]=(f,m,sex,include)
    for label in ROLES:
        d,m,b,k,a=keys(label,1)
        assert all(by_id[q][2:]==('2','1') for q in (d,m,b,k,a))
        father=lambda x: by_id[x][0]
        mother=lambda x: by_id[x][1]
        assert by_id[d][:2]==by_id[m][:2]
        bernt=label+'1_g1-b1-i1'
        child=father(mother(d))
        sibling=mother(child) if label=='Karl' else child
        richard=father(mother(a))
        betty=mother(mother(b))
        laura=mother(mother(father(k)))
        assert betty!=laura and by_id[betty][:2]==by_id[laura][:2]
        assert father(betty)==bernt==father(sibling)==father(richard)
        assert mother(sibling)==mother(richard)!=mother(betty)
        assert (sibling==richard)==(label=='Richard')
        assert mother(mother(d))!=mother(mother(a))

def load_samples(path):
    lookup={}
    families={}
    for tag in ROLES:
        for index in range(1,N+1):
            ids=keys(tag,index)
            data=[[[],[],[]],[[],[],[]]]
            families[ids[0]]=tag,data
            for i,sister in enumerate(ids[:2]):
                for j,profile in enumerate(ids[2:]):
                    lookup[sister,profile]=lookup[profile,sister]=data[i][j]
    with open(path) as fin:
        for line in fin:
            x,y,rest=line.split('\t',2)
            v=lookup.get((x,y))
            if v is not None:
                chrom,_,_,kind,start,end,length=rest.split()
                assert kind=='IBD1'
                v.append((int(chrom),float(start),float(end),float(length)))
    yield from families.values()

def qualify(values,limit,how_many,target=TESTS):
    # Samma syster måste passa alla sina värden. Syskonen får byta plats tillsammans.
    return any(all(abs(values[i][j]-target[i^swap][j]) <= limit*target[i^swap][j]
                   for i in range(2) for j in range(how_many)) for swap in (0,1))

def family_stats(outfile,files):
    verify()
    assert qualify(TESTS[::-1],0,3) and not qualify((TESTS[0],TESTS[0]),0,3)
    counts=defaultdict(lambda:[0]*14)
    averages=defaultdict(lambda:[0,0,0,0])
    for path in files:
        for tag,data in load_samples(path):
            for threshold in (0,6,8,10):
                totals=[[sum(x[3] for x in group if x[3]>=threshold) for group in sister] for sister in data]
                minus7=[[sum(x[3] for x in sister[0] if x[3]>=threshold and x[0]!=7),*totals[j][1:]]
                        for j,sister in enumerate(data)]
                target7=((72.3,74.0,135.0), TESTS[1])
                avg=averages[(tag,threshold)]
                avg[0]+=1
                for j in range(3):
                    avg[j+1]+=(totals[0][j]+totals[1][j])/2
                for j,margin in enumerate((0.3,0.5)):
                    counts[(tag,threshold)][6+j]+=qualify(minus7,margin,3,target7)
                    counts[(tag,threshold)][8+j]+=qualify([v[1:] for v in totals],margin,2,[v[1:] for v in TESTS])
                    counts[(tag,threshold)][10+j]+=qualify([v[2:] for v in totals],margin,1,[v[2:] for v in TESTS])
                    counts[(tag,threshold)][12+j]+=qualify([v[1:2] for v in totals],margin,1,[v[1:2] for v in TESTS])
                    for k in range(3):
                        counts[(tag,threshold)][j*3+k]+=qualify(totals,margin,k+1)
    with open(outfile,'w',newline='') as f:
        writer=csv.writer(f)
        writer.writerow(['modell','antal','min_cM','medel_Bjorg','medel_Kristin','medel_Barbara',
                         'B_30','BK_30','BKA_30','B_50','BK_50','BKA_50','BKA_ej7_30','BKA_ej7_50','KA_30','KA_50','A_30','A_50','K_30','K_50'])
        for (tag,cut),v in averages.items():
            n=v[0]
            assert n==N*len(files)
            av=[round(x/n,2) for x in v[1:]]
            if cut==0:
                target={'Bror':[32,64,16], 'Richard':[32,64,8], 'Karl':[64,128,32]}[tag]
                assert all(abs(q/(3346.29889/den)-1)<0.065 for q,den in zip(av,target)),(tag,av,target)
            row=[tag,n,cut,*av,*counts[tag,cut]]
            writer.writerow(row)
            print(*row,flush=True)
