// Kör lokalt med node kontrollera-led.js. Ingen webbläsare eller nätanslutning krävs.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = ['attlingar-data.js','attlingar-dna.js','dna-privat.js']
  .map(file=>fs.readFileSync(path.join(__dirname,'kronika',file),'utf8')).join('\n');
const [families, records, dna, people] = JSON.parse(vm.runInNewContext(source+
  '\nJSON.stringify([attlingarFamiljer, attlingarDna, dnaFamilj, attlingarExtra])'));
const reach=(id, route=[])=>{
  assert.ok(!route.includes(id), 'Cykel i släktvägen');
  if (id==='bernhard') return [[id,...route]];
  return families.filter(([, , children])=>children.some(([child])=>child===id))
    .flatMap(([a,b])=>[a,b].filter(Boolean).flatMap(parent=>reach(parent,[id,...route])));
};
assert.deepEqual(reach('kristian'),[['bernhard','jenny','lynne','christine','kristian']]);
assert.deepEqual(reach('barbara'),[['bernhard','jenny','barbara']]);
assert.equal(Object.values(people).filter(([name])=>/Kendall$|^K\.\s*K\.$/.test(name) && !name.includes('Christine')).length,1);
assert.deepEqual(records.kristian.matches,[
  ['Doris','MyHeritage','22,0',2,'14,5'],['Doris','Ancestry','13',2,'12']
]);
assert.deepEqual(dna.perAna.filter(([name])=>name==='K. K.'),[['K. K.','Bernhard',13,null]]);
assert.deepEqual(dna.kusiner46.filter(([name])=>name.startsWith('Kristian')).map(r=>r.slice(2)),[['22,0',null]]);
assert.deepEqual(records.kristian.segments.map(([who,chr])=>[who,chr]),[['Doris',9],['Doris',21]]);
assert.deepEqual(dna.ledkontroll.map(([name])=>name),['Barbara','Kristin','Lill','Kjell Arne','Turid']);
for (const id of ['barbara','kristian']) {
  assert.ok(!records[id].ranges.some(([label])=>label.startsWith('Bernhard själv')||label.startsWith('Rickard själv')));
  assert.ok(records[id].ranges.some(([label])=>label.startsWith('En av Rickards fem bröder')));
}
assert.ok(families.some(([,p,c])=>p==='nelly'&&c.some(([child])=>child==='anneNelly')));
assert.ok(families.some(([,p,c])=>p==='laura'&&c.some(([child])=>child==='annePaulsen')));
assert.equal(records.bengtMyrstad.matches.length,0);
console.log('Källskilda mätningar, 4 respektive 2 led från Bernhard, Rickard enbart som släkting och två Anne Marie kontrollerade.');

// En person kan ha olika nycklar i krönikan och i akterna. Jämför relationerna
// i båda riktningarna för de personer som ingår i kusinundersökningen.
function readTsv(file) {
  return fs.readFileSync(path.join(__dirname,file),'utf8').trimEnd().split(/\r?\n/).slice(1).map(row=>row.split('\t'));
}
const mapRows = readTsv('kronika/kusin-id.tsv');
const ids = new Map(mapRows);
const shared = new Set(ids.values());
assert.equal(ids.size,mapRows.length);
assert.equal(shared.size,ids.size);
const sources = new Map();
for (const [a,type,b,status] of readTsv('KUSINLED.tsv')) {
  if (type !== 'förälder' || !ids.has(a) || !ids.has(b)) continue;
  sources.set(ids.get(a)+'/'+ids.get(b),status);
}
const count = sources.size;
for (const [a,b,kids] of families) {
  for (const [child,status] of kids) {
    for (const parent of [a,b]) {
      if (!shared.has(child) || !shared.has(parent)) continue;
      const key = parent+'/'+child;
      const record = sources.get(key);
      assert.ok(record,'Saknad eller upprepad relation i kusinregistret: '+key);
      if (!status || ['hushåll','sannolik'].includes(status)) {
        assert.equal(record,status || 'belagd',key);
      } else {
        assert.ok(['öppen','omstridd','sannolik'].includes(record),key);
      }
      sources.delete(key);
    }
  }
}
assert.deepEqual([...sources.keys()],[],'Saknade led i ättlingavyn');
console.log(count+' föräldrauppgifter stämmer mellan kusinregistret och släktvyn.');

// Samma register som i Ättlingar, inklusive föräldrar från släktgrafen.
const script = name=>fs.readFileSync(path.join(__dirname,'kronika',name+'.js'),'utf8');
const bookPeople = script('kronika').match(/^const people = \{[^]+?^\};/m)[0];
const tree = vm.runInNewContext([
  bookPeople, ...['liv-sverige','liv-norge','liv-jansson','slakt','attlingar-data',
    'graf-data','attlingar-gedcom','attlingar'].map(script),
  '({chronicleMembers,attlingarRegister,lasGedcom})'
].join('\n'),{panels:{},dialog:{addEventListener(){}}});
const members=tree.chronicleMembers;
for (const [child,person] of members) {
  for (const [parent] of person.parents) {
    assert.ok(members.get(parent).groups.some(group=>group.children.some(([id])=>id===child)),parent+' / '+child);
  }
  for (const group of person.groups) {
    for (const [kid] of group.children) assert.ok(members.get(kid).parents.has(child),kid);
  }
}
function parentsOf(child,expected) {
  assert.deepEqual(Object.fromEntries(members.get(child).parents),expected,child);
}
parentsOf('aldre',{olofJ:'Far',annaSofia:'Mor'});
parentsOf('olofJ',{'jan-nilsson-tosseberg':'Far','maria-ersdotter-ingebyfjon':'Mor'});
parentsOf('annaSofia',{jacob:'Far',stina:'Mor'});
parentsOf('stina',{'lars-borjesson-dalen':'Far','ingrid-abrahamsdotter-galthogen':'Mor'});
parentsOf('jacob',{'erik-jacobsson-backen':'Far','britta-stina-hasselroth':'Mor'});
parentsOf('maria-persdotter-tosseberg-1766',{'per-nilsson-tosseberg':'Far','margareta-svensdotter-tosseberg':'Sannolik mor'});
parentsOf('jonas-hasselroth',{'lars-hasselroth':'Far','maria-ek-backen':'Mor'});
parentsOf('per-nilsson-tosseberg',{'nils-eriksson-tosseberg':'Far','kerstin-andersdotter-tosseberg':'Mor'});
parentsOf('per-svensson-tosseberg',{'sven-svensson-tosseberg':'Far','ingeborg-jonsdotter-tosseberg':'Mor'});
parentsOf('mans-jonsson-solberg',{'jons-mansson-solberg':'Sannolik far','ingegerd-simonsdotter-solberg':'Sannolik mor'});
parentsOf('lisken-ernstsdotter-solberg',{'ernst-nilsson-ojenas':'Far','marit-eriksdotter-ojenas':'Sannolik mor'});
parentsOf('olof-eriksson-ingebyfjon',{'erik-nilsson-ingebyfjon':'Far','ingerd-hakansdotter-ingebyfjon':'Sannolik mor'});
parentsOf('nils-jonsson-spelnas',{'jons-nilsson-spelnas':'Far','ingeborg-bondesdotter-spelnas':'Mor'});
parentsOf('jons-nilsson-spelnas',{'nils-jonsson-spelnas-aldre':'Far','britta-spelnas':'Sannolik mor'});
parentsOf('lars-hasselroth',{'torsten-jonsson-backen':'Uppgiven far','catharina-hesselgren':'Uppgiven mor'});
parentsOf('laurentius-jesperi-ek',{'jesperus-ek-millesvik':'Uppgiven far','carin-millesvik':'Uppgiven mor'});
parentsOf('jesperus-ek-millesvik',{'thorstanus-halfvardi-millesvik':'Uppgiven far'});
parentsOf('johan',{fredrik:'Far',engren:'Mor'});
parentsOf('fredrik',{carlPetterWestman:'Far',catharinaLundberg:'Mor'});
parentsOf('perErngren',{pehrOlssonErngren:'Far',britaWikstrom:'Mor'});
parentsOf('gretaJansdotterVendel',{janJanssonLoddby:'Far',margtaJacobsdotter:'Sannolik mor'});
parentsOf('bernt',{berthe:'Mor',bard:'Far'});
parentsOf('bard',{syneve:'Mor',knudSkorgen:'Far'});
parentsOf('berthe',{'berthe-elene-knudsdatter-ekornesvaag':'Sannolik mor','ole-knudsen-ekornesvaag':'Sannolik far'});
parentsOf('maj',{astrid:'Mor',karl:'Förmodad far',erik:'Uppgiven far'});
parentsOf('karl',{berntine:'Mor',johan:'Möjlig far',aldre:'Möjlig far'});
parentsOf('laura',{ane:'Mor',bernt:'Sannolik far'});
parentsOf('betty',{ane:'Mor',andreas:'Far'});
parentsOf('anita',{ragnhild:'Adoptivmor',pederRodseth:'Adoptivfar'});
parentsOf('vigdisBjornoy',{ingerMargrethe:'Mor',oddmundBjornoy:'Sannolik far'});
parentsOf('kjellArne',{odd:'Omstridd far',kareElias:'Omstridd far'});
assert.equal(members.get('arneMolnes').parents.get('anne-nilsdatter-lerstad-molnes'),'Fostermor');

// En ensam WIFE, ett barn i både CHIL och FAMC samt en ensidig adoption.
const parsed=tree.lasGedcom(`0 HEAD
0 @I1@ INDI
1 NAME Anna
0 @I2@ INDI
1 NAME Erik
0 @I3@ INDI
1 NAME Lena
1 FAMC @F1@
0 @I4@ INDI
1 NAME Per
1 ADOP
2 FAMC @F2@
3 ADOP HUSB
0 @F1@ FAM
1 WIFE @I1@
1 CHIL @I3@
0 @F2@ FAM
1 HUSB @I2@
1 WIFE @I1@
1 CHIL @I4@
0 TRLR`);
const imported=tree.attlingarRegister(parsed.familjer,parsed.extra,true);
assert.equal(imported.size,4);
assert.deepEqual(Object.fromEntries(imported.get('g3').parents),{g1:'Mor'});
assert.deepEqual(Object.fromEntries(imported.get('g4').parents),{g1:'Mor',g2:'Adoptivfar'});
console.log('Föräldralänkar i båda riktningarna, fadersspår och GEDCOM kontrollerade.');

// En träff kan ha flera möjliga vägar, men visas en gång i varje öppnad ruta.
const branchCode = ['graf-data.js', 'dna-grenar-data.js']
  .map(file => fs.readFileSync(path.join(__dirname, 'kronika', file), 'utf8')).join('\n');
const branches = JSON.parse(vm.runInNewContext(branchCode+'\nJSON.stringify(dnaGrenData())'));
const expected = [
  [12,26,3], [12,26,3], [12,26,3], [12,0,3], [0,26,3], [0,26,3], [12,0,3]
];
const matches = new Set();
assert.equal(branches.rows.length,expected.length);
for (const [i,row] of branches.rows.entries()) {
  const counts = row.sides.map(trees => {
    const seen = new Set();
    for (const {root,cand,links} of trees) {
      for (const id of root) assert.ok(branches.names[id],id);
      for (const chain of [...cand,...links]) {
        assert.ok(chain.length);
        for (const [id,status] of chain) {
          assert.ok(branches.names[id],id);
          assert.ok(['belagd','sannolik','uppgift','öppen','omstridd'].includes(status),status);
        }
      }
      for (const chain of links) {
        const id=chain.at(-1)[0];
        assert.ok(!seen.has(id),row.title+' / '+id);
        assert.ok(branches.obs[id]?.length,id);
        seen.add(id);
        matches.add(id);
      }
    }
    return seen.size;
  });
  assert.deepEqual(counts,expected[i],row.title);
}
assert.deepEqual(matches,new Set(Object.keys(branches.obs)));
assert.equal(matches.size,41);
assert.ok(!matches.has('bjorg-leikanger') && !matches.has('kathrin-stenersen'));
assert.ok(!matches.has('ragnhild-hellebostad'));
console.log('DNA-grenar kontrollerade för sju kandidatrader och 41 spårade poster.');
