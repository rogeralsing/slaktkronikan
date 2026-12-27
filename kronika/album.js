// Bildnummer i familjens album. Profilbilder och rapportbilder har egna hänvisningar.
// Personernas namn följer bildtexterna, aldrig en visuell gissning.
const album = {
  bernt: ['Bernt Olaus Baardsen', {code:'NB63', label:'Familjens kolorerade version · Johannes Sponland, Ålesund 1912 · AM-95003.019064'},
    'Akvarellen visar mannen till vänster på familjens kolorerade parporträtt. Familjen identifierar honom som Bernt och kvinnan som Regine. I museets katalog står ”Bernt Baassen” som beställare. Det svartvita ateljéfotot finns också i albumet.'],
  "stina1890": ["Vem står efter pojkarna?", {"code": "R111", "index": 0, "label": "Stockholm · Folkräkningen 1890 · Rote 11 · S. 133 · Utsnitt"}, "Direkt efter John Alfred står änkan Stina Larsdotter, född 1818. År och ort stämmer med hustrun till Jacob Erson i Christinedal. Här ser vi med stor sannolikhet Carl Evalds mormor."],
  "stina1891": ["Under samma post i längden", {"code": "R104", "index": 0, "label": "Stockholm · 1891 års mantalslängd · Post 11507 · Utsnitt"}, "Först Olof, hustrun och sönerna. Under dem står änkan Stina Larsdotter. Hon har eget mantalsnummer men nästa numrerade post börjar först efter henne."],
  "christinedal1852": ["Christinedal i Fröskog", {"code": "A44", "index": 0, "label": "Claës Adelsvärd · 1852 · Återgiven i Brukspatronerna Sahlin på Dal, s. 23"}, "Anna Sofia är omkring nio år när Adelsvärd avbildar Christinedal. Härifrån skrivs hon ut till Stockholm tolv år senare. Bilden visar trakten kring herrgården. Vi vet inte vilket hus familjen bodde i."],
  "sagaren1860": ["Åtta barn hos sågaren", {"code": "R120", "index": 0, "label": "Fröskog · Folkräkningen 1860 · Utsnitt"}, "Titta på initialerna A, L och K vid 43, 44 och 56. Femtio år senare finns en Anna Sofia, en Lars Gustaf och en Kristina från Fröskog med just de födelseåren i samma hus i Stockholm."],
  "anna1864": ["En piga reser till Stockholm", {"code": "R121", "index": 0, "label": "Fröskog · Utflyttade den 10 juni 1864 · Nr 9 · Utsnitt"}, "Anna Sofia Jacobsdotter är tjugoett år. På raden står Christinedal, Stockholm och siffran 178 som hänvisar tillbaka till husförhörslängden."],
  "jansson1890": ["Värmland och Dalsland", {"code": "R111", "index": 0, "label": "Stockholm · Folkräkningen 1890 · Rote 11 · S. 133 · Utsnitt"}, "Olof Jansson från Sunne i Värmland, Anna Sofia från Fröskog i Älvsborgs län, Carl Evald och John Alfred. När familjen flyttade fem år tidigare skrevs ett frågetecken för moderns födelseort."],
  "hugomattsson": ["Grosshandlaren på Slottsbacken", {"code": "A42", "index": 0, "label": "Hvar 8 Dag · 22 maj 1904 · S. 551 · Projekt Runeberg"}, "Här är Hugo Mattsson, med stor sannolikhet grosshandlaren som anställde Carl. Namnet, adressen och agenturen för Liljedahls glasbruk knyter honom till kontoret. Tidningen publicerade porträttet efter hans död."],
  "rotelista1900": ["Tjugoåtta dagar senare", {"code": "R112", "index": 0, "label": "Stockholm · Folkräkningen 31 december 1900 · Rote 11 · S. 18 · Utsnitt"}, "På andra raden står Karl Evald Jansson. Följ raden åt höger till ”76 Ad. Fredr.”. Samma Söderström och Hagström omger honom i mantalslängden för Storgatan 6. Uppgiften gäller var han var skriven."],
  "franvaro1900": ["Vad frågar den svenska listan efter?", {"code": "R112", "index": 0, "label": "Stockholm · Rotelistans huvud · Kolumn 23 · Utsnitt"}, "Över de första kolumnerna står ”Mantalsskr. i egendomen”. Längre till höger finns en kolumn där frånvaro kunde antecknas. Den är tom för Karl. Det är en annan uppgift än den uttryckliga närvaromarkeringen i Kristiania."],
  "neptunus1900": ["Tre kvinnor på Storgatan 29", {"code": "R113", "index": 0, "label": "Stockholm · Folkräkningen 31 december 1900 · Rote 11 · S. 109 · Utsnitt"}, "Strykerskan Kristina, änkan Stina och arbetaränkan Anna Sofia. Kristina och Anna Sofia har samma födelsesocken, Fröskog. Tillsammans med längderna från Dalsland tyder mycket på att vi ser en mor och två döttrar."],
  "tjadern1903": ["En strykinrättning i huset", {"code": "R115", "index": 0, "label": "Stockholm · 1903 års mantalslängd · Post 12894 · Utsnitt"}, "Under Kristina står ”har strykinrättning i d. h.”. Därefter följer Stina Larsdotter och Anna Sofia Jansson. Bara Kristina anges som strykerska."],
  "fasadtjadern": ["Ett hörnhus med två adresser", {"code": "A43", "index": 0, "label": "Fasad mot Sibyllegatan · Brf Tjädern nr 7 · Ritning"}, "År 1903 står Tyskbagargatan 7 i registret. Året därpå står Sibyllegatan 40. Huset i kvarteret Tjädern är detsamma. På ritningen syns en spira över hörnet."],
  "linne1915": ["Läs datumen intill namnen", {"code": "R119", "index": 0, "label": "Stockholm · 1915 års mantalslängd · Linnégatan 50 · Utsnitt"}, "Mellan Kristina och Lars Gustaf står änkan Anna Sofia Jansson, född den 26 mars 1843. Vid hennes namn står ”Understödstagare”. Den svaga anteckningen om ett dödsfall står på Lars Gustafs rad."],
  'jungfru1895': ["Jungfrugatan omkring 1895", {"code": "A38", "index": 0, "label": "Okänd fotograf · Stockholms stadsmuseum · Raoul F. Boström, s. 27"}, "Följ gatans vänstra sida förbi redskapsboden. Det första avskurna hörnet är nummer 38. Det andra är familjen Janssons hus, nummer 36 vid Karlavägen. Ingen på gatan är identifierad."],
  'jungfru1962': ["Hörnet på nära håll", {"code": "A38", "index": 1, "label": "Margareta Cramér · Stadsmuseet i Stockholm · Fö 387 · 1962 · CC BY"}, "Karlavägen 75 vid Jungfrugatan. Ett senare fotografi av hörnet som skymtar på bilden från 1890-talet."],
  'slottsbacken6': ["Slottsbacken 6", {"code": "A39", "index": 2, "label": "Larssons Ateljé · Stadsmuseet i Stockholm · POSC 400 / C 190 · 1903 · CC BY"}, "Här vid Bollhusgränd hade grosshandlare Hugo Mattsson sitt kontor när Carl var femton. Bilden togs drygt ett årtionde senare."],
  'vaghalsen1902': ["Kvarteret Våghalsen", {"code": "A40", "index": 0, "label": "Larssons Ateljé · Stadsmuseet i Stockholm · POSC 479 / C 69 · 1902 · CC BY"}, "Lilla Badstugatan vid Rådmansgatan. I detta kvarter föds Olof Albert och Carl Evald. Om något av deras födelsehus syns på bilden är okänt."],
  'artillerigatan11': ["Artillerigatan 1–11", {"code": "A40", "index": 1, "label": "Kasper Salin · Stadsmuseet i Stockholm · F 3289 · 1899–1904 · CC BY"}, "Kvarteret Sjöhästen sett från Storgatan. Carl Evald finns på nummer 11 i mantalslängderna för 1911–1915. Fotografiet är äldre. Numreringen har sedan ändrats."],
  'flytt1885': ["Tre pojkar flyttar", {"code": "R100", "index": 0, "label": "Adolf Fredrik · Utflyttade 8 maj 1885 · Utsnitt"}, "Timmermannen Olof Janson, Anna Sofia Jakobsdotter och sönerna Olof Albert, Carl Evald och John Alfred skrivs ut. Tre dagar senare förs de in i Hedvig Eleonora."],
  'carljohan1873': ["Den förste Carl", {"code": "R99", "index": 0, "label": "Adolf Fredrik · Födelseboken 1873 · Nr 293 · Utsnitt"}, "Under namnet Carl Johan står att han är andra barnet. Han dör tio månader gammal. Två år senare får nästa son namnen Carl Evald."],
  'olofalbert1886': ["Olof Alberts konfirmation", {"code": "R101", "index": 0, "label": "Hedvig Eleonora · Gossar 1886 · Utsnitt"}, "Ovanför namnet har någon skrivit in dödsdagen, den 2 mars 1887. I dödboken hänvisar prästen tillbaka till konfirmationen."],
  'carljobb': ["Carl, 15 år, hos Mattsson", {"code": "R104", "index": 1, "label": "Stockholm · 1892 års mantalslängd · Post 11090 · Utsnitt"}, "Mellan Carl 76 och John 82 står två rader om en anställning hos grosshandlare Mattsson, Slottsbacken 6. Vid fadern står ”ut. anst.”. Vad Carl gjorde hos Mattsson framgår inte."],
  'olof1893': ["Två söner kvar", {"code": "R105", "index": 0, "label": "Stockholm · 1893 års mantalslängd · Post 10207 · Utsnitt"}, "Snickeriarbetaren Olof, hustrun Anna S. och barnen Karl och John. Längden speglar slutet av 1892. I mars dör John Alfred i difteri."],
  'olof1894': ["En anteckning om Olof", {"code": "R105", "index": 1, "label": "Stockholm · 1894 års mantalslängd · Post 10047 · Utsnitt"}, "Till höger om snickaren Olof Janssons namn har någon lagt till dödsdagen 31 januari 1894. Under honom står hustrun och sonen Carl."],
  'son1895': ["Ordet ”son”", {"code": "R106", "index": 0, "label": "Stockholm · 1895 års mantalslängd · Post 10968 · Utsnitt"}, "Änkan Anna Sofia Jansson och hennes son, född 1876. I marginalen står hyran, 250 kronor."],
  'bygg1897': ["Byggnadshantlangaren", {"code": "R107", "index": 0, "label": "Stockholm · 1897 års mantalslängd · Post 10646 · Utsnitt"}, "Under timmermansänkan står sonen, född 1876, och hans yrke. I namnregistret kallas han Karl Edvard. Modern, adressen och födelseåret binder honom till familjen."],
  'grannar1898': ["Tre kvinnor på Jungfrugatan", {"code": "R108", "index": 0, "label": "Stockholm · 1898 års mantalslängd · Posterna 12240–12241 · Utsnitt"}, "Mellan Anna Sofia och Karl står Stina Larsdotter och strykerskan Kristina Jakobsson. De båda kvinnorna blir viktiga när vi försöker följa Anna Sofia till Storgatan."],
  'arbetare1899': ["Mor och son i samma hus", {"code": "R108", "index": 1, "label": "Stockholm · 1899 års mantalslängd · Nr 2580–2581 · Utsnitt"}, "Timmermansänkan Anna Sofia Jansson och arbetaren Karl står efter varandra. Den här längden speglar slutet av 1898."],
  'storgatan29': ["Anna Sofia på Storgatan", {"code": "R110", "index": 1, "label": "Stockholm · 1902 års mantalslängd · Nr 4163–4165 · Utsnitt"}, "På Storgatan 29 står Anna Sofia med samma Stina och Kristina som på Jungfrugatan. De tre kvinnornas födelseår stämmer. I Fröskog finns en familj med motsvarande födelseår. Karl Evald står på nummer 6 i föregående års längd."],
  'bernt-regine': ["Regine och sannolikt Bernt", {"code": "NB63", "label": "Johannes Sponland · Aalesunds Museum / FylkesFOTOarkivet · AM-95003.019064 · CC BY-NC-ND", "index": 0}, "Ålesund 1912. Roger Johansson identifierar den sittande kvinnan som Regine. Bilden beställdes i namnet ”Bernt Baassen”. Det talar för att mannen är hennes make Bernt Olaus Baardsen. Museet namnger ingen av de avbildade."],
  'marie1912': ["Beställd av Marie Baassen", {"code": "NB63", "label": "Johannes Sponland · Aalesunds Museum / FylkesFOTOarkivet · AM-95003.019084 · CC BY-NC-ND", "index": 1}, "Tjugo nummer efter parets porträtt återkommer den ovanliga stavningen Baassen. Det kan vara Marie Karoline. Katalogen anger bara vem som beställde bilden."],
  'marie1913': ["Marie Karoline 1913", {"code": "NB64", "label": "Johannes Sponland · Aalesunds Museum / FylkesFOTOarkivet · AM-95003.021525 · CC BY-NC-ND", "index": 0}, "I fotografens register står beställaren Marie Baardsen. Roger Johansson har identifierat kvinnan som Marie Karoline Baardsen, född den 24 juli 1894."],
  'okand1913': ["Vem är kvinnan?", {"code": "NB64", "label": "Johannes Sponland · Aalesunds Museum / FylkesFOTOarkivet · AM-95003.020555 · CC BY-NC-ND", "index": 1}, "Ålesund 1913. Katalogen anger Bernt Bardsen som beställare och beskriver ett äldre par. Bilden visar en ensam kvinna. Berntine har föreslagits, men det är oklart om beställarnamnet ens hör till detta negativ."],
  'oljekontor': ["Norrønas kontor", {"code": "NB70", "label": "Johannes Sponland · Aalesunds Museum / FylkesFOTOarkivet · AM-95003.022706a · CC BY-NC-ND", "index": 0}, "Oliekompagniet Norrøna 1914. Sex år senare uppgav Bernt bolaget som sin arbetsgivare. Han arbetade på lagret."],
  'oljelager': ["Mannen bland faten", {"code": "NB70", "label": "Johannes Sponland · Aalesunds Museum / FylkesFOTOarkivet · AM-95003.022706c · CC BY-NC-ND", "index": 2}, "Ålesund 1914. Två andra bilder i samma serie visar Norrønas kontor. Här saknas uppgift om både platsen och mannen. Vi vet inte när Bernt började på bolaget."],
  'oljehus': ["Kongensgate 19", {"code": "NB70", "label": "Johannes Sponland · Aalesunds Museum / FylkesFOTOarkivet · AM-95003.369176 · CC BY-NC-ND", "index": 3}, "I katalogens bildtext pekas hörnhuset ut som Kongensgate 19. Det är också adressen till Norrøna i adressboken 1919–1920. Lagrets adress är okänd."],
  'peter1908': ["Två män i ateljén", {"code": "NB72", "label": "Johannes Sponland · Aalesunds Museum / FylkesFOTOarkivet · AM-95003.006557 · CC BY-NC-ND", "index": 0}, "En Peter Baardsen beställde bilden 1908. Ingen av männen är namngiven i katalogen."],
  'bernt1872': ["Bernt som konfirmand", {"code": "NB66", "label": "Ålesund · Kyrkbok 529A03, s. 129 · Digitalarkivet", "index": 0}, "Den 6 oktober 1872 är Bernt fjorton år. På rad 37 står Bernt Olaus Baardsen, född i Haram. Omdömet i kristendomskunskap och flit är ”Næsten Godt”. Det skrivs ut på rad 35 och upprepas med tecken på raderna under."],
  'berntgrupp': ["74 konfirmander", {"code": "NB66", "label": "Ålesund · Kyrkbok 529A03, s. 133 · Utsnitt · Digitalarkivet", "index": 1}, "Prästen räknade till 44 pojkar och 30 flickor i Ålesunds kyrka den 6 oktober 1872."],
  'bernt1920': ["Bernts arbete 1920", {"code": "NB69", "label": "Ålesund · Personsedel 1 december 1920 · Digitalarkivet", "index": 2}, "Bernt uppger att han arbetar på lagret hos Oljekompaniet Norrøna."],
  'banken1915': ["Huset till salu", {"code": "NB67", "label": "Søndmørsposten · 4 maj 1915, s. 8 · Nasjonalbiblioteket", "index": 0}, "Tredje huset på bankens lista är Øvre Strandgate 6, tidigare Anton Paulsens egendom."],
  'huset1915': ["Vem köpte huset?", {"code": "NB67", "label": "Søndmørsposten · 6 maj 1915, s. 6 · Nasjonalbiblioteket", "index": 1}, "Tidningen nämner Bernt Baardsen. När banken upprättar köpebrevet i oktober står sonen Peter som köpare."],
  'peterbrev1': ["Peter står som köpare", {"code": "NB68", "label": "Ålesund byfogd · Pantebok 14, fol. 147 · Utsnitt · Digitalarkivet", "index": 0}, "Den 21 oktober 1915 registreras köpebrevet. Längst ner på sidan skriver banken ut namnet Peter K. A. Baardsen. Handlingen fortsätter på nästa uppslag."],
  'peterbrev2': ["21 000 norska kronor", {"code": "NB68", "label": "Ålesund byfogd · Pantebok 14, fol. 147 verso · Utsnitt · Digitalarkivet", "index": 1}, "Huset på Øvre Strandgate 6 säljs med nyttjanderätt till tomten. Priset är understruket. Köpebrevet är daterat 14 oktober 1915 och avslutas med köparens initialer P. K. A."],
  'lina1918': ["Dödsbud från Seattle", {"code": "NB71", "label": "Søndmørsposten · 10 oktober 1918, s. 3 · Nasjonalbiblioteket", "index": 0}, "Johan Baardsen i Seattle sörjer sin hustru Lina. Bland de anhöriga står Regine och B. Baardsen. Det talar för att sonen Johan var gift före äktenskapet med Katharine 1919."],
  'aspoya': ["Kyrkan och skolan", {"code": "NB57", "label": "Sigvald Moa, reproduktion 1911 · Aalesunds Museum / FylkesFOTOarkivet · FAKf-100530.229038 · CC BY-NC-ND", "index": 0}, "Till vänster ligger kyrkan där Berntine konfirmerades. Det stora huset längst till höger är Aspøys gamla skola. Vi har ännu inte hittat henne i en skollängd. Museet daterar själva motivet till möjligen 1870-talet."],
  'kirkegaden': ["Barn på Kirkegaden", {"code": "NB58", "label": "J. Aarflots boktrykkeri, 1904 · Nasjonalbiblioteket · Public domain", "index": 0}, "På den här gatan bodde trettonåriga Berntine hos familjen Lied. Hennes föräldrar och bröder bodde också på Kirkegaden. Fotot är taget före branden 1904. Vi vet inte vilka barnen är eller i vilka hus familjerna bodde."],
  'barnepige': ["Berntines första kända arbete", {"code": "NB53", "label": "Ålesund · 1 januari 1891 · Krets 15, huslista 4, person 9 · Digitalarkivet", "index": 0}, "Vid fråga 3 är Tjenestetyende understruket. Längre ned, vid fråga 10, står vad hon gjorde. ”Barnepige” betyder barnflicka. Berntine skulle fylla fjorton i mars."],
  'berntine1891': ["Flicka nummer 38", {"code": "NB54", "label": "Ålesund · Klokkerbok 529C04, s. 193 · Utsnitt · Digitalarkivet", "index": 0}, "Berntine Marie Inga Baardsen. Till höger om namnet står födelsedagen 13 mars 1877 och den 27 maj samma år, då hennes dop bekräftades i kyrkan."],
  'betyg1891': ["Klockarens omdöme", {"code": "NB54", "label": "Ålesund · Klokkerbok 529C04, s. 193 · Utsnitt · Digitalarkivet", "index": 0}, "Längre ut på rad 38 står omdömet om hennes kristendomskunskap. Vi läser ”Mellem godt og tem. godt”, på svenska ungefär ”mellan gott och tämligen gott”."],
  'hogmassa': ["Högmässa halv tio", {"code": "NB55", "label": "Aalesunds Handels- og Søfartstidende · 4 april 1891, s. 3 · Nasjonalbiblioteket", "index": 0}, "Lördagen före Berntines konfirmation meddelar tidningen att prosten Moe ska predika. På grund av konfirmationen börjar gudstjänsten klockan halv tio."],
  'gamlekirke': ["Kyrkan före branden", {"code": "NB57", "label": "Christian Christensen Thomhav · Riksantikvaren, T322 01 0302 · Public domain", "index": 1}, "Ålesunds gamla kyrka, där Berntine konfirmerades 1891. Den förstördes i stadsbranden 1904. Fotograferingsåret är okänt."],
  'prosten': ["Prosten Lars Anton Moe", {"code": "NB56", "label": "Studenterne fra 1864 · Utgiven 1916, s. 117 · Nasjonalbiblioteket", "index": 0}, "Tidningarna anger Moe som predikant på Berntines konfirmationsdag. Här syns han som ung och som äldre."],
  'prasterna': ["Prästerna på Östermalm", {"code": "A35", "label": "Svenskt porträttgalleri · X:1, s. 79 · Projekt Runeberg"}, "På andra raden syns Per Johan Theodor Carlson, vars namn står vid Carl Evald Jansson. På fjärde raden står Wilhelm Emil Fritiof Westman. Hans namn står vid Johan Emil Westman i konfirmationsboken. Något släktskap med prästen är inte belagt."],
  'sundberg1912': ["Centralskolan 1912", {"code": "A36", "label": "Solna stads bildarkiv · Solb 1988 42 1 · CC BY-NC-ND 4.0"}, "Fröken Sundberg och hennes klass i Hagalund det år Karl Evald fyllde nio. Barnen är inte namngivna i bildtexten. Vi vet ännu inte i vilken skola Karl Evald gick."],
  'trappan': ["Centralskolans trappa", {"code": "A36", "index": 1, "label": "Solna stads bildarkiv · Solb 2015 09 36 · CC BY-NC-ND 4.0"}, "En annan klass på skoltrappan. Bildtexten anger 1913–14 och katalogen cirka 1914–16. Inget av syskonen Westman är identifierat på bilden."],
  'hagaskola': ["Pojkar i Haga skola", {"code": "A36", "index": 2, "label": "Solna stads bildarkiv · Solb 1994 5 2 · CC BY-NC-ND 4.0"}, "Pojkklass under 1910-talet. Arkivet pekar ut Ture Åkerlund på tredje raden. Vi vet från ett annat skolfoto att det också gick barn från Hagalund här. Ingen uppgift knyter Karl Evald till just den här klassen."],
  'kyrkan': ["Hagalunds kyrka", {"code": "A37", "label": "Solna stads bildarkiv · Solb 1996 9 116 · CC BY-NC-ND 4.0"}, "Bakom potatislandet på Björkgatan 7 A syns kyrkan där Berntines tre barn konfirmerades. Kvinnan i förgrunden är Magdalena Eriksson. Bilden är från 1910-talet."],
  'kemigraf1896': ["Kemigrafeleven", {"code": "R92", "label": "Stockholms mantalslängd 1896 · Post 10650"}, "Under Johan Emils namn står arbetsgivaren J. Cederquist och Barnhusgatan 4. På posten ovanför står föräldrarna."],
  'kemigraf1897': ["Hos Justus Cederquist", {"code": "R93", "label": "Stockholms mantalslängd 1897 · Post 11224"}, "Den här gången skriver tjänstemannen ut arbetsgivarens förnamn. Johan Emil Westman, född 1876, är kemigrafelev hos Justus Cederquist på Barnhusgatan 4. Uppgiften avser slutet av 1896."],
  'cederquist': ["Ateljéns annons", {"code": "A30", "label": "Stockholmskällan · Kartomslag 1896 · Utsnitt"}, "På Barnhusgatan 4 lovar Justus Cederquist att utföra alla slags zinkklichéer ”fint och snabbt”. Den som vill beställa kan ringa Allmänna telefon 79 21."],
  'mosebacke1897': ["Från Mosebacke", {"code": "A32", "label": "C. J. Gimberg · Autotypi av Justus Cederquist · Plansch 10 · 1897"}, "Från vattentornet vid Mosebacke torg ser vi över Slussen mot Gamla stan. Gimberg tog fotografiet. Cederquists verkstad gjorde det möjligt att trycka bilden i boken Stockholm. Sveriges hufvudstad. Vilka anställda som deltog framgår inte."],
  'industrihallen1897': ["Från industrihallen", {"code": "A33", "label": "C. J. Gimberg · Autotypi av Justus Cederquist · Plansch 25 · 1897"}, "Här har fotografen tagit sig upp i en av industrihallens minareter på Stockholmsutställningen. Även den här bilden gick till Cederquists verkstad. Vi vet inte om Johan Emil deltog i arbetet."],
  'kasern1897': ["Kasernen 1897", {"code": "A34", "label": "W. Lamm · Stockholm. Sveriges hufvudstad · Band II, s. 74 · 1897"}, "Första Svea artilleriregementets kasern i samma bokverk som de två panoramabilderna. Fotografen är namngiven. Flera verkstäder gjorde bildtryck till böckerna och just den här bilden har vi inte kunnat knyta till Cederquist."],
  'nummer59': ["Artillerist 59", {"code": "R94", "label": "Stockholms mantalslängd 1898 · Sjätte batteriet"}, "Johan Emil Westman, född 1876, står som nummer 59. På föregående sida står Ström som nummer 11."],
  'nummer11': ["Artillerist 11", {"code": "R94", "index": 1, "label": "Stockholms mantalslängd 1898 · Nr 4998"}, "Under rubriken Sjätte Batteriet står Karl Gottfrid Teodor Ström som nummer 11. Följ listan till nästa sida för att hitta Johan Emil."],
  'konf-jansson': ["Carl Evald på Jungfrugatan", {"code": "R81", "label": "Hedvig Eleonora · Gossar 1891 · Bild 200"}, "Jungfrugatan 36 återkommer i 1900 års mantalslängd. Föräldrarnas namn och inflyttningsdagen den 11 maj 1885 hjälper oss att känna igen familjen."],
  'konf-westman': ["Johan Emil på Sibyllegatan", {"code": "R82", "label": "Hedvig Eleonora · Gossar 1891 · Bild 212"}, "Vestman, Johan Emil, född den 6 september i Nikolai. I adresskolumnen läser vi Sibyllegatan 39. Till höger står ett annat prästnamn än hos Carl Evald."],
  'sibyllegatan39': ["Sibyllegatan 39", {"code": "A26", "label": "Okänd fotograf · 1880–1884 · Stadsmuseet i Stockholm · C 2313 / Fa 50630 · CC BY"}, "Hörnet av Linnégatan 27 och Sibyllegatan 39 några år innan adressen står vid Johan Emils namn. Vi vet inte om huset såg likadant ut 1891. Stockholmskällan, hämtad 25 december 2026."],
  'betjanten': ["Betjänten på Sörby", {"code": "R85", "label": "Norrbyås · 27 maj 1895 · Nr 6"}, "Johan Emil lämnar Sörby. Prästen anger Hedvig Eleonora som resmål. I Stockholm hittar vi honom senare i Maria Magdalena."],
  'fotograf': ["Fotografen på Söder", {"code": "R86", "label": "Maria Magdalena · 15 november 1895 · Nr 136"}, "Från Norrbyås med attest daterad den 27 maj. Anteckningen om Svea artilleri för oss vidare till artillerist nummer 59."],
  'korkarl': ["Körkarlen Evald Jansen", {"code": "KA1", "label": "Kristiania adressebog 1901 · Sidan 439 · Nasjonalbiblioteket"}, "Efter Kjørekarl står ”O. Chr. Arnesen”. Bostaden är densamma som i folkräkningen i december 1900."],
  'arnesen': ["Handlaren på Torvgaden", {"code": "KA1", "label": "Kristiania adressebog 1901 · Sidan 185 · Nasjonalbiblioteket", "index": 1}, "O. Chr. Arnesen säljer kolonialvaror och livsmedel på Torvgaden 13 A. Folkräkningen anger att Evald kör för en sådan handel. Det gör denne Arnesen till en trolig arbetsgivare."],
  'undersate': ["Evald i folkräkningen", {"code": "NF", "label": "Kristiania · 3 december 1900 · Personlista 12", "index": 1}, "Född i Stockholm 1876. I kolumn 12 står n för norsk undersåte. Uppgifterna i den kolumnen är svårtolkade även i senare längder."],
  'steenstrup': ["Steenstrups Gade 7", {"code": "KA2", "label": "Kristiania adressebog 1902 · Sidan 445 · Nasjonalbiblioteket"}, "Körkarlen Evald Janson på samma adress som Berntine och döttrarna i folkräkningen den 31 december 1901."],
  'janson1903': ["Janson i 1903 års bok", {"code": "KA3", "label": "Kristiania adressebog 1903 · Sidan 457 · Nasjonalbiblioteket"}, "Adressen är fortfarande Steenstrups Gade 7. Vi vet inte när uppgiften samlades in eller om den fördes över från förra året."],
  'lager': ["Lagerarbetaren Westman", {"code": "KA5", "label": "Kristiania adressebog 1905 · Sidan 861 · Nasjonalbiblioteket"}, "Emil Westman på Lochmanns Gade 4. Samma adress som Berntine och barnen i folkräkningen 1904."],
  'lager1906': ["Lagermannen E. Westman", {"code": "KA6", "label": "Kristiania adressebog 1906 · Sidan 869 · Nasjonalbiblioteket"}, "Schleppegrells Gade 5 är också den adress som Johan Emil och Berntine lämnar vid vigseln."],
  'grovarbetare': ["Grovarbetaren Janson", {"code": "R89", "label": "Stockholms mantalslängd 1913 · Post 7939"}, "På Artillerigatan 11 hittar vi Karl Evald Janson, född den 3 oktober 1876. Jämför med ”76” i längden från 1900."],
  mantal1900: ['Jungfrugatan 36',{code:'R77',label:'Stockholm · 1900 års mantalslängd · Utsnitt'},'Uppgifter från slutet av 1899. Arbetaren Karl Ewald Jansson, född 76. På raden ovanför står Anna Sofia Jansson, född 43. Samma adress som vid konfirmationen 1891. De har skilda nummer och släktskapet anges inte.'],
  mantal1901: ['Storgatan 6',{code:'R78',label:'Stockholm · 1901 års mantalslängd · Utsnitt'},'Arbetskarlen Karl Evald Janson, född 76. Rote 11, nr 673. Längden avser slutet av 1900. Det ligger nära den 3 december då körkarlen räknades som närvarande i Kristiania.'],
  mantal1903: ['Linnégatan 65',{code:'R79',label:'Stockholm · 1903 års mantalslängd · Utsnitt'},'Arbetskarlen Karl Evald Janson, född 76. Rote 24, nr 1390. Uppgiften avser slutet av 1902. Kan vara samme man som i längderna 1900 och 1901.'],
  villan: ['Hagavägen 60 år 1912',{code:'A20',label:'Gamla Hagalunds Vänner · HV56'},'Mårtenssonska villan, Nya Hagalund 89. Familjen Westman skrevs här 1907. Vi vet inte vilka som står i dörren. Till höger skymtar ett hus på nummer 58, tomten där familjen senare bodde.'],
  obefintliga: ['Bland de obefintliga',{code:'R01',label:'Svea artilleriregementets församling · Sidan 390'},'Leta på raderna 18 och 23. Karl Ström och Johan Emil Westman förs över hit den 31 december 1899. Westmans rad leder till Adolf Fredrik den 28 november 1902.'],
  familjen1905: ['Barnen i Kristiania',{code:'N05',label:'Kristiania · 31 december 1905 · Sidan 46680'},'Se kolumn 6, ”Stilling i familien”, på raderna 6–8. Marianne och Margareta står som ”datter”, Karl Evald som ”søn”.'],
  familjen1907: ['Barnen i Solna',{code:'R08',label:'Solna · Församlingsboken · Sidan 3014'},'På vänstersidans fem första rader står familjen under Nya Hagalund 89. Framför barnens namn står d, d och s. Se också de tomma raderna i kolumn 14 på motsatta sidan.'],
  astrid: ['Astrid Karlsson',14501729,'Kolorerad detalj ur ett parporträtt. Mannen på bilden har inte använts för att identifiera Maj-Britts far.'],
  maj: ['Maj-Britt Karlsson',14500111,'Ett svartvitt porträtt av Maj-Britt som ung.'],
  'maj-ung': ['Maj-Britt som ung',1],
  'maj-aldre': ['Maj-Britt senare i livet',1],
  amanda: ['Amanda Karlsdotter',14501965,'Kolorerad porträttbild.'],
  ferdinand: ['Johan Ferdinand Karlsson','Johansson','Profilbild i Astrids släktträd.'],
  morforaldrar: ['Amanda och Johan Ferdinand',14000060,'Båda personerna är namngivna i familjens album. Maj-Britt växte upp hos dem.'],
  'amanda-dod': ['Amanda Carlssons dödsannons',14000063,'Norrtorp, Åmmeberg, 15 april 1937. Annonsen finns i den nedre delen av bilden.'],
  karl: ['Karl Evald Westman',14502986,'Bearbetad och kolorerad version från familjealbumet. Svartvita versioner finns på personkortet.'],
  'karl-1': ['Karl Evald Westman',5,'Ett av de två fångporträtt som familjen återger. Fotodatumet är inte fastställt.'],
  'karl-2': ['Karl Evald Westman',5,'Det andra fångporträttet i familjens material. Fotodatumet är inte fastställt.'],
  'karl-namn': ['Karl E. Westman',14503004,'Utsnitt med namnteckning ur familjens album.'],
  berntine: ['Berntine Westman',14503003,'Namnteckning i familjens album. Vid vigseln i Kristiania 1906 skrev Berntine sitt namn på det här sättet.'],
  'berntine-bo': ['Berntines bouppteckning',14502182,'Nr 230. Berntine dog den 1 januari 1951. Hennes tre barn namnges som dödsbodelägare och närvarande vid förrättningen den 30 mars.'],
  'berntine-bo2': ['Vad fanns kvar i boet?',14502181,'Tillgångar och kostnader efter Berntine. Bouppteckningen förrättades i Hagalund den 30 mars 1951.'],
  'berntine-bo3': ['Margareta skriver under',14502179,'Utsnitt från bouppteckningen efter Berntine.'],
  'jansson-intyg': ['Vem var J. E. Westman?',14502206,'Avskrift av intyget om Hedvig Anderssons premieobligationer, 15 maj 1939. Namnet J. E. Westman står längst ned till höger som ett av två namnteckningsvittnen. Ingen egenhändig vittnessignatur syns här.'],
  'jansson-dod': ['Den äldre Janssons dödboksutdrag',14502205,'Karl Evald Jansson dog den 21 februari 1939. Utdraget utfärdades två dagar senare.'],
  fadern: ['Barnavårdsakten, sidan 5',14502091,'Högerspalten anger en uppgiven far, Erik Jansson. Adressen ser ut att vara Kungsholmsgatan 19. Varken uppgiftslämnare eller datum framgår här. Slutraden lyder ”Faderskapet har ej kunnat fastställas”.'],
  regine: ['Regine Oline',14502997,'Kolorerat porträtt i familjens album. Se även det svartvita ateljéfotot.'],
  'regine-atelje': ['Regine och Marie Karoline',14502969,'Johannes Sponland, Ålesund 1911. I museets katalog står Regine Baardsen som beställare. Familjen har identifierat den yngre kvinnan som Berntines syster Marie Karoline. Se AM-95003.013938.'],
  knut: ['Knut Baardsen','Baardsen'],
  peter: ['Peter Knud Andreas Baardsen','Baardsen'],
  bernhard: ['Bernhard Rickard Emil Baardsen','Baardsen'],
  marie: ['Marie Karoline Baardsen','Baardsen'],
  severin: ['Karl Severin Baardsen','Baardsen','Kolorerat utsnitt av polisens porträtt nr 17394. Spegeln till höger visar Karl i profil. I albumet finns även den skannade originalsidan och hela färgbilden.'],
  'severin-sv': ['Familjens utsnitt av polisfotot',17,'I nederkanten skymtar bildnumret 17394. Samma porträtt finns på sidan 27 i polisens album från 1920–21.'],
  'severin-album': ['Polisens album, sidan 27',{code:'SeverinFoto',label:'Oslo politikammer · Forbryteralbum I nr 19 · MyHeritage 14502152'},'Karl är femte man från vänster i övre raden. Under bild 17394 står hans namn och att han föddes i Ålesund den 15 mars 1896. Albumet omfattar 1920–21. Exakt fotodatum saknas.'],
  'severin-17394': ['Karl och hans spegelbild',{code:'SeverinFoto',label:'Oslo politikammer · Nr 17394 · MyHeritage 14502150'},'Bearbetad förstoring ur familjens album. Spegeln gjorde det möjligt att fotografera ansiktet framifrån och från sidan på samma gång.'],
  'severin-farg': ['Porträtt 17394 i färg',14502995,'Familjens bearbetade och kolorerade version av polisfotot. Färgerna har lagts till i efterhand.'],
  'severin-1918': ['Den första kända domen',{code:'Severin1918',label:'Polititidende 1918 · Sidan 243 · MyHeritage 14502157'},'Notisen anger födelsedag, yrke och längd. Polisen noterade också två små tuschprickar på vardera handen.'],
  'severin-1921': ['Signalementet i Kristiania',{code:'Severin1921',label:'Polititidende 1921 · Sidan 274 · MyHeritage 14502161'},'Den 28 mars greps Karl i Kristiania. Notisen anger att han fördes till Ålesund den 31 mars.'],
  'severin-1922': ['Frigiven den 8 maj',{code:'Severin1922',label:'Polititidende 1922 · Sidan 322 · MyHeritage 14502153'},'Notis 60 hänvisar tillbaka till frigivningslistan från 1921. Födelsedatumet och datumen för gripande och frigivning går att läsa här.'],
  'severin-frikand': ['Frikänd i juni, gripen i augusti',{code:'Severin1923',index:1,label:'Polititidende 1923 · Sidan 516 · MyHeritage 14502155'},'Den 25 juni frikändes Karl och släpptes. Polisen i Ålesund meddelade att han greps igen den 23 augusti.'],
  'severin-1923': ['Transporten till Akershus',{code:'Severin1923',label:'Polititidende 1923 · Sidan 582 · MyHeritage 14502154'},'Molde kretsfengsel uppgav att Karl dömdes den 5 september och fördes till Akershus landsfengsel den 4 oktober.'],
  'severin-1927': ['Domen i Ålesund',{code:'Severin1927',label:'Polititidende 1927 · Sidan 386 · MyHeritage 14502158'},'Båda männen dömdes den 20 maj. I notisen står Karls yrke och födelsedatum.'],
  'severin-1945': ['Förhöret om Kipperviktorget',{code:'SeverinPress',label:'Sunnmøre Arbeideravis · 25 juni 1945, s. 2 · MyHeritage 14502171'},'Familjens bild består av flera klipp. Text saknas efter ”feng-”. I Sunnmørsposten den 22 juni står uppgiften om sex månader tillsammans med tidigare böter. Längre ned i klippet återger tidningen Karls svar på misstankarna.'],
  'severin-1940': ['Karl på nummer 6',{code:'SeverinGata',label:'Møre og Romsdal fylkes adressebok · 1940–41, Ålesund s. 33 · Nasjonalbiblioteket'},'Här står Karl S. Baardsen på Øvre Strandgate 6, samma adress som Knut och Peter.'],
  'valborg-1940': ['Valborg på nummer 17 c',{code:'SeverinGata',index:1,label:'Møre og Romsdal fylkes adressebok · 1940–41, Ålesund s. 36 · Nasjonalbiblioteket'},'Andra raden gäller Valborg. Här använder hon sin förste makes efternamn, skrivet Bjaastad.'],
  'severin-1946': ['Karl och Knuts firma',{code:'SeverinAdress',label:'Møre og Romsdal fylkes adressebok · 1946–47, Ålesund s. 44 · Nasjonalbiblioteket'},'Förkortningen ”rørl.” på Karls rad står för rörläggare. Brodern Knut hade sin firma på samma adress.'],
  'severin-1965': ['Bröderna på Øvre Strandgate',{code:'SeverinPension',label:'Møre og Romsdal fylkes adressebok · 1965–66, Ålesund s. 27 · Nasjonalbiblioteket'},'Karl och Knut står båda som pensionärer på nummer 6. Johan har en annan adress.'],
  'severin-annons': ['Karls dödsannons',{code:'SeverinAnnons',label:'Sunnmørsposten · Mars 1970 · MyHeritage 14502172'},'Annonsen är daterad i Ålesund den 26 mars. Hustrun står först som ”Vallborg Bårdsen, f. Larsen”. I kyrkboken stavas förnamnet Valborg.'],
  nikolai: ['Johan Nikolai Severin Baardsen',17],
  ragnhild: ['Ragnhild Mary Baardsen',17],
  jenny: ['Jenny Regine Baardsen',17],
  laura: ['Laura Konstanse',17]
};
const galleries = {
  astrid:['astrid','morforaldrar','fadern'], maj:['maj','maj-ung','maj-aldre','fadern'],
  amanda:['amanda','morforaldrar','amanda-dod'], ferdinand:['ferdinand','morforaldrar'],
  berntine:['berntine','barnepige','kirkegaden','aspoya','berntine1891','betyg1891','hogmassa','gamlekirke','prosten','villan','familjen1905','familjen1907','berntine-bo','berntine-bo2','berntine-bo3'],
  karl:['karl-1','karl-2','karl','karl-namn','villan'], johan:['konf-westman','sibyllegatan39','betjanten','fotograf','kemigraf1896','kemigraf1897','cederquist','mosebacke1897','industrihallen1897','kasern1897','nummer59','obefintliga','lager','lager1906','familjen1905','familjen1907','villan','jansson-intyg'],
  strom:['obefintliga'],
  evald:['korkarl','arnesen','undersate','steenstrup','janson1903'],
  aldre:['jungfru1895','rotelista1900','franvaro1900','jansson1890','stina1890','stina1891','hugomattsson','flytt1885','konf-jansson','carljobb','slottsbacken6','olof1893','olof1894','son1895','bygg1897','grannar1898','arbetare1899','mantal1900','mantal1901','storgatan29','mantal1903','artillerigatan11','grovarbetare','jansson-dod','jansson-intyg','vaghalsen1902','jungfru1962'],
  annaSofia:['christinedal1852','sagaren1860','anna1864','flytt1885','jansson1890','stina1890','stina1891','neptunus1900','tjadern1903','fasadtjadern','linne1915','olof1893','son1895','bygg1897','grannar1898','arbetare1899','mantal1900','storgatan29','jungfru1895','jungfru1962'],
  olofJ:['jansson1890','stina1890','stina1891','flytt1885','carljobb','olof1893','olof1894','jungfru1895','vaghalsen1902'],
  olofAlbert:['flytt1885','olofalbert1886','jungfru1895'], carlJohan:['carljohan1873','vaghalsen1902'],
  johnAlfred:['flytt1885','olof1893','jungfru1895'],
  erik:['fadern'], vittne:['jansson-intyg'], hedvig:['jansson-intyg'],
  marianne:['familjen1905','familjen1907','berntine-bo'], margareta:['familjen1905','familjen1907','berntine-bo3','berntine-bo'],
  bernt:['bernt','bernt-regine','bernt1872','berntgrupp','marie1912','okand1913','huset1915','peterbrev1','peterbrev2','bernt1920','oljekontor','oljehus','oljelager','lina1918'],
  peter:['peter','peter1908','banken1915','huset1915','peterbrev1','peterbrev2'], nikolai:['nikolai','lina1918'],
  regine:['regine','bernt-regine','regine-atelje'], marie:['marie','marie1913','marie1912','regine-atelje'],
  severin:['severin-album','severin-17394','severin-farg','severin-1945','kirkegaden','severin-1918','severin-1921',
    'severin-1922','severin-frikand','severin-1923','severin-1927','severin-1940','valborg-1940',
    'severin-1946','severin-1965','severin-annons','severin','severin-sv'],
  valborgLarsen:['valborg-1940','severin-annons']
};
const labels = {
  annaSofia:'Anna Sofia', olofJ:'Olof', olofAlbert:'Olof Albert', carlJohan:'Carl Johan', johnAlfred:'John Alfred',
  berntine:'Berntine', bernt:'Bernt', regine:'Regine', knut:'Knut', peder:'Peder Johan', ane:'Ane Marie', laura:'Laura',
  marie:'Marie', betty:'Betty', johan:'Johan Emil', aldre:'Carl Evald Jansson', evald:'Evald Janson', erik:'Erik Jansson',
  karl:'Karl Evald', astrid:'Astrid', maj:'Maj-Britt', ferdinand:'Johan Ferdinand', amanda:'Amanda', marianne:'Marianne',
  margareta:'Margareta', bernhard:'Bernhard', augusta:'Augusta', severin:'Karl Severin', peter:'Peter',
  nikolai:'Johan Nikolai', jenny:'Jenny', ragnhild:'Ragnhild', vittne:'J. E. Westman', hedvig:'Hedvig',
  signe:'Signe', louise:'Louise', bertil:'Bertil', gustaf:'Gustaf Helmer', nils:'Nils Artur', strom:'Karl Ström',
  magdalena:'Magdalena', jensine:'Jensine', birger:'Birger', farbror:'Johan Andreas', andreas:'Andreas',
  arnvid:'Arnvid', myre:'Nikolai', paulsen:'Bernhard Paulsen', edmund:'Edmund', kristine:'Kristine',
  ruth:'Ruth', petter:'Petter', reidar:'Bernt Reidar', sigvart:'Sigvart'
};
// Förgrundspersoner i årets berättelse. Personregistret omfattar även fördjupningen.
const foreground = {
  1890:'knut berntine regine bernt',1891:'berntine johan aldre',1892:'laura ane bernt peder regine',
  1893:'aldre johnAlfred annaSofia olofJ berntine',1894:'johan aldre annaSofia',1895:'johan aldre',1897:'johan berntine',1898:'johan strom',1899:'astrid berntine marianne',
  1900:'berntine evald marianne aldre',1901:'berntine evald margareta marianne annaSofia',1902:'johan aldre evald berntine',1903:'karl berntine johan aldre',
  1904:'berntine evald johan',1905:'johan berntine marianne margareta karl',1906:'berntine johan',
  1907:'berntine johan marianne margareta karl',1908:'bernhard berntine',1909:'peder bernhard',1910:'regine bernt peter marie severin',
  1930:'karl berntine bernt',
  1912:'knut magdalena ragnhild bernt regine',1915:'betty edmund kristine laura peter bernt',1920:'astrid augusta maj',
  1913:'aldre annaSofia',1914:'johan berntine karl',1917:'margareta karl johan',1918:'marianne bertil berntine karl',1919:'karl',1921:'astrid augusta signe louise karl',1922:'astrid maj karl',
  1923:'maj astrid amanda ferdinand',1924:'maj erik astrid',1925:'karl',1927:'marie sigvart regine',1929:'jensine birger jenny',
  1931:'astrid maj amanda ferdinand',1933:'astrid maj',1935:'astrid',1937:'amanda maj ferdinand',
  1939:'aldre vittne hedvig johan',1948:'marianne peder berntine',1951:'berntine marianne margareta karl'
};
const featured = {
  1892:['laura','regine'],1915:['laura','peter'],
  1891:['aspoya'],1893:['jungfru1895'],1894:['betjanten'],1895:['fotograf'],1896:['kemigraf1897'],1897:['mosebacke1897'],1900:['korkarl'],1901:['mantal1901'],1904:['lager'],1913:['artillerigatan11'],
  1890:['knut','regine'],1899:['astrid','amanda','ferdinand'],1905:['familjen1905'],1906:['berntine'],1907:['villan'],
  1910:['peter','marie','severin'],1912:['knut','ragnhild','bernt-regine'],1914:['sundberg1912'],1917:['kyrkan'],1918:['karl-1'],
  1921:['astrid','karl-1'],1922:['astrid','maj','karl-1'],1923:['morforaldrar'],
  1924:['fadern'],1926:['karl-2'],1928:['karl-2'],1930:['karl-2'],1932:['karl-2'],
  1937:['amanda','maj'],1939:['jansson-intyg'],1943:['karl-2'],1951:['berntine-bo']
};
const documentsByYear = {
  1911:['regine-atelje'],1912:['bernt-regine','marie1912','regine-atelje'],
  1915:['banken1915','huset1915','peterbrev1','peterbrev2'],1918:['lina1918'],1920:['bernt1920','oljekontor','oljehus','oljelager'],
  1891:['aspoya','kirkegaden','barnepige','berntine1891','betyg1891','hogmassa','gamlekirke','prosten','konf-jansson','konf-westman','prasterna','sibyllegatan39','carljobb','hugomattsson','slottsbacken6'],
  1893:['jungfru1895','jansson1890','stina1890','stina1891','olof1893','flytt1885','olofalbert1886','carljohan1873','vaghalsen1902','jungfru1962'],
  1894:['betjanten','olof1894','son1895','jungfru1895'],1895:['son1895','betjanten','fotograf','kemigraf1896','kemigraf1897'],1896:['kemigraf1897','bygg1897','cederquist'],1897:['mosebacke1897','industrihallen1897','kasern1897','nummer59'],
  1898:['nummer11','nummer59','kasern1897','obefintliga'],1900:['korkarl','rotelista1900','mantal1901','franvaro1900','neptunus1900','arnesen','undersate','konf-jansson','son1895','grannar1898','arbetare1899','mantal1900'],1901:['steenstrup','janson1903','mantal1901','neptunus1900','storgatan29','grannar1898','christinedal1852','sagaren1860','anna1864','tjadern1903','fasadtjadern'],
  1902:['obefintliga','steenstrup','janson1903','rotelista1900'],1903:['mantal1903','janson1903'],1904:['lager','korkarl'],1906:['berntine','lager1906'],
  1913:['artillerigatan11','grovarbetare','linne1915','mantal1900','marie1913','okand1913'],1914:['sundberg1912','trappan','hagaskola'],1916:['kyrkan'],1917:['kyrkan','familjen1907'],
  1907:['villan','familjen1907','familjen1905'],1922:['fadern'],1923:['morforaldrar'],1924:['fadern'],
  1930:['bernt-regine'],1937:['amanda-dod'],1939:['jansson-intyg','jansson-dod'],1951:['berntine-bo','berntine-bo2','berntine-bo3']
};
function photo(id) {
  return typeof embeddedPhotos==='undefined' ? 'kronika/portratt/'+id+'.jpg' : embeddedPhotos[id];
}
const water = key => typeof embeddedPictures==='undefined' ? 'kronika/bilder/'+key+'.webp' : embeddedPictures[key];
// Nyckeln är alltid det fotografi som målningen bygger på.
const painted = new Set(['maj','astrid','amanda','ferdinand','karl-1','regine','bernt','knut','peter',
  'bernhard','marie','severin','nikolai','ragnhild','jenny','laura']);
function portraitImage(key) {
  return painted.has(key) ? water('portratt-'+key) : photo(key);
}
function credit(id) {
  const [,ref]=album[id];
  if(typeof ref==='object') return ref.label;
  if(typeof ref==='string') return 'MyHeritage · Profilbild i familjens träd, '+ref;
  return ref>100 ? 'MyHeritage · Johansson · Bild '+ref : 'Familjens Baardsen-utredning · Sida '+ref;
}
function photosOf(id) { return galleries[id] || (album[id] ? [id] : []); }
function faceOf(id) {
  if(id==='berntine') return null;
  if(id==='karl') return 'karl-1';
  return album[id] ? id : null;
}
function eventPeople(row) {
  return foreground[row.year]?.split(' ') || row.who;
}
function eventAlbum(row) {
  if(row.year===1902) return `<button class="note" data-go="norway">
    <span>Stockholm · Kristiania</span><em>Westman eller Jansson?</em>
    <span>Jämför källorna ${svg('right')}</span></button>`;
  const cast=eventPeople(row);
  const keys=featured[row.year] || cast.map(faceOf).filter(Boolean).slice(0,3);
  if (!keys.length) return '<div class="object '+row.object+'" aria-hidden="true"></div>';
  const prints = keys.map(key=>{
    const caption = ({jungfru1895:'Jungfrugatan, cirka 1895',artillerigatan11:'Artillerigatan 1–11',villan:'Hagavägen 60, 1912',familjen1905:'Barnens tre rader',mantal1900:'Stockholm, 1900',mantal1901:'Stockholm, 1901',
      'berntine':'Berntines namnteckning','karl-namn':'Karl Evalds namnteckning',
      'fadern':'Barnavårdsakten','morforaldrar':'Amanda och Johan Ferdinand',
      'jansson-intyg':'Intyget från 1939','berntine-bo':'Bouppteckning nr 230',
      'bernt-regine':'Regine och troligen Bernt','karl-1':'Karl Evald','karl-2':'Karl Evald'})[key] || labels[key] || album[key][0];
    return `<button data-photo="${key}" class="print" aria-label="Visa bild. ${album[key][0]}">
      <img loading="lazy" src="${photo(key)}" alt=""><span>${caption}</span></button>`;
  }).join('');
  const archive = ['jungfru1895','artillerigatan11','aspoya','mantal1900','mantal1901','sibyllegatan39','betjanten','fotograf','kemigraf1897','mosebacke1897','sundberg1912','lager','korkarl','grovarbetare'].includes(keys[0]);
  return `<div class="prints ${archive?'archive ':''}count-${keys.length}" data-motif="${keys[0]}">${prints}</div>`;
}
function imageList(ids) {
  if(!ids?.length) return '';
  return '<div class="photos">'+ids.map(key=>`<button data-photo="${key}"><img src="${photo(key)}" alt=""><span>${album[key][0]}</span></button>`).join('')+'</div>';
}
