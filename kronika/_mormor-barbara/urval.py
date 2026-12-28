"""Välj namngivna släktvägar som uppfyller både ålders- och DNA-urvalet."""

import re
from collections import defaultdict
from datetime import date
from pathlib import Path

folder = Path(__file__).resolve().parent
root = folder.parents[1]
cm = (135, 175)
first, last = date(1922, 3, 1), date(1922, 3, 31)


def age(d, b):
    return d.year - b.year - ((d.month, d.day) < (b.month, b.day))


def text_file(file):
    return (root / file).read_text()


def record(key):
    data = text_file('personer/' + key + '.md')
    return re.search(r'^\*\*Livsdata:\*\* (.*)$', data, re.MULTILINE)[1].strip()


def born(key):
    birth = re.search(r'\d{4}-\d\d-\d\d', record(key).split('–')[0])
    return date.fromisoformat(birth[0])


def during_month(b):
    lo, hi = age(first, b), age(last, b)
    return str(lo) if lo == hi else f'{lo}–{hi}'


assert during_month(born('astrid')) == '22'
assert born('maj-britt-monica-karlsson') == date(1922, 12, 2)
assert all(f'{n} cM' in text_file('personer/barbara-jensen.md') for n in cm)
# Döttrarnas släktskap med Barbara. Led till gemensamt anpar.
ranges = {
    (3, 3, 2): ('Syssling', 41, 592),
    (3, 3, 1): ('Halvsyssling', 10, 325),
    (3, 4, 2): ('Syssling, ett led förskjutet', 14, 353),
    (4, 4, 2): ('Brylling', 0, 234),
    (4, 5, 2): ('Brylling, ett led förskjutet', 0, 192),
}


def green(lower, upper):
    return all(lower <= v <= upper for v in cm)


# Varje väg på Barbaras sida utgår från samma dokumenterade Baardsen-led.
grandmother = 'maj-britt-monica-karlsson'
fixed = ('barbara-jensen', 'jenny-r-baardsen', 'bernhard-rickard-emil-baardsen')
couple = (('berent-olaus-baardsen', 'regine-oline-valderhaug'),)
bard = (couple[0][0], ('bard-knutsen-skorgen', 'berthe-olsdatter'))
nille = (couple[0][1], ('jp-paulsen-tronstad', 'nille-o-arnesdatter-molnes'))
molnes = (
    couple[0][1],
    nille[-1][1],
    ('arne-eriksen-valderhaug-molnes', 'massi-tomasine-knutsdatter'),
)
# För personer utan säkert dödsdatum anges ett belägg efter mars 1922.
held = {
    'johan-peder-baardsen': (1948, 'personer/johan-peder-baardsen.md'),
    'severin-johan-kvalsvik': (1926, 'KUSINER-PETER-ARKIV.md'),
    'gjert-nikolai-kvalsvik': (1932, 'KUSINER-ANDREAS-ARKIV.md'),
    'ole-joakim-kvalsvik': (1932, 'KUSINER-ANDREAS-ARKIV.md'),
    'carl-johan-eliasen-molnes': (1938, 'ELIAS-MOLNES.md'),
}


def check_year(key, b):
    if age(first, b) < 15 or age(last, b) > 65:
        return False
    life = record(key).split('–')[-1]
    if key in held:
        year, ref = held[key]
        return year > 1922 and str(year) in text_file(ref)
    yr = re.search(r'\b(18|19)\d{2}\b', life)
    return bool(yr and int(yr[0]) > 1922)


def source(ref):
    assert (root / ref).is_file(), ref
    return '../../' + ref


cases = defaultdict(list)


def add(key, name, via, route, why, ref, clue, other=''):
    b = born(key)
    if not check_year(key, b):
        return
    if isinstance(via, str):
        via = (via,)
    m = (grandmother, key, *via, route[-1])
    bar = (*fixed, *route)
    dsteps = len(m)
    bsteps = len(bar) - 1
    kind = (*sorted((dsteps, bsteps)), 2)
    if kind not in ranges:
        return
    _rel, low, high = ranges[kind]
    if not green(low, high):
        return
    # Barnet och Barbara måste mötas först vid det namngivna anparet.
    assert not (set(m[:-1]) & set(bar[:-1]))
    assert len(m) >= 3
    link = {
        (3, 3): 'Maj-Britt och Janet skulle vara kusiner.',
        (4, 3): 'Maj-Britt och Barbara skulle vara sysslingar.',
        (3, 4): 'Maj-Britt och Barbara skulle vara kusiner med två leds förskjutning.',
        (4, 4): 'Maj-Britt och Janet skulle vara sysslingar.',
        (4, 5): 'Maj-Britt och Barbara skulle vara sysslingar med två leds förskjutning.',
        (5, 4): 'Maj-Britt och Barbara skulle vara bryllingar.',
    }[dsteps, bsteps]
    cases[kind].append(
        {
            'key': key,
            'name': name,
            'age': during_month(b),
            'birth': b,
            'why': why,
            'm': m,
            'bar': bar,
            'link': link,
            'ref': source(ref),
            'ref2': source('personer/' + key + '.md'),
            'clue': clue,
            'other': other,
        }
    )


for key, name, clue in [
    (
        'knud-anton-martin-baardsen',
        'Knut Anton Martin Baardsen',
        'Båda hans barn i folkräkningen 1920 föddes i Stockholm. Hans firma annonserade i Ålesund den 27 mars 1922.',
    ),
    (
        'peter-knud-andreas-baardsen',
        'Peter Knud Andreas Baardsen',
        'Peter arbetade som typograf i Ålesund 1920 och bodde där 1923.',
    ),
    (
        'johan-nikolai-severin-baardsen',
        'Johan Nikolai Severin Baardsen',
        'Johan arbetade i Knuts firma i Ålesund 1920 och bodde i Ålesund 1923.',
    ),
    (
        'johan-peder-baardsen',
        'Peder Johan Baardsen',
        'Peder står som bosatt i Amerika i sin fars dödsanmälan 1923. Hans vigsel i Solna ägde rum först 1948.',
    ),
    (
        'karl-severin-baardsen',
        'Karl Severin Baardsen',
        'Ålesunds häkte registrerade honom den 16 april 1922. Vi saknar uppgift för mars.',
    ),
]:
    add(key, name, (), couple, 'Son till Bernt och Regine.', 'BADA-SIDOR.md', clue)
add(
    'karl-evald-westman-1903',
    'Karl Evald Westman',
    'bertine-baardsen',
    couple,
    'Son till Berntine, som var dotter till Bernt och Regine.',
    'BADA-SIDOR.md',
    'Karl hade hemadress i Hagalund i Solna. Han lämnade Svartsjö i juli 1921 och kom tillbaka i juli 1922. Var han befann sig i mars är okänt.',
)
add(
    'johan-andreas-baardsen-1869',
    'Johan Andreas Baardsen',
    (),
    bard,
    'Bror till Bernt. De hade föräldrarna Bård Knutsen och Berthe Olsdatter.',
    'KUSINER-AALESUND-ARKIV.md',
    'Johan Andreas arbetade i livsmedelshandeln i Ålesund 1920. Han tillhör generationen före Berntine.',
)
add(
    'harald-overland-olsen',
    'Harald Øverland Olsen',
    'karoline-sevrine-baardsdatter',
    bard,
    'Son till Bernts syster Karoline Sevrine.',
    'KUSINER-HARALD-ARKIV.md',
    'Harald var andre styrman på Malmanger 1920. Hans resor våren 1922 är okända.',
)
for key, name, clue, other in [
    (
        'gjert-nikolai-kvalsvik',
        'Gjert Nikolai Kvalsvik',
        'Gjert var sjöman. Det finns en lucka i hans resor kring 1922.',
        '',
    ),
    (
        'johan-olav-kvalsvik',
        'Johan Olav Kvalsvik',
        'Johan Olav hade anknytning till Landsverk. Hans dotter Anna Nelly anmäldes i april 1922.',
        '',
    ),
    (
        'ole-joakim-kvalsvik',
        'Ole Joakim Kvalsvik',
        'Ole Joakim och Marie Olivia fick sonen Osvald i juni 1922.',
        'Mauds 108,4 cM med Audun talar emot Ole om Auduns släktled stämmer.',
    ),
]:
    add(
        key,
        name,
        'andreas-karl-severin-kvalsvik',
        nille,
        'Son till Regines bror Andreas Karl Severin.',
        'KUSINER-ANDREAS-ARKIV.md',
        clue,
        other,
    )
add(
    'severin-johan-kvalsvik',
    'Severin Johan Kvalsvik',
    'petter-jorgensson-kvalsvik',
    nille,
    'Son till Regines bror Peter Andreas Rasmus.',
    'KUSINER-PETER-ARKIV.md',
    'Severin och Mina fick tre döttrar mellan 1922 och 1926.',
    'Doris och Maud delar 54,7 och 56,8 cM med Turid. Det talar emot Severin om Turids släktled stämmer.',
)
for key, name, clue, other in [
    (
        'johan-peder-kornelius-giske',
        'Johan Peder Kornelius Giske',
        'Han drev import- och exporthandel i Ålesund.',
        'De låga värdena med både Kjell Arne och Asbjørg försvagar spåret.',
    ),
    (
        'hans-gustav-knutsen-giske',
        'Hans Gustav Giske',
        'Hans Gustav bodde på Giske 1920.',
        'Doris och Maud delar 41,3 och 34,9 cM med Line. Det talar emot Hans Gustav om Lines släktled stämmer.',
    ),
    (
        'karl-herman-knutsen-giske',
        'Karl Herman Giske',
        'Karl Herman bodde på Giske 1920.',
        'Doris och Maud delar 117,2 och 47,8 cM med Kjell Arne. Det talar emot Karl Herman om Kjell Arnes släktled stämmer.',
    ),
]:
    add(
        key,
        name,
        'knut-rasmus-valderhaug',
        nille,
        'Son till Regines bror Knut Rasmus.',
        'KUSINER-GISKE-ARKIV.md',
        clue,
        other,
    )
for key, name, clue in [
    (
        'peter-lauritz-uggedal',
        'Peter Lauritz Uggedal',
        'Peter var fiskare. Han och Lovise finns i folkräkningen 1920 med sina fyra söner. Peter dog 1929.',
    ),
    (
        'karl-bretanus-uggedal',
        'Karl Bretanus Uggedal',
        'Karl finns med hustru och son i folkräkningen 1920. Han dog 1936.',
    ),
]:
    add(
        key,
        name,
        'knud-olavus-iver-molnes',
        molnes,
        'Kusin till Regine. Hans far Knud och Regines mor Nille var syskon.',
        'KNUT-UGGEDAL.md',
        clue,
    )
add(
    'carl-johan-eliasen-molnes',
    'Karl Johan Eliassen Molnes',
    'elias-rasmus-arnesen-molnes',
    molnes,
    'Kusin till Regine. Hans far Elias och Regines mor Nille var syskon.',
    'ELIAS-MOLNES.md',
    'Karl Johan var 65 år i mars och fyllde 66 i juni. Födelsedatumet stämmer med dödsregistret 1938. Identifieringen är mycket sannolik.',
)
add(
    'kornelius-martinus-kvalsvik',
    'Kornelius Martinus Nilsen Kvalsvik',
    'nils-lorents-arnesen-molnes',
    molnes,
    'Kusin till Regine. Hans far Nils och Regines mor Nille var syskon.',
    'GJERTRUD-KVALSVIK.md',
    'Kornelius var lots och jordbrukare på Kvalsvik øvre 1920. Han dog i juli 1928. Vi vet inte var han var i mars 1922.',
)
