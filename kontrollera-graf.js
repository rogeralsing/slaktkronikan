// Kontrollera grafen efter packning.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const code = read('kronika/graf-data.js');
const {nodes,links,records} = JSON.parse(vm.runInNewContext(code+'\nJSON.stringify(grafData)'));
const ids = new Set(nodes.map(n=>n.id));
const view = key=>nodes.find(n=>n.view===key).id;
const excluded = new Set(['roger-johansson','kenneth-johansson','susanne-snobl','anne-viola-maria-thorn','annica-forsberg']);
const files = nodes.flatMap(n=>[n.source,...(n.aliases || []).map(a=>a.source)])
  .filter(file=>file.startsWith('personer/'));
const register = [...read('PERSONER.md').matchAll(/^\| \[.+?\]\(personer\/(.+?)\.md\)/gm)]
  .map(m=>m[1]).filter(id=>!excluded.has(id));
assert.deepEqual(files.sort(),register.map(id=>'personer/'+id+'.md').sort());
assert.equal(records,files.length);
assert.equal(ids.size,nodes.length);
for (const n of nodes) {
  assert(Number.isFinite(n.x) && Number.isFinite(n.y),n.id);
  assert(!excluded.has(n.id), n.id);
}
for (const e of links) assert(e.a!==e.b && ids.has(e.a) && ids.has(e.b), JSON.stringify(e));
const children = id=>links.filter(e=>e.a===id && e.type.endsWith('förälder')).map(e=>e.b);
const daughters = ['doris','maud','anitaKarlsson'].map(view);
assert.deepEqual(children(view('maj')).sort(),daughters.sort());
for (const id of daughters) assert.deepEqual(children(id),[]);
const parents = id=>links.filter(e=>e.b===id && e.type==='förälder');
assert.deepEqual(parents(view('betty')).map(e=>e.a).sort(),[view('ane'),view('andreas')].sort());
assert.equal(parents(view('maj')).find(e=>e.a===view('karl')).status,'öppen');
// Kontrollera att två namnar och en make inte blir föräldrar genom en felaktig koppling.
const parentIds = child=>parents(child).map(link=>link.a).sort();
for (const child of ['britaWikstrom','christinaWikstrom']) {
  assert.deepEqual(parentIds(view(child)),[view('bengtWikstrom'),view('stinaMatsdotterUddarby')].sort());
}
assert.deepEqual(parentIds(view('catharinaLundberg')),[]);
const westman = new Set([view('johan')]);
for (const id of westman) {
  const person=nodes.find(node=>node.id===id);
  if (person.group==='Johan Emil Westmans anor och närstående') {
    assert(person.archive?.length && person.evidence?.length,id+' saknar källor i antavlan');
  }
  for (const link of parents(id)) {
    assert.match(link.detail,/^https:\/\/sok\.riksarkivet\.se\/bildvisning\//);
    assert(['belagd','sannolik'].includes(link.status),link.a);
    westman.add(link.a);
  }
}
assert(westman.has(view('matsJonssonKullbol')) && westman.has(view('kerstinErsdotterBylet')));
// Båda namnarna i Tosseberg måste knytas till rätt barn och källkort.
assert(parentIds('jan-nilsson-tosseberg').includes('maria-persdotter-tosseberg-1766'));
assert(parentIds('kersti-persdotter-tosseberg').includes('maria-persdotter-tosseberg-1740'));
const carlsAnor = new Set([view('aldre')]);
for (const id of carlsAnor) {
  const person=nodes.find(node=>node.id===id);
  assert(person.archive?.length && person.evidence?.length, id);
  for (const link of parents(id)) carlsAnor.add(link.a);
}
assert(carlsAnor.has('engel-jongberg') && carlsAnor.has('per-jansson-solberg'));
assert(carlsAnor.has('erik-nilsson-ingebyfjon') && carlsAnor.has('thorstanus-halfvardi-millesvik'));
assert(parents('jonas-hasselroth').every(link=>link.status==='belagd'));
assert(parents('maria-ek-backen').some(link=>link.a==='laurentius-jesperi-ek' && link.status==='uppgift'));
assert(parents('ingerd-nilsdotter-ingebyfjon').every(link=>link.status==='sannolik'));
assert.deepEqual(parentIds(view('astrid')), [view('amanda'),view('ferdinand')].sort());
assert.deepEqual(parentIds('ana-maria-josefina-andersdotter'), ['ana-sara-andersdotter-i-sanntorp']);
assert.deepEqual(parentIds('ana-sara-andersdotter-i-sanntorp'), ['ana-anders-andersson','ana-sara-persdotter']);
assert(nodes.find(node=>node.id==='ana-sara-andersdotter-i-sanntorp').archive.length>0);
assert.deepEqual(parentIds('ana-sara-persdotter'), []);
assert.deepEqual(parentIds('ana-peter-pehrsson-i-winnasjon'), []);
assert.equal(parents(view('amanda')).find(link=>link.a==='ana-carl-gustaf-ersson').status,'öppen');
assert.equal(parents('ana-magnus-andersson-i-ryttartorp').find(link=>link.a==='ana-anders-mansson-i-ryttartorp').status,'sannolik');
assert.notEqual(view('anneNelly'),view('annePaulsen'));
assert(!links.some(e=>e.type==='dna' && [e.a,e.b].includes(view('bengtMyrstad'))));
for (const [,name] of read('ANGRANSKNING.md').matchAll(/^### (.+)$/gm)) {
  assert(nodes.some(n=>n.name===name && (n.review || n.source).startsWith('ANGRANSKNING.md#')),name);
}
for (const line of read('KUSINLED.tsv').trim().split(/\r?\n/).slice(1)) {
  const [a,type,b,status] = line.split('\t');
  assert(links.some(e=>e.a===a && e.b===b && e.type===type && e.status===status),line);
}
const graph=read('Släktgraf.html');
assert(graph.includes(code) && read('Släktkrönikan.html').includes(code),'Packa om båda filerna.');
assert(!/\b(?:GEDCOM|Rogers?|Torgny|Lindgren|Kenneth Johansson|Susanne Snobl|Anne Viola Maria Thörn|Annica Forsberg)\b/i.test(graph));
console.log(nodes.length+' personer och profiler, '+records+' akter. Familjegränsen, anorna, kusinleden och båda filerna stämmer.');
