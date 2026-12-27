// År, plats, motiv, datum, ämne, rubrik, händelse, fördjupning, källor, personer.
// Källkoderna följer KÄLLOR.md. Några enskilda personposter har egna kortnamn.
const years = [
  [1890, 'alesund', 'vagga', '23 mars', 'Födelse', 'Berntine får en lillebror',
    'Berntine Baardsen har just fyllt tretton när lillebror Knut föds. En dag ska hon få en son i Stockholm. Vi söker hans far, och vi undrar om sonen i sin tur var far till vår mormor.',
    'Tio dagar efter Berntines trettonårsdag föds Knud Anton Martin i Ålesund. Pastor Grimnæs döper honom hemma den 28 april. Dopet bekräftas i kyrkan den 1 juni. I senare handlingar kallas han Knut.\n\nBerntine föddes i Borgund den 13 mars 1877. Hon var fem år när föräldrarna Bernt och Regine gifte sig.\n\nTvå generationer senare leder DNA-spåren hit. Vem var far till Berntines son Karl Evald? Och var det han som fick ett barn med vår gammelmormor Astrid? I båda födelseböckerna står rutan för fadern tom.',
    'Knut NB1 NB2 R07 R51 H', 'berntine knut bernt regine'],

  [1891, 'alesund', 'bok', '5 april', 'Konfirmation', 'Tre konfirmander',
    'I Ålesund konfirmeras Berntine, fjorton år och redan barnflicka. I Stockholm skriver prästerna in Johan Emil Westman och Carl Evald Jansson i samma konfirmationsbok. En dag ska Berntines son bära den enes förnamn och den andres efternamn.',
    'På nyårsdagen är Berntine ännu tretton. Hos familjen Lied på Kirkegaden finns fem barn. Yngst är Johanne Fredrikke, född i april året innan. På sin egen folkräkningssedel står Berntine som ”Barnepige”, barnflicka. På samma gata bor hennes föräldrar och fyra bröder. Hennes far Bernt Olaus är sjöman och fiskare.\n\nSöndagen efter påsk börjar högmässan redan halv tio. Prosten Moe ska predika, meddelar lokaltidningen. Kyrkboken rymmer 42 pojkar och 40 flickor den dagen. Tredje flickan från slutet är Berntine Marie Inga Baardsen. På fotografiet syns hennes kyrka till vänster och den gamla skolan på Aspøya till höger. Vi vet ännu inte om hon gick där.\n\nSlå upp ”Gossar 1891” i Hedvig Eleonora. På J bor Carl Evald Jansson på Jungfrugatan 36. Tolv uppslag längre fram, under Vestman, hittar vi Johan Emil Westman på Sibyllegatan 39. Vid Carl Evalds namn står Th. Carlson. Johan Emils präst heter också Westman, med förnamnet Emil. De båda prästerna finns på samma sida i Svenskt porträttgalleri. Vi har ännu inget gruppfoto från 1891 och vet inte om pojkarna gick i samma skola.\n\nJohan Emil föddes i Stockholm den 6 september 1876 och Carl Evald den 3 oktober, bara 27 dagar senare. Den ene föddes vid Klockgjutaregränd, den andre på Saltmätaregatan 12 D.\n\nRedan hösten 1882 finns båda familjerna i samma rote i Adolf Fredrik. Westmans är skrivna på Luntmakaregatan 65 och Janssons på Kungstensgatan 28. Från 1885 till 1894 kan vi följa pojkarna i samma församling, Hedvig Eleonora. De kan ha känt varandra. Vi har ännu inte hittat dem på samma barndomsadress.\n\nCarl fyller femton i oktober. Under hans namn i nästa års mantalslängd står två rader om en anställning hos grosshandlare Mattsson på Slottsbacken 6. Slår vi upp adressen hittar vi Hugo Mattsson, agent för Liljedahls glasbruk. Tretton år senare trycker Hvar 8 Dag ett porträtt av grosshandlaren. Vi kan se hur han såg ut, men vad pojken fick göra på kontoret är ännu okänt.',
    'R104 A27 A39 A42 NB4 NB5 NB8 NB53 NB54 NB55 NB56 NB57 NB58 NB59 R81 R82 A35 R98 R12 R16 R17 R23 R83 A25 A26 R84 R18', 'berntine bernt johan aldre olofJ annaSofia'],

  [1892, 'hareid', 'vagga', '18 mars', 'Födelse', 'Två barn på sjutton dagar',
    'I Hareid föder Ane Marie Andreasdatter dottern Laura Konstanse. Båda dopböckerna anger Berntines far, den gifte fiskaren Bernt Baardsen, som barnets far.',
    'Den 4 april föder Bernts hustru Regine en son i Ålesund. Han får namnet Peder Johan. I dopböckerna har alltså Laura och Peder samma far och olika mödrar.',
    'NB24 Peder', 'laura ane bernt regine peder berntine'],

  [1893, 'stockholm', 'bok', '25 mars', 'Jungfrugatan 36', 'Den siste av fyra bröder',
    'Under Olof och Anna Sofia i mantalslängden står två pojkar, Karl och John. Den 25 mars dör tioårige John Alfred i difteri på epidemisjukhuset. Av Olof och Anna Sofias fyra söner är bara sextonårige Carl Evald kvar.',
    'På fotografiet ser vi Jungfrugatan ett par år senare. Följ vänstra sidan förbi redskapsboden. Det andra huset med avskuret hörn är nummer 36. Här bor snickeriarbetaren Olof Jansson med sin familj. I folkräkningen 1890 kan vi läsa var föräldrarna kommer ifrån. Olof är född i Sunne i Värmland, Anna Sofia i Fröskog i Dalsland. Läs en rad till efter pojkarna. Där står änkan Stina Larsdotter, född 1818. Allt talar för att det är deras mormor.\n\nDen första sonen heter Olof Albert. Den andra, Carl Johan, dör tio månader gammal på Saltmätaregatan 12 D. Två år senare föds ännu en Carl på samma adress. Han får också namnet Evald. Sist kommer John Alfred.\n\nNär familjen flyttar till Hedvig Eleonora 1885 följer tre pojkar med. Olof Albert konfirmeras året därpå. Ovanför hans namn i konfirmationsboken skriver någon senare in hans dödsdag, den 2 mars 1887. Han blev femton år.\n\nNu, sex år senare, låter Anna Sofia och Olof sätta in en dödsannons för lillebror John Alfred i Svenska Morgonbladet. De nämner en bror.\n\nTolv dagar före Johns död fyller Berntine sexton. Dopboken i Borgund och konfirmationsboken i Ålesund anger den 13 mars. En senare flyttattest kommer att ange augusti. Var hon bor på sin sextonårsdag är fortfarande okänt.',
    'R22 R99 R111 R104 R120 R122 R16 R23 R100 R17 R101 R102 S57 R105 A38 A40 A08 NB1 NB5 NB6', 'aldre johnAlfred annaSofia olofJ olofAlbert carlJohan berntine'],

  [1894, 'stockholm', 'vaska', '6 november', 'Flytt till Norrbyås', 'Betjänten på Sörby',
    'I oktober tar artonårige Johan Emil ut flyttattest i Stockholm. I november skriver prästen i Norrbyås in honom som betjänt på Sörby säteri. Det är det första yrke vi har hittat för honom.',
    'På Jungfrugatan förlorar Carl Evald sin far. Olof dör i lungtuberkulos den 31 januari, tio månader efter John Alfred. I Svenska Morgonbladet kallar Anna Sophia honom ”min älskade make snickaren Olof Jansson”. När nästa mantalslängd upprättas står hon som änka. Under hennes namn står ett enda barn, sonen Carl, född 1876.\n\nI Stockholm har prästen rättat resmålet till Norrbyås. Där hittar vi Joh. Emil Vestman på rad 20 i årets inflyttningsbok. När han flyttar igen får vi också hans födelsedag, den 6 september 1876.\n\nHemma i Ålesund den 24 juli får Berntine en lillasyster. Regine och Bernt kallar henne Marie Karoline. Det skiljer sjutton år mellan systrarna. Marie döps den 16 september. Fadern står som fiskare. När Marie konfirmeras i mars 1909 har Berntine redan flyttat till Sverige med tre egna barn.',
    'R103 R105 S58 R106 A38 Marie R09 R84 R85', 'marie berntine regine bernt johan aldre olofJ annaSofia johnAlfred'],

  [1895, 'stockholm', 'bok', '15 november', 'Inflyttning', 'Fotografen och tryckplåtarna',
    'I maj lämnar betjänten Johan Emil Sörby. I november skriver prästen i Stockholm ”Fotograf” vid nittonåringens namn. I mantalslängden får vi veta var han går i lära.',
    'I längden för 1895 står artonårige Carl Evald och hans mor på Jungfrugatan. I marginalen har någon antecknat hyran, 250 kronor. Johan Emil byter både yrke och bostad.\n\nFlyttningsattesten från Norrbyås är daterad den 27 maj. Samma datum står vid hans namn i Maria Magdalena. I kanten av samma bok har någon redan skrivit nästa kapitel i hans liv, ”till Svea Art.”\n\nJohan Emil bor på Badstugatan 37 på Söder. Arbetet finns på andra sidan vattnet. I två mantalslängder står han som kemigrafelev hos Justus Cederquist på Barnhusgatan 4. Här gör man tryckplåtar av fotografier.\n\nLängderna för 1896 och 1897 berättar om slutet av året före. Vi vet ännu inte när han började eller om han själv tog några av bilderna. Badstugatan på Söder är en annan gata än Lilla Badstugatan i Adolf Fredrik, dit han kommer 1903.\n\nDen 9 oktober gifter sig treåriga Laura Konstanses mor Ane Marie med fiskaren Andreas Eliassen i Hareid. I december får Laura en lillasyster, Betty Kristine. I vigselboken kallas Andreas för Løset. När Betty föds i Brandal den 15 december antecknar dopböckerna honom som Andreas Eliassen Røren. Det finns inget belägg här för att Bernt Baardsen skulle vara Bettys far.',
    'R85 R86 R92 R93 A27 A30 A31 R13 R02 NB27 NB37 R106', 'ane andreas laura betty bernt johan aldre annaSofia'],

  [1896, 'kristiania', 'vaska', 'År 1896', 'Flytt', 'Berntine lämnar Ålesund',
    'Berntine flyttar från norska västkusten till Kristiania, dagens Oslo. I utflyttningsboken står året för resan. Själva attesten skrivs först tre år senare.',
    'Attesten är daterad den 8 juni 1899. Samma datum dyker upp i Stockholm när Berntine föder sin son 1903. Hur hon reste eller vad hon arbetade med i Kristiania framgår inte här.\n\nSamma år i Stockholm lockar Johan Emils arbetsgivare med zinkklichéer ”fint och snabbt”. En kemigraf för över en bild till en metallplåt med hjälp av ljus. Sedan etsas plåten så att bilden går att trycka tillsammans med texten. I en annons i augusti söker ateljén en pojke till arbetet. Johan Emil finns redan i den föregående mantalsuppgiften.\n\nLängden för 1897 speglar slutet av 1896. Där finns också Carl Evald. Han står under sin mor, timmermansänkan Anna Sofia Jansson, som byggnadshantlangare. I namnregistret kallas han Karl Edvard. Nummer 2570 leder tillbaka till rätt familj på Jungfrugatan.',
    'NB6 R07 R92 R93 A27 A30 A31 S54 R107', 'berntine johan aldre annaSofia'],

  [1897, 'stockholm', 'brev', '9 november', 'Militärtjänst', 'Artillerist nummer 59',
    'Kemigrafeleven från Barnhusgatan blir artillerist nummer 59 vid Svea artilleris sjätte batteri. Berntine har redan flyttat till Kristiania. Det dröjer åtta år innan de skriver sina namn bredvid varandra i en norsk vigselbok.',
    'Från vattentornet vid Mosebacke torg fotograferar C. J. Gimberg Stockholm. Från industrihallens minareter på Djurgården tar han en andra vy. Under båda bilderna får Justus Cederquist äran för arbetet med tryckplåtarna. Om Johan Emil hjälpte till vet vi inte.\n\nBläddra till sidan 74 i andra bandet. Där står soldater uppställda framför Svea artilleris kasern. W. Lamm tog fotografiet. I november, samma månad som redaktören undertecknar förordet, skrivs Johan Emil in i regementets församling. Han kommer från Maria Magdalena på Södermalm.\n\nHur Johan Emil och Berntine lärde känna varandra vet vi ännu inte. Innan vi hittar Johan Emil hos Berntine försvinner han ur sikte i Stockholm.',
    'R13 R86 R93 R94 A32 A33 A34 NV NB6', 'johan berntine'],

  [1898, 'rymningen', 'bok', '15 juli', 'Militärtjänst', 'Två artillerister rymmer',
    'Nummer 59 är borta. Det är nummer 11 också. Vid sjätte batteriet på Svea artilleriregemente saknas plötsligt både Johan Emil Westman, 21, och Karl Ström, 18.',
    'I mantalslängden står de på var sin sida av samma lista över sjätte batteriet. På två olika sidor i regementets kyrkbok står samma rymningsdag, den 15 juli 1898. Nummer 11, Karl Gottfrid Teodor Ström, fyllde arton för knappt tre veckor sedan.\n\nSprang de ut genom porten tillsammans? Det är så vi har föreställt oss det på bilden. Prästen nöjer sig med datumet. Vart de tog vägen skriver han ingenting om.\n\nVid sin vigsel i Kristiania 1906 berättar Johan Emil om flera år i Norge. Bruden, Berntine Baardsen, har då tre barn. När hon lät döpa sina båda döttrar uppgav hon ett helt annat namn på fadern.\n\nKan Johan Emil ha tagit ett annat namn för att slippa bli igenkänd? Vi vet att en annan rymling, Bergqvist, greps efter sin återkomst till Sverige. Vi har inte hittat någon begäran att få Johan Emil utlämnad från Norge, eller något där han själv berättar om rymningen.',
    'R13 R94 R01 A34 NV NM NP Kasernen Uniform L11', 'johan strom berntine evald'],

  [1899, 'hammar', 'vagga', '4 maj', 'Födelse', 'Två flickor föds',
    'I maj föds vår gammelmormor Astrid i Hammar. I december föder Berntine sitt första barn, Marianne, i Kristiania. Frågan är om Astrid och Mariannes lillebror någonsin möttes i Stockholm.',
    'Johan Ferdinand Karlsson och Amanda Karlsdotter ger dottern namnen Astrid Elvira Ingeborg. Astrid döps den 30 juni. Familjen bor i Fridenslund i Lidan och hennes far arbetar vid vaskverket.\n\nDen 28 december föder Berntine dottern Marianne i Kristiania. Det skiljer knappt åtta månader mellan flickorna.\n\nTre dagar senare, på årets sista dag, för regementsförsamlingen i Stockholm över Johan Emil Westman och Karl Ström till listan över ”obefintliga”. Båda namnen står på sidan 390.',
    'R48 NM NF R13 R01 R07 R51 H', 'astrid amanda ferdinand berntine marianne johan strom karl'],

  [1900, 'kristiania', 'fonster', '3 och 31 december', 'Två folkräkningar', 'Två städer, 28 dagar',
    'Den 3 december räknas körkarlen Evald Janson som närvarande hos Berntine i Kristiania. Den 31 december står Karl Evald Jansson i Stockholms folkräkning. Båda är födda i Stockholm 1876.',
    'När Marianne döps i Kampen den 29 juli uppger Berntine att körkarlen Evald Janson är far. Båda står som ogifta. Den 3 december står de som gifta i folkräkningen. Alla tre heter Janson och är markerade som närvarande. På Gøtheborgsgaden 5 hyr de ett rum och kök för femton kronor i månaden. Evald kör varor åt en livsmedelshandel.\n\nI nästa års adressbok står ”Jansen, Evald” på samma adress. Efter yrket ”Kjørekarl” står arbetsgivarens namn inom parentes, O. Chr. Arnesen. Under A hittar vi en handlare i kolonialvaror och livsmedel på Torvgaden 13 A. Namnet och branschen stämmer. Ingen lönelista binder ännu ihop dem.\n\nEvald är enligt folkräkningen född 1876 i Stockholm. I kolumnen för medborgarskap står ett n för norsk. Vi vet inte vem som lämnade den uppgiften. Förnamnet Carl saknas.\n\nI Sverige står arbetaren Karl Ewald Jansson, född 76, på Jungfrugatan 36 i Stockholms mantalslängd. Det är adressen från hans konfirmation. På raden ovanför står timmermansänkan Anna Sofia Jansson, född 43. De har skilda nummer. I längderna för 1895, 1896 och 1897 står det lilla ord som förklarar hur de hör ihop. Framför Carls namn står ”son”.\n\nMen den längden beskriver slutet av 1899. Ett år senare finns Karl Evald på Storgatan 6. På raden före honom står Johan August Söderström och strax efter kommer Carl Hagström.\n\nSlå upp Stockholms folkräkning den 31 december. Där står de tre i precis samma ordning. Vid Karl Evald finns en detalj till. Efter ”76” står ”Ad. Fredr.”, församlingen där Carl föddes. Han är ogift och mantalsskriven i huset. Fältet för frånvaro är tomt.\n\nHär skiljer sig källorna åt. I Norge antecknas att körkarlen är på plats. I Stockholm får vi veta var arbetaren är skriven. Kan det vara samma man? En resa ryms mellan datumen. Någon sådan resa har vi ännu inte kunnat belägga.\n\nI Ålesund räknas den 3 december Berntines föräldrar Bernt och Regine och sex av barnen i Hessengaarden på Kirkegade. En av bröderna är Johan Nikolai Severin.',
    'NF NM R12 R16 R17 R13 NB10 R77 KA1 R81 R78 R112 R113 A27 R106 R107 R108', 'berntine evald marianne aldre johan annaSofia bernt regine nikolai'],

  [1901, 'kristiania', 'vagga', '30 januari', 'Födelse', 'Två döttrar till Evald',
    'När Margareta föds är Marianne tretton månader. Vid dopet uppger Berntine samma namn på fadern ännu en gång. Körkarlen Evald Jansson är född 1876. I Stockholm finns en arbetskarl med nästan samma namn och samma födelseår.',
    'Margareta döps den 13 oktober. Precis som vid Mariannes dop står båda föräldrarna som ogifta.\n\nPå nyårsafton hittar vi familjen på tredje våningen i Steenstrups Gade 7. Berntine står som hustru och flickorna som Mariane och Margareta Janson. Körkarlen är född i Stockholm 1876. Han står som körkarl på just den adressen i Kristianias adressböcker både 1902 och 1903.\n\nI Stockholms mantalslängd för 1901 står arbetskarlen Karl Evald Janson på Storgatan 6. Uppgiften avser slutet av 1900, nära den dag Evald räknades som närvarande hos Berntine. På raden står ”76”. Rätt namn och rätt födelseår. Mantalslängden ger oss ingen födelsedag.\n\nTvå dop och två folkräkningar. Fyra gånger på sjutton månader hittar vi namnet Evald Janson eller Jansson. Alla fyra gångerna står Johan Emil Westman bland de ”obefintliga” hemma i Stockholm.\n\nI Stockholm får lägenhet 42 på Jungfrugatan en ny hyresgäst. Vart tar Anna Sofia vägen? På Storgatan 29 står en änka med rätt namn och födelseår. Bredvid henne hittar vi Stina Larsdotter och strykerskan Kristina Jakobsson, precis som på Jungfrugatan 1898. I 1902 års längd står de tre åter tillsammans. Carl Evald är skriven på samma gata, i nummer 6.\n\nPå Anna Sofias flyttpapper från 1885 stod ett frågetecken för födelseorten. Nu får vi svaret. På både hennes och Kristinas rad i folkräkningen står Fröskog. Där hittar vi en sågare, hans hustru och åtta barn. Barnens initialer och födelseår tyder på att Stina är Anna Sofias mor och Kristina hennes syster.\n\nDen 10 juni 1864 skrevs pigan Anna Sofia Jacobsdotter ut från Christinedal till Stockholm. Hon var tjugoett år. Vi hittar sedan fem flyttnotiser från Christinedal till Stockholm. Först Christina 1873. Sedan Betty, Johan och Lars Gustaf. Sist änkan Stina med dottern Mathilda 1878. Alla sex har samma sida i husförhörslängden. Nu, nästan fyrtio år efter Anna Sofias flytt, följs kvinnorna åt från hus till hus. I hörnet av Tyskbagargatan och Sibyllegatan kommer Kristina att driva en strykinrättning.',
    'NP N01 NM NF R01 R13 R78 R16 KA2 KA3 A27 R108 R109 R110 R111 R112 R113 R115 R116 R117 R118 R119 R120 R121 R122 A43 A44', 'berntine evald marianne margareta johan aldre annaSofia'],

  [1902, 'stockholm', 'bok', '28 november', 'Kyrkobok', 'Lånade han Janssons namn?',
    'I dag stryks Johan Emil från regementets lista över obefintliga. Medan han stod där uppgav Berntine två gånger att hennes barns far hette Evald Janson. Kan rymlingen ha använt namnet på en pojke han kände från Östermalm?',
    'Den 15 juli 1898 rymde Johan Emil. Först den 31 december 1899 fördes han till de obefintliga. Nu, den 28 november 1902, skriver regementet ut honom till Adolf Fredrik. Inget av datumen berättar när han passerade gränsen.\n\nTvå dop och två folkräkningar i Kristiania ryms mellan de sista två datumen. Om Johan Emil ville hålla sig undan kan han ha använt ett annat namn. Vi vet varken att han gjorde det eller vilket namn Berntine först fick höra.\n\nMen tänk om Evald faktiskt hette Janson? Carl Evald Jansson i Stockholm var född i rätt stad och rätt år. I december 1900 är han skriven på Storgatan 6. Ett år senare finns Hagström kvar i huset, men nu hittar vi ingen Karl Evald där. Vi har ingen uppgift om vart han tog vägen.\n\nOch namnet försvinner inte ur tryck i november. I adressboken för 1903 står körkarlen kvar på Steenstrups Gade 7. Vid genomgången av folkräkningarna för 1902 och 1903 hittar vi däremot inte familjen i det huset. En tryckt adress kan leva kvar efter en flytt.',
    'R13 R01 R02 R12 R16 R17 R18 R77 R78 R80 R112 R114 NM NF NP N01 R81 R82 KA2 KA3 N02 N03', 'johan aldre evald berntine'],

  [1903, 'stockholm', 'vagga', '20 april', 'Födelse', 'Westman eller Jansson?',
    'På Södra BB föder Berntine en son. Hon ger honom samma båda förnamn som Jansson i Stockholm. Som vuxen ska han heta Karl Evald Westman. I födelseboken står ingenting om pojkens far.',
    'Vid dopet den 28 april skrivs namnet Karl Ewald. I födelseboken står modern som ogift Berntine Marie Inga Baardsen. Där finns också datumet för attesten från Ålesund, den 8 juni 1899. Vi kan följa henne från Ålesund till Kristiania och nu till Stockholm. När hon reste till Sverige och varför är ännu okänt.\n\nFem veckor före födseln, den 16 mars, skrevs Johan Emil Westman in på Lilla Badstugatan 1 som ogift före detta artillerist. Adressen hör till samma fastighet som Saltmätaregatan 12 D, där Carl Evald Jansson föddes 1876. Janssons familj finns på en annan adress redan 1882. I november 1903 skrivs Johan Emil på Roslagsgatan 16.\n\nPå Linnégatan 65 finns i årets mantalslängd, som speglar slutet av 1902, en arbetskarl med namnet Karl Evald Janson. Återigen står det ”76” i kolumnen för födelseår. Det är tredje gången vi hittar den kombinationen i Stockholm, men fortfarande utan dag och månad.\n\nVar det Jansson? Vid båda systrarnas dop i Kristiania uppger Berntine körkarlen Evald Janson som far. Stockholmsbon Carl Evald Jansson har samma förnamn som pojken, med en annan stavning. Vi vet ännu inte om han var körkarlen. Och uppgifterna vid flickornas dop gäller bara flickorna.\n\nVar det Westman? Johan Emil berättar senare att han har tillbringat flera år i Norge. I Kristiania 1905 står han som husfar och Karl som son. I födelseboken här i Stockholm har pojken ännu inget efternamn. Inget i den visar om någon av männen var hans far.',
    'R07 NB6 R02 R04 R16 R77 R78 R79 NM NP NV N04 N05 R08 A08 R23 KA3 A27', 'berntine karl johan aldre evald marianne margareta'],

  [1904, 'kristiania', 'fonster', '31 december', 'Folkräkning', 'En lagerarbetare i Kristiania',
    'Berntine är tillbaka i Kristiania med alla tre barnen. I hushållet står nu lagerarbetaren Emil Vestman. Bytte körkarlen namn och arbete, eller träffade Berntine en annan man?',
    'På andra våningen i Lochmanns Gade 4 finns Marianne, Margareta och lille Karl från Stockholm. Emil är antecknad som frånvarande. Han uppges vara född i Stockholm 1876, precis som körkarlen Evald i de tidigare folkräkningarna. Båda vuxna står som gifta och inflyttade 1904.\n\nMellan nyårsafton 1901 och den här kvällen saknar vi en norsk hushållslista som kan förklara varför namnet ändras. Det kan också ha funnits två män i Berntines liv. Vem som var far får vi pröva för vart och ett av barnen.\n\nI adressboken för 1904 hittar vi ingen säker träff på de sidor där vi väntat oss namnen. Årgången 1905 har däremot Emil Westman som lagerarbetare på Lochmanns Gade 4. Det är samma adress som i folkräkningen. Vi har ingen arbetsgivare för Emil att jämföra med O. Chr. Arnesen.',
    'N04 NF N01 NM NP N05 R13 KA1 KA3 KA4 KA5', 'berntine johan evald marianne margareta karl'],

  [1905, 'kristiania', 'brev', '31 december', 'Folkräkning', '”Datter, datter, søn”',
    'På nyårsafton står Johan Emil Westman som husfar i Kristiania. Under honom och Berntine står två döttrar och en son. Det är tre dagar kvar till bröllopet.',
    'För en gångs skull får vi hela födelsedatumet. Den 6 september 1876 är artilleristen Johan Emils födelsedag. I kolumnen ”Stilling i familien” står det ”datter” för Marianne och Margareta och ”søn” för Karl Evald. Ingen av de tre betecknas som adoptivbarn.\n\nI listan står inflyttningsåret 1902 för Johan Emil. Året före stod det 1904. I kolumnen för vistelseort skymtar Stockholm i en rättelse. Och mycket riktigt, sedan den 2 februari är Johan Emil skriven på Saltmätaregatan 12 C i Stockholm. Här ser vi hur en man kan finnas i båda städernas böcker samtidigt.\n\nI Stockholm kallas han arbetare i januari. I Kristiania är han lagerarbetare. På hans rad står ”Svensk” i kolumnen för medborgarskap. På sonens rad står där ”Stockholm”. En ensam uppgift i den kolumnen kan knappast avgöra vem körkarlen var.',
    'N05 N04 R12 NV R06 R02 A08 R16 R17 L09 L10 R05 NF KA5', 'johan berntine marianne margareta karl aldre'],

  [1906, 'kristiania', 'ringar', '3 januari', 'Vigsel', 'Berntine skriver under som Westman',
    'Berntine och Johan Emil gifter sig borgerligt. Han skriver ”J.E. Westman”. Hon skriver ”Berntine Westman”. Tre barn bär redan hans namn.',
    'Tjänstepigan Berntine och lagerarbetaren Johan Emil planerar att resa till Stockholm inom några dagar. Brudparet uppger Schleppegrells Gade 5 som tillfällig bostad. I årets adressbok står lagermannen E. Westman på den adressen. I protokollet står brudgummens namn som Johan Emil Westmann. Han skriver själv ”J.E. Westman” och hon ”Berntine Westman”.\n\nJohan Emil berättar att han har vistats omkring fem år i Norge med tillfälliga resor till Sverige. Räknar vi bakåt hamnar vi kring 1901, året då Margareta föddes. Marianne var då redan ett år. Om Johan Emil också var hennes biologiske far behöver vi få honom och Berntine till samma plats redan omkring våren 1899. Uppgiften om fem år är ungefärlig. Den hjälper oss inte så långt tillbaka.\n\nNu vet vi säkert vem Berntine gifte sig med. Hade alla tre barnen samma far? För flickorna har vi körkarlens namn. För Karl saknar vi ännu en sådan uppgift.',
    'NV R06 NM NP R07 N05 KA6', 'berntine johan evald marianne margareta karl'],

  [1907, 'villan', 'vaska', '29 november', 'Flytt', 'Två d och ett s i Hagalund',
    'Berntine och barnen kommer från Kristiania, Johan Emil från Stockholm. I Solna skriver prästen ”d.” för Marianne och Margareta och ”s.” för Karl Evald. Ingen står som adoptivbarn.',
    'Familjen flyttar till Nya Hagalund nummer 89, senare Hagavägen 60. I församlingsboken står Johan Emil som arbetare. På Berntines rad är yrkeskolumnen tom. Marianne fyller snart åtta, Margareta är sex och Karl Evald fyra.\n\nPrästens små bokstäver betyder dotter och son. Samma familjeroller står i Kristianias folkräkning redan före vigseln. I Solnabokens kolumn 14, där bland annat ”barns legalisering” kunde antecknas, står inget på barnens rader.\n\nHur mycket säger det om vem som var deras far? Norges första adoptionslag kom 1917. I Sverige trädde den första lagen om adoption i kraft den 1 januari 1918. Vi kan därför inte vänta oss en vanlig adoptionsnotis här 1907. Vi ser hur barnen räknades i hushållet. Den biologiska frågan är fortfarande öppen.\n\nSå sent som den 1 februari stod familjen på Schleppegrells Gade 5 i Kristiania. Där anges att Johan Emil arbetat i Sverige i fyra år och haft bostad i Stockholm. Den 13 november antecknas utflyttningen från Adolf Fredrik. Den 29 november skrivs alla fem in i Solna.\n\nFem år senare fotograferas huset. I dörren står två personer i vita förkläden. Kan det vara Marianne och Margareta? Det bodde fler familjer på adressen och bilden saknar namn.',
    'R08 R09 N05 N07 R06 A07 A20 L09 L10 NM NP R07', 'berntine johan marianne margareta karl'],

  [1908, 'angare', 'vaska', '18 mars', 'Utvandring', 'Bernhard reser till Amerika',
    'Medan Berntine är ny i Solna får hennes bror Bernhard Rickard Emil Baardsen sitt namn inskrivet i Ålesunds emigrantprotokoll. Resmålet är USA.',
    'Det är en av flera resor över Atlanten i familjen Baardsen. Sex år senare finns Bernhard och Jensine Jensen i registret över vigsellicenser i Brooklyn.',
    'Bernhard Brooklyn', 'bernhard berntine jensine'],

  [1909, 'bergen', 'brev', '11 september', 'Utvandring', 'Peder följer efter',
    'Sjuttonårige Peder Johan Baardsen registreras i Bergen för en resa till Amerika. I protokollet står att han ska till en bror.',
    'Berntines lillebror föddes den 4 april 1892 i Ålesund. Året före Peders resa skrev emigrantkontoret där in brodern Bernhard med USA som resmål.',
    'Bergen Peder Bernhard', 'peder bernhard'],

  [1910, 'alesund', 'fonster', 'År 1910', 'Folkräkning', 'Fem personer i ett rum och kök',
    'På Klaus Nilsens gate 6 bor Berntines föräldrar med barnen Peter, Marie och Karl. Bernt är eldare på fabrik och Marie är lärling i en modebutik.',
    'Hyran för familjens bostad i Ålesund är tretton kronor i månaden. Karl här är Berntines lillebror Karl Severin. Hennes son Karl Evald bor i Solna.',
    'NB12 Butik R08', 'regine bernt peter marie severin berntine'],

  [1911, 'alesund', 'vaska', '11 september', 'Flytt', 'Laura lämnar sitt vindsrum',
    'Som sömmerska i Ålesund bor Laura Liseth på vinden på Storgate 26. Nu går flytten till Bergen. Där hittar vi henne året efter som kökspiga.',
    'Laura Konstanse är nitton år när hon flyttar. Hennes namn förekommer i flera stavningar. Flyttdatumet står i Bergens kommunala folkräkning 1912.\n\nSamma år som Laura flyttar beställer Regine Baardsen ett porträtt i Johannes Sponlands ateljé i Ålesund. Familjen känner igen Regine och hennes dotter Marie Karoline. Museets uppgift om vilka som syns kommer från familjen.',
    'Vind Kök NB24 NB61', 'laura regine marie'],

  [1912, 'alesund', 'ringar', '2 juni', 'Vigsel', 'Knut och Magdalena gifter sig',
    'I Ålesund gifter sig Berntines bror Knut med Magdalena Charlotte Tronsen. När dottern Ragnhild Mary föds i november är familjens spår i Stockholm.',
    'Ragnhild föds den 5 november på Södra BB, samma barnbördshus där Berntine födde Karl nio år tidigare. Födelsen rapporteras också till Ålesund.\n\nSamma år fotograferar Johannes Sponland ett par i Ålesund. Familjen känner igen Regine. Vem står bredvid henne med handen på stolsryggen? Beställaren heter ”Bernt Baassen”. Tjugo nummer senare står ”Marie Baassen”. I folkräkningen hittar vi både Bernt och dottern Marie i samma hushåll under namnet Baardsen. Mycket talar för att mannen på bilden är Berntines far.',
    'Vigsel R31 R07 NB63 NB65', 'knut magdalena ragnhild regine bernt marie'],

  [1913, 'stockholm', 'bok', 'År 1913', 'Mantalslängd', 'En födelsedag på Artillerigatan',
    'På Artillerigatan 11 hittar vi grovarbetaren Karl Evald Janson. För första gången i vårt sökande genom mantalslängderna har vi både rätt namn och hela födelsedatumet, den 3 oktober 1876.',
    'Här står ”grofarbetaren”. Längden för 1915 ger oss samma titel och födelsedatum. År 1914 står det arbetare. Åren 1911 och 1912 stämmer adress och födelsedata men registret och längden ger olika förnamn, Evald och Edvard. I folkräkningen den 31 december 1910 står redan Karl Evald i kvarteret Sjöhästen.\n\nPå Linnégatan 50 hittar vi hans mor tillsammans med Kristina och Lars Gustaf. Alla tre är födda i Fröskog. Både 1911 och 1915 står det ”Understödstagare” vid Anna Sofias namn.\n\nKunde en grovarbetare köra varor? Visst. Men ingen av de svenska längderna kallar honom körkarl. Fotografiet visar Artillerigatan 1–11 några år innan vi hittar honom där. Stockholms stad äger huset 1913. Artillerigatan är hans bostadsadress. Vi har ingen uppgift om att han tillhörde Johan Emils regemente.\n\nI Norge samma år växer en annan gren av familjen. Den 21 juni får Laura Konstanse sonen Arnvid Marion i Hareid. Han döps den 24 augusti. I kyrkboken står modern som Laura Konstance Liset från Brandal. Telegrafisten Nikolai Herman Myre Henriksen är antecknad som far i dopboken.\n\nI Ålesund finns två kvinnoporträtt från året. Familjen har identifierat Marie Karoline på det ena. På det andra står beställarnamnet Bernt Bardsen. Kan det vara hennes syster Berntine? Katalogen beskriver ett äldre par, men på bilden syns en ensam kvinna. Vi vet inte om uppgifterna hör till rätt negativ.',
    'A40 Arnvid R16 R87 R88 R89 R90 R91 R117 R118 R119 KA1 NB64 R08 R10', 'laura arnvid myre aldre annaSofia johan evald marie berntine bernt'],

  [1914, 'hagalund', 'fonster', 'Från 1914', 'Församlingsbok', 'Skolpojken på Hagavägen',
    'Karl Evald fyller elva. Vi vet att han gick i folkskola. På fotot från 1912 står en klass på Centralskolans trappa i Hagalund. Gick han där? Vi vet ännu inte. På hans rad i församlingsboken ska det så småningom stå plåtslagarlärling.',
    'Familjen bor i hus nummer 57 i Nya Hagalund, senare Hagavägen 58. Boken omfattar åren 1914–1926. Johan Emil är maskinreparatör. Karl står som plåtslagarlärling, men det finns inget datum för när han började. Berntines rad saknar yrkesuppgift även här.\n\nNär Karl Evald senare får berätta om sin uppväxt på Långholmen antecknas att han gått i folkskola. På trappan till Centralskolan i Hagalund har flera klasser ställt upp sig för fotografen. Även Haga skola tog emot barn från Hagalund. Vi har ännu inte hittat Karl Evalds namn i någon klasslista.\n\nOm Karl Evald var far till vår mormor går vår släktlinje genom Berntine oavsett vem som var hans far. Därför kan vi söka efter honom och Astrid även medan gåtan i Kristiania är olöst.',
    'R10 A07 R07 H R51 R38 A36', 'berntine johan karl marianne margareta astrid maj'],

  [1915, 'alesund', 'ringar', '2 november', 'Vigsel', 'Betty gifter sig i Ålesund',
    'Betty Kristine Røren, Lauras yngre halvsyster på mödernet, gifter sig med maskinisten Edmund Johansen Melumsvik. I december föds dottern Kristine Pernille.',
    'Vigseln förs in i kyrkboken i Hareid. Där föds också Kristine den 8 december. Betty har då en vecka kvar till sin tjugoårsdag.\n\nI maj skriver Søndmørsposten att Bernt Baardsen köpt huset på Øvre Strandgate 6. Tidningen har inte fått veta priset. I oktober skriver banken ut köpebrevet. Där får vi både priset och ett annat förnamn. Peters namn står som köpare, och huset kostar 21 000 norska kronor. Fem år senare bor Peter och föräldrarna i lägenhet 05. Bröderna Johan och Bernhard har egna hushåll i samma hus.',
    'NB38 NB40 NB37 NB41 NB67 NB68 NB69', 'betty edmund kristine laura bernt regine peter nikolai bernhard'],

  [1916, 'hareid', 'blommor', '9 maj', 'Dödsfall', 'Arnvid dör i en olycka',
    'Lauras son Arnvid Marion drunknar i Hareid. Han är två år gammal och skulle ha fyllt tre i juni.',
    'Begravningen äger rum den 15 maj. Dopnotisen och begravningsboken ger datumen för Arnvids korta liv.\n\nI Hagalund har Marianne, Berntines äldsta dotter, just konfirmerats den 5 maj. Två dagar senare går hon till sin första nattvard i Hagalunds kyrka. I föräldrakolumnen står J. E. Vestman. I Mariannes norska dopbok stod ett annat namn, Evald Janson.',
    'Arnvid Begravning R95 NM R10 A37 S55', 'arnvid laura marianne berntine johan evald'],

  [1917, 'hagalund', 'bok', '15 maj', 'Konfirmation', 'Samma namn vid alla tre',
    'Sextonåriga Margareta och hennes fjortonårige bror Karl Evald konfirmeras samma dag i Hagalunds kyrka. Vid båda namnen står ”Arbet. J. E. Vestman”. Året före skrev prästen samma namn vid storasyster Marianne.',
    'Den 17 maj går Margareta och Karl Evald till sin första nattvard. Slå upp nummer 167 och 231 i konfirmationsboken. Födelsedagarna, adressen Nya Hagalund 57 och hänvisningen till sidan 2876 i församlingsboken knyter dem till samma hem.\n\nNu kan vi följa hur prästerna beskrev familjen. I Kristiania uppgav Berntine körkarlen Evald Janson eller Jansson som far till flickorna. I sonens födelsebok i Stockholm står fadersrutan tom. Här i Hagalund står Johan Emil vid alla tre barnen. Vem som var deras biologiska far förblir en öppen fråga.\n\nPå raden precis före Karl Evald står ännu en Vestman från samma hus, Elvir Ingemar. I församlingsboken hör han till änkan Agnes Kristina Vestmans hushåll.\n\nI Stockholm flyttar den äldre Karl Evald Jansson till Saltmätaregatan 11 i januari. På samma gata har Johan Emil tidigare varit skriven på nummer 12 C. Adresserna ger inget belägg för att de båda männen kände varandra.\n\nDen 2 oktober får Berntines lillasyster Marie Karoline en dotter på Øvre Strandgate 6 i Ålesund. Flickan får namnet Ruth Bergljot. I dopboken står Petter Jangaard som far. Han är styrman på ångfartyget Borgund. I den sökbara avskriften har föräldrarnas uppgifter bytt plats.',
    'R96 R97 R95 R10 R08 NM NP R07 A37 S55 R19 R06 Ruth', 'margareta karl johan marianne berntine evald aldre marie ruth petter'],

  [1918, 'stockholm', 'vagga', '3 september', 'Födelse', 'Berntine blir mormor',
    'På Allmänna barnbördshuset i Stockholm föder artonåriga Marianne sonen Bertil Torbjörn. Hennes lillebror Karl Evald blir morbror redan vid femton års ålder.',
    'I Solnas församlingsbok finns en hänvisning till ett intyg som anger Gustaf Helmer Andersson som pojkens far. Intyget är daterat den 30 augusti, fyra dagar före födseln.\n\nI december flyttar vår gammelmormor Astrid från Norrtorp i Hammar till Askersund.\n\nI oktober kommer en dödsannons från en annan gren av familjen. Johan Baardsen i Seattle har mist sin hustru Lina. Regine och B. Baardsen står längst ned. Det tyder på att Berntines bror Johan var gift tidigare än vi känt till.',
    'R10 R11 R07 R49 NB71', 'berntine marianne bertil karl gustaf astrid nikolai regine bernt'],

  [1919, 'hagalund', 'bok', '14 augusti', 'Anstaltsvistelse', 'Från Hagalund till Svartsjö',
    'Sexton år gammal skrivs Karl Evald Westman in på Svartsjö. Datumen på hans personblad ska långt senare hjälpa oss att undersöka om han kan ha varit mormors far.',
    'Vid varje vistelse antecknar anstalten när Karl Evald kommer och när han reser. Första gången stannar han till den 12 februari 1920. Hemadressen är Nya Hagalund 57 i Solna.\n\nDen 11 december gifter sig Laura Konstanse i Ålesund med Bernhard Olaf Severin Paulsen. Vigselboken kallar hennes far skepparen Bernt Bårdsen. Andreas Røren är ett av vittnena.',
    'R37 R10 NB28 H', 'karl laura paulsen bernt andreas'],

  [1920, 'stockholm', 'vaska', '14 juni', 'Flytt', 'Astrid flyttar till Stockholm',
    'Astrid Karlsson har just fyllt tjugoett när hon flyttar från Hammar till Döbelnsgatan 35. På hennes rad i inflyttningsboken finns en senare anteckning om ett barn.',
    'Astrid återvände från Askersund till Hammar i mars. I juni skriver prästen i Adolf Fredriks församling in henne som tjänarinna i Stockholm. Enligt familjen får hon tjänst hos änkan Augusta Lothigius.\n\nHänvisningen på Astrids rad leder till nummer 179 i födelseboken för 1922. Där hittar vi vår mormor.\n\nI december bor Bernt och Regine i sonen Peters hus på Øvre Strandgate 6 i Ålesund. Huset rymmer sju lägenheter och tjugo personer. Bernt arbetar på lagret hos oljebolaget Norrøna. Fotografen Johannes Sponland har dokumenterat bolagets kontor redan 1914. Mannen bland faten i samma bildserie är okänd.',
    'R49 R50 R51 R57 R69 NB68 NB69 NB70', 'astrid augusta maj bernt regine peter'],

  [1921, 'stockholm', 'fonster', 'År 1921', 'Mantalsregister', 'Två trappor upp',
    'På Döbelnsgatan 35 delar Astrid mantalsnummer med änkan Augusta Lothigius och hennes båda döttrar. Den 22 juli lämnar Karl Evald Svartsjö för hemorten Solna.',
    'Änkan Augusta Lothigius bor två trappor upp. Hon, döttrarna Signe och Louise och tjänarinnan Astrid har samma nummer i mantalsregistret, 3658. Louise arbetar som postexpeditör på Generalpoststyrelsens fjärde byrå.\n\nOm Karl Evalds tid i frihet 1921–1922 står det på Svartsjös personblad att han varit arbetslös och fått löfte om arbete hos en plåtslagare i Stockholm. Det saknas både namn och datum. Vi vet varken om han började där eller om han någonsin var på Döbelnsgatan.',
    'R57 R69 A11 A21 R37', 'astrid augusta signe louise karl'],

  [1922, 'hammar', 'vagga', '2 december', 'Födelse', 'Var Karl Evald mormors far?',
    'När Berntine födde Karl Evald lämnades fadersrutan tom. Nitton år senare händer samma sak när Astrid föder vår mormor Maj-Britt i Hammar. Kan Karl Evald själv vara den far vi söker den här gången?',
    'Astrid är ännu skriven på Döbelnsgatan. Därför hittar vi födelsen i Stockholm. I marginalen hänvisar prästen till en attest från barnmorskan i Åmmeberg och anger Hammar som födelseort.\n\nOm graviditeten var fullgången blev Maj-Britt till omkring mars. Då var Astrid 22 år och Karl Evald 18. Av hans personblad ser vi att han var i frihet hela våren. Först den 20 juli kom han tillbaka till Svartsjö. Var han befann sig i mars och om han träffade Astrid vet vi ännu inte.\n\nI mars lyste det också för hans syster Marianne och Gustaf Helmer Andersson i Solna. De gifte sig den 9 juli.\n\nVarför just Karl Evald Westman? Två av Maj-Britts tre döttrar delar DNA med ett barnbarn till Bernhard, Berntines bror. Karl Evald var i rätt ålder och hade sitt hem i Solna. Även någon av hans morbröder skulle kunna förklara släktskapet.\n\nI barnavårdsakten finns ett annat namn. I högerspalten på sidan ”Fadern” står Erik Jansson. Anteckningen är odaterad. Under 1924 kan du läsa hur sökandet efter honom slutade.',
    'R51 R48 R07 R37 R10 R24 H SharedCM MH2', 'astrid maj karl erik marianne berntine bernhard gustaf'],

  [1923, 'hammar', 'vaska', '1 juni', 'Flytt', 'Hem till Norrtorp',
    'Dagen innan Maj-Britt blir ett halvår skrivs hon och Astrid in på Norrtorp i Långvik, Åmmeberg. Här bor redan mormor Amanda och morfar Johan Ferdinand.',
    'Maj-Britt döptes den 20 april, samma dag som Karl Evald fyllde tjugo år. Flyttbeviset från Stockholm är daterat den 19 maj.\n\nI Norge dog Berntines far Bernt Olaus den 30 mars. I dödsanmälan står Berntine först av åtta vuxna barn.',
    'R51 R52 R53 R07 Dödsanmälan', 'astrid maj amanda ferdinand karl bernt berntine'],

  [1924, 'hammar', 'brev', '2 december', 'Födelsedag', 'Spåret efter Erik Jansson',
    'Maj-Britt fyller två år hos sina morföräldrar. I barnavårdsakten står Erik Jansson som uppgiven far. Enligt anteckningen bor ingen med det namnet på den angivna adressen.',
    'Familjen minns att Amanda och Johan Ferdinand uppfostrade Maj-Britt och att Astrid ogärna talade om fadern. Alla fyra står skrivna i samma hushåll. Först 1931 ser vi att Astrid flyttar utan sin dotter.\n\nI familjens fotografi av aktens sida 5 är namnfältet tomt. I högerspalten läser vi ”Uppgiven b-fader Erik Jansson” och en adress som ser ut att vara Kungsholmsgatan 19. Anteckningen avslutas med ”Faderskapet har ej kunnat fastställas”.\n\nSidan saknar datum. Årtalet här gäller födelsedagen. Vi vet inte vem som uppgav namnet. Det finns inget belägg för att Erik var Karl Evald Westman, den äldre Carl Evald Jansson eller körkarlen i Kristiania.',
    'R51 R53 R54 H MH2', 'maj astrid erik amanda ferdinand'],

  [1925, 'stockholm', 'tidning', '24 januari', 'Tidningsnotis', 'En stöld vid Drottninggatan',
    'Aftonbladet berättar att Karl Evald har erkänt en stöld på drygt trehundra kronor. Rådhusrätten dömer honom till fem månaders straffarbete.',
    'Två dagar tidigare skrevs han in på rannsakningsfängelset. Där antecknas föräldrarna som Inga Bertine, född Baartsen, och montören Johan Emil Westman. Uppgiften om familjen avgör inte det biologiska faderskapet.',
    'Aftonbladet R39 R07', 'karl berntine johan'],

  [1926, 'langholmen', 'bok', '3 december', 'Fängelse', 'Karl kommer till Långholmen',
    'Från rannsakningsfängelset förs Karl Evald till Långholmen. Rätten har dömt honom för att ha tagit emot och använt stulna pengar.',
    'Långholmens domsreferat anger 2 430 kronor. Rådhusrätten fann det inte styrkt att Karl själv deltagit i inbrottet. Strafftiden räknas från den 28 november och är två år och två dagar.',
    'R38 R27 R40', 'karl'],

  [1927, 'alesund', 'blommor', '26 augusti', 'Dödsfall', 'Marie Karoline dör i Ålesund',
    'I mars gifter sig Berntines syster Marie med Sigvart Søvig i Molde. Modern Regine är vittne. Knappt ett halvår senare dör Marie, trettiotre år gammal.',
    'Dödsannonsen nämner barnen Ruth och Bernt. Ruth har ännu inte fyllt tio och Bernt är två år. Deras mormor Regine står också med i annonsen.',
    'Molde MarieDöd Ruth Reidar', 'marie regine berntine sigvart ruth reidar'],

  [1928, 'langholmen', 'brev', '30 november', 'Fångvård', 'Vidare till Svartsjö',
    'När Karl Evald lämnar Långholmen går resan vidare till tvångsarbete på Svartsjö. Han är tjugofem år.',
    'Långholmens frigivningshandling anger vart han skickas. Handlingen har nummer 8715 och hänvisar till stamrulla 12290 och porträttrulla 4549.',
    'R27 R07', 'karl'],

  [1929, 'stavanger', 'vaska', '21 mars', 'Utvandring', 'Jensine och barnen ska västerut',
    'I Stavanger registreras Jensine Baardsen och barnen Birger och Jenny för en resa med Den norske Amerikalinje till USA.',
    'Jensine är gift med Berntines bror Bernhard. Hans namn finns inte på de tre raderna i emigrantprotokollet. Datumet avser registreringen och behöver inte vara avresedagen.',
    'Jensine Brooklyn', 'jensine birger jenny bernhard'],

  [1930, 'stockholm', 'tidning', '6 maj', 'Tidningsnotis', 'I tidningen kallas han ”Bassen”',
    'Dagens Nyheter nämner plåtslagaren Karl Ewald Westman och hans smeknamn, Bassen. Tidningen skriver att han häktats i Solna, misstänkt för stöld.',
    'Notisen gäller den 3 maj. Hur just denna misstanke slutade är okänt. Uppgiften kommer från Kungliga bibliotekets sökutdrag. Hela tidningssidan kan kräva biblioteksbesök.\n\nKan ”Bassen” ha följt Karl ända hemifrån? När hans morföräldrar troligen fotograferades i Ålesund 1912 skrevs beställarnamnet ”Bernt Baassen”. Likheten syns på papperet. På norska stod aa vanligtvis för å.\n\nEn annan ledtråd finns i orden ”bassen min”. Så kunde en norsk mamma kalla sin lille pojke. Uttrycket finns i tryck redan 1891. Vi vet ännu inte vem som först kallade Karl för Bassen.',
    'DN S56 NB63', 'karl berntine bernt regine'],

  [1931, 'hammar', 'vaska', '23 november', 'Flytt', 'Astrid flyttar utan Maj-Britt',
    'Nio dagar före Maj-Britts nioårsdag flyttar Astrid till Askersund. Dottern står kvar på Norrtorp hos mormor Amanda och morfar Johan Ferdinand.',
    'Det är första gången vi i församlingsboken kan följa en flytt där Astrid lämnar dottern kvar. Vad Astrid själv tänkte om beslutet framgår inte.',
    'R54 R51', 'astrid maj amanda ferdinand'],

  [1932, 'langholmen', 'bok', '9 juli', 'Fängelse', 'En ny strafftid börjar',
    'Efter Svea hovrätts utslag den 6 juli börjar Karl Evald avtjäna ett nytt straff. I handlingen från Långholmen står bland annat ”fjärde resan stöld”.',
    'Strafftiden är två år, sex månader och elva dagar. Frigivningshandlingen har nummer 9844 och hänvisar till porträttrulla 6174.',
    'R28 R40', 'karl'],

  [1933, 'hammar', 'fonster', 'År 1933', 'Flytt', 'Astrid återvänder',
    'Efter tiden i Askersund kommer Astrid tillbaka till Norrtorp i Långvik. Här står dottern Maj-Britt fortfarande skriven hos sina morföräldrar.',
    'Maj-Britt fyller elva i december. Nästa flytt som församlingsboken visar för Astrid går till Västeby två år senare.',
    'R54 R51', 'astrid maj amanda ferdinand'],

  [1934, 'amerika', 'brev', '8 januari', 'Register', 'Ett namn i New York',
    'I New York registrerar en domstol en ansökan om amerikanskt medborgarskap i namnet Bernhard Richard Emil Baardsen. Alla förnamnen stämmer med Berntines brors.',
    'Ansökan har nummer 221123. Registret anger födelseåret 1889, ett år senare än dopboken. Identiteten är därför inte helt säker. Bilden visar en tänkt avresa från Norge.',
    'NewYork BernhardDop', 'bernhard'],

  [1935, 'hammar', 'vaska', 'År 1935', 'Flytt', 'Från Norrtorp till Västeby',
    'Astrid lämnar Norrtorp igen. Den här gången går flytten till Västeby. I församlingsboken går det att följa henne mellan gårdarna i Hammar.',
    'Samma år friges Karl Evald från Långholmen den 20 januari. Den 26 oktober antecknas han på nytt i Stockholms rannsakningsfängelse.',
    'R54 R28 R41', 'astrid karl'],

  [1936, 'alesund', 'blommor', '1 mars', 'Dödsfall', 'Berntine förlorar sin mor',
    'Regine Oline dör på Øvre Strandgate 6 i Ålesund, fem dagar efter Berntines farbror Johan Andreas. Den 7 mars begravs hon.',
    'Nästan sextio år tidigare föddes Regines dotter Berntine i Borgund. I dopboken från 1877 står Regine som tjänstepiga på Valderhaug.',
    'Regine JohanAndreas NB1', 'regine berntine farbror'],

  [1937, 'hammar', 'blommor', '15 april', 'Dödsfall', 'Maj-Britt förlorar sin mormor',
    'Amanda dör på Norrtorp. Maj-Britt är fjorton år. I familjens tidningsklipp står det ”Min kära maka och vår älskade moder”. Johan och barnen har satt in annonsen.',
    'I dödsannonsen stavas namnet Amanda Carlsson. Den anger Norrtorp i Åmmeberg och den 15 april 1937. Årtalet är också antecknat för hand.\n\nDet är samma år som Astrid återvänder från Västeby. Maj-Britt fyller femton i december. I Stockholm och Solna fortsätter historien om de två männen vars namn följt oss sedan Kristiania.',
    'R54 R51 MH4', 'amanda maj astrid ferdinand'],

  [1939, 'stockholm', 'brev', '15 maj', 'Intyg', 'Vem var vittnet J. E. Westman?',
    'Efter den äldre Karl Evald Janssons död dyker ett välbekant namn upp. På ett intyg om två premieobligationer står ”J. E. Westman” som ett av två vittnen.',
    'Karl Evald Jansson dog den 21 februari. Den 23 februari är dagen då dödboksutdraget skrevs ut.\n\nI maj intygar två män att de obligationer som Jansson belånat tillhörde hans tidigare hyresvärdinna Hedvig Andersson. A. Larsson och J. E. Westman bevittnar männens namnteckningar. De uttalar sig inte om obligationerna.\n\nJohan Emil skrev just ”J.E. Westman” när han gifte sig med Berntine. Men i intyget är vittnesnamnen maskinskrivna. Vi kan varken jämföra handstilar eller slå fast att det var han. Om det var Johan Emil skulle namnet förena de båda spåren. Vem som var Karls far skulle fortfarande vara oklart.\n\nI familjen finns också uppgiften att barnen inte ärvde Jansson. De två bilder vi har är ett dödboksutdrag och ett intyg. Ingen av dem visar vilka arvingarna var. För barn födda utom äktenskap gav biologiskt faderskap i sig ingen automatisk arvsrätt efter fadern vid den här tiden.',
    'MH3 R20 NV L12', 'aldre vittne johan hedvig'],

  [1943, 'hagalund', 'blommor', '3 februari', 'Dödsfall', 'Två döttrar och en son',
    'När Johan Emil dör i Hagalund uppges Marianne, Margareta och Karl Evald stå som hans barn i bouppteckningen. Det är samma tre barn som räknades till hans familj i Kristiania före bröllopet.',
    'Johan Emil begravs den 11 februari. Enligt familjens sammanställning av bouppteckningen den 19 april står Berntine som änka, Marianne och Margareta som döttrar och Karl Evald som son. Alla tre uppges vara dödsbodelägare.\n\nOm originalet säger just ”döttrar” och ”son” väger det tyngre än om namnen bara finns med bland dödsbodelägarna. Vi behöver se formuleringen, eventuella bilagor och ett arvskifte för att veta vad var och en fick.\n\nBarnens plats i familjen återkommer under nästan fyrtio år. Det är en lång historia om samma familjeband. Varje ny bok ger oss inte ett nytt vittne till vad som hände i Kristiania innan Marianne föddes.',
    'R25 H NM NP R07 N05 R08 L12 L13', 'johan berntine marianne margareta karl'],

  [1947, 'hagalund', 'ringar', '13 december', 'Vigsel', 'Två systrar, två bröllop',
    'Margareta Westman gifter sig borgerligt med Nils Artur Larsson. Femton dagar senare lyser det för hennes syster Marianne. Brudgummens efternamn är Baardsen.',
    'Margareta och Marianne har båda adressen Hagalund 260 i vigselböckerna. Här bor även mannen som Marianne ska gifta sig med. Hans namn finns redan i familjen i Ålesund.',
    'R33 R34', 'margareta nils marianne peder'],

  [1948, 'stockholm', 'ringar', '17 januari', 'Vigsel', 'Marianne gifter sig med sin morbror',
    'Marianne är 48 år. Brudgummen Peder Johan Baardsen är 55. Han är samme Peder som föddes i Ålesund 1892, lillebror till Mariannes mor Berntine.',
    'Borgmästaren Gunnar Fant viger dem borgerligt. Släktskapet framgår när man följer två generationer bakåt. Peder och Berntine har samma föräldrar, Bernt och Regine. Vid Mariannes dop är Berntine antecknad som mor.\n\nMarianne står som Andersson före vigseln. Tre år senare är hon upptagen som Marianne Baardsen i moderns bouppteckning.',
    'R34 A10 NB1 Peder NM MH1', 'marianne peder berntine bernt regine'],

  [1951, 'hagalund', 'bok', '30 mars', 'Bouppteckning', 'Alla tre barnen är där',
    'Berntine har dött på nyårsdagen, 73 år gammal. När hennes bo upptecknas i Hagalund är Marianne, Margareta och Karl Evald alla närvarande.',
    'Bouppteckning nummer 230 ger hennes sista adress, Hagavägen 58 i Hagalund. Där står också Margareta och Karl Evald skrivna. Marianne bor på Klövervägen 3 med Peder. Margareta skriver under. Det här är deras mors bouppteckning. Tillgångarna värderas till 250 kronor och kostnaderna till 500.\n\nLångt senare ger DNA en ny ledtråd. Två av Maj-Britts tre döttrar matchar en dotterdotter till Berntines bror Bernhard. Den ena delar 135 cM med henne och den andra 175 cM. De är systrar, så jämförelserna är inte oberoende.\n\nOm Karl Evald var mormors far skulle mormor och Bernhards dotterdotter vara sysslingar. Om en av Bernhards helbröder var far skulle i stället mormors döttrar vara hennes sysslingar. Båda alternativen passar DNA-värdena. Även om vi en dag kan visa att Karl Evald träffade Astrid, återstår frågan om hans egen far. Både Jansson och Westman skulle ge oss precis samma förbindelse till Baardsen genom Berntine.',
    'MH1 H SharedCM R37 R07 R51', 'berntine marianne margareta karl peder bernhard astrid maj']
];
