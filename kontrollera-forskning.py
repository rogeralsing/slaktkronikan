"""Läs lokala akter, register, källänkar och Ancestrys privata tabell. Skriver inga filer."""
from collections import Counter, defaultdict
from datetime import date
import csv
import hashlib
import json
from pathlib import Path
import re
from urllib.parse import unquote

root = Path(__file__).resolve().parent
index = (root / "PERSONER.md").read_text()
rows = Counter(re.findall(r"^\| \[.*?\]\(personer/([^)]+)\.md\)", index, re.M))
people = {p.stem: p for p in (root / "personer").glob("*.md")}
errors, by_birth = [], defaultdict(list)
for key in sorted(people.keys() | rows.keys()):
    if rows[key] != 1 or key not in people:
        errors.append(f"{key} har {rows[key]} rader och {int(key in people)} akter")
        continue
    text = people[key].read_text()
    if re.findall(r"\*\*Person-ID:\*\* `([^`]+)`", text) != [key]:
        errors.append(f"Kontrollera ID i {key}")
    life = re.search(r"^\*\*Livsdata:\*\* (.*)", text, re.M)
    if life:
        days = re.findall(r"\d{4}-\d{2}-\d{2}", life[1])
        try:
            days = [date.fromisoformat(d) for d in days]
        except ValueError:
            errors.append(f"Ogiltigt datum i {key}")
            continue
        if len(days) == 2 and days[0] > days[1]:
            errors.append(f"Datum i omvänd följd i {key}")
        if days and re.match(r"\d{4}-\d{2}-\d{2}", life[1]):
            by_birth[days[0]].append(key)

if f"**{len(people)} personakter**" not in index:
    errors.append("Uppdatera antalet akter i PERSONER.md")
files = list(root.glob("*.md")) + list(people.values()) + list((root/"dna-simulering").glob("*.md"))
links = 0
for doc in files:
    for ref in re.findall(r"\]\(([^)]+)\)", doc.read_text()):
        if re.match(r"[a-z]+:|#", ref):
            continue
        target = unquote(ref.split("#")[0].split("?")[0])
        links += 1
        if not (doc.parent / target).exists():
            errors.append(f"{doc.name} saknar {target}")

def heading_ids(p):
    def make_slug(title):
        title=re.sub(r"\[([^]]+)\]\([^)]+\)",r"\1",title)
        return re.sub(r"[^\w -]", "", title.strip().lower()).replace(" ", "-")
    return {make_slug(t) for t in re.findall(r"^#+ (.+)$",p.read_text(),re.M)}
anchors = {d.resolve():heading_ids(d) for d in files}
for doc in files:
    for rel,anchor in re.findall(r"\]\(([^)#]*)#([^)]+)\)",doc.read_text()):
        if re.match(r"[a-z]+:", rel):
            continue
        target=(doc.parent/unquote(rel)).resolve() if rel else doc.resolve()
        if target in anchors and unquote(anchor) not in anchors[target]:
            errors.append(f"{doc.name}: rubrik saknas i {rel}#{anchor}")

manifest = (root / "ARKIVBILDER-DNA.md").read_text()
images = re.findall(r"\]\((mormor-forskning/research/[^)]+)\).*?`([0-9a-f]{64})`",manifest)
if not images:
    errors.append("Saknar kontrollsummor för bilder")
for path, digest in images:
    if (root/path).exists() and hashlib.sha256((root/path).read_bytes()).hexdigest() != digest:
        errors.append(f"Ny bildversion {path}")

private = (root / "kronika/dna-privat.js").read_text()
raw = private.split("perAna: [")[1].split("  ],")[0]
profiles = [json.loads(row.strip().rstrip(",")) for row in raw.splitlines() if row.strip()]
table = (root / "ANCESTRY-PER-ANA.md").read_text()
for name, branch, d, m in profiles:
    fields = [str(x) if x is not None else "–" for x in (name, d, m)]
    if f"| {' | '.join(fields)} |" not in table:
        errors.append(f"Kontrollera värdena för {name}")
    # En saknad match i Per ana har inget uppmätt värde.
    if d == 0 or m == 0:
        errors.append(f"{name} har noll i stället för en tom uppgift i Per ana")
if [p for p in profiles if p[0] == "K. K."] != [["K. K.", "Bernhard", 13, None]]:
    errors.append("Kontrollera K. K. hos Doris och Maud mot de direkta matchlistorna")

# Två parvisa överlapp behöver inte ge en triangulering. Kontrollera
# koordinaterna mot varandra, men behåll tjänstens separata observation.
segments = (root / "KROMOSOM-7.md").read_text().split("## Kristians två sträckor")[-1]
pairs = re.findall(r"^\| (\d+) \| (\d+) \| (\d+) \| rs[^|]+ \| ([\d,]+) \|", segments, re.M)
overlaps = re.findall(r"^\| (\d+) \| (\d+)–(\d+) \| (\d+)–(\d+), [^|]+ \| ([^|]+) \|", segments, re.M)
if len(pairs) != 2 or {row[0] for row in pairs} != {"9", "21"} or len(overlaps) != 2:
    errors.append("Kontrollera de två jämförelserna med Kristian på 9 och 21")
if sum(float(row[3].replace(",", ".")) for row in pairs) != 22:
    errors.append("Kontrollera totalsumman mellan Doris och Kristian på MyHeritage")
for (chrom, lo, hi, cm), (other, start, end, lower, upper, result) in zip(pairs, overlaps):
    if chrom != other or (max(int(lo), int(start)), min(int(hi), int(end))) != (int(lower), int(upper)):
        errors.append(f"Överlappet med systrarna på kromosom {chrom} stämmer inte")
    if result != "Ingen visad":
        errors.append(f"Kontrollera om trianguleringen med Kristian på {chrom} har ändrats")
counts = [sum(row[n] is not None for row in profiles) for n in (2,3)]
if len(set(r[0] for r in profiles)) != 12 or counts != [10, 7]:
    errors.append("Granska ändrad sammanräkning av diagrammen")
# Avlästa staplar. Första och andra gruppen i figurerna på s. 33, 34 och 36
# har samma bredd. Halvkusiner på s. 29 går inte att dela på samma sätt.
report = (root / "RICHARD-KRISTIAN.md").read_text()
def sv_int(n):
    return f"{n:,}".replace(",", " ")

for label, size, bars in [
    ("Half 1C2R", 165, [2,13,22,17,32,20,29,18,7,3,2,0]),
    ("2C2R", 1404, [156,408,302,205,168,89,49,19,7,1,0]),
    ("3C1R", 4514, [1140,1686,955,387,208,96,30,12,0]),
]:
    if sum(bars) != size:
        errors.append(f"{label} fel antal i staplarna")
    for step in (1,2):
        k = sum(bars[:step])
        percent = f"{100*k/size:.1f}".replace(".",",") + " %"
        number = f"{sv_int(k)} av {sv_int(size)}"
        if number not in report or percent not in report:
            errors.append(f"{label} t.o.m. {25*step} cM, kontrollera {number} och {percent}")
        if step == 1 and label != "Half 1C2R" and (number not in private or percent not in private):
            errors.append(f"{label} kontrollera visningen i krönikan")
# Privata intervall med Bjørg. Beräkna överlapp bara inom samma kromosom.
from decimal import Decimal

def tenths(x):
    return int(Decimal(x.replace(",", ".")) * 10)

def interval(chrom, lo, hi, cm):
    chrom, lo, hi, length = int(chrom), int(lo), int(hi), tenths(cm)
    if not (1 <= chrom <= 22 and 0 < lo < hi and length > 0):
        errors.append(f"Felaktigt intervall {chrom} {lo}–{hi}")
    return chrom, lo, hi, length

def covers(a, b):
    return a[0] == b[0] and a[1] <= b[1] <= b[2] <= a[2] and b[3] <= a[3]

def crosses(a, b):
    return a[0] == b[0] and max(a[1], b[1]) <= min(a[2], b[2])

skorgen = (root / "DORIS-SKORGEN.md").read_text()
names = defaultdict(list)
for name, *row in re.findall(r"^\| ([^|]+) \| (\d+) \| (\d+) \| (\d+) \| ([\d,]+) \|$", skorgen, re.M):
    name = re.sub(r"^\[([^\]]+)\]\(personer/[^)]+\)$",r"\1",name)
    names[name].append(interval(*row))
doris = names.pop("Bjørg Leikanger", [])
if (len(doris), len(names), sum(map(len, names.values()))) != (7, 21, 39):
    errors.append("Doris och Skorgen kräver 7 jämförelsesträckor, 21 profiler och 39 segment")
for name, rows_for_name in names.items():
    if any(crosses(d, s) for d in doris for s in rows_for_name):
        errors.append(f"Kontrollera ett överlapp för {name} med Doris och Bjørg")

brandal = (root / "BJORG-BRANDAL.md").read_text()
groups = [interval(*r) for r in re.findall(
    r"^\| [^|]+ \| (\d+) \| (\d+)–(\d+) \| rs[^|]+ \| ([\d,]+) \| \d+ \|$", brandal, re.M)]
if [r[3] for r in groups] != [120,116,88,55] or not all(any(covers(d,g) for d in doris) for g in groups):
    errors.append("Brandalgrupperna måste ligga inom Doris och Bjørgs segment")
elif not (covers(groups[0],groups[1]) and covers(groups[2],groups[3]) and
          covers(interval(16,1560886,5064228,"5,8"), groups[3])):
    errors.append("Kontrollera överlappet på 7 och fyrgruppen på 16")

maud_text = (root / "MAUD-BJORG.md").read_text()
maud_row = re.search(r"^\| Bjørg Leikanger \| 87,2 \| (.*) \|$",maud_text,re.M)
maud = [interval(*r) for r in re.findall(r"(\d+) · (\d+)–(\d+) · ([\d,]+)",maud_row[1] if maud_row else "")]
# Femton träffar i samma sökning, men flera orter och närbesläktade testpersoner.
roren_doc = (root / "ROREN-DNA.md").read_text()
roren = {name.casefold():tenths(cm) for name, cm in re.findall(
    r"^\| ([^|]+) \| ([\d,]+) \| \d+ \| [^|]+ \|$",roren_doc,re.M)}
maud_profiles = {}
for name, cm, details in re.findall(r"^\| ([^|]+) \| ([\d,]+) \| (\d+ · [^|]+) \|$",maud_text,re.M):
    maud_profiles[name.casefold()] = (tenths(cm), [interval(*r) for r in re.findall(
        r"(\d+) · (\d+)–(\d+) · ([\d,]+)", details)])
known = {"bjørg leikanger", "kristin wiig sandnes", "kathrin stenersen"}
if len(roren)!=15 or not known.issubset(roren):
    errors.append("Kontrollera urvalet av femton träffar på Røren")
for name, cm in roren.items():
    expected_cm, intervals = maud_profiles.get(name, (None, []))
    if cm != expected_cm or not intervals:
        errors.append("Kontrollera namn och parvärde med Maud för " + name)
    if name not in known and any(crosses(a,b) for a in maud for b in intervals):
        errors.append("Kontrollera överlapp med Maud och Bjørg för " + name)
group9 = (9,117526870,122958532,77)
if any(a[0]==9 for a in maud+doris) or "Audun, asle notø, Bjørn Sævik | 9 | 117526870–122958532 | rs78130633–rs10984865 | 7,7 | 3200" not in maud_text:
    errors.append("Kontrollera avgränsningen av gruppen på kromosom 9")
for name in ("asle notø", "bjørn sævik", "audun kvalsvik"):
    if not any(covers(i, group9) for i in maud_profiles.get(name,(None,[]))[1]):
        errors.append("Kontrollera fyrgruppen på kromosom 9 för " + name)
# Shared cM Project 4.0 s. 40, 4C1R. Staplar om 10 cM.
bars4c1r = [335,671,531,342,217,133,62,34,15,18,16,5,4,0]
n, k = sum(bars4c1r), sum(bars4c1r[10:])
if (n,k)!=(2383,25) or f"Av {sv_int(n)} inrapporterade par låg {k} över 100 cM (" + f"{100*k/n:.2f}".replace(".",",") + " %)" not in roren_doc:
    errors.append("Kontrollera 4C1R på sidan 40 och gränsen 100 cM")
if f"{k} av {sv_int(n)} sådana par över 100 cM" not in private:
    errors.append("Kontrollera den privata krönikans 4C1R-jämförelse")

# Røren i båda testerna. Jämför samma syster först, därefter mellan systrarna.
joint = (root / "ROREN-JAMFORELSE.md").read_text()
cards = {name.casefold(): (tenths(d), None if m == "–" else tenths(m))
         for name, d, m in re.findall(r"^\| ([^|]+) \| ([\d,]+) \| ([\d,]+|–) \| [^|\n]+ \|$", joint, re.M)}
if len(cards) != 10 or set(cards) & set(roren) != known | {"oddvard petter ulstein"}:
    errors.append("Kontrollera de fyra återkommande profilerna i de två Røren-listorna")
for name, (_, other) in cards.items():
    if roren.get(name) != other:
        errors.append(f"Avvikande Maud-värde för {name}")
other_d = {}
for name, source, details in re.findall(
        r"^\| ([^|]+) \| (Båda|Leikanger|Røren) \| (.+) \|$", (root / "BJORG-LANGERUD.md").read_text(), re.M):
    if source != "Leikanger":
        other_d[name.casefold()] = [tuple(map(int, seg)) for seg in re.findall(r"(\d+), (\d+)–(\d+)", details)]
other_m = {n: maud_profiles.get(n, (None, []))[1] for n in roren.keys() - known}
if (set(other_d) != cards.keys() - known or len(other_d.keys() | other_m.keys()) != 18 or
        sum(map(len, other_d.values())) != 10 or sum(map(len, other_m.values())) != 20):
    errors.append("Kontrollera namn och 30 segment i Røren-urvalet")
hits = [(kit, n, ref, b[:3]) for kit, data in [("D", other_d), ("M", other_m)]
        for n, segs in data.items() for a in segs
        for ref, test in [("D", doris), ("M", maud)] for b in test if crosses(a, b)]
if hits != [("D", "william langerud", "D", (7, 15971150, 49358146))]:
    errors.append("Kontrollera överlapp med båda systrarnas Bjørg-segment i Røren-urvalet")

# Separat träff via Asle, utanför de 21 Røren-profilerna.
voldsund = (root / "VOLDSUND.md").read_text()
kjartan = defaultdict(list)
for kit, chrom, lo, hi, cm in re.findall(
        r"^\| (Doris|Maud) \| (\d+) \| (\d+)–(\d+) \| rs\d+–rs\d+ \| ([\d,]+) \| \d+ \|$", voldsund, re.M):
    kjartan[kit].append(interval(chrom, lo, hi, cm))

def intersections(group1, group2):
    return [(x[0], max(x[1],y[1]), min(x[2],y[2]))
            for x in group1 for y in group2 if crosses(x,y)]

kd, km = kjartan["Doris"], kjartan["Maud"]
if (len(kd), len(km), sum(i[3] for i in kd), sum(i[3] for i in km)) != (2,2,195,190):
    errors.append("Kontrollera Kjartans fyra parvisa segment, inklusive avrundningen hos Maud")
if (intersections(km, maud) != [(22,21363306,22416707)] or intersections(km, doris) or
        intersections(kd, maud + doris) or intersections(km, maud_profiles.get("asle notø",(None,[]))[1])):
    errors.append("Kontrollera Kjartans överlapp med systrarnas Bjørg-segment och Mauds Asle-segment")
if (intersections(kd, km) != [(1,3393037,8298557)] or
        intersections(kd, other_d.get("julia spjøtvold",[])) != [(9,38213507,72162011)]):
    errors.append("Kontrollera jämförelserna med Kjartan på 1 och 9")

shared = [(d,m) for d in doris for m in maud if crosses(d,m)]
if len(maud) != 7 or [d[:3] for d,m in shared] != [(1,153313044,170533738),(14,69926058,80001487)] or not all(covers(m,d) for d,m in shared):
    errors.append("Kontrollera de två triangulerade överlappen på 1 och 14")
tri = (root / "KROMOSOM-7.md").read_text()
for d, m in shared:
    label = f"{d[0]}, {d[1]}–{d[2]}, {d[3]//10},{d[3]%10} cM"
    if not any(label in row for row in tri.splitlines() if row.startswith("| Bjørg och Maud |")):
        errors.append("Triangulering saknas för " + label)
total_unique = [d for d in doris if not any(crosses(d,m) for m in maud)] + maud
if any(crosses(a,b) for i,a in enumerate(total_unique) for b in total_unique[i+1:]):
    errors.append("Dubbelräknade positioner med Bjørg")
large_only = [s for s in total_unique if s[3] >= 100]
if [(len(g),sum(s[3] for s in g)) for g in (doris,maud,total_unique,large_only)] != [(7,1346),(7,872),(12,1857),(7,1466)]:
    errors.append("Kontrollera summan för de två systrarna med Bjørg")

comparison = (root / "BJORG-TVÅ-SYSTRAR.md").read_text()
for label, selected in [
    ("Alla",total_unique), ("Alla utom kromosom 7",[s for s in total_unique if s[0]!=7]),
    ("Minst 10 cM",large_only), ("Minst 10 cM utanför kromosom 7",[s for s in large_only if s[0]!=7])
]:
    size = sum(s[3] for s in selected)
    if f"| {label} | {len(selected)} | {size//10},{size%10} |" not in comparison:
        errors.append("Kontrollera känslighetsanalysen för " + label)

with_kristin = [interval(*r) for r in re.findall(
    r"^\| Doris, Bjørg, Kristin \| (\d+) \| (\d+) \| (\d+) \| ([\d,]+) \| \d+ \|$",
    (root/"DNA-SEGMENT.md").read_text(),re.M)]
with_kristin += [interval(*r) for r in re.findall(
    r"^\| Kristin Wiig Sandnes \| (\d+) \| (\d+)–(\d+) \| rs[^|]+ \| ([\d,]+) \| \d+ \|$", maud_text, re.M)]
if sorted(s[0] for s in with_kristin)!=[5,6,16] or sum(s[3] for s in with_kristin)!=243:
    errors.append("Kontrollera de tre grupperna med Bjørg och Kristin")
for chrom, lo, hi, size in with_kristin:
    if f"| {chrom} | {lo}–{hi} | {size//10},{size%10} |" not in comparison:
        errors.append(f"Kontrollera triangeln med Kristin på {chrom}")
if names.get("Gunhild Midtbø") != [(14,37455764,51494228,94)]:
    errors.append("Kontrollera Gunhilds sträcka i Leines-sökningen")
for chrom in sorted({s[0] for s in total_unique}):
    amount = sum(s[3] for s in total_unique if s[0] == chrom)
    if not re.search(rf"^\| {chrom} \| .* \| {amount//10},{amount%10} \|$",comparison,re.M):
        errors.append(f"Fel i rad för kromosom {chrom} med Bjørg")
# Avlästa staplar. Half 1C1R har dubbelt så breda intervall som övriga.
for page, label, size, width, bars in [[31,"Half 1C1R",605,50,[0,19,89,148,159,83,56,34,15,2,0]],
        [32,"2C1R",5281,25,[89,500,725,667,1020,791,563,400,227,151,82,35,17,10,4,0]],
        [33,"Half 2C",512,25,[22,45,72,68,96,60,54,39,25,13,7,7,4,0]],
        [34,"3C",4775,25,[425,1311,1154,689,604,304,149,84,46,9,0]],
        [35,"Half 2C1R",474,25,[60,128,128,60,52,34,8,4,0]]]:
    row = next((r for r in comparison.splitlines() if f"s. {page}]" in r), "")
    if label == "3C":
        for cutoff in (175,200):
            count = sum(bars[cutoff//width:])
            phrase = f"{count} av {sv_int(size)} par över 175 cM" if cutoff == 175 else f"{count} över 200 cM"
            if phrase not in voldsund:
                errors.append(f"Kontrollera bryllingar över {cutoff} cM i Voldsund")
    for cutoff in (150,200):
        k = sum(bars[cutoff//width:])
        fraction = f"{sv_int(k)} av {sv_int(size)} (" + f"{100*k/size:.1f}".replace(".",",") + " %)"
        if label not in row or sum(bars) != size or fraction not in row:
            errors.append(f"Kontrollera staplar för {label} över {cutoff} cM")

# De simulerade värdena beskrivs som antal i varje modell, aldrig som faderskapsodds.
sim = root / "dna-simulering"
report = (root / "BJORG-SIMULERING.md").read_text()
def study(filename):
    with (sim/filename).open(newline="") as src:
        return list(csv.DictReader(src))

one = study("resultat.csv")
family = study("familjer.csv")
if len(one)!=7 or len(family)!=12 or any(row["antal"]!="10000" for row in one + family):
    errors.append("Kontrollera antal familjer och modellvarianter")
for row in one:
    a, b = [int(row[k]) for k in ("minst_146_6_10cm","minst_84_4_10cm_ej7")]
    if f"| {sv_int(a)} | {sv_int(b)} |" not in report:
        errors.append("Studie 1, tabell för " + row["modell"])
    for observed, expected in (("medel_en","medel_en_teori"),("medel_union","medel_union_teori")):
        if abs(float(row[observed])/float(row[expected])-1)>0.065:
            errors.append("Avvikande simulerat medel för " + row["modell"])
for row in family:
    for tolerance in ("30","50"):
        first, pair, three = (int(row[k+"_"+tolerance]) for k in ("B","BK","BKA"))
        if not (0 <= three <= pair <= first <= int(row["antal"])):
            errors.append("Kontrollera urvalet i studien med tre profiler")
    if row["min_cM"]=="0":
        vals=[int(row[k]) for k in ("B_30","BK_30","BKA_30","BKA_50","KA_30")]
        if "| " + " | ".join(sv_int(x) for x in vals) + " |" not in report:
            errors.append("Studie 2, tabell för " + row["modell"])
        if any(sv_int(int(row[k])) not in report for k in ("A_30","K_30","BKA_ej7_30","KA_50")):
            errors.append("Kontrollera jämförelser av flera grenar")
if not all(t in private for t in ("Två Elias på Røren", "432 gånger", "4 047 gånger", "101 familjer", "16 med Karl", "Rickards fem bröder")):
    errors.append("Kontrollera de privata DNA-texterna om simuleringen")
# Privata tabeller i samma ordning som personakterna i träd 46.
card46=(root/"TRAD-46-PROFILER.md").read_text()
cards=re.findall(r'^\| \x60#(465\d{5})\x60 \| \[[^]]+\]\(personer/([^)]+)\.md\)',card46,re.M)
reference=set(re.findall(r'#(465\d{5})',(root/"MYHERITAGE-FORSLAG.md").read_text()))
if len(cards)!=12 or len(reference)!=len(cards) or {k for k,_ in cards}!=reference:
    errors.append("Kontrollera kortnumren i träd 46 mot de sparade avläsningarna")
groups46=defaultdict(set)
for number,slug in cards:
    groups46[slug].add(number)
    if slug not in people or '#'+number not in people[slug].read_text():
        errors.append("Kortet saknas i den lokala akten för "+slug)
if {slug for slug,numbers in groups46.items() if len(numbers)>1}!={'gjertrud-marie-kvalsvik'} or groups46["gjertrud-marie-kvalsvik"]!={'46500065','46500607'}:
    errors.append("Kontrollera dubblerade Gjertrud-kort och vilka som ska hållas isär")
if not {'andrea-haa','andrea-haahjem','kk-ancestry','kristian-john-paul-kendall','rf-ancestry-doris','rf-ancestry-maud'}.issubset(people):
    errors.append("Oklara testprofiler måste bevara separata avläsningar")
for day,page in (('1946-11-22',2),('1990-11-05',13),('1990-11-07',13),('2016-12-07',8)):
    source=json.loads((root/"mormor-forskning/research/utdrag"/f"svino-{day}.json").read_text())
    hits=source['contentFragments']
    if (len(hits)!=1 or day.replace('-','') not in hits[0]['pageid'] or int(hits[0]['pageNumber'])!=page):
        errors.append("Tidningskontroll för Svinø "+day)
tree46=(root/"TRAD-46.md").read_text()
cards=re.findall(r"^\| \[.*?\]\(personer/([^)]+)\.md\) \| ([^|]+) \| ([^|]+) \|",tree46,re.M)
data46=private.split("kusiner46: [")[1].split("  ],")[0]
private46=[json.loads(line.strip().rstrip(",")) for line in data46.splitlines() if line.strip()]
if len(cards)!=19 or len(private46)!=19 or len({c[0] for c in cards})!=19:
    errors.append("Kontrollera elva träffar och åtta jämförelser i träd 46")
for (slug,doris,maud),(label,branch,d,m) in zip(cards,private46):
    def norm(x):
        return None if x=="—" else x.split(" · ")[0]
    if [norm(doris),norm(maud)] != [d,m] or not any([d,m]):
        errors.append("Kontrollera testparet för "+slug)
    if label.split()[0].casefold() not in people[slug].read_text().casefold():
        errors.append("Kontrollera identiteten för "+slug)
    for detail in (doris,maud):
        if detail=="—":
            continue
        total,n,longest=map(float,detail.replace(",",".").split(" · "))
        if not (n.is_integer() and n>=1 and 0<longest<=total<=longest*n+0.1 and (n!=1 or longest==total)):
            errors.append("Kontrollera segment för "+slug)
# Släktskap med en kusin på bara ena sidan får inte markeras för båda.
js=(root/"kronika"/"dna.js").read_text()
paths=private.split("badaSidor: [")[1].split("  ],")[0]
both=[json.loads(line.strip().rstrip(",")) for line in paths.splitlines() if line.strip()]
if both[1][0]!="Rickards fem bröder" or "code:'Half 1C'" in js or "'Half 1C':" in private:
    errors.append("Rickard är släkting och ska inte ingå bland aktiva faderskapsalternativ")
if [row[1:] for row in both] != [
    ["Berntine","Berntine"], ["Bernt","Regine"], [None,"Andreas"],
    [None,"Knut Rasmus"], ["Ane Sevrine",None]
]:
    errors.append("Kontrollera DNA-vägarna till Bernt och Regine")
segments=(root/"DNA-SEGMENT.md").read_text()
for sister in ("Doris", "Maud"):
    if (segments.count(f"| {sister}, Kristin, Lill | 3 | 155725922 | 181691173 | 24,4 |") != 1
        or f"['{sister}, Kristin och Lill', '3 och 6', '24,4 och " not in private):
        errors.append("Kontrollera samma sträcka på kromosom 3 för "+sister)
for doc in ["BADA-SIDOR","REKDAL-REGINE","KVALSVIK-BERNT","TRAD-46","KVALSVIK-1922","KNUT-UGGEDAL","ELIAS-MOLNES","GJERTRUD-KVALSVIK","REGINE-GRENAR","BERNT-GRENAR","BAARDSEN-GRENAR"]:
    for pic in re.findall(r"\]\((mormor-forskning/research/arkiv/[^)]+\.jpg)\)",(root/(doc+".md")).read_text()):
        if f"]({pic})" not in manifest:
            errors.append("Uppslag saknas i arkivförteckningen "+pic)

cousins=study("kusiner.csv")
other=study("sidor.csv")
molnes=study("molnes.csv")
if not (len(cousins)==105 and len(other)==18 and len(molnes)==9):
    errors.append("Kontrollera antalet resultat för kusinerna")
for r in cousins:
    if r['antal']!='10000' or not (0<=int(r['laga_synliga'])<=min(int(r['laga']),int(r['synliga']))<=10000):
        errors.append("Ogiltigt antal familjer i kusiner.csv")
    if abs(float(r['andel_laga'])-int(r['laga'])/10000)>1e-6:
        errors.append("Kontrollera andelen i kusiner.csv")
for model,match,values in [('Giske','Kjell Arne + Line',[1]),('Farfar','Kjell Arne + Line',[0,0]),
                           ('Rekdal','Lill',[5]),('Morfar','Turid',[0]),('Giske','Audun',[1094]),('Farfar','Audun',[15])]:
    actual=[int(r['laga']) for r in cousins if r['modell']==model and r['traff']==match and r['min_segment_cM']=='6']
    if actual!=values:
        errors.append(f"{model}, {match}, kontrollera tolkningen av de låga värdena")
for model,values in [('Signe',[1,6]),('MaritF',[0,1]),('MaritM',[0,0])]:
    actual=[int(r['bada']) for r in other if r['modell']==model and r['golv']=='6' and r['antal']=='10000']
    if actual!=values:
        errors.append("Kontrollera jämförelsen av två syskongrenar "+model)
for model,a,b in [('Karl',192,6550),('Bror',1283,11771),('Kusin',1412,11584)]:
    result=[(int(r["bada"]),int(r["synliga"])) for r in molnes if r['modell']==model and r['golv']=='6' and r['antal']=='20000']
    share=f"{100*a/b:.1f}".replace(".",",")+" %"
    if result!=[(a,b)] or f"{sv_int(a)} av {sv_int(b)}</td><td>{share}" not in js:
        errors.append("Kontrollera Molnes och procent för "+model)
both_rows=study("bada.csv")
cutoffs=study("bada-urval.csv")
theory=study("bada-medel.csv")
if (len(both_rows),len(cutoffs),len(theory))!=(351,15,27):
    errors.append("Saknade simuleringar för Bernt och Regine")
keyed={(r['urval'],r['golv'],r['synlighet'],r['modell']): r for r in both_rows}
if len(keyed)!=len(both_rows):
    errors.append("Dubbla simuleringar för Bernt och Regine")
for row in both_rows:
    masses=[int(row[f'inom{n}']) for n in (20,30,40,50)]
    if not (0<=masses[0]<=masses[1]<=masses[2]<=masses[3]<=int(row['antal'])<=20000):
        errors.append("Fallande antal vid större marginal")
    if sum(int(row[f'omgang{n}_30']) for n in range(10))!=masses[1]:
        errors.append("Summan av de tio omgångarna avviker")
for row in theory:
    if abs(float(row['medel'])/float(row['teori'])-1)>0.06 or int(row['antal'])!=20000:
        errors.append("Kontrollera föräldraled och förväntat medel för "+row['profil'])
for model,allhits,hits,size in [('Karl',22,15,1264),('Bror',1073,736,6626),('Bernhard',8,4,6599)]:
    first=keyed['Huvud','6','Alla',model]
    second=keyed['Huvud','6','Alla avlästa',model]
    test=[(int(r['inom30']),int(r['antal'])) for r in cutoffs if r['modell']==model and r['minst_en_per_profil']=='8']
    if (int(first['inom30'])!=allhits or (int(second['inom30']),int(second['antal']))!=(hits,size)
            or test!=[(hits,size)] or (f'<td>{sv_int(size)}</td><td>{hits}</td>' in js) != (model!='Bernhard')):
        errors.append("Kontrollera huvudresultatet för "+model)
giske=(root/"DNA-GISKE-UGGEDAL.md").read_text()
cg=defaultdict(list)
for label,chrom,lo,hi,cm in re.findall(
        r"^\| (Doris, [^|]+) \| (\d+) \| (\d+) \| (\d+) \| rs\d+ \| rs\d+ \| ([\d,]+) \| \d+ \|$",giske,re.M):
    cg[label].append(interval(chrom,lo,hi,cm))
erik=cg["Doris, Erik"]
if len(erik)!=4 or sum(s[3] for s in erik)!=567 or len(set(erik)&set(names["Ole K Lied"]))!=1:
    errors.append("Kontrollera Eriks segment med Doris och det parvisa överlappet med Ole")
if (cg["Doris, Asbjørg, Bjørn Peter"]!=[(15,20004966,32510488,376)]
    or cg["Doris, Asbjørg, Bjørn Peter, Erik"]!=[(15,20004966,31947951,369)]
    or (15,20004966,31947951,369) not in erik):
    errors.append("Kontrollera trianguleringen för Giske och Uggedal")
if len(set(p for p, _ in images)) != len(images):
    errors.append("En arkivbild har dubbelförts")
if len(re.findall(r"^\| \[",manifest,re.M)) != len(images):
    errors.append("Arkivbild utan giltig kontrollsumma")

print(f"{len(people)} akter, {sum(rows.values())} registerrader, {links} lokala hänvisningar, {len(images)} kontrollsummor, {len(profiles)} visningsnamn. Doris och Maud {counts}.")
for day, keys in by_birth.items():
    if len(keys) > 1:
        print("Samma födelsedag", day, *keys)
# Namn i olika tjänster och trädrutor är inga extra försök.
registry=(root/"LEDKONTROLL-REGISTER.md").read_text()
reviewed=Counter(re.findall(r"^\| \[.*?\]\(personer/([^)]+)\.md\)",registry,re.M))
if len(reviewed)!=185 or set(reviewed.values())!={1} or f"**{len(reviewed)} registerrader**" not in registry:
    errors.append("Kontrollera alias och antal i registret över DNA-spår")
for doc in ["DNA-MATCHNINGAR.md","TRAD-46.md","LEDKONTROLL-46.md","LEDKONTROLL-SVERIGE.md"]:
    mapped=set(re.findall(r"^\| (?:\d+ \| )?\[.*?\]\(personer/([^)]+)\.md\)",(root/doc).read_text(),re.M))
    if mapped-reviewed.keys():
        errors.append(doc+" saknar kontroll av "+", ".join(sorted(mapped-reviewed.keys())))
if not all(re.search(r"\]\(personer/"+slug+r"\.md\) \| Starkt stöd \|",registry) for slug in ("barbara-jensen","peder-engeseth")):
    errors.append("Kontrollera underlaget för Barbara och Peder")
if ("**Hänvisning:** [Kristian John-Paul Kendall](kristian-john-paul-kendall.md)" not in people["kk-ancestry"].read_text()
        or groups46["kristian-john-paul-kendall"]!={"46501086"}):
    errors.append("Samma arbetsidentitet för K. K. och Kristian saknas")
comparison=(root/"RICHARD-KRISTIAN.md").read_text()
for expected in ("Half 1C2R (2, 4)", "2C2R (3, 5)", "3C1R (4, 5)", "3C2R (4, 6)"):
    if expected not in comparison:
        errors.append("Kontrollera avstånd för Kristian "+expected)
if not re.search(r"Bernhard R Baardsen.*Janet R Baardsen.*Lynne A Schappert.*Christine L Lally-Kenda.*K\. K\.",table):
    errors.append("Kontrollera generationsordningen i Ancestry")
# Stäm av samtliga fall och tre olika urval i känslighetskontrollen.
folder=root/"dna-simulering"
with (folder/"led.csv").open() as fp:
    sensitivity=list(csv.DictReader(fp))
scenarios={("Grund",0)} | {(s,n) for s in ["A","K","L","G","T","KLGT"] for n in (-1,1)}
models=["Karl","Bror","Bernhard"]
if len(sensitivity)!=39 or {(r["gren"],int(r["led"]),r["modell"]) for r in sensitivity}!={(g,n,m) for g,n in scenarios for m in models}:
    errors.append("Saknad eller dubblerad jämförelse av generationerna")
text_led=(folder/"LED.md").read_text()
for r in sensitivity:
    n,k,v,h,u,j=[int(r[f]) for f in ["alla","träff","synliga","inom","starka","inom40"]]
    if n!=4000 or not (0<=j<=h<=k<=n and j<=u<=v<=n and h<=v):
        errors.append("Felaktigt urval i led.csv")
    if (sv_int(h)+"/"+sv_int(v)+" ("+f"{100*h/v:.1f}".replace(".",",")+" %)") not in text_led:
        errors.append("Avvikande resultat i LED.md")
with (folder/"led-medel.csv").open() as fp:
    averages=list(csv.DictReader(fp))
if len(averages)!=45 or any(int(r["antal"])!=4000 or abs(float(r["medel"])/float(r["teori"])-1)>.041 for r in averages):
    errors.append("Kontrollera medelvärdena för varje generation")

if errors:
    raise SystemExit("\n".join(sorted(set(errors))))
