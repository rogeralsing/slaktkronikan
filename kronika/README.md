# Mormors släkt

Öppna [startsidan](../index.html) under arbetet. För en fristående kopia, kör `python3 kronika/packa.py` från projektets rot. [Släktkrönikan.html](../Släktkrönikan.html) innehåller också typsnitt, akvareller, fotografier och avbildade handlingar. Arkivlänkarna kräver internet. Filen innehåller privata familjeuppgifter.

## Publicering

[Släktkrönikan](https://rogeralsing.github.io/slaktkronikan/) byggs från `main` i [rogeralsing/slaktkronikan](https://github.com/rogeralsing/slaktkronikan). Hela forskningsarkivet, personakterna och DNA-protokollen är offentliga i Git. Grafens avgränsning gäller bara grafen.

[Konfigurationen för GitHub Pages](../_config.yml) håller det stora källarkivet utanför själva webbbygget. Behåll Jekyll aktiverat så att undantagen läses. Länkar från [släktgrafen](https://rogeralsing.github.io/slaktkronikan/#graf) till personakter och källfiler öppnar dokumenten på GitHub. I den lokala kopian öppnas samma filer från projektmappen.

Kör `python3 kronika/packa.py` efter ändringar och kontrollera resultatet före publicering. Det äldre skriptet `kronika/github_pages.py` avser en begränsad utgåva och används inte för denna publicering.

## Länkar i krönikan

| Adress efter filnamnet | Innehåll |
| --- | --- |
| `#start` | Omslag med fyra läsvägar i familjeexemplaret |
| `#graf` | Släktgraf med sökning, fjädrar och källor |
| `#graf/maj` | Börja vid Maj-Britt. Även personaktens ID fungerar. |
| `#attlingar` | Bernt Olaus Baardsens efterkommande, med de åtta barnen med Regine och den möjliga grenen genom Laura |
| `#attlingar/dna` | [Norska DNA-träffar](../NORSKA-DNA.md) för Doris och Maud. Sök och spara det filtrerade urvalet som CSV. |
| `#attlingar/dna/okopplade` | Arbetslista över profiler utan väg i grenöversikten. |
| `#attlingar/dna/thrulines` | Ancestrys förslag per ana i de norska grenarna. |
| `#attlingar/dna/teorier` | Theory of Family Relativity i de norska spåren, med avvisade förslag markerade. |
| `#attlingar/bernhard` | Bernhards efterkommande. Välj ett namn i trädet eller sök efter en startperson. |
| `#slakttrad` | Maj-Britts antavla från vänster till höger. Båda föräldragrenarna visas samtidigt. |
| `#slakttrad/astrid` | Astrid Karlssons antavla. Öppna en gren för att se föräldrarna. Streckade linjer markerar osäker härstamning. |
| `#slakttrad/johan` | [Johan Emil Westmans anor](../WESTMAN-ANOR.md) med kyrkboksbilder per person. Streckade linjer visar vilka grenar som beror på ett osäkert led. |
| `#slakttrad/aldre` | [Carl Evald Janssons anor](../CARL-EVALD-ANOR.md) med bedömningar och länkar till uppslagen. |
| `#slakttrad/karl` | Äldre direktlänk som nu öppnar samma träd |
| `#slakttrad/norge` | Ytterligare en generation på båda sidor av trädet. |
| `#dna` | DNA-spåren, prövning av möjliga fäder, triangulering och källor |
| `#dna/grenar` | Jämför kandidater och öppna släktvägarna via Bernt, Regine och Barbaras gren. En bock visar en möjlig väg. |
| `#biografier` | Personregister med sökning på namn och plats |
| `#person/maj` | Maj-Britts biografi, familjekrets, bilder och källor |
| `#1890` | Den äldre årskrönikan |
| `?las=fem#1891` | Det tidigare urvalet av år för fem personer |

## Släktgrafen

Öppna [Släktgraf.html](../Släktgraf.html) direkt eller välj **Släktgraf** i familjeexemplaret. Dra en person för att se hur grenen rör sig. Dra i bakgrunden för att flytta hela grafen. Zooma med hjul, två fingrar eller knapparna. Välj ett sökresultat och sedan **1 steg** eller **2 steg** för att följa förbindelserna. **Alla** återställer överblicken. Tangenterna +, −, 0, mellanslag och pilar fungerar när grafen har fokus.

Personerna hämtas från [personregistret](../PERSONER.md), krönikans egna familjer och avsnitt i [angranskningen](../ANGRANSKNING.md). Maj-Britts gren slutar med Doris, Maud och Anita. Nästa generation och släktspåren på forskarens fäderne ingår inte. Avgränsningen görs innan grafen sparas. Grafen läser ingen GEDCOM. Själva grafen med porträtt och personkort fungerar även i en flyttad kopia.

Kör `node kronika/bygg-graf.js` för att uppdatera [graf-data.js](graf-data.js) när underlaget ändras. Kör `python3 kronika/packa.py` för att uppdatera både grafdata och de två fristående HTML-filerna. Packningen använder Node.js utan tilläggspaket. Kontrollera avgränsningen, källorna och båda filerna med `node kontrollera-graf.js`.

- [graf-id.tsv](graf-id.tsv) kompletterar [kusin-id.tsv](kusin-id.tsv). Nycklarna knyter en personakt till samma person i krönikan. Personer som bara finns i krönikan har prefixet `bok-` följt av krönikans nyckel.
- [graf-anor.tsv](graf-anor.tsv) knyter varje granskad rubrik till en person och anger barn med källstatus. Nya rubriker syns utan föräldralänkar tills de har granskats.
- [KUSINLED.tsv](../KUSINLED.tsv) anger relationer per förälder och vigsel. [graf-familj.tsv](graf-familj.tsv), [graf-hareid.tsv](graf-hareid.tsv) och [graf-molnes.tsv](graf-molnes.tsv) kompletterar med relationer, status och källfil. Dessa underlag har företräde framför uppgifterna i ättlingavyn. Följ källan för att bedöma vad ett enskilt belägg innebär.
- **Aktlänkar** visar övriga hänvisningar mellan akter, även till namnar. De är avstängda från början. En DNA-linje kan avse ett testpar eller en gemensam matchning. Antal steg i grafen är därför inget mått på antal generationer.

## Ändra innehåll

- För Johan Emils och Carl Evalds anor hämtar [bygg-graf.js](bygg-graf.js) bedömningen och boklänkarna från de två första styckena under **Källkontroll** i personakten. Ange relation och källstatus i [graf-familj.tsv](graf-familj.tsv).
- [attlingar-data.js](attlingar-data.js) samlar familjerna i ättlingavyn. Varje familj skrivs som `[far, mor, barn]`. Lämna en okänd förälders plats som `null`. Under Ättlingar kan man följa länkarna vid startpersonen en generation uppåt. Markera osäkra länkar, adoptioner och familjeuppgifter på respektive barn. [attlingar.js](attlingar.js) visar grenarna från valfri startperson.
- [attlingar-dna.js](attlingar-dna.js) kopplar DNA-uppgifter till personnycklar i krönikan. Välj **DNA i trädet** för att se de markerade personerna i den aktuella grenen. Varje DNA-knapp visar avlästa värden per testpar, kända kromosomintervall och referensintervall för släktskap. Triangulerade delsegment visas separat. Bengt Arne Myrstad har en etikett i Johansson-trädet utan angivet testpar.
- Öppna en GEDCOM-fil i UTF-8 från MyHeritage med **Öppna GEDCOM**. [Läsaren](attlingar-gedcom.js) visar filens släktträd i webbläsaren tills sidan laddas om. Krönikans egna uppgifter ligger kvar i en separat vy.
- [dna.js](dna.js) och [dna.css](dna.css) bygger DNA-kapitlet. [dna-privat.js](dna-privat.js) innehåller personnamn, totalsiffror och familjens segmentjämförelser. Filen ingår på webbplatsen och i den packade krönikan. Kontrollera alla fyra farshypoteser, de tre diagramlägena och källorna i båda upplagorna.

- De separata berättelserna finns i [liv-sverige.js](liv-sverige.js), [liv-norge.js](liv-norge.js) och [liv-jansson.js](liv-jansson.js). Varje händelse har sex fält i ordning. Ange år, datum och plats, rubrik, brödtext, källkoder åtskilda med mellanslag och bildnyckel. Använd en tom sträng som sista fält om det saknas en lämplig bild.
- [slakt.js](slakt.js) innehåller personlistan och relationerna. I `relate(a, b, roleB, roleA, uncertain)` beskriver det första rollnamnet vem b är för a. Sista argumentet markerar en osäker uppgift. Anhöriga utan egen levnadsberättelse har en kort notis i `notices` eller i årskrönikans personregister.
- [familj.js](familj.js) innehåller sidvisning och navigering. Anträdet i `ancestry` anger uttryckligen vilka föräldralänkar som hör till respektive vy. Familjekretsen innehåller också andra relationer, bland annat makar och personer som nämns i handlingarna. En relation i kretsen skapar ingen gren i anträdet.
- [album.js](album.js) har bildtexter, bildkällor och gallerier. För varje nyckel i `painted` finns ett fotografi i `portratt` och en akvarell i `bilder`. Bildvisaren öppnar fotografiet först och låter läsaren växla mellan det och målningen. Bernts porträtt följer familjens identifiering av mannen bredvid Regine 1912. Nyckeln `bernt` avser familjens kolorerade förlaga och `bernt-regine` det svartvita ateljéfotot. Den oidentifierade kvinnan från 1913 används inte som porträtt av Berntine.
- [kallor.js](kallor.js) används av både biografier och årskrönika. En hänvisning som börjar med `@` öppnar en lokal bild. En källa med värdet `null` visas som en uppgift utan extern länk.
- [familj.css](familj.css) styr omslaget och de nya vyerna. [stil.css](stil.css) innehåller gemensamma typsnitt, sidans papper, bildvisaren och årskrönikans layout. [AKVARELLER.md](AKVARELLER.md) beskriver illustrationerna.

## Kontroll efter ändringar

Öppna både startsidan och den packade filen. Kontrollera de fyra läsvägarna, grenarnas betydelse och att bakåtknappen återställer familjekretsen. Öppna en bild och en källa inuti en biografi. Kontrollera också en äldre årslänk och granska namn och linjer på en smal skärm.
