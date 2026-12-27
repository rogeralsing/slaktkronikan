// Kör med node kontrollera-norska.js. Använder bara den lokala avläsningen.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const script = name => fs.readFileSync(path.join(__dirname, 'kronika', name + '.js'), 'utf8');
const code = ['graf-data', 'dna-grenar-data', 'dna-privat', 'norska-kallor', 'norska-kort', 'norska-data', 'norska']
  .map(script).join('\n');
const {rows, cards, sources, merge, obs, perAna, people} = vm.runInNewContext(code +
  '\n({rows:norskaTraffar, cards:norskaKort, sources:norskaKallor, merge:norskaPoster,' +
  ' obs:dnaGrenData().obs, perAna:dnaFamilj.perAna, people:grafData.nodes})');
const cm = value => Number(value.replace(',', '.'));
const kits = {D:'Doris', M:'Maud'};
const filteredCounts = list => [list.length, ...Object.keys(kits).map(k => list.filter(r => r.kits.includes(k)).length)];

// Bara lokala löpnummer, aldrig länkar till profiler, testnycklar eller kontaktuppgifter.
const privateData = /https?:|www\.|@|\d{7,}|\+\d{1,3}[ -]?\d|[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}|[a-f0-9]{24,}/i;
assert.ok(!privateData.test(JSON.stringify([cards, sources])), 'Kontrollera identifierare och kontaktuppgifter före publicering');
const fields = new Set('id extraId name service d m kits branch linked thru theory note source group aliases multiple'.split(' '));
const sourceKey = r => r.service + '/' + (r.id || r.name);
const bySource = new Map(rows.map(r => [sourceKey(r), r]));
for (const source of sources) {
  assert.ok(Object.keys(source).every(key => fields.has(key)), 'Oväntat fält i underlaget');
  const r = bySource.get(sourceKey(source));
  assert.ok(r && r.kits.includes(source.kits), 'Saknad träff i ' + source.source);
  assert.equal(r.source, source.source);
  assert.equal(r.linked, source.linked);
  if (source.d) assert.equal(r.d, source.d);
  if (source.m) assert.equal(r.m, source.m);
  if (source.theory) assert.ok(r.theory);
}
const profileIds = new Set();
const statuses = new Set();
for (const card of cards) {
  const [id, kit, name, value, country, count = 0, proposal = '', status = '', group = ''] = card;
  assert.ok(card.length >= 5 && card.length <= 9 && Number.isInteger(id) && id > 0);
  assert.ok(Object.hasOwn(kits, kit) && name.trim() && typeof country === 'string', 'Kort ' + id);
  assert.match(value, /^\d+(,\d+)?$/);
  assert.ok(Number.isInteger(count) && count >= 0 && !!count === !!proposal, 'Teori på kort ' + id);
  assert.ok(!status || (count && ['bekräftad', 'avvisad'].includes(status)), 'Status på kort ' + id);
  assert.ok(typeof group === 'string');
  if (status) statuses.add(status);
  profileIds.add(id);
}
assert.equal(Math.max(...profileIds), profileIds.size, 'Löpnumren ska vara lokala och sammanhängande');
assert.deepEqual(statuses, new Set(['bekräftad', 'avvisad']));

// Profilens land är en separat uppgift från familjens etiketter och norska släktspår.
const norway = rows.filter(r => r.country === 'Norge');
assert.deepEqual(filteredCounts(norway), [3362, 1465, 2278], 'MyHeritages landsfilter den 27 december');
assert.deepEqual(new Set(norway.map(r => r.observations[0][0])),
  new Set(cards.filter(o => o[4] === 'Norge').map(o => o[0])));
const profiles = new Set();
const readings = new Set(cards.map(o => JSON.stringify(o)));
const files = new Set();
const graph = new Map(people.map(p => [p.id, p.source]));
for (const r of rows) {
  assert.ok(r.name.trim() && ['Ancestry', 'MyHeritage'].includes(r.service));
  assert.match(r.kits, /^(D|M|DM)$/);
  for (const k of Object.keys(kits)) {
    const value = r[k.toLowerCase()];
    if (value !== null) assert.ok(r.kits.includes(k) && cm(value) > 0, r.id);
  }
  assert.ok(r.source && !r.source.includes('/') && r.source.endsWith('.md'));
  files.add(r.source);
  for (const id of [r.id, r.extraId].filter(Boolean)) {
    assert.match(id, /^[a-z0-9_-]+$/);
    files.add('personer/' + id + '.md');
  }
  if (r.id) assert.equal(graph.get(r.id), 'personer/' + r.id + '.md', r.id);
  if (r.thru) assert.equal(r.service, 'Ancestry');
  if (r.theory || r.observations.length) assert.equal(r.service, 'MyHeritage');
  if (!r.observations.length) continue;

  // Varje profil har en enda rad. Varje testpar behåller sin egen mätning.
  const profile = r.observations[0][0];
  assert.ok(!profiles.has(profile), 'Upprepad profil ' + profile);
  profiles.add(profile);
  for (const card of r.observations) {
    const [id, k, , value, , count, relation, status] = card;
    assert.equal(id, profile);
    assert.ok(readings.delete(JSON.stringify(card)), 'Okänt eller upprepat kort ' + id);
    assert.equal(cm(r[k.toLowerCase()]), cm(value), 'Fel värde för ' + kits[k] + ' i profil ' + id);
    if (!count) continue;
    const line = r.theory.split('\n').find(text => text.startsWith(kits[k]));
    assert.ok(line && line.includes(count + ' teori') && line.includes(relation), 'Förslag saknas för ' + id);
    assert.ok(!status || line.includes(status), 'Fel teoristatus för ' + id);
  }
}
assert.deepEqual(profiles, profileIds);
assert.equal(readings.size, 0, 'Kort saknas i registret');
assert.ok(rows.some(r => !r.linked && r.theory.includes('avvisad')));
assert.ok(rows.some(r => !r.linked && r.theory.includes('bekräftad')));
assert.ok(rows.some(r => r.linked && !r.theory && !r.thru));

// ThruLines visar förslag per syster. Även en motsagd väg har ett uppmätt värde.
const thru = rows.filter(r => r.thru);
assert.deepEqual(filteredCounts(thru), [12, 10, 7]);
assert.equal(thru.length, perAna.length);
for (const [name, , d, m] of perAna) {
  const r = thru.find(row => row.name === name);
  assert.ok(r, name);
  assert.deepEqual([r.d, r.m], [d, m].map(v => v === null ? null : String(v)), name);
}
assert.ok(thru.some(r => r.id === 'ragnhild-hellebostad' && !r.linked));

// R. F. har två akter. Kristian har två tjänster och en gemensam arbetsakt.
const linked = rows.filter(r => r.linked);
const open = rows.filter(r => !r.linked);
assert.deepEqual([rows.length, linked.length, open.length, open.filter(r => r.kits === 'DM').length],
  [3444, 41, 3403, 384]);
assert.equal(open.filter(r => r.thru).length, 1);
assert.equal(open.filter(r => r.theory).length, 84);
const theories = rows.filter(r => r.theory);
assert.equal(theories.length, 104);
for (const [k, expected] of [['D', 55], ['M', 71], ['DM', 22]]) {
  const found = theories.filter(r => [...k].every(kit => r.observations.some(o => o[1] === kit && o[5])));
  assert.equal(found.length, expected, 'Teorier för ' + k);
}
const paths = new Set(linked.map(r => r.id));
const rf = linked.find(r => r.id === 'rf-ancestry-doris');
assert.equal(rf.extraId, 'rf-ancestry-maud');
paths.add(rf.extraId);
assert.deepEqual(paths, new Set(Object.keys(obs)));
assert.equal(paths.size, 41);
for (const [id, measurements] of Object.entries(obs)) {
  for (const [text, service] of measurements) {
    const found = linked.filter(r => (r.id === id || r.extraId === id) && service.startsWith(r.service));
    assert.equal(found.length, 1, id);
    const [r] = found;
    assert.equal(r.thru, service.includes('ThruLines'), id);
    for (const [, sister, value] of text.matchAll(/(Doris|Maud) (\d+(?:,\d+)?)/g)) {
      assert.equal(cm(sister === 'Doris' ? r.d : r.m), cm(value), id);
    }
  }
}
const kristian = rows.filter(r => r.id === 'kristian-john-paul-kendall');
assert.deepEqual(Object.fromEntries(kristian.map(r => [r.service, r.d])), {Ancestry:'13', MyHeritage:'22,0'});
assert.equal(kristian.find(r => r.thru).extraId, 'kk-ancestry');
assert.equal(rows.filter(r => r.id === 'perdy-lillerovde').length, 2, 'Gemensam arbetsakt för två profiler');

// Upprepade kort, namnvarianter och namnar prövas även utan den sparade avläsningen.
const doc = {service:'MyHeritage', id:'prov', name:'Prov', aliases:['Variant'], d:'11,0', m:'20', kits:'DM', note:''};
const d = [1,'D','Variant','11','Norge'], m = [1,'M','Variant','20','Norge'];
const merged = merge([doc], [d, m, [...d]]);
assert.equal(merged.length, 1);
assert.equal(merged[0].observations.length, 2);
assert.deepEqual([merged[0].d, merged[0].m], ['11,0', '20']);
assert.equal(merge([doc], [d, [1,'M','Variant','21','Norge']]).length, 2);
assert.equal(merge([doc], [d, [2,'D','Variant','11','Norge']]).length, 3);
for (const file of files) assert.ok(fs.existsSync(path.join(__dirname, file)), file);
console.log(rows.length + ' rader, ' + norway.length + ' profiler i Norge, ' + thru.length + ' ThruLines och ' +
  rows.filter(r => r.theory).length + ' profiler med teorier. Alla ' + paths.size + ' grennycklar stämmer.');
