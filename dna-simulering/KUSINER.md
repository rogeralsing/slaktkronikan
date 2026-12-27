# Hur ofta blir kusinträffarna så små?

[Källkontroll av de antagna släktavstånden](../LEDKONTROLL.md). Modellerna förutsätter att rätt testperson och varje mellanled har identifierats. De verifierar inte träden.

Privat analys. [Släktvägar och observerade värden](../UTREDNING.md#kusinhypotesen-gren-för-gren) · [Kusinerna på Rekdal](../BAARDSEN-GRENAR.md) · [Alla 105 resultat](kusiner.csv)

[Pröva först om båda sidor kan förklaras](../BADA-SIDOR.md). För en kusin i Kvalsvik avser jämförelsen nedan endast Audun. Att en man passar i en sådan jämförelse visar inget om kopplingen till Bernt.

**För Johan Peder klarade en enda av 10 000 familjer båda Giske-gränserna samtidigt.** Det gäller vid alla tre segmentgolven. Vid 6 cM hade den familjen 42,56 och 80,80 cM med Kjell Arne samt 7,84 och 24,01 med Line. Med krav på minst 8 cM för varje synlig träff föll den bort med bara 0,16 cM. En separat summering av de fyra testparen i råfilerna bekräftade detta för familj 768 i andra omgången.

Tabellen använder **6 cM som minsta segment**. Varje kvot gäller simulerade familjer där medelvärdet för systrarna blev högst det avlästa. För Giske måste båda medelvärdena klara var sin gräns i samma familj. För Audun räknas bara Maud. Sista kolumnen tar med familjer där alla berörda par hade minst 8 cM var efter filtreringen.

| Antagen far till Maj-Britt | Jämförelse | Av alla | Av synliga |
|---|---|---:|---:|
| Karl Evald | Båda Giske | 7 873/10 000 | 2 135/3 491 |
| En annan bror till Berntine än Bernhard | Båda Giske | 3 892/10 000 | 1 882/6 970 |
| Johan Peder | Båda Giske | 1/10 000 | 0/9 995 |
| Karl Herman eller Hans Gustav, var för sig | Båda Giske | 0/10 000 | 0/9 995 |
| Anders eller Hans Rekdal | Lill | 5/10 000 | 5/10 000 |
| Ole Joakim | Audun | 15/10 000 | 15/10 000 |
| Helbror till Ole Joakim | Audun | 1 094/10 000 | 1 094/10 000 |
| Carl Martin | Winnie | 0/10 000 | 0/10 000 |
| Helbror till Carl Martin | Winnie | 0/10 000 | 0/9 999 |
| Severin Johan | Turid | 0/10 000 | 0/10 000 |
| Helbror till Severin Johan | Turid | 26/10 000 | 26/9 999 |

**Skillnaden är störst inom den egna kusingrenen.** Om Johan Peder var far skulle systrarna vara sysslingar med både Kjell Arne och Line. Enbart Kjell Arnes gräns klarades i 272 av 10 000 familjer. För Line var det 11. En helbror till Ole Joakim ger ett mindre ovanligt resultat mot Audun, där vi också har färre mätningar. Som kontroll av släktavstånd har en helbror till Severin Johan simulerats även om [den kände brodern avled 1921](../KUSINLED-KONTROLL.md).

Andelarna är **ensidiga**. En hög andel betyder att den verkliga träffen ofta är större än de simulerade. Med Karl Evald som far blev exempelvis 99,3 procent av de synliga Audun-träffarna högst 108,4 cM. Det observerade värdet är då ovanligt högt. En andel ger ingen sannolikhet för att mannen var far. Noll utfall i 10 000 försök kan bero på slumpen. Träden, mätmetoden, andra möjliga anor och urvalet av vilka tester vi känner till begränsar jämförelsen.

## Beräkning och kontroller

- [Avläsningarna](../UTREDNING.md#dna-listorna-i-myheritage-den-26-december-2026) ger gränserna Kjell Arne 82,50, Line 38,10, Turid 55,75, Lill 48,95, Kristin 72,55 och Audun 108,40 cM. [Ancestry](../ANCESTRY-PER-ANA.md) ger Winnie 19,50 och Barbara 155,00. Segmentgolven 0, 6 och 8 cM gäller enbart simulerade värden. Kravet på minst 8 cM totalt är ett urval för känslighetsanalys. Det återskapar inte tjänsternas algoritmer.
- [Kontrollträdet](kusiner-everyone.fam) ger två helsystrar i varje modell. Programmet följer föräldrarna till de närmaste gemensamma anorna och kontrollerar avstånd, kön och analysgrupper. Vid en gemensam ana med avstånden a och b är det förväntade bidraget i dessa enkla släktträd 3 346,29889 × 2^(1−a−b) cM. Till exempel ger en halvkusin 418,29 och en syssling 209,14 cM. Utan segmentgolv avvek inget av de kontrollerade medelvärdena mer än 1,5 procent från teorin.
- Samma simulerade familjer används för likadana föräldravägar. I modellen Farfar byter vi plats på Giske-gränserna för att pröva Hans Gustav. Audun och Winnie använder vägen genom en son, Turid genom en dotter. Testpersonens eget kön ändrar inte den autosomala överföringen från föräldrarna. Upprepade jämförelser ska inte räknas som oberoende försök.
- I [CSV-filen](kusiner.csv) anges andelar mellan 0 och 1. De två gräns- och medelkolumnerna följer personernas ordning i varje rad. Medelvärden beräknas över samtliga familjer, även de utan IBD-segment. Teorikolumnerna gäller alltid utan segmentgolv.

## Omkörning

För befintliga filer, kör från projektets rot med Python 3.10 eller senare. Utelämnad andra sökväg ersätter CSV-filen bredvid skriptet.

```sh
python3 -B dna-simulering/kusiner.py tmp/simulering /sökväg/till/nytt-resultat.csv
```

För nya simuleringar, följ [bygginstruktionerna](README.md#omkörning) i en ny arbetskatalog med src och maps.tar.gz. Använd samma version av Ped-sim, samma kartor och samma [definition](kusin.def). Kontrollfilen innehåller en familj per modell och ingår inte i resultaten.

```sh
analys=/absolut/sökväg/till/dna-simulering
PYTHONPATH="$analys" python3 -B -c 'from kor import make_map; make_map()'
sed 's/ 2000 / 1 /' "$analys/kusin.def" > test.def
src/ped-sim -d test.def -m map.simmap --intf src/interfere/nu_p_campbell.tsv --seed 981531 -o kusiner --fam
cmp kusiner-everyone.fam "$analys/kusiner-everyone.fam"
for i in 0 1 2 3 4
do
    src/ped-sim -d "$analys/kusin.def" -m map.simmap --intf src/interfere/nu_p_campbell.tsv --seed $((981531 + i)) -o "kusin$i"
done
python3 -B "$analys/kusiner.py" . kontroll.csv
```

## Ytterligare två kontroller

[Träd 46](../TRAD-46.md) ger ett annat barnbarn till Hans Gustav enligt testantavlan. [Rekdal](../SILJE-REKDAL.md) har två systrar med varsin väg till en testperson. [Modellerna](sidor.def) använder två helsystrar i samma familj och två jämförelsegrenar per försök. Varje modell har 10 000 familjer. [Kontrollfil](sidor-everyone.fam) · [Källkod](sidor.py) · [Resultat](sidor.csv).

| Modell och gränser | Golv 0 | Golv 6 | Golv 8 | Golv 6 om båda gränserna höjs 25 % |
|---|---:|---:|---:|---:|
| Signe, Kjell Arne högst 82,50 och Asbjørg högst 37,60 | 0 | 1 | 2 | 6 |
| MaritF, Lill högst 48,95 och Silje högst 16,15 | 0 | 0 | 0 | 1 |
| MaritM, samma gränser | 0 | 0 | 0 | 0 |

Signe förutsätter tre helbröder Johan Peder, Karl Herman och Hans Gustav. Först kommer systrarnas medelvärde med Kjell Arne genom Odd. Andra jämförelsen är enbart Doris mot Asbjørg genom Signe Marie. Line ingår inte. MaritF och MaritM förutsätter en helbror till Anna Emilie och Marit som far. Lill går via Anna Emilie och ett kvinnligt mellanled. Silje går via Marit och Astrid med ytterligare ett privat led, prövat som kvinna respektive man. Vi har två värden per jämförelseperson i Rekdal. Ordet golv avser minsta segment i cM i simuleringen.

I CSV-tabellen anger **bada** hur många familjer som klarar båda gränserna. **bada_synliga** kräver dessutom minst 8 cM för varje använt testpar. **bada_max** är en strängare variant som kräver att varje enskilt värde är högst gränsen för sin gren. Faktorn 1,25 är en känslighetskontroll, inte en uppskattad felmarginal. De olika modellerna använder delvis samma verkliga personer. Resultaten får inte multipliceras. Jämför hellre storleksordningar än skillnaden mellan noll och ett utfall.

För omkörning, använd samma arbetskatalog och kartor som ovan.

```sh
sed 's/ 2000 / 1 /' "$analys/sidor.def" > sidor-test.def
src/ped-sim -d sidor-test.def -m map.simmap --intf src/interfere/nu_p_campbell.tsv --seed 108152 -o sidor --fam
cmp sidor-everyone.fam "$analys/sidor-everyone.fam"
for i in 0 1 2 3 4
do
    src/ped-sim -d "$analys/sidor.def" -m map.simmap --intf src/interfere/nu_p_campbell.tsv --seed $((108152 + i)) -o "sidor$i"
done
python3 -B "$analys/sidor.py" .
```

## Peder och systrarna på Molnes

[Peder Engeseth](../personer/peder-engeseth.md) har avlästa värden mot **båda** systrarna. Doris delar 50,0 cM över fyra segment och Maud 44,9 över två. [Jan Ove](../personer/jan-ove-engeseth.md) har Peder som far i antavlan och delar 3 535,4 cM med honom. Vi räknar bara Peder i denna jämförelse.

Peder har fyra led till Arne och Massi genom Anna Nora, Martha och Elias. [Dop och hushåll](../ELIAS-MOLNES.md) ger stöd för den vägen. Att Anna Noras föräldrar var kusiner skapar två vägar till ett annat par, Johan och Berthe på Giskeødegård. Vi har ännu bara en belagd väg från Peder till Arne och Massi.

| Antagen far till Maj-Britt | Från systrarna till Arne och Massi | Minst båda nivåerna av 20 000 | Om bägge paren syns i modellen |
|---|---|---:|---:|
| Karl Evald | 6 led genom Maj-Britt, Karl, Berntine, Regine och Nille | 192 (0,96 %) | 192 av 6 550 (2,93 %) |
| En bror till Berntine | 5 led genom Maj-Britt, brodern, Regine och Nille | 1 283 (6,42 %) | 1 283 av 11 771 (10,90 %) |
| Son till en helbror till Regine | 5 led genom Maj-Britt, kusinen, Regines bror och Nille | 1 412 (7,06 %) | 1 412 av 11 584 (12,19 %) |

Med Karl blir det 3C2R, med de andra 3C1R. **Peder ger mer stöd för ett kortare avstånd än för att välja mellan bror och kusin.** Båda männen ger samma antal led till Peder. Könsfördelningen längs vägen skiljer sig. Även slumpen påverkar skillnaden mellan de två sista raderna. Kusinmodellen gäller exempelvis en son till Andreas Karl Severin. Den kan inte överföras till Bernts systersöner på Rekdal utan en annan förbindelse.

Vi frågar den här gången hur ofta bägge värdena blir **höga**. Systrarna är utbytbara. Det högre värdet ska nå 50 och det lägre 44,9. Samma Peder och samma mor används inom varje simulerad familj. Vi summerar segment om minst 6 cM. Sista kolumnen begränsas till familjer där båda paren når 8 cM var. Detta är ett enkelt urval och återger inte MyHeritages exakta algoritm. I alla tre modellerna består släktvägen av ett enda gemensamt anpar. Övriga anor antas obesläktade. Beräkningen använder simulerade arvsgångar utan familjens genetiska rådata.

**Urvalet spelar roll.** Vi utgick från ett träd med redan kända träffar, valde en familj med ett ovanligt väl belagt led och såg värdena före beräkningen. Vi vet inte hur många övriga ättlingar som testat. En andra väg, fel i släktleden eller annan segmentavgränsning kan ändra bilden. Procenttalen är inga sannolikheter för vem som var far. Multiplicera dem inte med Giske- eller Audun-resultaten.

Vid 8 cM som minsta segment klarade 161, 1 065 respektive 1 208 familjer båda gränserna av 20 000. Om man i stället bara kräver en sammanlagd mängd på minst 94,9 cM med 6 cM som golv blir antalen 363, 2 138 och 2 317. [Alla nio rader](molnes.csv) visar dessutom båda gränserna sänkta eller höjda med 20 procent. En separat summering av de simulerade segmenten gav samma antal i alla tre modellerna vid 6 cM. De simulerade medlen utan golv var 13,105, 26,243 och 26,162 cM mot förväntade 13,07, 26,14 och 26,14.

[Släktvägar](molnes.def) · [Kontroll av föräldrar och kön](molnes-everyone.fam) · [Summering](molnes.py). Använd samma version av Ped-sim och kartor som ovan.

```sh
sed 's/ 2000 / 1 /' "$analys/molnes.def" > molnes-test.def
src/ped-sim -d molnes-test.def -m map.simmap --intf src/interfere/nu_p_campbell.tsv --seed 907831 -o molnes --fam
cmp molnes-everyone.fam "$analys/molnes-everyone.fam"
for i in 0 1 2 3 4 5 6 7 8 9
do
    src/ped-sim -d "$analys/molnes.def" -m map.simmap --intf src/interfere/nu_p_campbell.tsv --seed $((907831 + i)) -o "molnes$i"
done
python3 -B "$analys/molnes.py" .
```

[De båda sidornas värden i en gemensam simulering](BADA.md) jämför Karl, Bernhard och de fem andra bröderna. Urvalet prövas särskilt.
