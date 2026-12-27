# Om ett träd saknar en generation

[Källkontrollen av de fem profilerna](../LEDKONTROLL-FEM.md) · [Den första jämförelsen](BADA.md) · [Alla antal](led.csv)

**Att placera en testperson i fel generation kan ändra vilken far som verkar passa.** Därför behöver varje antagen länk en egen källa. Här undersöker vi hur känsliga resultaten är. Vi har varken hittat ett sådant fel hos Barbara eller ändrat någon föräldralänk efter simuleringen.

## Vad skulle förändras?

- **Barbara har störst betydelse för invändningen mot Bernhard.** I kontrollen passar 2 av 1 332 synliga familjer med honom som far när vi använder Barbaras dokumenterade generation. Om samma värden i stället hade gällt ett barn till Barbara, med en överhoppad generation i antavlan, blir det 121 av 1 331. Då ger modellen med Bernhard ungefär samma andel som modellen med en annan bror på den raden. [Folkräkningen och dödsrunan](../JENNY-USA.md) stöder dock Barbara som Jennys dotter.
- **För var och en av de fyra andra** prövade vi ett led åt gången, åt båda håll. Inget sådant enskilt byte vände ordningen mellan Karl och en annan bror till Bernhard i den här körningen. Vissa rader har få utfall. Det ger inget exakt styrkeförhållande.
- **Om alla fyra vore en generation närmare** sina anor än vi har antagit blir andelarna nästan lika för Karl och en annan bror, omkring 9 procent. Det är ett ytterlighetsfall. En generation närmare motsvarar ett extra led i trädet. En generation längre bort motsvarar en generation som saknas i trädet. Att vägen går genom helt fel familj kan inte fångas med den här metoden.

## Samma släktträd, andra testgenerationer

I varje simulerad familj sparade vi tre positioner på varje gren. Mitten är den föreslagna testpersonen. Föregående led är den förälder som fört släktvägen vidare. Nästa led är ett simulerat barn med en obesläktad medförälder. Systrarna och deras sida är oförändrade. Att flytta jämförelsen ett led längre bort halverar det teoretiska medelvärdet utan rapporteringsgräns i dessa enkla släktträd. Det betyder inte att ett visst barn måste dela exakt hälften så många cM.

Varje cell anger **antal inom marginalen delat med antalet familjer där alla tio jämförelser syns**. Vi använder segment om minst 6 cM, minst 8 cM totalt per testpar och en marginal på 30 procent för alla tre gruppmedel, 155, 60,75 och 69,125 cM. De tre fadersmodellerna fick vardera 4 000 nya familjer. Samma familjer återkommer på varje rad. Antalet olika familjer är 12 000 i hela jämförelsen. De har inte slagits ihop med de 60 000 i den första jämförelsen.

| Testgeneration | Karl Evald | Annan bror till Bernhard | Bernhard |
|---|---:|---:|---:|
| Enligt arbetsmodellen | 5/264 (1,9 %) | 121/1 349 (9,0 %) | 2/1 332 (0,2 %) |
| Barbara, ett led närmare | 1/266 (0,4 %) | 0/1 349 (0,0 %) | 0/1 332 (0,0 %) |
| Barbara, ett led längre bort | 0/237 (0,0 %) | 117/1 333 (8,8 %) | 121/1 331 (9,1 %) |
| Kristin, ett led närmare | 7/381 (1,8 %) | 190/1 579 (12,0 %) | 5/1 556 (0,3 %) |
| Kristin, ett led längre bort | 2/160 (1,2 %) | 46/926 (5,0 %) | 0/933 (0,0 %) |
| Lill, ett led närmare | 12/473 (2,5 %) | 224/1 904 (11,8 %) | 2/1 959 (0,1 %) |
| Lill, ett led längre bort | 2/141 (1,4 %) | 61/753 (8,1 %) | 0/749 (0,0 %) |
| Kjell Arne, ett led närmare | 14/390 (3,6 %) | 196/1 618 (12,1 %) | 5/1 592 (0,3 %) |
| Kjell Arne, ett led längre bort | 1/130 (0,8 %) | 66/935 (7,1 %) | 0/874 (0,0 %) |
| Turid, ett led närmare | 11/378 (2,9 %) | 189/1 547 (12,2 %) | 6/1 565 (0,4 %) |
| Turid, ett led längre bort | 0/161 (0,0 %) | 61/924 (6,6 %) | 1/900 (0,1 %) |
| Alla utom Barbara, ett led närmare | 126/1 403 (9,0 %) | 279/3 115 (9,0 %) | 3/3 152 (0,1 %) |
| Alla utom Barbara, ett led längre bort | 0/27 (0,0 %) | 2/253 (0,8 %) | 0/234 (0,0 %) |

Resultaten beror även på vilka träffar vi valde. På flera rader återstår så få familjer att till exempel noll träffar är fullt möjligt av en slump. En andel gäller bara den raden och modellen. Den är ingen sannolikhet för en verklig persons faderskap. Alternativa biologiska föräldrar, flera gemensamma anor utöver modellens, felidentifierade testprofiler och okända testurval kräver andra underlag.

## Kontroll och reproduktion

[Släktdefinition](led.def) · [Föräldrakolumner](led-everyone.fam) · [Beräkning](led.py) · [Separat summering](led_kontroll.py) · [Alla teoretiska och simulerade medelvärden](led-medel.csv).

Precis som i [den tidigare körningen](BADA.md#reproduktion) används Ped-sim med könsspecifika kartor. Antalet generationer och föräldrakolumner kontrolleras mot ursprungsmodellen. De 45 simulerade medelvärdena för delning utan längdgräns ligger inom 4,1 procent från respektive teoretiskt värde. Resultattabellen visar alla 13 scenarier för varje modell, inklusive när utfallet är noll. En separat avläsning av segmentsummorna återgav alla sex antal på samtliga 39 resultatrader. I CSV betyder A Barbara, K Kristin, L Lill, G Kjell Arne och T Turid. Kolumnerna starka och inom40 har dessutom ett krav på minst 40 cM hos minst en syster per profil.

Vi använde de två första hela körningarna med startvärden 109381 och 109382. En påbörjad tredje körning avbröts av resursskäl. Ingen verklig DNA-fil behövs. Kör från en tillfällig katalog enligt [uppsättningen](README.md) med analys satt till katalogen för dessa skript.

```sh
sed 's/ 2000 / 1 /' "$analys/led.def" > testled.def
src/ped-sim -d testled.def -m map.simmap --intf src/interfere/nu_p_campbell.tsv --seed 109381 -o led --fam
cmp led-everyone.fam "$analys/led-everyone.fam"
for i in 0 1
do
    src/ped-sim -d "$analys/led.def" -m map.simmap --intf src/interfere/nu_p_campbell.tsv --seed $((109381+i)) -o "led$i"
    gzip -1 "led$i.seg"
done
python3 -B "$analys/led.py" .
python3 -B "$analys/led_kontroll.py" .
```
