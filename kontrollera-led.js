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
assert.ok(families.some(([p,,c])=>p==='nelly'&&c.some(([child])=>child==='anneNelly')));
assert.ok(families.some(([p,,c])=>p==='laura'&&c.some(([child])=>child==='annePaulsen')));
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
