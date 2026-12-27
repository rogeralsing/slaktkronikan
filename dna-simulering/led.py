"""Pröva ett fel på en generation i femprofiljämförelsen. Bara simulerade segment."""
from pathlib import Path
from collections import Counter, defaultdict
import sys
import csv
from kusiner import N, MAP_CM, person, samples, OBS
from bada import check

RUNS = 2

HERE = Path(__file__).resolve().parent
# Först systrarna. Därefter förälder, testperson, barn för var och en av de fem.
BROR = ('51','57','42','52','62','53','61','71','44','54','63','45','55','64','46','56','65')
LINES = {
    'Karl': ('61','62','42','52','63','53','64','71','44','54','65','45','55','66','46','56','67'),
    'Bror': BROR, 'Bernhard': BROR,
}
KEYS = 'AKLGT'
NAMES = ('Barbara','Kristin','Lill','Kjell Arne','Turid')
SCENARIOS = [('Grund',0,[1,4,7,10,13])]
for mask in [*KEYS,'KLGT']:
    for shift in (-1,1):
        SCENARIOS.append((mask,shift,[3*i+1+shift*(k in mask) for i,k in enumerate(KEYS)]))


def validate():
    """Härled släktskap från kontrollfilen och jämför med ursprungsträdet."""
    targets = check()
    trees = defaultdict(dict)
    for line in (HERE/'led-everyone.fam').read_text().splitlines():
        family, child, dad, mom, sex, include = line.split()
        name = lambda key: key.removeprefix(family+'_')
        trees[family[:-1]][name(child)] = name(dad),name(mom),sex,include
    assert trees.keys()==LINES.keys()
    expected = {}
    for model, codes in LINES.items():
        tree=trees[model]
        def ancestry(x, level=0):
            if x=='0':
                return {}
            a,b=(ancestry(p,level+1) for p in tree[x][:2])
            assert not a.keys() & b.keys()
            return {x:level, **a, **b}
        s1,s2,*tests=map(person,codes)
        assert tree[s1]==tree[s2] and tree[s1][2:] == ('2','1')
        assert len(set(tests+[s1,s2]))==17
        assert {k for k,v in tree.items() if v[3]=='1' and k.endswith('-i1')}==set(tests+[s1,s2])
        assert ''.join(tree[x][2] for x in tests)=='222122222112222'
        a=ancestry(s1)
        for i,x in enumerate(tests):
            if i%3:
                assert tests[i-1] in tree[x][:2]
            b=ancestry(x)
            common=a.keys() & b.keys()
            nearest=common-{p for c in common for p in tree[c][:2]}
            t=sum(MAP_CM*2**(1-a[c]-b[c]) for c in nearest)
            assert t == targets[model,KEYS[i//3]]*2**(1-i%3)
            expected[model,i]=t
    return expected


def analyze(folder):
    expected=validate()
    target=[sum(OBS[n])/2 for n in NAMES]
    bands=[(.7*v,1.3*v) for v in (target[0],sum(target[1:3])/2,sum(target[3:])/2)]
    stats=defaultdict(Counter)
    means=Counter()
    for r in range(RUNS):
        log=(folder/f'led{r}.log').read_text()
        assert str(109381+r) in log and 'Printing IBD segments... done' in log
        counts=Counter()
        for model,values in samples(folder/f'led{r}.seg.gz',LINES):
            counts[model]+=1
            for i,(d,m) in enumerate(values):
                means[model,i]+=(d[0]+m[0])/2
            # Samma 6 cM-golv och 8 cM-krav per par som i den första körningen.
            pairs=[(d[1],m[1]) for d,m in values]
            avg=[(a+b)/2 for a,b in pairs]
            both=[min(x)>=8 for x in pairs]
            strong=[max(x)>=40 for x in pairs]
            for mask,shift,indices in SCENARIOS:
                a,k,l,g,t=indices
                scores=(avg[a],(avg[k]+avg[l])/2,(avg[g]+avg[t])/2)
                hit=all(low<=v<=high for (low,high),v in zip(bands,scores))
                c=stats[mask,shift,model]
                c['alla']+=1
                c['träff']+=hit
                if all(both[i] for i in indices):
                    c['synliga']+=1
                    c['inom']+=hit
                    if all(strong[i] for i in indices):
                        c['starka']+=1
                        c['inom40']+=hit
        assert counts==Counter({m:N for m in LINES})
        print(r,flush=True)
    with (HERE/'led-medel.csv').open('w') as f:
        out=csv.writer(f,lineterminator='\n')
        out.writerow(('modell','profil','led','teori','medel','antal'))
        for (model,i),v in expected.items():
            out.writerow((model,NAMES[i//3],i%3-1,round(v,5),round(means[model,i]/(N*RUNS),5),N*RUNS))
    with (HERE/'led.csv').open('w') as f:
        out=csv.writer(f,lineterminator='\n')
        fields=('alla','träff','synliga','inom','starka','inom40')
        out.writerow(('gren','led','modell',*fields))
        for key,c in stats.items():
            out.writerow([*key,*(c[k] for k in fields)])


if __name__=='__main__':
    analyze(Path(sys.argv[1]))
