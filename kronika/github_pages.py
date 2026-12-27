"""Bygg den publika kopian lokalt. Granska ändringarna i Git innan publicering."""

from pathlib import Path
import re
import shutil


root = Path(__file__).resolve().parent.parent
dest = root / "sites/rogeralsing/slaktkronikan"

# Behåll resonemanget om släktleden utan att peka ut vilka som DNA-testats.
public_text = {
    "familj.js": [
        ("Två av Maj-Britts tre döttrar delar 135 respektive 175 cM DNA med ett barnbarn till Bernhard Baardsen.",
         "DNA-träffar knyter Maj-Britts familj till Bernhard Baardsens släktgren."),
    ],
    "kronika.js": [
        ("Två av vår mormor Maj-Britts tre döttrar delar 135 respektive 175 cM med ett barnbarn till Berntines bror Bernhard.",
         "DNA-träffar knyter vår familj till den gren som går genom Berntines bror Bernhard."),
    ],
    "liv-sverige.js": [
        ("Maj-Britt blev själv mamma till tre döttrar, Doris, Maud och Anita, och så småningom vår mormor.",
         "Maj-Britt blev själv mamma till tre döttrar och så småningom vår mormor."),
        ("Doris och Maud delar DNA med ett barnbarn till Bernhard Baardsen från Ålesund.",
         "DNA-träffar knyter hennes familj till Bernhard Baardsens släktgren i Ålesund."),
        ("DNA från två av Maj-Britts tre döttrar pekar mot Karls släkt på mödernet",
         "Familjens DNA-träffar pekar mot Karls släkt på mödernet"),
    ],
    "handelser.js": [
        ("Två av Maj-Britts tre döttrar delar DNA med ett barnbarn till Bernhard, Berntines bror.",
         "DNA-träffar knyter Maj-Britts familj till den släktgren som går genom Bernhard, Berntines bror."),
        ("Två av Maj-Britts tre döttrar matchar en dotterdotter till Berntines bror Bernhard. "
         "Den ena delar 135 cM med henne och den andra 175 cM. De är systrar, så jämförelserna är inte oberoende.",
         "Träffarna pekar mot Berntines bror Bernhard och hans gren av familjen. "
         "De som har testat sig på vår sida är nära släkt, så jämförelserna är inte oberoende."),
        ("Om Karl Evald var mormors far skulle mormor och Bernhards dotterdotter vara sysslingar. "
         "Om en av Bernhards helbröder var far skulle i stället mormors döttrar vara hennes sysslingar. "
         "Båda alternativen passar DNA-värdena.",
         "Om Karl Evald var mormors far var hon syssling till Bernhards barnbarn. "
         "Om en av Bernhards helbröder var hennes far var hon i stället kusin till Bernhards barn. "
         "Mängden delat DNA passar med båda alternativen."),
    ],
}

html = (root / "index.html").read_text(encoding="utf-8")
html = html.replace('  <script defer src="kronika/dna-privat.js"></script>\n', '')
html = re.sub(r'  <(?:script|link) [^\n]*"kronika/(?:attlingar|graf|dna-grenar|norska)[^\n]*\n', '', html)
if "kronika/graf" in html or any((dest / "kronika").glob("graf*")):
    raise ValueError("Den privata släktgrafen får inte ingå i den offentliga kopian.")
if "dna-privat" in html or (dest / "kronika/dna-privat.js").exists():
    raise ValueError("Den privata DNA-filen får inte ingå i den offentliga kopian.")
pages = {"index.html": html, ".nojekyll": ""}
for name in re.findall(r'(?:src|href)="(kronika/[^"]+\.(?:css|js))"', html):
    source = root / name
    content = source.read_text(encoding="utf-8")
    for private, public in public_text.get(source.name, []):
        if content.count(private) != 1:
            raise ValueError(f"Granska den ändrade DNA-texten i {name} före export.")
        content = content.replace(private, public)
    pages[name] = content

for name, content in pages.items():
    if re.search(r"\d\s*cM\b|\b(?:Barbara|Bjørg|Doris|Maud|Kristin Wiig|Kjell Arne|Line Giske|Winnie|Ole K. Lied|Dragnes|Turid|Kathrin|Stenersen|Linn-Anett|Karianne|Audun|Leikanger|Pettersson, 33|Thomas Jansson|Ulf Mattsson|Britt-Marie Berling|Christer Pettersson)\b", content):
        raise ValueError(f"DNA-värde i {name}. Granska texten före export.")

for name, content in pages.items():
    output = dest / name
    output.parent.mkdir(exist_ok=True, parents=True)
    output.write_text(content, encoding="utf-8")

for pattern in ("bilder/*.webp", "portratt/*.jpg", "typsnitt/*.ttf", "typsnitt/*-OFL.txt"):
    for source in (root / "kronika").glob(pattern):
        output = dest / source.relative_to(root)
        output.parent.mkdir(exist_ok=True, parents=True)
        shutil.copyfile(source, output)
