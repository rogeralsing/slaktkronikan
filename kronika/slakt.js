// Personnycklarna delas med albumet och årskrönikan. Endast uttryckliga
// föräldraskap används i anträdet. En plats i en familj är en annan uppgift.
const lives = {...livSverige, ...livNorge, ...livJansson};
const printName = id=>lives[id]?.name || notices[id]?.[0] || people[id][0];
const bookGroups = [
  ['Huvudpersoner', ['maj','astrid','karl','berntine','johan','aldre']],
  ['Familjen i Hammar', ['amanda','ferdinand']],
  ['Systrarna Westman', ['marianne','margareta']],
  ['Familjen Baardsen', ['regine','bernt','peter','nikolai','bernhard','knut','peder','marie','severin']],
  ['Familjen Jansson', ['annaSofia','olofJ','olofAlbert','carlJohan','johnAlfred']],
  ['Namn i handlingarna', ['evald','erik']]
];

// Kortare notiser om anhöriga som ännu saknar egen livsberättelse.
const notices = {
  valborgLarsen: ['Valborg Bårdsen', 'Valborg Larsen föddes i Ålesund den 13 november 1902. Hon gifte sig med Arnljot Bjåstad 1930. I januari 1963 lystes det för Valborg Bjåstad och Karl Severin Bårdsen. Hon överlevde Karl med nästan tolv år och dog den 5 mars 1982.', 'ValborgLarsen SeverinLysning SeverinAnnons'],
  fredrik: ['Carl Fredrik Westman', 'Född i Thorsåker i Hammarby, Stockholms län, den 19 september 1834. Dopboken och två flyttnotiser namnger Carl Petter Westman och Catharina Sophia Lundberg. Efter moderns död 1838 blev han fosterbarn på Piparberget. Murarearbetare i Stockholm. Gift den 17 januari 1863 med Anna Margaretha Erngren.', 'R126 R127 R144 R145 R128 R129 R125 R12'],
  engren: ['Anna Margaretha Erngren', 'Döpt som Anna Greta i Vendel den 30 mars 1835, två dagar efter födseln. Föräldrarna var Per Erngren och Greta Jansdotter i Stubböl. Hon skrevs som Anna Greta vid inflyttningen 1862 och som Anna Margareta vid lysningen. Johan Emil var hennes sjätte barn.', 'R123 R125 R83 R12'],
  perErngren: ['Per Erngren', 'Född den 22 mars 1808 i Film. Föräldrarna var Pehr Erngren och Brita Wikström. I Dannemora ändras födelseorten och i Skäfthammar ser dagen ut att ha blivit den 28 mars. Per och Greta står intill varandra i Åby redan 1828. De flyttade till Vendel 1834.', 'R131 R132 R133 R123'],
  gretaJansdotterVendel: ['Greta Jansdotter', 'Född i Löddby, Alunda, den 14 september 1797 enligt födelseboken. Husförhören anger den 13 september. Brodern Eric i lysningen knyter henne till Jan Jansson och Margta Jacobsdotter. Margta är sannolik mor. I födelseboken står Greta Andersdotter.', 'R138 R142 R137 R133 R139 R123'],
  carlPetterWestman: ['Carl Petter Westman', 'Flyttade från Ålands socken i Uppland till Ultuna i Lunda 1828. Gift med Catharina Sophia Lundberg den 30 oktober 1831. Familjen flyttade till Hammarby. Som änkling kom han från Vidbo till Lunda 1849. År och socken pekar på Carl Petter i Pehrsbo, Järlåsa, född den 7 april 1802. Flyttkedjan är ofullständig.', 'R143 R127 R126 R144 R145 R128 R130'],
  catharinaLundberg: ['Catharina Sophia Lundberg', 'Född i Stockholm 1804 enligt husförhören. Piga i Stora Söderby vid vigseln. Hon var 30 år när Carl Fredrik föddes i Hammarby. Hon dog den 16 juni 1838 i Stenhagen i Lunda, 34 år gammal. Födelseförsamling och föräldrar är ännu okända.', 'R127 R126 R144 R145 R128'],
  pehrWestman: ['Pehr Westman', 'Kallas skomakare och sadelmakare i barnens födelsenotiser. I Pehrsbo står 1765, i Nordanå möjligen 1769. Sonen Carl Petter föddes den 7 april 1802. Sambandet med den vuxne Carl Petter i Lunda är sannolikt.', 'R130 R127 R143 R146'],
  stinaPehrsdotterPersbo: ['Stina Pehrsdotter', 'Hustru till sadelmakaren Pehr Westman. I Järlåsa står Pehrsdotter i flera dopnotiser. I Ålands vigselbok 1798 står Christina Larsdotter med en skomakare Pehr Westman från Järlåsa. Identiteten är ännu osäker. Mor till Carl Petter i Pehrsbo. Avled den 10 februari 1819, 47 år och två månader gammal. Sambandet med den vuxne Carl Petter i Lunda är sannolikt.', 'R130 R127 R143 R146 R147'],
  pehrOlssonErngren: ['Pehr Olsson Erngren', 'Gruvdräng på Uddarby ägor i Dannemora. Han gifte sig med Brita Bengtsdotter den 27 december 1796. Namnet Erngren tillkommer i kyrkböckerna. Familjen bodde i Film 1807–1811. Han dog den 5 februari 1822, 53 år gammal.', 'R134 R131'],
  britaWikstrom: ['Brita Bengtsdotter Wikström', 'Född den 5 februari 1774 på Uddarby ägor i Dannemora. I vigseln kallas hon Brita Bengtsdotter, vid sonen Pers dop i Film Brita Wikström. I Films husförhör står båda namnen vid samma person. Christina, född 1778, var hennes syster.', 'R135 R134 R131'],
  christinaWikstrom: ['Christina Bengtsdotter', 'Född den 7 oktober 1778 på Uddarby ägor. Britas yngre syster, kallad Stina i husförhören. Födelsenotiserna anger samma föräldrar för båda systrarna.', 'R135 R134'],
  bengtWikstrom: ['Bengt Wikström', 'Gruvdräng i Dannemora. I dödboken står Bengt Vigström. Han dog den 22 maj 1798, 46 år gammal. Han och Stina gifte sig den 20 juni 1773. Namnet i vigseln kan läsas Bengt Olsson. Födelseort och föräldrar återstår att belägga.', 'R135 R136 R134'],
  stinaMatsdotterUddarby: ['Stina Matsdotter', 'Född Christina den 26 november 1747 i Kullbol i Dannemora. I vigseln 1773 ser åldern ut som 23 år. Födelsen ger 25. Föräldrarna Mats och Brita står kvar intill Stina, Bengt och deras barn i husförhörslängden.', 'R136 R135'],
  matsJonssonKullbol: ['Mats Jonsson', 'Gruvdräng i Dannemora. Han gifte sig med Brita Johansdotter den 5 juli 1747. Födelseåret kommer från husförhöret. Patronymikonet kan också läsas Jönsson. Tillnamnets stavning är osäker.', 'R136 R135'],
  britaJohansdotterKullbol: ['Brita Johansdotter', 'Gift med Mats Jonsson den 5 juli 1747. Dottern Christina föddes i Kullbol samma år. Familjen återfinns på Uddarby ägor. Årtalet 1722 kommer från husförhöret.', 'R136 R135'],
  janJanssonLoddby: ['Jan Jansson', 'Född Johannes i Finnbol i Stavby den 23 mars 1761. Gift med Margta Jacobsdotter i oktober 1788. Familjen bodde i Morkarla och sedan i Löddby i Alunda. Jan dog i maj 1812, 51 år gammal.', 'R140 R138 R139 R142'],
  margtaJacobsdotter: ['Margta Jacobsdotter', 'Född i Bylet i Tuna i juli 1767. Gift med Jan Jansson 1788. Hushållet, brodern Eric och syskonens dop talar för att Margta var Gretas mor. I Gretas egen födelsenotis står Greta Andersdotter.', 'R138 R139 R142 R140 R141'],
  janJanssonFinnbol: ['Jan Jansson i Finnbol', 'Torpare i Finnbol i Stavby. Födelseuppgiften Alunda 1734 kommer från husförhöret. Sonens födelsebok och vigselbok namnger honom och hustrun Kerstin.', 'R140'],
  kerstinAndersdotterFinnbol: ['Kerstin Andersdotter', 'Mor till Johannes, senare Jan Jansson i Löddby. Hon namnges vid hans dop och vigsel. Hennes födelseår i Stavby är svårläst i husförhöret.', 'R140'],
  jacobJacobssonBylet: ['Jacob Jacobsson', 'Torpare i Bylet. Han gifte sig med änkan Kerstin Ersdotter 1762. Familjen flyttade till Glupen i Stavby 1779. Rasbo 1736 är en uppgift i husförhöret.', 'R141 R140'],
  kerstinErsdotterBylet: ['Kerstin Ersdotter', 'Änka i Bylet vid vigseln den 28 oktober 1762. Hon kallas Cherstin i Tuna och Stina i Stavby. Maken och döttrarna Cajsa och Margta följer med till Glupen.', 'R141 R140'],
  jacob: ['Jacob Erson', 'Född i Holm 1811. Sågare i Lisefors när Anna Sofia föddes. Han dog i Christinedal den 20 februari 1878.', 'CE3 CE5 R124 R120'],
  stina: ['Stina Larsdotter', 'Född den 10 mars 1816 i Nästorp i Edsleskog. Efter återkomsten från Tösse 1837 står det 1818 i husförhöret. Mor till Anna Sofia.', 'CE6 CE3 R124 R120'],
  kristina: ['Kristina Jakobsson', 'Anna Sofias syster. Född den 19 november 1856 i Fröskog. Strykerska i Stockholm.', 'CE4 R113 R119'],
  bard: ['Bård Knutsen Skorgen', 'Bernts far. Född 1832, död 1914. Stenarbetare i Ålesund.', 'NB7'],
  berthe: ['Berthe Olsdatter', 'Bernts mor, född i Borgund omkring 1832–1833. Hon dog 1909.', 'NB7'],
  jorgen: ['Jørgen Paulsen Tronstad', 'Regines far, torpare på Valderhaugstrand. Dog 1859.', 'Regine1871'],
  nille: ['Nille O. Arnesdatter Molnes', 'Regines mor, född på Vigra. År 1875 hittar vi Bernt som besökare hos henne.', 'Regine1865 NB33'],
  katherine: ['Katherine Marie Baardsen','Johan Nikolais hustru. I folkräkningen 1920 berättar båda om sitt giftermål.'],
  bjarne: ['Bjarne Perry Baardsen', 'Son till Knut och Magdalena, född i Stockholm. Uppgifterna om födelseåret går isär.']
};
const kin = Object.fromEntries(Object.keys(lives).map(id=>[id,[]]));
function relate(a, b, roleB, roleA, uncertain=false) {
  kin[a].push({id:b,role:roleB,uncertain});
  if (roleA) kin[b].push({id:a,role:roleA,uncertain});
}
function siblings(members) {
  for (const [id] of members) for (const [other,role] of members)
    if (other!==id) relate(id,other,role);
}

relate('maj','astrid','Mor','Dotter');
relate('maj','amanda','Mormor','Dotterdotter');
relate('maj','ferdinand','Morfar','Dotterdotter');
relate('maj','karl','Förmodad far','Förmodad dotter',true);
relate('maj','erik','Uppgiven far','Möjlig dotter',true);
relate('astrid','amanda','Mor','Dotter');
relate('astrid','ferdinand','Far','Dotter');
relate('amanda','ferdinand','Make','Maka');
relate('erik','astrid','Maj-Britts mor','Uppgiven far till Maj-Britt',true);

relate('berntine','johan','Make','Maka');
relate('johan','engren','Mor');
relate('johan','fredrik','Far');
relate('karl','berntine','Mor','Son');
relate('karl','johan','Möjlig far','Möjlig son',true);
for (const child of ['marianne','margareta']) {
  relate(child,'berntine','Mor','Dotter');
  relate(child,'johan','Moderns make','Hustruns dotter');
  relate(child,'evald','Uppgiven far','Uppgiven dotter',true);
}
siblings([['marianne','Syster'],['margareta','Syster'],['karl','Bror']]);
relate('karl','aldre','Möjlig far','Möjlig son',true);
relate('berntine','evald','Flickornas far?','Barnens mor',true);
relate('evald','aldre','Samma person?','Samma person?',true);
relate('evald','johan','Samma person?','Samma person?',true);
relate('marianne','peder','Morbror & make','Systerdotter & maka');
relate('marianne','gustaf','Förste make');
relate('marianne','bertil','Son');
relate('margareta','nils','Make');

relate('annaSofia','olofJ','Make','Maka');
const janssonBoys = ['olofAlbert','carlJohan','aldre','johnAlfred'];
for (const id of janssonBoys) {
  relate(id,'annaSofia','Mor','Son');
  relate(id,'olofJ','Far','Son');
}
siblings(janssonBoys.map(id=>[id,'Bror']));
relate('annaSofia','jacob','Far');
relate('annaSofia','stina','Mor');
relate('annaSofia','kristina','Syster');

relate('regine','bernt','Make','Maka');
relate('regine','nille','Mor');
relate('regine','jorgen','Far');
relate('bernt','berthe','Mor');
relate('bernt','bard','Far');
relate('marie','ruth','Dotter');
relate('marie','reidar','Son');
relate('marie','sigvart','Make');
relate('marie','petter','Ruths far');
relate('bernhard','jensine','Maka');
relate('bernhard','jenny','Dotter');
relate('bernhard','birger','Son');
relate('knut','magdalena','Maka');
relate('knut','ragnhild','Dotter');
relate('knut','bjarne','Son');
relate('nikolai','katherine','Maka');
relate('severin','valborgLarsen','Maka');
const baardsen = ['berntine','peter','nikolai','bernhard','knut','peder','marie','severin'];
const sister = id=>id==='berntine'||id==='marie';
for (const id of baardsen) {
  relate(id,'regine','Mor',sister(id)?'Dotter':'Son');
  relate(id,'bernt','Far',sister(id)?'Dotter':'Son');
}
siblings(baardsen.map(id=>[id,sister(id)?'Syster':'Bror']));
relate('bernt','laura','Dotter i dopboken');
relate('bernt','ane','Lauras mor');
for (const id of baardsen) relate(id,'laura','Trolig halvsyster',null,true);

// Lägg föräldrarna först i kretsarna runt den norska syskonskaran.
for (const id of baardsen) {
  const rank = person=>person.id==='regine'?0:person.id==='bernt'?1:2;
  kin[id].sort((a,b)=>rank(a)-rank(b));
}
