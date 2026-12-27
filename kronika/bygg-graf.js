// Läs bara lokala forskningskällor. Grafen har ingen import och använder inga profilnummer.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.dirname(__dirname);
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const table = file => read(file).split(/\r?\n/).slice(1).filter(Boolean).map(line => line.split('\t'));
const plain = text => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|`/g, '').trim();

// Läs krönikans egna familjer utan att köra webbgränssnittet.
const scripts = ['liv-sverige','liv-norge','liv-jansson','slakt','attlingar-data','attlingar-dna']
  .map(name => read('kronika/'+name+'.js')).join('\n');
const people = read('kronika/kronika.js').match(/^const people = \{[^]+?^\};/m)[0];
const book = vm.runInNewContext(people+'\n'+scripts+`
  ;({names:{...people,...notices}, lives, extra:attlingarExtra, notes:attlingarNotiser,
     years:attlingarAr, families:attlingarFamiljer, dna:attlingarDna})`);
const nodes = new Map(), aliases = new Map(), references = [], ids = new Map();
const links = new Map(), pairs = new Set();
const register = read('PERSONER.md');
let group;
for (const line of register.split('\n')) {
  if (line.startsWith('## ')) group = line.slice(3);
  const row = line.match(/^\| \[(.+?)\]\(personer\/(.+?)\.md\) \| (.+) \|\s*$/);
  if (!row) continue;
  const [,name,id,info] = row;
  const source = 'personer/'+id+'.md', text = read(source);
  assert(!nodes.has(id) && !aliases.has(id) && text.includes('**Person-ID:** `'+id+'`'), id);
  const ref = text.match(/^\*\*(?:Huvudakt|Hänvisning):\*\* \[.+?\]\((.+?)\.md\)/m);
  // Den äldre platshållaren har sin hänvisning under "Ny källkontroll".
  const placeholder = id==='okand-knutsdatter' && text.includes('inte en ytterligare mor');
  if (ref || placeholder) {
    aliases.set(id,{target:placeholder ? 'berthe-elene-knudsdatter-ekornesvaag' : ref[1],name,source,placeholder});
    continue;
  }
  const years = text.match(/^\*\*Livsdata:\*\* (.+)$/m)?.[1].trim() || '';
  const role = plain(info.split(' | ').at(-1));
  const title = text.split('\n')[0].replace(/^# /,'').trim();
  nodes.set(id,{id,name,years,role,group,source,other:title!==name ? title : ''});
  // En källkontroll i personakten har en bedömning följd av ett stycke med boklänkar.
  const check = text.match(/^## Källkontroll\n\n([^\n]+\n\n[^\n]+)/m);
  if (check) addEvidence(nodes.get(id),check[1]);
  for (const [,to] of text.matchAll(/\]\((?:\.\/|\.\.\/personer\/)?([\w-]+)\.md(?:#[^)]*)?\)/g)) {
    if (to!==id) references.push([id,to]);
  }
}
assert.deepEqual(new Set([...nodes.keys(), ...aliases.keys()].map(id=>id+'.md')),
  new Set(fs.readdirSync(path.join(root,'personer')).filter(name=>name.endsWith('.md'))),
  'Personregistret stämmer inte med akterna');
for (const alias of aliases.values()) (nodes.get(alias.target).aliases ??= []).push(alias);

for (const [id,view] of [...table('kronika/kusin-id.tsv'), ...table('kronika/graf-id.tsv')]) {
  assert(nodes.has(id) && !ids.has(view) && !nodes.get(id).view, id);
  ids.set(view,id);
  nodes.get(id).view = view;
}
for (const view of new Set([...Object.keys(book.names),...Object.keys(book.lives),...Object.keys(book.extra)])) {
  const life = book.lives[view], extra = book.extra[view], note = book.names[view];
  const name = extra?.[0] || life?.name || note[0];
  if (!ids.has(view)) {
    const id = 'bok-'+view;
    ids.set(view,id);
    nodes.set(id,{id,view,name,years:extra?.[1] || life?.years || book.years[view] || '',
      role:extra?.[2] || book.notes[view] || life?.intro || note?.[1] || '',
      group:'Släktkrönikan', source:extra?'kronika/attlingar-data.js':'kronika/kronika.js'});
  }
  const person = nodes.get(ids.get(view));
  if (name!==person.name) person.other = [person.other,name].filter(Boolean).join(' ');
  if (life) person.bio = true;
}

const pair = (a,b) => [a,b].sort().join('/');
function connect(a,type,b,status,source,detail='') {
  assert(a!==b && nodes.has(a) && nodes.has(b), [a,type,b].join(' '));
  assert(['förälder','gift','syskon','släkt','kontakt','dna','fosterförälder','adoptivförälder','akt'].includes(type),type);
  assert(['belagd','uppgift','sannolik','öppen','omstridd','hänvisning'].includes(status),status);
  assert(fs.existsSync(path.join(root,source.split('#')[0])),source);
  const key = pair(a,b)+'/'+type;
  if (links.has(key)) {
    const existing = links.get(key);
    if (type.endsWith('förälder')) assert.equal(existing.a,a,key);
    if (detail && !existing.detail) existing.detail=detail;
    return;
  }
  pairs.add(pair(a,b));
  links.set(key,{a,b,type,status,source,...(detail && {detail})});
}

// Primärkällornas status gäller varje enskild förälder, även när de ingår i samma familj.
for (const [a,type,b,status,url,source] of table('KUSINLED.tsv')) {
  connect(a,type,b,status,source,/^https:\/\//.test(url) ? url : '');
}
const sections = new Map(read('ANGRANSKNING.md').split(/^### /m).slice(1).map(section=>{
  const [name,...lines] = section.split('\n');
  return [name,lines.join('\n').split(/^## /m)[0].trim()];
}));
const reviewed = table('kronika/graf-anor.tsv');
const mapped = new Set(reviewed.map(row=>row[1]));
assert.equal(mapped.size,reviewed.length,'Dubblett bland de granskade anorna');
for (const name of sections.keys()) {
  if (mapped.has(name)) continue;
  // Ta med nya uppslag utan att gissa föräldrar utifrån styckenas ordning.
  const slug=name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-');
  console.warn('Saknar granskade relationer i graf-anor.tsv: '+name);
  reviewed.push(['ana-'+slug,name,'','','']);
}
for (const [id,name,born] of reviewed) {
  const text = sections.get(name);
  assert(text, name);
  const source = 'ANGRANSKNING.md#'+name.toLowerCase().replace(/[^\p{L}\p{N} -]/gu,'').replaceAll(' ','-');
  if (nodes.has(id)) {
    const node=nodes.get(id);
    assert(node.name===name && !node.review, name);
    node.review=source;
    if (born && !node.years.includes(born)) node.years='Född '+born+' · '+node.years;
  }
  else nodes.set(id,{id,name,years:born ? 'Född '+born : '',role:plain(text.split('[')[0]),
    group:'Granskade anor till Doris',source});
}
for (const [id,,,children,status] of reviewed) {
  for (const child of children.split(' ').filter(Boolean)) {
    connect(id,'förälder',child,status,nodes.get(id).review || nodes.get(id).source);
  }
}
function addEvidence(person,text) {
  const images = [...text.matchAll(/\[([^\]]+)\]\((https:\/\/(?:sok\.riksarkivet\.se\/bildvisning|runeberg\.org|sv\.wikisource\.org|www\.guggez\.se|www\.ostra-amtervik\.se)\/[^)]+)\)/g)];
  person.archive = [...new Map(images.map(([,label,url])=>[url,label]))];
  person.evidence = text.split(/\n+/).map(line=>plain(line.replace(/\[([^\]]+)\]\([^)]+\)/g,'')
    .replace(/\s*·\s*/g,' '))).filter(Boolean);
}

// Gör kyrkboksbilderna tillgängliga även i den fristående antavlan.
const ancestry = new Set(['astrid']);
for (const id of ancestry) {
  const person = nodes.get(id);
  const text = sections.get(person.name);
  addEvidence(person,text);
  for (const link of links.values()) {
    if (link.type==='förälder' && link.b===id) ancestry.add(link.a);
  }
}
for (const part of ['familj','hareid','molnes']) {
  for (const row of table('kronika/graf-'+part+'.tsv')) connect(...row);
}
for (const [p,q,children] of book.families) {
  for (const [child,state,note] of children) for (const parent of [p,q].filter(Boolean)) {
    const type = state==='adopterad' ? 'adoptivförälder' : 'förälder';
    let status = ({osäker:'öppen',olikaFäder:'omstridd',sannolik:'sannolik'})[state] || 'uppgift';
    if (child==='annePaulsen') status='öppen';
    if (child==='oddPeder' && parent==='oleanna') status='uppgift';
    const detail = child==='laura' && parent==='ane' || child==='oddPeder' && parent==='oleanna' ? '' : note;
    connect(ids.get(parent),type,ids.get(child),status,'kronika/attlingar-data.js',detail);
  }
}
for (const [view,record] of Object.entries(book.dna)) {
  const measurements = new Map();
  for (const [name,service,total] of record.matches) {
    const person = ids.get(name.toLowerCase());
    assert(person, name);
    if (!measurements.has(person)) measurements.set(person,[]);
    measurements.get(person).push(service+' '+total+' cM');
  }
  for (const [person,values] of measurements) {
    connect(person,'dna',ids.get(view),'belagd','kronika/attlingar-dna.js',values.join(' · '));
  }
}
// Ett omnämnande kan gälla en namne eller en motbevisad teori. Lägg det i ett eget lager.
for (const [a,ref] of references) {
  const b = aliases.get(ref)?.target || ref;
  if (nodes.has(b) && a!==b && !pairs.has(pair(a,b))) connect(a,'akt',b,'hänvisning',nodes.get(a).source);
}
// Avgränsa före både layout och serialisering. Även en direkt DNA-träff och
// en hänvisning från en annan akt ska försvinna om personen ligger utanför.
const stopAt = ['doris','maud','anitaKarlsson'].map(view=>ids.get(view));
const excluded = new Set([
  'roger-johansson','kenneth-johansson','susanne-snobl',
  'anne-viola-maria-thorn','annica-forsberg'
]);
const branch = new Set([...stopAt,...excluded]);
for (const parent of branch) {
  // Bara föräldraskap för gränsen vidare. Ett testpar innebär ingen härstamning.
  for (const e of links.values()) {
    if (e.a===parent && e.type.endsWith('förälder')) {
      branch.add(e.b);
      excluded.add(e.b);
    }
  }
}
nodes.get(ids.get('maj')).role='Född i Hammar. Mor till Doris, Maud och Anita. Biologisk far okänd.';
nodes.get(ids.get('doris')).role='Dotter till Maj-Britt. Helsyster till Maud enligt familjen. DNA-testad.';
nodes.get(ids.get('maud')).role='Dotter till Maj-Britt. Helsyster till Doris enligt familjen. DNA-testad.';
const data = {
  nodes:[...nodes.values()].filter(n=>!excluded.has(n.id)),
  links:[...links.values()].filter(e=>!excluded.has(e.a) && !excluded.has(e.b))
};
const files = fs.readdirSync(path.join(root,'kronika/bilder'));
for (const node of data.nodes) {
  if (!node.view) continue;
  const key=node.view==='karl'?'karl-1':node.view;
  if (files.includes('portratt-'+key+'.webp')) node.painting='portratt-'+key;
  else if (fs.existsSync(path.join(root,'kronika/attlingar-portratt/'+node.view+'.jpg'))) node.photo=node.view+'.jpg';
}
data.records = data.nodes.reduce((total,n)=>total+Number(n.source.startsWith('personer/'))+(n.aliases?.length || 0),0);
// Börja med släktgrenarna. Delat DNA ska inte dra alla testpersoner till samma punkt.
const points = new Map(data.nodes.map((n,i)=>[n.id, {id:n.id,degree:0,size:n.painting || n.photo ? 19 : 2,
  x:Math.cos(i*2.39996)*Math.sqrt(i)*41,y:Math.sin(i*2.39996)*Math.sqrt(i)*30,vx:0,vy:0}]));
const edges = data.links.filter(e=>e.type!=='akt').map(e=>{
  const from=points.get(e.a),to=points.get(e.b);
  from.degree++; to.degree++;
  return {...e,from,to};
});
const makePhysics = require('./graf-fysik.js');
for (const stage of [edges.filter(e=>e.type!=='dna'),edges]) {
  const step = makePhysics([...points.values()],stage);
  for (let i=0;i<320;i++) step();
}
for (const node of data.nodes) {
  const p=points.get(node.id);
  node.x=Math.round(p.x);
  node.y=Math.round(p.y);
}
const json = JSON.stringify(data).replaceAll('<','\\u003c');
assert(!/\b(?:Rogers?|Torgny|Lindgren|Kenneth Johansson|Susanne Snobl|Anne Viola Maria Thörn|Annica Forsberg)\b/i.test(json),
  'Kontrollera fritexten i grafen mot avgränsningen vid Doris och Maud.');
fs.writeFileSync(path.join(__dirname,'graf-data.js'),'// Skapas av bygg-graf.js.\nconst grafData = '+json+';\n');
console.log(data.records+' akter, '+data.nodes.length+' noder, '+edges.length+' förbindelser och '+(data.links.length-edges.length)+' akthänvisningar.');
