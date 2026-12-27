"""Kontrollera KUSINLED.tsv och visa de dokumenterade barnen i en gren."""
import csv
from collections import Counter, defaultdict
from pathlib import Path
import argparse
import hashlib
import json
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
STATUSES = ("belagd", "hushåll", "sannolik", "omstridd", "öppen")


def read_register():
    with (ROOT / "KUSINLED.tsv").open(encoding="utf-8", newline="") as src:
        reader = csv.reader(src, delimiter="\t")
        assert next(reader) == ["person_id", "relation", "till_id", "status", "källa", "bedömning"]
        return list(reader)


def validate(rows):
    names, seen = {}, set()
    children = defaultdict(list)
    parents = defaultdict(set)
    for i, (a, kind, b, status, source, report) in enumerate(rows, 2):
        assert a != b and kind in ("förälder", "gift") and status in STATUSES, i
        key = (kind, a, b) if kind == "förälder" else (kind, *sorted((a,b)))
        assert key not in seen, (i, key)
        seen.add(key)
        for tag in (a, b):
            if tag not in names:
                act = (ROOT / "personer" / (tag + ".md")).read_text()
                assert "**Person-ID:** " + chr(96) + tag + chr(96) in act, (i, tag)
                names[tag] = act.splitlines()[0].removeprefix("# ")
        assert (ROOT / report).is_file(), (i, report)
        url = urlparse(source)
        if url.scheme:
            assert url.scheme == "https" and url.netloc and url.path, (i, source)
        else:
            assert source and (ROOT / url.path).is_file(), (i, source)
        if kind == "förälder":
            children[a].append((b, status, source))
            if status == "belagd":
                parents[b].add(a)
                assert len(parents[b]) <= 2, (i, b)
    # Besök varje individ för att upptäcka en sluten föräldrakedja även i öppna grenar.
    done = set()
    def visit(tag, path):
        if tag in done:
            return
        assert tag not in path, path + [tag]
        for kid, _, _ in children[tag]:
            visit(kid, path + [tag])
        done.add(tag)
    for tag in names:
        visit(tag, [])
    return names, children


def verify_files():
    files = 0
    for folder in ("peter-kusiner", "harald-kusiner", "nils-lid", "artur-lid",
                   "karoline-barnbarn", "harald-barn", "walborg-barn"):
        path = ROOT / "mormor-forskning/research/utdrag" / folder
        for line in (path / "kallor.tsv").read_text().splitlines():
            if line == "fil\tsha256\tkälla":
                continue
            file, checksum, url = line.split("\t")
            assert url.startswith("https://")
            assert hashlib.sha256((path / file).read_bytes()).hexdigest() == checksum, file
            files += 1
    path = ROOT / "mormor-forskning/research/utdrag/baardsnes-dop"
    for file, entry in json.loads((path / "kallor.json").read_text()).items():
        assert hashlib.sha256((path / file).read_bytes()).hexdigest() == entry["sha256"], file
        files += 1
    path = ROOT / "mormor-forskning/research/utdrag/olsen-spar"
    for line in (path / "SHA256SUMS").read_text().splitlines():
        checksum, file = line.split(maxsplit=1)
        assert hashlib.sha256((path / file).read_bytes()).hexdigest() == checksum, file
        files += 1
    return files


def common_paths(rows, first, second, include_uncertain=False):
    """Hitta varje gemensam ana där två separata vägar möts första gången."""
    parents = defaultdict(list)
    for a, kind, b, status, source, report in rows:
        if kind == "förälder" and (include_uncertain or status == "belagd"):
            parents[b].append((a, status, source))

    def paths(person):
        found = defaultdict(list)
        def walk(tag, path):
            found[tag].append(path)
            for step in parents[tag]:
                walk(step[0], path + (step,))
        walk(person, ((person, None, None),))
        return found

    left, right = paths(first), paths(second)
    # Högre anor längs samma väg är inga nya träffar. Behåll andra grenar
    # som når samma ana utan att gå genom en redan gemensam släkting.
    for ancestor in sorted(left.keys() & right.keys()):
        for a in left[ancestor]:
            for b in right[ancestor]:
                if {step[0] for step in a[:-1]}.isdisjoint(step[0] for step in b[:-1]):
                    yield ancestor, a, b


def show_common(names, rows, first, second, include_uncertain):
    found = False
    for ancestor, left, right in common_paths(rows, first, second, include_uncertain):
        found = True
        safe = all(step[1] == "belagd" for step in left[1:] + right[1:])
        title = "Gemensam ana" if safe else "Möjlig förbindelse med osäkra led"
        print(f"{title} · {names[ancestor]}")
        for path in (left, right):
            print(f"  {names[path[0][0]]} · {len(path) - 1} led")
            for depth, (parent, status, source) in enumerate(path[1:], 1):
                print(f"    {depth}. {names[parent]} [{status}] {source}")
    if not found:
        print("Ingen gemensam ana hittades i urvalet. Andra förbindelser kan finnas.")


def check_branches(rows, names, children):
    """Kontrollera att samma namn, en vigsel eller ett öppet led inte ger en falsk förbindelse."""
    root = "bertine-baardsen"
    def roots(tag, include_uncertain=False):
        return {ancestor for ancestor, left, right in common_paths(rows, root, tag, include_uncertain)}

    assert roots("harald-overland-olsen") == {"bard-knutsen-skorgen", "berthe-olsdatter"}
    for tag in ("inger-margrethe-bjornoy", "karin-carlsen-alesund", "vigdis-bjornoy", "rafael-bjornoy-grenen"):
        assert not roots(tag)
        assert roots(tag, True) == {"bard-knutsen-skorgen", "berthe-olsdatter"}
    assert not roots("oddmund-steinar-bjornoy", True)
    assert not roots("raymond-carlsen", True)
    assert not children["marie-rypdal-olsen"]
    assert {(kid, status) for kid, status, _ in children["inger-margrethe-bjornoy"]} == {("vigdis-bjornoy", "belagd")}
    assert roots("anna-emilie-rekdal") == {"bard-knutsen-skorgen"}
    assert not roots("audun-kvalsvik")
    assert roots("audun-kvalsvik", True) == {"jp-paulsen-tronstad", "nille-o-arnesdatter-molnes"}
    assert not list(common_paths(rows, "severin-johan-kvalsvik", "mina-antonia-kvalsund", True))
    for older, younger in (("osvald-kvalsvik-1922", "osvald-sigmund-kvalsvik"),
                           ("astrid-baardsnes-1908", "astrid-baardsnes-eiken")):
        assert len(list(common_paths(rows, older, younger))) == 2

    # Den här räkningen avser just de utredda familjerna. En enda känd
    # gemensam ana räcker i allmänhet inte för att avgöra halvsläktskap.
    cousins = {}
    for person in names:
        if person in (root, "son-knut-hansine-valderhaug-1888"):
            continue
        ancestors = {a for a, l, r in common_paths(rows, root, person) if len(l) == len(r) == 3}
        if ancestors:
            cousins[person] = ancestors
    half = {tag for tag, _, _ in children["ane-sevrine-rekdal"]}
    assert {tag for tag, anor in cousins.items() if len(anor) == 1} == half
    assert Counter(map(len, cousins.values())) == {1: 7, 2: 19}, "Kontrollera antalet kusiner i översikten"
    # Om samma barn dyker upp i två grenar räknas det bara en gång per status.
    by_status = defaultdict(set)
    for cousin in cousins:
        for tag, status, _ in children[cousin]:
            by_status[status].add(tag)
    assert len(by_status["belagd"]) == 44, "Uppdatera barnantalet i KUSINER-ARKIV.md"
    assert by_status["sannolik"] - by_status["belagd"] == {
        "trygve-andreas-kvalsvik", "johannes-paulus-giske", "inger-margrethe-bjornoy", "karin-carlsen-alesund"
    }
    assert by_status["öppen"] == {"knut-ingolf-giske"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("id", nargs="?", help="Person-ID i registret")
    parser.add_argument("andra", nargs="?", help="Ytterligare ett person-ID för att hitta gemensamma anor")
    parser.add_argument("--alla", action="store_true", help="Visa även hushåll, sannolika, omstridda och öppna led")
    args = parser.parse_args()
    rows = read_register()
    names, children = validate(rows)
    files = verify_files()
    if args.id is None:
        check_branches(rows, names, children)
        print(f"{len(names)} personer, {len(rows)} relationer, {files} källfiler kontrollerade mot sparade kontrollsummor")
        print("19 namngivna kusiner och 7 halvkusiner. 44 belagda barn, 4 sannolika och 1 öppet led.")
        print(dict(Counter(row[3] for row in rows)))
        return
    if args.id not in names or (args.andra is not None and args.andra not in names):
        parser.error("Person-ID saknas i det avgränsade registret")
    if args.andra:
        show_common(names, rows, args.id, args.andra, args.alla)
        return
    print(names[args.id])
    def show(tag, depth):
        for kid, status, source in children[tag]:
            if args.alla or status == "belagd":
                print("  " * depth + f"{names[kid]} [{status}] {source}")
                show(kid, depth + 1)
    show(args.id, 1)


if __name__ == "__main__":
    main()
