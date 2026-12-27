# Så gjordes jämförelserna för Bjørg

[Resultat och begränsningar](../BJORG-SIMULERING.md). Körningen gäller syntetiska släkttavlor och autosomalt DNA. Inga användarfiler med genotyper ingår.

## Underlag

- [Ped-sim 1.4.7](https://github.com/williamslab/ped-sim/tree/44d0c7abf6206479d5d6df926ecca086a8bbee32), [Caballero m.fl. 2019](https://journals.plos.org/plosgenetics/article?id=10.1371/journal.pgen.1007979).
- [Bhérer m.fl. 2017](https://doi.org/10.1038/ncomms14994). Filen [Refined_genetic_map_b37.tar.gz](https://github.com/cbherer/Bherer_etal_SexualDimorphismRecombination/blob/master/Refined_genetic_map_b37.tar.gz) används för kromosomerna 1–22. Två kartor, en per föräldrakön. De läses enligt [instruktionen för Ped-sim](https://github.com/williamslab/ped-sim#map-file).
- [Campbell m.fl. 2015](https://doi.org/10.1038/ncomms7260). Parametrarna i `interfere/nu_p_campbell.tsv` aktiverar modellering av hur överkorsningar påverkar varandra.
- Släktleden i [batch.def](batch.def) och [hel.def](hel.def) kan följas för varje generation i [den första](trial-everyone.fam) och [den andra kontrollfilen](familj-everyone.fam). I dessa tabeller anger kolumnerna familj, person, far, mor, kön och om personen ingår i jämförelsen. De simulerade personkoderna gäller enbart exemplen.
- [Resultat för en väg](resultat.csv). Par43 betyder två gemensamma anor fyra födslar från systern och tre från Bjørgs motsvarighet. Halv54 betyder en enda gemensam ana fem respektive fyra led bort. I Karl är det en ana fyra och tre led bort. I Bror är det en ana tre led bort på båda sidor.
- [Resultat för tre matchningar](familjer.csv). B står för Bjørg, K för Kristin, A för Barbara på Ancestry. Kolumnen BKA_30 anger hur många simulerade familjer som klarade alla sex jämförelser med 30 procents marginal. BKA_ej7 tar bort kromosom 7 bara i Bjørg-jämförelsen. min_cM gäller det simulerade materialet i den här filen. Gränserna gäller inte vid beräkningen av målvärdena från korten.

## Omkörning

Använd en ny arbetskatalog utanför underlaget. Python 3.10 eller senare, en C++17-kompilator, Boost och zlib behövs för samma körsätt. Här användes macOS arm64, Apple clang, Boost 1.92 och Python 3.14. Tillfälliga segmentfiler kan ta drygt 1 GB. Kör utan Pythons optimeringsflagga eftersom kontrollerna använder assert.

```sh
git clone https://github.com/williamslab/ped-sim.git src
git -C src checkout --detach 44d0c7abf6206479d5d6df926ecca086a8bbee32
curl -fLsS https://raw.githubusercontent.com/cbherer/Bherer_etal_SexualDimorphismRecombination/master/Refined_genetic_map_b37.tar.gz -o maps.tar.gz
```

Vid länkningen på Mac saknade kompilatorn en instans av funktionen som skriver person-ID. Följande rad lades till en gång i slutet av den tillfälliga källkopian. Beräkningarna i simulatorn är oförändrade. Anpassa sökvägen till Boost och ange sökvägen till [kor.py](kor.py).

```sh
printf '\n%s\n' 'template bool printSampleId<FILE *>(FILE *, SimDetails &, int, int, int, int, bool, FileOrGZ<FILE *> *);' >> src/bpvcffam.cc
make -C src -j 3 CPPFLAGS='-std=c++17 -I/opt/homebrew/include -O3 -Wall'
python3 -B /sökväg/till/dna-simulering/kor.py nya-resultat
```

Skriptet verifierar kartans och parametrarnas kontrollsummor samt bygger kartan i en temporär katalog. Det kör fem omgångar à 2 000 familjer för varje modell, med frön 452891–452895 i första studien och 51517–51521 i andra. Kontrollträden bygger på första fröet och räknas inte som extra försök. Slumpsekvenser kan skilja mellan plattformar.

[en_vag.py](en_vag.py) slår ihop överlappande intervall separat på varje kromosom. Längderna kommer från simulatorns könsgenomsnittliga genetiska karta. [tre_grenar.py](tre_grenar.py) behåller de sex parvärdena för varje familj. Båda programmen inkluderar familjer utan gemensamma segment. Kontrollerna jämför bland annat föräldraskap, antal led, antal släktvägar och medelvärden mot teoretiska förväntningar. Råfilerna med simulerade segment behövs inte efter beräkningen.
