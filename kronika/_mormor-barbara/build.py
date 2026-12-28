"""Bygg från repots rot med python3 -B kronika/_mormor-barbara/build.py.

--check jämför med publiceringsfilen. --offline FIL bäddar in bilder i en
separat lokal kopia med relativa länkar till personakter och kromosomkarta.
"""

import argparse
import base64
import json
import mimetypes
import re
import struct
import subprocess
from functools import cache
from pathlib import Path

from urval import (
    bard,
    cases,
    couple,
    fixed,
    folder,
    grandmother,
    green,
    molnes,
    nille,
    ranges,
    root,
)

parser = argparse.ArgumentParser(description=__doc__)
mode = parser.add_mutually_exclusive_group()
mode.add_argument('--offline', type=Path, metavar='FIL')
mode.add_argument('--check', action='store_true')
args = parser.parse_args()
out = args.offline or root / 'output/norska-dna/mormor-barbara.html'

# Läs bara datafilerna, utan webbläsarkod. Koppla grafens beständiga id till
# albumets och Ättlingars bildnycklar. Visningsnamn styr aldrig bildvalet.
catalog = json.loads(
    subprocess.check_output(
        [
            'node',
            '-e',
            r"""
const fs = require('node:fs'), vm = require('node:vm');
const source = ['graf-data','attlingar-data'].map(name =>
  fs.readFileSync('kronika/'+name+'.js', 'utf8')).join('\n');
const {nodes, treePhotos} = vm.runInNewContext(source + '\n({nodes:grafData.nodes,treePhotos})');
const pictures = Object.fromEntries(nodes.map(({id,view,photo,painting}) =>
  [id,{tree:treePhotos[view] || photo, painting}]));
if (Object.keys(pictures).length !== nodes.length) throw Error('Dubbelt person-id');
process.stdout.write(JSON.stringify(pictures));
""",
        ],
        cwd=root,
    )
)

people = {
    grandmother: ('Maj-Britt Karlsson', 'Mormor · 1922'),
    fixed[0]: ('Barbara Jensen', 'DNA-match'),
    fixed[1]: ('Janet Baardsen', 'Jenny Regine · 1921'),
    fixed[2]: ('Rickard Baardsen', 'Janets far i trädet'),
    'bertine-baardsen': ('Berntine Baardsen', 'Karls mor · 1877'),
    'berent-olaus-baardsen': ('Bernt Baardsen', 'Född 1857'),
    'regine-oline-valderhaug': ('Regine Valderhaug', 'Född 1856'),
    'nille-o-arnesdatter-molnes': ('Nille Oline Arnesdatter', 'Döpt 1815'),
    'karoline-sevrine-baardsdatter': ('Karoline Sevrine', 'Bernts syster · 1861'),
    'andreas-karl-severin-kvalsvik': ('Andreas Karl Severin', 'Regines bror · 1850'),
    'petter-jorgensson-kvalsvik': ('Peter Andreas Rasmus', 'Regines bror · 1848'),
    'knut-rasmus-valderhaug': ('Knut Rasmus', 'Regines bror · 1853'),
    'knud-olavus-iver-molnes': ('Knud Olavus Iver', 'Nilles bror · 1826'),
    'nils-lorents-arnesen-molnes': ('Nils Lorents Arnesen', 'Nilles bror · döpt 1823'),
    'elias-rasmus-arnesen-molnes': ('Elias Rasmus', 'Nilles bror · ca 1817'),
}

pairs = {
    couple[-1]: (
        'Bernt och Regine',
        '1857–1923 · 1856–1936',
        'Bernt Olaus Baardsen',
        'Regine Oline Valderhaug',
    ),
    bard[-1]: ('Bård och Berthe', 'Båda födda 1832', 'Bård Knutsen Skorgen', 'Berthe Olsdatter'),
    nille[-1]: (
        'Jørgen och Nille',
        'Valderhaugstrand',
        'Jørgen Paulsen Tronstad',
        'Nille Oline Arnesdatter',
    ),
    molnes[-1]: ('Arne och Massi', 'Molnes', 'Arne Eriksen Molnes', 'Massi Tomasine Knudsdatter'),
}
# Familjealbumets originalfoton har samma nyckel som grafens akvareller.
# Avvikande bildval är knutna till person-id. För ett par används båda id:n.
pair_photos = {couple[-1]: 'portratt/bernt.jpg'}
signature = 'bertine-baardsen'
bernt = 'berent-olaus-baardsen'
images = {}
crop_rules = {}


def register(file):
    if file not in images:
        path = root / 'kronika' / file
        if not path.is_file():
            raise FileNotFoundError(path)
        url = '../../kronika/' + file
        if args.offline:
            encoded = base64.b64encode(path.read_bytes()).decode('ascii')
            url = f'data:{mimetypes.guess_type(file)[0]};base64,{encoded}'
        images[file] = (f'img-{path.stem}', url)
    return images[file][0]


@cache
def picture(pid):
    record = catalog[pid]
    tree = record.get('tree')
    painting = record.get('painting')
    if pid == grandmother:
        return register('portratt/maj-ung.jpg')
    if pid == bernt:
        # Mannen till vänster i familjens parporträtt från 1912.
        return crop(pid, pair_photos[couple[-1]], 1006, 1563, 363, 318, 425)
    if isinstance(tree, list):
        page, width, x, y, size = tree
        file = f'attlingar-portratt/{page}.png'
        with (root / 'kronika' / file).open('rb') as png:
            actual_width, height = struct.unpack('>II', png.read(24)[16:])
        assert width == actual_width, file
        return crop(pid, file, width, height, x, y, size)
    if tree:
        return register('attlingar-portratt/' + tree)
    if painting:
        file = 'portratt/' + painting.removeprefix('portratt-') + '.jpg'
        if pid == fixed[2]:
            # Centrera ansiktet till höger i albumfotot.
            return crop(pid, file, 190, 190, 123, 97, 134)
        return register(file)
    if pid == signature:
        return register('portratt/berntine.jpg')
    return None


def crop(pid, file, width, height, x, y, size):
    # CSS räknar positionen i den del av bilden som ligger utanför cirkeln.
    assert 0 < size < min(width, height)
    assert size / 2 <= x <= width - size / 2 and size / 2 <= y <= height - size / 2
    left = 100 * (x - size / 2) / (width - size)
    top = 100 * (y - size / 2) / (height - size)
    crop_rules[pid] = (
        f'.photo[data-person-id="{pid}"]{{background-size:{100 * width / size:.5f}%;'
        f'background-position:{left:.5f}% {top:.5f}%}}'
    )
    return register(file)


def avatar(pid, name):
    key = picture(pid)
    letters = ''
    hint = ''
    if pid == signature and key == 'img-berntine':
        hint = ' title="Berntines namnteckning"'
    if pid == bernt:
        hint = ' title="Troligen Bernt, enligt familjens identifiering av paret 1912"'
    if key is None:
        key = 'monogram blue' if pid == fixed[0] else 'monogram'
        words = name.split()
        letters = words[0][0] + words[-1][0]
    return f'<span class="photo {key}" data-person-id="{pid}"{hint} aria-hidden="true">{letters}</span>'


def node(pid, man):
    father = pid == man['key']
    if father:
        title = man['name']
        note = f'Möjlig far · {man["birth"].year}'
    else:
        title, note = people[pid]
    style = ' father' if father else ''
    if pid in (grandmother, fixed[0]):
        style += ' start'
    return f'<div class="person{style}">{avatar(pid, title)}<div class="label"><strong>{title}</strong><small>{note}</small></div></div>'


def branch(line, man, side):
    content = ''
    for i, pid in enumerate(line[:-1]):
        if i:
            dash = ' dashed' if i == 1 and side == 'upper' else ''
            content += f'<span aria-hidden="true" class="edge{dash}"></span>'
        content += node(pid, man)
    return f'<div class="line {side} len{len(line) - 1}">{content}</div>'


def endpoint(man):
    m, b = len(man['m']) - 1, len(man['bar']) - 1
    distance = f'{m} led från vardera' if m == b else f'Mormor {m} led · Barbara {b} led'
    pair = man['bar'][-1]
    title, subtitle, left, right = pairs[pair]
    assert all(pid in catalog for pid in pair)
    if pair in pair_photos:
        key = register(pair_photos[pair])
        image = f'<span class="duo {key}" role="img" aria-label="Familjens parporträtt från Ålesund 1912"></span>'
    else:
        image = f'<div class="twins">{avatar(pair[0], left)}{avatar(pair[1], right)}</div>'
    return f'''<div class="pair" data-person-ids="{' '.join(pair)}"><span class="pairlabel">Gemensamt anpar</span>{image}
      <strong>{title}</strong><span class="subtitle">{subtitle}</span><span class="distance">{distance}</span></div>'''


def card(a, kind, idx):
    m, b = a['m'], a['bar']
    l, r = len(m), len(b) - 1
    name, low, high = ranges[kind]
    assert green(low, high) and l in (3, 4) and r in (3, 4, 5) and b[:3] == fixed and m[-1] == b[-1]
    age_text = a['age'] + ' år'
    detail = ' <a href="../../NORSKA-GRENAR.md">Andra DNA-träffar</a>' if a['other'] else ''
    par = pairs[b[-1]]
    link = a['link']
    if a['key'] == 'karl-evald-westman-1903':
        link = 'Om Karl Evald var mormors far skulle hon och Barbara vara sysslingar.'
    elif (l, r) == (3, 3):
        link = 'Mormor skulle vara kusin till Barbaras mamma Janet.'
    elif (l, r) == (4, 4):
        link = 'Mormor skulle vara syssling till Barbaras mamma Janet.'
    tick = '<svg viewBox="0 0 24 24" aria-label="Inom intervallet" role="img"><circle cx="12" cy="12" r="9.5"/><path d="m7.5 12 3 3 6-6"/></svg>'
    return f'''<article id="{a['key']}" data-age="{a['age']}" data-years="{a['birth']}" aria-labelledby="n{idx}">
      <div class="top"><h2 id="n{idx}">{a['name']} <span>· {age_text}</span></h2><p>{link}</p></div>
      <figure>
       <div class="tree">
        <div class="branches">
         {branch(m, a, 'upper')}
         {branch(b, a, 'lower')}
        </div>
        <svg viewBox="0 0 70 200" preserveAspectRatio="none" class="join" aria-hidden="true"><path d="M0 50H18Q32 50 32 60V140Q32 150 18 150H0M32 100H70"/></svg>
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" class="mobilejoin" aria-hidden="true"><path d="M25 0V10Q25 20 29 20H71Q75 20 75 10V0M50 20V40"/></svg>
        {endpoint(a)}
       </div>
       <figcaption>
        <div class="kind"><strong>Döttrarna och Barbara</strong><small>{name} · {l} + {r} led · {low}–{high}&nbsp;cM</small></div>
        <div class="value">{tick}<div><b>Doris · 135 cM</b><small>7 segment · längsta 43 cM</small></div></div>
        <div class="value">{tick}<div><b>Maud · 175 cM</b><small>9 segment · längsta 45 cM</small></div></div>
       </figcaption>
      </figure>
      <details class="evidence"><summary>Vad vet vi om {a['name'].split()[0]}?</summary>
       <p>Född {a['birth'].strftime('%Y-%m-%d')}. {a['why']} {a['clue']} {a['other']}</p>
       <p>Grenarna möts hos {par[2]} och {par[3]}. <a href="{a['ref2']}">Personakt</a> · <a href="{a['ref']}">Källor för grenen</a>{' ·' + detail if detail else ''}</p>
      </details>
     </article>'''


order = [(3, 4, 2), (3, 3, 2), (4, 4, 2), (4, 5, 2)]
# Visa familjens exempel först, sedan de fem sönerna till samma par.
all_rows = [(case, kind) for kind in order for case in cases[kind]]
all_rows.sort(
    key=lambda t: 0 if t[0]['key'] == 'karl-evald-westman-1903' else 1 if t[1] == (3, 3, 2) else 2
)
assert len({a['key'] for a, k in all_rows}) == len(all_rows)
cards = '\n'.join(card(a, k, i) for i, (a, k) in enumerate(all_rows, 1))
options = '\n'.join(
    f'<option value="{a["key"]}">{a["name"]} · {a["age"]} år</option>' for a, k in all_rows
)
pictures = '\n'.join(f'.{key}{{background-image:url("{url}")}}' for key, url in images.values())
pictures += '\n' + '\n'.join(crop_rules.values())
page = (folder / 'sida.html').read_text()
fields = {
    '@bilder@': pictures,
    '@kort@': cards,
    '@val@': options,
    '@antal@': str(len(all_rows)),
    '@start@': 'kromosomkarta.html' if args.offline else '../../#dna/grenar',
    '@starttext@': 'Kromosomkartan' if args.offline else 'Släktgrenarna',
    '@slut@': 'kromosomkarta.html' if args.offline else '../../#dna',
    '@sluttext@': 'Till kromosomkartan' if args.offline else 'Till DNA-spåren',
}
for key, value in fields.items():
    assert key in page, key
    page = page.replace(key, value)

# Personakterna ligger i Git men ingår inte i GitHub Pages.
for source in set(re.findall(r'href="\.\./\.\./([^"]+\.md)"', page)):
    assert (root / source).is_file(), source
    if not args.offline:
        page = page.replace(
            f'href="../../{source}"',
            f'href="https://github.com/rogeralsing/slaktkronikan/blob/main/{source}"',
        )
if args.check:
    if out.read_text() != page:
        raise SystemExit('Bygg om ' + str(out))
else:
    out.parent.mkdir(parents=True, exist_ok=True)
    tmp = out.with_suffix('.tmp')
    tmp.write_text(page)
    tmp.chmod(0o600 if args.offline else 0o644)
    tmp.replace(out)
print(out, len(all_rows), 'släktvägar', len(images), 'bildfiler')
