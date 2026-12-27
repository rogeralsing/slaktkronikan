"""Kör python3 kronika/packa.py för att göra en fristående kopia efter ändringar."""

from base64 import b64encode
from pathlib import Path
import csv
import json
import re
import subprocess

folder = Path(__file__).resolve().parent
root = folder.parent
subprocess.run(["node", str(folder / "bygg-graf.js")], check=True)
html = (root / "index.html").read_text(encoding="utf-8")
styles = re.findall(r'  <link rel="stylesheet" href="([^"]+)">\n', html)
css = "\n".join((root / name).read_text(encoding="utf-8") for name in styles)
html = re.sub(r'  <link rel="stylesheet" href="[^"]+">\n', '', html)


def inline(path):
    kind = {".ttf": "font/ttf", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png"}[path.suffix]
    return "data:" + kind + ";base64," + b64encode(path.read_bytes()).decode("ascii")


css = re.sub(r"url\(((?:bilder|typsnitt)/[^)]+)\)",
             lambda m: "url(" + inline(folder / m[1]) + ")", css)
html = html.replace("</head>", "<style>" + css + "</style>\n</head>")
html = html.replace("kronika/bilder/ek.webp", inline(folder / "bilder/ek.webp"))
html = re.sub(r'  <link rel="preload".*?\n', '', html)
files = re.findall(r'<script defer src="([^"]+)"></script>', html)
html = re.sub(r'  <script defer .*?</script>\n', '', html)
art = {p.stem: inline(p) for p in sorted((folder / "bilder").glob("*.webp"))
       if p.stem not in ("ek", "minnen", "ting")}
code = "const embeddedPictures = " + json.dumps(art) + ";\n"
photos = {p.stem: inline(p) for p in sorted((folder / "portratt").glob("*.jpg"))}
code += "const embeddedPhotos = " + json.dumps(photos) + ";\n"
tree_photos = {p.name: inline(p) for p in sorted((folder / "attlingar-portratt").iterdir())
               if p.suffix in (".jpg", ".png")}
code += "const embeddedTreePhotos = " + json.dumps(tree_photos) + ";\n"


# Koppla arkivkällorna till den fristående utgåvan vid packning. En rad per förälder
# gör att en uppgift om modern inte automatiskt omfattar fadern.
def cousin_sources():
    with (folder / "kusin-id.tsv").open(encoding="utf-8", newline="") as stream:
        ids = {row["person_id"]: row["vy_id"] for row in csv.DictReader(stream, delimiter="\t")}
    sources = {}
    with (root / "KUSINLED.tsv").open(encoding="utf-8", newline="") as stream:
        for row in csv.DictReader(stream, delimiter="\t"):
            parent = ids.get(row["person_id"])
            child = ids.get(row["till_id"])
            if row["relation"] == "förälder" and parent and child:
                sources.setdefault(child, {})[parent] = [row["status"], row["källa"]]
    return sources


code += "const embeddedCousinSources = " + json.dumps(cousin_sources()).replace("<", "\\u003c") + ";\n"
code += "\n".join((root / path).read_text(encoding="utf-8") for path in files)
licenses = "\n".join(p.read_text(encoding="utf-8") for p in sorted((folder / "typsnitt").glob("*-OFL.txt")))
html = html.replace("</body>", "<script>\n" + code + "\n</script>\n<!--\n" + licenses + "\n-->\n</body>")
(root / "Släktkrönikan.html").write_text(html, encoding="utf-8")

# En mindre ingång direkt till personerna, utan årskrönika eller filläsare.
graph_art = {k: v for k, v in art.items() if k.startswith("portratt-")}
graph_photos = {k: v for k, v in tree_photos.items() if k.endswith(".jpg")}
graph_code = "\n".join((folder / f"{name}.js").read_text(encoding="utf-8")
                       for name in ("graf-data", "graf-fysik", "graf"))
graph = f"""<!doctype html>
<html lang="sv">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Släktgraf · Släktkrönikan</title>
  <style>{css}</style>
</head>
<body>
  <div id="book">
    <div class="mast">
      <a class="wordmark" href="index.html"><img src="{inline(folder / 'bilder/ek.webp')}" alt="">Släktkrönikan</a>
      <a class="quiet" href="index.html">Öppna krönikan</a>
    </div>
    <div role="main" id="leaf"><noscript>Slå på JavaScript för att se släktgrafen.</noscript></div>
  </div>
  <script>
  const embeddedPictures = {json.dumps(graph_art)};
  const embeddedTreePhotos = {json.dumps(graph_photos)};
  {graph_code}
  const leaf=document.getElementById('leaf');
  leaf.innerHTML=grafPage();
  setupGraf(leaf,location.hash.slice(1));
  </script>
  <!--{licenses}-->
</body>
</html>"""
(root / "Släktgraf.html").write_text(graph, encoding="utf-8")
