// Privat. Matchvärden gäller testparen, inte namnfältets cM-etiketter.
// Referensintervall från Shared cM Project 4.0, se UTREDNING.md och RICHARD-KRISTIAN.md.
// Kromosompositioner från MyHeritage. Ett gruppnamn anger ett triangulerat
// delsegment. Överlappande grupper är separata avläsningar och får inte adderas.
const attlingarDna = (() => {
  const ancestry = (person, total, count=null, longest='') => [person,'Ancestry',total,count,longest];
  const heritage = (person, total, count=null, longest='') => [person,'MyHeritage',total,count,longest];
  const ranges = (karl, uncle) => [
    ['Karl Evald som far till Maj-Britt', karl],
    ['En av Rickards fem bröder som far till Maj-Britt', uncle]
  ];
  const regine = ranges('0–192','0–234');
  const data = {
    bengtMyrstad: {matches: [], note: 'Johansson-trädet har en DNA-etikett för Bengt Arne. Testpar och cM-värde är okända. Två Anne Marie Paulsen står i olika generationer. Länkarna genom Nelly behöver kontrolleras.'},
    annaDragnes: {matches: [heritage('Maud','33,4',1,'33,4')], ranges: ranges('0–74','0–139'), note: 'Familjeträdet anger Lill som mor. Intervallen förutsätter att den kopplingen och vägen genom Anna Emilie stämmer.'},
    kennethDragnes: {
      matches: [heritage('Doris','40,6',2,'27,7'), heritage('Maud','69,9',3,'33,2')],
      ranges: ranges('0–74','0–139'),
      note: 'Johansson-trädet anger Lill Dragnes som mor.'
    },
    barbara: {
      matches: [ancestry('Doris','135',7,'43'), ancestry('Maud','175',9,'45')],
      ranges: [
        ...ranges('14–353','41–592'),
        ['En helkusin till Rickard som far','0–234'],
        ['En halvkusin till Rickard som far','0–168'],
        ['En son till en kusin till Rickard som far','0–192'],
      ],
      note: 'Båda träffarna gäller moderns sida. Ancestry visar inga jämförbara kromosompositioner.'
    },
    tpmclaugh: {
      matches: [ancestry('Doris','44',3), ancestry('Maud','44')],
      note: 'Profilnamn. Familjens träd anger Barbara som mor.'
    },
    kristian: {
      matches: [heritage('Doris','22,0',2,'14,5'),ancestry('Doris','13',2,'12')],
      segments: [['Doris',9,23284312,27671898,'7,5'], ['Doris',21,41148560,46837590,'14,5']],
      ranges: [
        ...ranges('0–192','0–244'),
        ['En kusin till Rickard som far','0–166']
      ],
      note: 'K. K. på Ancestry är sannolikt Kristian. Vi räknar en person. Före viktning visar Ancestry 19 cM totalt och 12 cM som längst. Mauds värde är okänt. Fyra led från Rickard via Jenny, Lynne och Christine. Familjen anger Christine som mor.'
    },
    // DNA-SEGMENT.md, DORIS-SKORGEN.md, MAUD-BJORG.md, KROMOSOM-7.md.
    kristin: {
      matches: [heritage('Doris','74,0',5,'34,3'), heritage('Maud','71,1',4,'34,7')],
      ranges: ranges('0–168','0–190'),
      note: 'Intervallen förutsätter att Bernt Olaus var Lauras far. Doris delar segment på kromosom 3, 5, 6, 10 och 16 med Kristin.'
    },
    bjorg: {
      matches: [heritage('Doris','134,5',7,'44,7'), heritage('Maud','87,2',7,'23,9')],
      ranges: ranges('0–190','10–325'),
      note: 'Intervallen förutsätter att Bernt Olaus var Bettys far. Dopboken anger Andreas Røren. Segmentens ursprung är öppet.'
    },
    kathrin: {
      matches: [heritage('Doris','93,7',5,'25,5'), heritage('Maud','62,3',5,'23,9')],
      note: 'Bjørgs dotter. Träffarna är delvis nedärvda från Bjørg.'
    },
    lillDragnes: {
      matches: [heritage('Doris','36,9',2,'25,7'), heritage('Maud','61,0',2,'35,2')],
      ranges: ranges('0–139','0–168'),
      note: 'Två av fyra led till Bård stöds av dopböcker. Mellan Lill och Anna Emilie finns en privat post. Vi saknar oberoende stöd för båda länkarna runt den.'
    },
    linnAnett: {
      matches: [heritage('Doris','25,8',3,'11,5'), heritage('Maud','50,0',3,'35,7')],
      ranges: ranges('0–74','0–139'),
      note: 'Två privata led efter Anna Emilie i trädet.'
    },
    karianne: {
      matches: [heritage('Doris','13,7',1,'13,7'), heritage('Maud','14,6',1,'14,6')],
      ranges: ranges('0–74','0–139'),
      note: 'Två privata led efter Anna Emilie i trädet.'
    },
    siljeSchild: {
      matches: [heritage('Doris','12,0',1,'12,0'), heritage('Maud','20,3',1,'20,3')],
      note: 'Vägen via Astrid Bårdsnes innehåller ett privat led. Silje Vinjevoll är en annan person.'
    },
    oleKLied: {
      matches: [heritage('Doris','58,3',3,'40,9')],
      ranges: [['En av Rickards fem bröder som far till Maj-Britt','0–74']],
      note: 'Båda antavlorna ger fem led till Knud via Jon, Karolina, Jakob och Ingelev. Jons föräldrar stöds av dopet. Jämförelseintervall saknas för Karl-modellen. Mauds värde är okänt.'
    },
    kjellArne: {
      matches: [heritage('Doris','117,2',5,'87,4'), heritage('Maud','47,8',2,'41,3')],
      ranges: regine,
      note: 'Doris delar segment på kromosom 10, 12, 12, 16 och 21. Träden anger olika fäder, Kåre Elias respektive Odd Olger.'
    },
    line: {
      matches: [heritage('Doris','41,3',1,'41,3'), heritage('Maud','34,9',3,'20,0')],
      ranges: regine,
      note: 'Träden anger olika fäder, Elias Kåre respektive Knut Ingolf.'
    },
    turid: {
      matches: [heritage('Doris','54,7',4,'21,3'), heritage('Maud','56,8',5,'29,3')],
      ranges: [...regine,['Severin Johan som far','156–979'],['En helbror till Severin Johan som far','41–592']],
      note: 'Doris delar segment på kromosom 4, 8, 16 och 22. Turid delar 133,4 cM med Audun. Uppgiften att Petra Anni är Turids mor behöver styrkas.'
    },
    audun: {
      matches: [heritage('Maud','108,4',6,'35,5')],
      ranges: [...regine,['Ole Joakim som far','156–979'],['Gjert eller Johan Olav som far','41–592'],['Andreas Karl Severin som far','62–469']],
      note: 'I Auduns testantavla står Andreas som farfarsfar. Anteckningen i vårt träd kallar Audun barnbarn. Intervallen gäller Maud med den längre vägen via Osvald och Ole Joakim. Doris värde är okänt. Audun delar 133,4 cM med Turid.'
    },
    // ANCESTRY-PER-ANA.md. Diagramförslag bygger på användarnas träd.
    winnie: {
      matches: [ancestry('Doris','14'), ancestry('Maud','25')],
      ranges: [...regine,['Carl Martin som far','156–979'],['En helbror till Carl Martin som far','41–592']],
      note: 'Visningsnamn winnie_lums. Vägen genom Richard Stiansen är ett förslag.'
    },
    robert: {matches: [ancestry('Doris','10'), ancestry('Maud','23')]},
    suzanneDock: {matches: [ancestry('Maud','9')]},
    naomi: {matches: [ancestry('Doris','9')]},
    chrisFoster: {matches: [ancestry('Doris','17')]},
    lindaSanders: {matches: [ancestry('Doris','16')]}
  };

  const pairwise = (id, person, rows) => {
    const record = data[id];
    record.segments ??= [];
    for (const row of rows) record.segments.push([person,...row]);
  };
  pairwise('kennethDragnes','Doris',[[3,153524432,182975469,'27,7'],[6,51335582,74386809,'13,0']]);
  pairwise('bjorg','Doris',[
    [1,153313044,170533738,'23,9'], [5,158944085,171755095,'20,1'],
    [7,622711,9219283,'17,5'], [7,15971150,49358146,'44,7'],
    [14,69926058,80001487,'12,2'], [16,88165,5064228,'9,6'], [17,65367062,69480977,'6,6']
  ]);
  pairwise('bjorg','Maud',[
    [1,153313044,170533738,'23,9'], [6,37528469,44107559,'11,1'],
    [6,73635945,84978420,'6,6'], [14,66535432,80001487,'14,7'],
    [18,56650944,61826968,'8,8'], [19,21960699,38321638,'14,6'], [22,19217422,22416707,'7,5']
  ]);
  pairwise('kathrin','Doris',[[7,490409,9219283,'17,7'], [7,15971150,33461577,'25,5']]);
  pairwise('kathrin','Maud',[
    [1,153313044,170533738,'23,9'], [2,217178751,221200957,'6,4'],
    [18,56780788,65591027,'12,8'], [19,21960699,36012084,'13,2'], [21,16400141,18457211,'6,0']
  ]);
  pairwise('kristin','Maud',[
    [3,152792177,186431432,'34,7'], [6,53678714,84978420,'15,6'],
    [10,118287023,122172208,'6,8'], [13,101259427,107847874,'14,0']
  ]);
  pairwise('lillDragnes','Doris',[[3,155725922,182720206,'25,7'], [6,52021156,73153314,'11,1']]);
  pairwise('linnAnett','Doris',[
    [1,234993406,237397645,'6,2'], [6,51611592,73153314,'11,5'], [19,247265,2458247,'8,1']
  ]);
  pairwise('siljeSchild','Doris',[[4,25000555,34356554,'12,0']]);
  pairwise('siljeSchild','Maud',[[18,56780788,69993741,'20,3']]);
  pairwise('oleKLied','Doris',[
    [3,152792177,168963285,'10,0'], [10,81060317,119615257,'40,9'], [22,17304887,19215860,'7,3']
  ]);
  pairwise('kjellArne','Doris',[[21,18726471,21819397,'6,5']]);
  pairwise('kjellArne','Maud',[[10,124811728,127685045,'6,5'], [12,103777467,129232427,'41,3']]);
  pairwise('line','Maud',[
    [2,30109569,34323861,'6,2'], [4,62744545,75671355,'8,8'], [12,87447757,103992854,'20,0']
  ]);
  pairwise('turid','Maud',[
    [2,213110812,218617622,'7,0'], [4,31677424,66273350,'29,3'],
    [7,152496715,154876724,'7,4'], [8,21598077,25929365,'7,0'], [12,103777467,108697292,'6,2']
  ]);
  pairwise('audun','Maud',[
    [2,184609214,222881081,'35,5'], [4,69341579,82382526,'10,8'],
    [6,135669031,153559877,'22,2'], [8,12589812,17625357,'9,3'],
    [9,114411891,125075600,'15,3'], [14,52246384,67955753,'15,3']
  ]);

  // Ett urval registreras en gång och visas för varje ingående träff i trädet.
  const group = (ids, person, names, rows) => {
    for (const id of ids) pairwise(id,person,rows.map(row=>[...row,names]));
  };
  group(['bjorg','kathrin'],'Doris','Bjørg, Kathrin',[
    [1,153313044,170533738,'23,9'], [5,158944085,171531953,'19,8'],
    [7,622711,9219283,'17,5'], [7,15971150,33461577,'25,4']
  ]);
  group(['bjorg'],'Doris','Bjørg, Maud',[
    [1,153313044,170533738,'23,9'], [14,69926058,80001487,'12,2']
  ]);
  group(['bjorg','kathrin'],'Doris','Bjørg, Maud, Kathrin',[[1,153313044,170533738,'23,9']]);
  group(['bjorg','kathrin'],'Maud','Bjørg, Kathrin',[
    [1,153313044,170533738,'23,9'], [18,56780788,61826968,'8,4'], [19,21960699,36012084,'13,2']
  ]);
  group(['bjorg','kristin'],'Doris','Bjørg, Kristin',[
    [5,165070154,171755095,'13,0'], [16,1560886,5064228,'5,8']
  ]);
  group(['bjorg','kristin','kathrin'],'Doris','Bjørg, Kristin, Kathrin',[[5,165070154,171531953,'12,7']]);
  group(['bjorg','kristin'],'Maud','Bjørg, Kristin',[[6,74974439,84978420,'5,5']]);
  group(['bjorg','lillDragnes'],'Maud','Bjørg, Lill',[
    [6,37641030,44107559,'10,6'], [6,73635945,84978420,'6,6']
  ]);
  group(['bjorg','lillDragnes','linnAnett','kennethDragnes'],'Maud','Bjørg, Lill, Linn-Anett, Kenneth Dragnes Nowak',[[6,37641030,43784803,'9,3']]);
  group(['bjorg','lillDragnes','kristin'],'Maud','Bjørg, Lill, Kristin',[[6,74974439,83542389,'4,7']]);
  group(['kristin','lillDragnes'],'Doris','Kristin, Lill',[
    [3,155725922,181691173,'24,4'], [6,53678714,72562041,'8,2']
  ]);
  group(['kristin','lillDragnes'],'Maud','Kristin, Lill',[
    [3,155725922,181691173,'24,4'], [6,53678714,83542389,'14,8']
  ]);
  group(['kristin','oleKLied'],'Doris','Kristin, Ole K. Lied',[[3,152792177,168273670,'9,4']]);
  group(['bjorg','kennethDragnes'],'Maud','Bjørg, Kenneth Dragnes Nowak',[[6,37641030,44107559,'10,6']]);
  group(['bjorg','linnAnett'],'Maud','Bjørg, Linn-Anett',[
    [6,37528469,43784803,'9,8'], [6,74974439,84978420,'5,5']
  ]);
  group(['bjorg','siljeSchild'],'Maud','Bjørg, Silje Schild',[[18,56780788,61826968,'8,4']]);
  group(['bjorg','siljeSchild','kathrin'],'Maud','Bjørg, Silje Schild, Kathrin',[[18,56780788,61826968,'8,4']]);
  group(['turid','siljeSchild'],'Doris','Turid, Silje Schild',[[4,25745489,32465511,'8,4']]);
  group(['audun','turid'],'Maud','Audun, Turid',[[2,213110812,218617622,'7,0']]);
  group(['audun','line'],'Maud','Audun, Line',[[4,69341579,75671355,'4,3']]);
  group(['audun'],'Maud','Audun, asle notø, Bjørn Sævik',[[9,117526870,122958532,'7,7']]);
  group(['turid'],'Maud','Turid, Vibeke Katrin Moen',[[4,31677424,66273350,'29,3']]);
  group(['turid'],'Maud','Turid, Vibeke, Karete Iren Kvalsund, May Linn Nordstrand',[[4,31677424,55612975,'18,8']]);
  group(['kjellArne'],'Maud','Kjell Arne, Frode Kvalsvik',[[12,103777467,125648067,'29,1']]);
  group(['kjellArne'],'Maud','Kjell Arne, Frode, Karete',[[12,103777467,114611320,'11,1']]);
  group(['kjellArne','turid'],'Maud','Kjell Arne, Frode, Karete, Turid',[[12,103777467,108697292,'6,2']]);
  group(['kjellArne','turid'],'Maud','Kjell Arne, Turid',[[12,103777467,108697292,'6,2']]);
  group(['turid'],'Maud','Turid, Karete, Frode',[[12,103777467,108697292,'6,2']]);

  // Övriga jämförelser med Bjørg. BJORG-LANGERUD.md och BJORG-BRANDAL.md.
  group(['bjorg'],'Doris','Bjørg, William Langerud',[[7,22959756,31599830,'12,0']]);
  group(['bjorg','kathrin'],'Doris','Bjørg, William Langerud, Kathrin',[[7,25496143,31599830,'9,0']]);
  group(['bjorg'],'Doris','Bjørg, Silje Vinjevoll',[[7,22959756,31151579,'11,6']]);
  group(['bjorg'],'Doris','Bjørg, Ingmar Seth',[[16,655686,5064228,'8,8']]);
  group(['bjorg','kristin'],'Doris','Bjørg, Ingmar Seth, Kristin',[[16,2002960,5064228,'5,5']]);
  group(['bjorg'],'Doris','Bjørg, Nils',[[1,156590696,162106465,'8,3'], [14,71080216,76812491,'6,9']]);
  group(['bjorg','kathrin'],'Doris','Bjørg, Nils, Kathrin',[[1,156590696,162106465,'8,3']]);
  group(['bjorg'],'Maud','Bjørg, Rolf Henning Morsund',[[19,30255123,36012084,'9,9']]);
  group(['bjorg'],'Maud','Bjørg, Kaspara Halkjelsvik',[[18,57423859,61826968,'6,9']]);
  group(['bjorg','kathrin'],'Maud','Bjørg, Kaspara Halkjelsvik, Kathrin',[[18,57423859,61826968,'6,9']]);
  return data;
})();
