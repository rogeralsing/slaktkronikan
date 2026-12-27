"""Jämför båda sidor i samma familj. Endast simulerade segment från Ped-sim."""
import argparse
from collections import Counter, defaultdict
import csv
from pathlib import Path
from statistics import fmean

from kusiner import CUTS, MAP_CM, N, OBS, person, samples

BASE = Path(__file__).resolve().parent
# Varje rad börjar med Doris och Maud. Därefter testpersoner i ordning enligt TARGET.
TARGET = {**OBS, 'Silje': (12.0, 20.3)}
SAME = ('51','511','52','61','54','55','56','57','58','59','62')
MODELS = {'Karl': ('61','62','52','63','54','55','56','57','58','59','64'),
          'Bror': SAME, 'Bernhard': SAME}
RUNS = 10
# A = Barbara, K = Kristin, L = Lill, G = Kjell Arne, I = Line,
# T = Turid, U = Audun, W = Winnie, S = Silje.
IDS = 'AKLGITUWS'
assert tuple(TARGET) == ('Barbara','Kristin','Lill','Kjell Arne','Line','Turid','Audun','Winnie','Silje')
OBSERVED = dict(zip(IDS, TARGET.values()))
# Varje sträng är en grupp. En familj måste uppfylla samtliga gruppvillkor samtidigt.
COMPARISONS = {
    'Huvud': ('A','KL','GT'), 'Utan Kristin': ('A','L','GT'),
    'Utan Lill': ('A','K','GT'), 'Utan Kjell Arne': ('A','KL','T'),
    'Utan Turid': ('A','KL','G'), 'Utan Barbara': ('KL','GT'),
    'Barbara ensam': ('A',), 'Med Audun': ('A','KL','GTU'),
    'Med Silje': ('A','KLS','GT'), 'Med Line': ('A','KL','GIT'),
    'Per person': ('A','K','L','G','T'), 'Per syster': ('A','KL','GT'),
    'Per mätvärde': ('A','K','L','G','T'),
}
BANDS = (20, 30, 40, 50)
FILTERS = ('Alla','Minst en','Alla avlästa')


def check():
    """Läs faktiska far- och morskolumner. Kontrollera även att två grenar aldrig kopplats av misstag."""
    tree = defaultdict(dict)
    for line in (BASE/'bada-everyone.fam').read_text().splitlines():
        family, who, dad, mom, sex, include = line.split()
        assert family.endswith('1') and who.startswith(family + '_')
        def short(label):
            return label.removeprefix(family + '_')
        assert short(who) not in tree[family[:-1]]
        tree[family[:-1]][short(who)] = (short(dad), short(mom), sex, include)
    assert tree.keys() == MODELS.keys()
    expected = {}
    for model, codes in MODELS.items():
        t = tree[model]
        def path(who, steps):
            for step in steps:
                who = t[who]['fm'.index(step)]
            return who
        def ancestors(who):
            a = {}
            def visit(w, dist):
                if w == '0':
                    return
                assert w not in a
                a[w] = dist
                for parent in t[w][:2]:
                    visit(parent, dist+1)
            visit(who, 0)
            return a
        for dad, mom, _, _ in t.values():
            if (dad, mom) != ('0', '0'):
                assert t[dad][2] == '1' and t[mom][2] == '2'
        d, m, *others = map(person, codes)
        assert t[d] == t[m] and t[d][2] == '2'
        assert {k for k,v in t.items() if v[3]=='1'} == {d,m,*others}
        assert ''.join(t[p][2] for p in others) == '222122122'
        a,k,l,g,i,turid,u,w,s = others
        branch = 'mfm' if model=='Karl' else 'mf'
        assert path(d,branch)==person('31')
        assert t[path(a,'mf')][:2] == t[path(d,branch)][:2] == (person('21'),person('23'))
        assert (path(a,'mf') == path(d,branch)) == (model=='Bernhard')
        if model=='Bernhard':
            assert path(a,'mm') != path(d,'mm')
        assert path(k,'fmmf')==person('21') and path(k,'fmmm')!=person('23')
        assert t[person('21')][0]==t[person('22')][0]==person('11')
        assert t[person('21')][1]!=t[person('22')][1]
        assert path(l,'mmm')==path(s,'mmmm')==person('22')
        assert path(l,'mmf')==path(s,'mmmf') and path(l,'mm')!=path(s,'mmm')
        assert path(g,'ff')!=path(i,'ff') and path(g,'ffm')==path(i,'ffm')
        for p, link, no in zip((g,i,turid,u,w),('fff','fff','mff','fff','ffm'),'44567'):
            assert path(p,link)==person('2'+no)
        for no in '34567':
            assert t[person('2'+no)][:2] == (person('12'),person('12','s1'))
        assert not ancestors(s).keys() & ancestors(turid).keys()
        div = [32,128,256,128,128,128,128,128,512]
        if model!='Karl':
            div = [x//2 for x in div]
        if model=='Bernhard':
            div[0]=8
        for sister in (d,m):
            aa=ancestors(sister)
            for letter, p, denominator in zip(IDS,others,div):
                bb=ancestors(p)
                common = aa.keys() & bb.keys()
                close = common - {y for x in common for y in t[x][:2]}
                value = sum(2**(1-aa[x]-bb[x]) for x in close)
                assert value == 1/denominator, (model,p,value)
                expected[model,letter] = MAP_CM*value
    return expected


def reduce_run(folder, run):
    """Spara enbart cM-summor för 18 par i varje simulerad familj i arbetsmappen."""
    file=folder/f'bada{run}.seg.gz'
    assert (folder/'bada-everyone.fam').read_bytes()==(BASE/'bada-everyone.fam').read_bytes()
    log=(folder/f'bada{run}.log').read_text()
    assert str(828141+run) in log and 'Printing IBD segments... done' in log
    reduced=folder/f'par{run}.csv'
    temp=reduced.with_suffix('.tmp')
    with temp.open('w') as f:
        out=csv.writer(f)
        for model, groups in samples(file, MODELS):
            out.writerow([model]+[round(amount,6) for pair in groups for test in pair for amount in test])
    temp.replace(reduced)


def measure(data, groups, separate):
    # Varje profil väger lika i sin grupp. För Audun räknas bara Maud.
    if separate:
        return [fmean(data[key][j] for key in group) for group in groups for j in (0,1)]
    avg={k: fmean(v for v in pair if v is not None) for k,pair in data.items()}
    return [fmean(avg[k] for k in group) for group in groups]


def compare(folder, output):
    expected=check()
    totals=Counter()
    stats=defaultdict(Counter)
    specs={}
    for name,groups in COMPARISONS.items():
        separate=name in ('Per syster','Per mätvärde')
        specs[name]=(groups,separate,measure(OBSERVED,groups,separate))
    for run in range(RUNS):
        count=Counter()
        with (folder/f'par{run}.csv').open() as f:
            for model,*fields in csv.reader(f):
                assert model in MODELS and len(fields)==len(IDS)*6
                count[model]+=1
                values=list(map(float,fields))
                for ix,key in enumerate(IDS):
                    totals[model,key] += (values[ix*6]+values[ix*6+3])/2
                for ic,cut in enumerate(CUTS):
                    data={k:tuple(values[ix*6+3*j+ic] if observed is not None else None
                                  for j,observed in enumerate(OBSERVED[k])) for ix,k in enumerate(IDS)}
                    means={k:fmean(v for v in pair if v is not None) for k,pair in data.items()}
                    seen={k:(int(max(measured)>=8)+int(min(measured)>=8)) for k,pair in data.items()
                          if (measured:=[x for x in pair if x is not None])}
                    for name,(groups,separate,targets) in specs.items():
                        if separate:
                            vec=measure(data,groups,True)
                        else:
                            vec=[sum(means[k] for k in group)/len(group) for group in groups]
                        deviation=max(abs(v/y-1) for v,y in zip(vec,targets))
                        visibility=min(seen[k] for group in groups for k in group)
                        for method in FILTERS[:visibility+1]:
                            counts=stats[name,cut,method,model]
                            counts['n']+=1
                            for b in BANDS:
                                if deviation <= b/100+1e-12:
                                    counts[b]+=1
                                    if b==30:
                                        counts[run]+=1
        assert count==Counter({m:N for m in MODELS})
    with (output/'bada-medel.csv').open('w') as f:
        out=csv.writer(f,lineterminator='\n')
        out.writerow(('modell','profil','teori','medel','antal'))
        for key,theory in expected.items():
            est=totals[key]/(N*RUNS)
            out.writerow((key[0],list(TARGET)[IDS.index(key[1])],round(theory,4),round(est,4),N*RUNS))
            assert abs(est/theory-1)<0.06, (key,est,theory)
    with (output/'bada.csv').open('w') as f:
        out=csv.writer(f,lineterminator='\n')
        out.writerow(['urval','golv','synlighet','modell','antal']+[f'inom{b}' for b in BANDS]+
                     [f'omgang{i}_30' for i in range(RUNS)])
        for labels,c in stats.items():
            assert sum(c[i] for i in range(RUNS))==c[30]
            out.writerow([*labels,c['n']]+[c[b] for b in BANDS]+[c[i] for i in range(RUNS)])


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('folder',type=Path)
    parser.add_argument('--run',type=int,choices=range(RUNS))
    parser.add_argument('--output',type=Path,default=Path('.'))
    args=parser.parse_args()
    check()
    if args.run is None:
        compare(args.folder,args.output)
    else:
        reduce_run(args.folder,args.run)
