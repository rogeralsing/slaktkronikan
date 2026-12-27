"""Läs fem redan simulerade Ped-sim-omgångar. Se KUSINER.md."""
import argparse
import gzip
import csv
from collections import defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
N = 2000
CUTS = (0, 6, 8)
MAP_CM = 3346.29889
# Doris, Maud. Ett saknat värde ingår aldrig i nämnaren.
OBS = {
    'Barbara': (135, 175), 'Kristin': (74, 71.1), 'Lill': (36.9, 61),
    'Kjell Arne': (117.2, 47.8), 'Line': (41.3, 34.9), 'Turid': (54.7, 56.8),
    'Audun': (None, 108.4), 'Winnie': (14, 25),
}
# Första siffran anger generation. Resten är gren, även 510 = g5-b10.
# Först de två systrarna, därefter de jämförda profilerna.
ROLES = {
    'Karl': ('61', '62', '52', '63', '54', '55', '56', '57', '58', '59'),
    'Bror': ('51', '510', '52', '61', '54', '55', '56', '57', '58', '59'),
    'Giske': ('41', '42', '43', '44'),
    'Farfar': ('41', '42', '43', '44'),
    'Morfar': ('31', '32', '33'),
    'Petter': ('41', '42', '43'),
    'Rekdal': ('51', '52', '53', '54'),
}
# Ett scenario kan återanvända en föräldraväg med samma kön och antal led.
# Autosomerna påverkas inte av testpersonens eget kön.
SCENARIOS = {
    'Karl': [('Karl Evald', dict(zip(OBS, range(8))))],
    'Bror': [('Annan bror till Berntine än Bernhard', dict(zip(OBS, range(8))))],
    'Giske': [('Johan Peder', {'Kjell Arne': 0, 'Line': 1}),
              ('Helbror till Ole Joakim', {'Audun': 0}),
              ('Helbror till Carl Martin', {'Winnie': 0})],
    'Farfar': [('Karl Herman', {'Kjell Arne': 0, 'Line': 1}),
               ('Hans Gustav', {'Kjell Arne': 1, 'Line': 0}),
               ('Ole Joakim', {'Audun': 0}), ('Carl Martin', {'Winnie': 0})],
    'Morfar': [('Severin Johan', {'Turid': 0})],
    'Petter': [('Helbror till Severin Johan', {'Turid': 0})],
    'Rekdal': [('Anders eller Hans Rekdal', {'Lill': 0, 'Barbara': 1})],
}


def person(code, suffix='i1'):
    return f'g{code[0]}-b{code[1:]}-{suffix}'


def verify():
    """Pröva föräldravägarna och beräkna teoretiskt medel från kontrollträden."""
    definitions = [line.split()[1:3] for line in (HERE/'kusin.def').read_text().splitlines()
                   if line.startswith('def ')]
    assert definitions == [[model, str(N)] for model in ROLES]
    families = defaultdict(dict)
    for line in (HERE/'kusiner-everyone.fam').read_text().splitlines():
        family, who, dad, mom, sex, include = line.split()
        assert family.endswith('1') and who.startswith(family + '_')
        tree = families[family[:-1]]
        strip = lambda name: name.removeprefix(family + '_')
        assert strip(who) not in tree
        tree[strip(who)] = (strip(dad), strip(mom), sex, include)
    assert families.keys() == ROLES.keys()
    expected = {}
    for model, codes in ROLES.items():
        tree = families[model]
        def path(who, steps):
            for branch in steps:
                who = tree[who]['fm'.index(branch)]
            return who

        def ancestors(who):
            # Inga dubbla släktvägar inom samma persons antavla.
            result = {}
            def visit(who, depth):
                if who == '0':
                    return
                assert who not in result
                result[who] = depth
                for parent in tree[who][:2]:
                    visit(parent, depth+1)
            visit(who, 0)
            return result

        for dad, mom, _, _ in tree.values():
            if dad != '0' or mom != '0':
                assert tree[dad][2] == '1' and tree[mom][2] == '2'
        d, m, *tests = map(person, codes)
        assert tree[d] == tree[m] and tree[d][2:] == ('2', '1')
        assert {k for k, v in tree.items() if v[3] == '1'} == {d, m, *tests}
        assert path(d, 'mf') != '0'
        if model in ('Karl', 'Bror'):
            root = 'mfm' if model == 'Karl' else 'mf'
            # Berntine eller hennes bror, Bernhard och Laura.
            assert path(d, root) == person('31') and path(tests[0], 'mf') == person('32')
            assert path(tests[1], 'fmm') == person('33')
            assert tree[person('31')][:2] == tree[person('32')][:2] == (person('21'), person('23'))
            assert tree[person('33')][0] == person('21') and tree[person('33')][1] != person('23')
            assert tree[person('21')][0] == tree[person('22')][0] == person('11')
            assert tree[person('21')][1] != tree[person('22')][1]
            assert all(tree[person('2'+str(i))][:2] == (person('12'), person('12','s1'))
                       for i in range(3, 8))
            # Ane, Knut, Knut, Peter, Andreas och Jørgine.
            for test, steps, branch in zip(tests[2:], ['mmm','fff','fff','mff','fff','ffm'], '244567'):
                assert path(test, steps) == person('2'+branch)
            assert path(tests[3], 'ff') != path(tests[4], 'ff')
            divisors = [32,128,256,128,128,128,128,128]
            if model == 'Bror':
                divisors = [v//2 for v in divisors]
        elif model == 'Rekdal':
            assert path(d, 'mfm') == path(tests[0], 'mmm') == person('21')
            assert path(d, 'mff') == path(tests[0], 'mmf')
            assert path(tests[1], 'mff') == person('22')
            assert path(d, 'mfmf') == path(tests[1], 'mfff') == person('11')
            divisors = [16,128]
        else:
            through = 'mf' if model in ('Morfar', 'Petter') else 'ff'
            same = model in ('Farfar', 'Morfar')
            for j, test in enumerate(tests):
                assert (path(d,'mf') == path(test,through)) == (same and j == 0)
            divisors = [8 if same else 16] + [16]*(len(tests)-1)
        assert len(tests) == len(divisors)
        a = ancestors(d)
        for j, test in enumerate(tests):
            b = ancestors(test)
            common = a.keys() & b.keys()
            closest = common - {p for x in common for p in tree[x][:2]}
            # Sannolikhet för IBD1 vid en punkt, summerad över de närmaste gemensamma anorna.
            prob = sum(2**(1-a[x]-b[x]) for x in closest)
            assert prob == 1/divisors[j], (model, j, closest, prob)
            expected[model,j] = MAP_CM * prob
    return expected


def samples(file, roles_by_model=ROLES):
    # Fördela nollor i förväg så att familjer utan en viss träff är med.
    pairs, families, sisters = {}, [], set()
    for model, roles in roles_by_model.items():
        for i in range(1, N+1):
            d, m, *tests = [f'{model}{i}_{person(code)}'.encode() for code in roles]
            sisters.add((d, m))
            groups = []
            for test in tests:
                group = [[0.0]*3, [0.0]*3]
                for k, sister in enumerate((d,m)):
                    pairs[sister,test] = pairs[test,sister] = group[k]
                groups.append(group)
            families.append((model, groups))
    with (gzip.open(file, 'rb') if file.suffix == '.gz' else file.open('rb')) as f:
        for line in f:
            a,b,rest = line.split(b'\t',2)
            totals = pairs.get((a,b))
            if totals is None:
                sisters.discard((a,b))
                sisters.discard((b,a))
                continue
            chrom, _, _, kind, _, _, length = rest.split()
            assert kind == b'IBD1' and 1 <= int(chrom) <= 22
            x = float(length)
            totals[0] += x
            if x >= 6:
                totals[1] += x
            if x >= 8:
                totals[2] += x
    assert not sisters, (file, 'Saknade syskonpar', len(sisters))
    return families


def analyze(folder, output):
    expected = verify()
    stats = defaultdict(lambda: [0,0,0,0,0.0,0.0])
    for run in range(5):
        file = folder/f'kusin{run}.seg'
        print(file, flush=True)
        for model, groups in samples(file):
            for scenario, ids in SCENARIOS[model]:
                for index, floor in enumerate(CUTS):
                    results = []
                    for name, j in ids.items():
                        totals = [s[index] for s,obs in zip(groups[j], OBS[name]) if obs is not None]
                        results.append((name, sum(totals)/len(totals), min(totals) >= 8))
                    rows = [[r] for r in results]
                    if 'Kjell Arne' in ids:
                        rows.append([r for r in results if r[0] in ('Kjell Arne','Line')])
                    for row in rows:
                        names = tuple(r[0] for r in row)
                        visible = all(r[2] for r in row)
                        low = all(r[1] <= targets[r[0]] + 1e-9 for r in row)
                        v = stats[model,scenario,names,floor]
                        v[0] += 1
                        v[1] += low
                        v[2] += visible
                        v[3] += low and visible
                        for k, r in enumerate(row):
                            v[4+k] += r[1]
    result = []
    for (model,scenario,names,floor), (n,low,nv,lv,*sums) in stats.items():
        assert n == N*5 and 0 <= lv <= min(low,nv) and nv > 0
        ids = dict(SCENARIOS[model])[scenario]
        obs, means, theory = [], [], []
        for k,name in enumerate(names):
            obs.append(targets[name])
            means.append(round(sums[k]/n,3))
            theory.append(round(expected[model,ids[name]],3))
            if floor == 0:
                assert abs(means[k]/theory[k]-1) < 0.065, (model, name, means, theory)
        values = lambda seq: seq + ['']*(2-len(seq))
        result.append([model, scenario, ' + '.join(names), floor, *values(obs),
                       *values(means), *values(theory), n, low, round(low/n,7), nv, lv, round(lv/nv,7)])
    with output.open('w', newline='', encoding='utf-8') as f:
        w = csv.writer(f)
        w.writerow(['modell','antagen_far','traff','min_segment_cM','grans_1','grans_2',
                    'medel_1','medel_2','teori_utan_golv_1','teori_utan_golv_2',
                    'antal','laga','andel_laga','synliga','laga_synliga','andel_laga_bland_synliga'])
        w.writerows(result)
    print(f'{len(result)} rader i {output}')


targets = {name: round(sum(x for x in pair if x is not None)/sum(x is not None for x in pair),2)
           for name, pair in OBS.items()}
if __name__ == '__main__':
    if not __debug__:
        raise SystemExit('Kör utan -O för att behålla släktkontrollerna.')
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path, help='Katalog med kusin0.seg till kusin4.seg')
    parser.add_argument('output', type=Path, nargs='?', default=HERE/'kusiner.csv')
    args = parser.parse_args()
    analyze(args.folder, args.output)
