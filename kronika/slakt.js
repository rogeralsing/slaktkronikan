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
  fredrik: ['Carl Fredrik Westman', 'Murarearbetare och far till Johan Emil. Familjen bodde vid Klockgjutaregränd i Gamla stan 1876.', 'R12'],
  engren: ['Anna Margaretha Erngren', 'Född i Vendel den 28 mars 1835 enligt tre flyttböcker. Gift med Carl Fredrik Westman 1863. När hon födde Johan Emil i Stockholm 1876 var han hennes sjätte barn.', 'R12 R83'],
  jacob: ['Jacob Erson', 'Sågare vid Christinedal i Fröskog. Troligen Anna Sofias far.', 'R120'],
  stina: ['Stina Larsdotter', 'Troligen Anna Sofias mor. Familjen bodde vid Christinedal i Dalsland.', 'R120'],
  kristina: ['Kristina Jakobsson', 'Strykerska, född 1856. Sannolikt syster till Anna Sofia.', 'R113 R119'],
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
relate('annaSofia','jacob','Trolig far',null,true);
relate('annaSofia','stina','Trolig mor',null,true);
relate('annaSofia','kristina','Trolig syster',null,true);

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
