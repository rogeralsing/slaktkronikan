// Förälder och medförälder kan båda vara utgångspunkt för samma familj.
function attlingarRegister(familjer, extra, imported=false) {
  const members = new Map();
  const add = id => {
    if (!members.has(id)) {
      const [name, years, note] = extra[id] || [];
      members.set(id, {
        name: name || printName(id),
        years: years || lives[id]?.years || attlingarAr[id] || '',
        note: note || (imported ? '' : attlingarNotiser[id]) || '',
        groups: [],
        parents: new Map()
      });
    }
    return members.get(id);
  };
  for (const id of Object.keys(extra)) add(id);
  if (!imported) for (const id of [...Object.keys(lives), ...Object.keys(treePhotos)]) add(id);
  for (const [father, mother, children] of familjer) {
    for (const [id, partner, role] of [[mother,father,'Mor'],[father,mother,'Far']]) {
      if (!id) continue;
      add(id).groups.push({partner, children});
      for (const [child,status,,band] of children) {
        const parents = add(child).parents;
        const label = treeParentRole(child,id,role,status,band,imported);
        if (!parents.has(id) || label.startsWith('Adoptiv')) parents.set(id,label);
      }
    }
  }
  if (!imported && typeof grafData!=='undefined') includeTreeAncestors(members,grafData);
  return members;
}

// Följ bara föräldralänkar uppåt från personer i Ättlingar. Makar och
// DNA-träffar i grafen ska inte ge nya släktled i den här vyn.
function includeTreeAncestors(members,graph) {
  const nodes = new Map(graph.nodes.map(node=>[node.id,node]));
  const parents = new Map();
  for (const link of graph.links) {
    if (!link.type.endsWith('förälder')) continue;
    const child = nodes.get(link.b);
    const key = child.view || child.id;
    if (!parents.has(key)) parents.set(key,[]);
    parents.get(key).push(link);
  }
  // Map går också igenom de anor som läggs till under traverseringen.
  for (const [child,person] of members) {
    for (const {a,type,status} of parents.get(child) || []) {
      const node = nodes.get(a);
      const id = node.view || a;
      if (person.parents.has(id)) continue;
      const role = attlingarAnroller[a] || 'Förälder';
      const relation = type==='fosterförälder' ? 'Foster'+role.toLowerCase() :
        type==='adoptivförälder' ? 'Adoptiv'+role.toLowerCase() : role;
      const prefix = {sannolik:'Sannolik',öppen:'Möjlig',omstridd:'Omstridd',uppgift:'Uppgiven'}[status];
      person.parents.set(id,prefix ? prefix+' '+relation.toLowerCase() : relation);
      if (!members.has(id)) {
        members.set(id,{name:node.name,years:node.years,graphId:a,parents:new Map(),groups:[]});
      }
      const state = {sannolik:'sannolik',öppen:'osäker',omstridd:'omstridd',uppgift:'familjeuppgift'}[status];
      const band = type==='fosterförälder' ? 'Fosterbarn' : type==='adoptivförälder' ? 'Adoptivbarn' : '';
      members.get(id).groups.push({children:[[child,state,band]]});
    }
  }
}

function treeParentRole(child,id,role,status,band,imported) {
  const noun = role.toLowerCase();
  if (status==='adopterad') {
    if (band && band!==(role==='Mor'?'WIFE':'HUSB')) return role;
    return 'Adoptiv'+noun;
  }
  if (band==='foster') return 'Foster'+noun;
  if (!imported && status==='osäker') {
    // Samma formulering som i biografins familjekrets, även vid flera fadersspår.
    const relative = kin[child]?.find(person=>person.id===id);
    if (relative) return relative.role;
    if (child==='laura') return id==='ane' ? 'Mor' : 'Sannolik far';
    if (child==='oddPeder' && id==='oleanna') return 'Mor';
  }
  return ({
    osäker:'Möjlig '+noun,
    sannolik:'Sannolik '+noun,
    olikaFäder:'Omstridd far',
    hushåll:role+' i hushållet',
    familjeuppgift:role+' enligt familjen'
  })[status] || role;
}

let fileMembers;
const treeText = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const treeLink = id => '#attlingar/'+id;
const treeYears = person => person.years ? `<small>${treeText(person.years)}</small>` : '';

function treeDnaButton(id) {
  const record=attlingarDna[id];
  if (!record) return '';
  const services=new Set(record.matches.map(([,service])=>service));
  const values=record.matches.map(([who,service,total])=>`${services.size>1?service:who} ${total} cM`).join(' · ');
  const label=values ? 'DNA' : 'DNA-etikett';
  return `<button class="tree-dna" data-tree-dna="${id}" aria-label="DNA för ${treeText(chronicleMembers.get(id).name)}">
    <strong>${label}</strong> ${values || 'Värde saknas'} ${svg('right')}
  </button>`;
}

panels.treeDna = id=>{
  const {matches,segments=[],ranges=[],note}=attlingarDna[id];
  const position = value=>value.toLocaleString('sv-SE');
  const measurements = matches.map(([who,service,total,count,longest])=>{
    const details = count ? `${count} segment · Längsta ${longest} cM` : '';
    return `<div class="dna-measure"><span>${who} · ${service}<small>${details}</small></span><b>${total} cM</b></div>`;
  }).join('');
  const intervals = (title,grouped)=>{
    const rows = segments.filter(row=>Boolean(row[5])===grouped);
    if (!rows.length) return '';
    return `<h3>${title}</h3>${grouped ? '<p class="fineprint">Grupperna kan överlappa. Varje rad visar den gemensamma delen för just den gruppen.</p>' : ''}
      ${rows.map(([who,chr,start,end,length,group])=>`<div class="dna-measure">
        <span>${who}${group ? ' · '+group : ''}<small>Kromosom ${chr} · ${position(start)}–${position(end)}</small></span><b>${length} cM</b>
      </div>`).join('')}`;
  };
  return heading(matches.length?'Delat DNA':'DNA-etikett i trädet',treeText(chronicleMembers.get(id).name))+
    `<div class="tree-dna-details">${measurements}
      ${note ? `<p class="fineprint">${note}</p>` : ''}
      ${matches.length ? '<p class="fineprint">DNA-värdena gäller testparen. Släktvägen till Maj-Britts far är fortfarande en hypotes.</p>' : ''}
      ${intervals('Kromosomintervall i MyHeritage',false)}
      ${matches.length && !segments.some(row=>!row[5]) ? '<p class="fineprint">Parvisa kromosompositioner saknas i underlaget.</p>' : ''}
      ${ranges.length ? `<h3>Referensintervall för släktskap</h3>
        <p class="fineprint">Intervallen gäller om den föreslagna kedjan till testpersonen stämmer. Ett saknat led kan ändra hela jämförelsen. Källa är Shared cM Project 4.0.</p>
        ${ranges.map(([hypothesis,range])=>`<div class="dna-measure"><span>${hypothesis}</span><b>${range} cM</b></div>`).join('')}` : ''}
      ${intervals('Triangulerade intervall i MyHeritage',true)}
    </div>`;
};

// Personkort i Johansson-trädet och profilbilder i familjens sparade diagram.
// För diagrammen anges bildens bredd, porträttets mittpunkt och diameter i pixlar.
const treePhotos = {
  pederRodseth:'pederRodseth.jpg', magdalena:'magdalena.jpg', anitaKarlsson:'anitaKarlsson.jpg',
  doris:'doris.jpg', maud:'maud.jpg', johnBertil:'johnBertil.jpg', katherine:'katherine.jpg',
  ragnhild:'ragnhild.jpg', anita:'anita.jpg', oddPeder:'oddPeder.jpg', bjarne:'bjarne.jpg',
  arneMagnus:'arneMagnus.jpg', myre:'myre.jpg', paulsen:'paulsen.jpg', petter:'petter.jpg',
  nelly:['context-09',1134,273,371,45], kristin:['context-09',1134,46,484,45],
  karlHerman:['context-10',1134,311,331,53], knutRasmus:['context-10',1134,572,266,53],
  hansGustav:['context-11',1134,262,265,44], jorgine:['context-12',1134,529,363,49],
  carlMartin:['ancestry-per-ana-volsdal',1986,691,633,68],
  richard:['ancestry-per-ana-volsdal',1986,691,778,68],
  winnie:['ancestry-per-ana-volsdal',1986,513,951,68],
  robert:['ancestry-per-ana-volsdal',1986,513,1096,68],
  gail:['ancestry-per-ana-volsdal',1986,870,951,68],
  naomi:['ancestry-per-ana-volsdal',1986,870,1096,68],
  sigurdBerg:['ancestry-per-ana-volsdal',1986,1446,633,68]
};

const chronicleMembers = attlingarRegister(attlingarFamiljer, attlingarExtra);

function treePhoto(id) {
  const picture=treePhotos[id];
  if (!picture) return '';
  const file=Array.isArray(picture) ? picture[0]+'.png' : picture;
  const url=typeof embeddedTreePhotos==='undefined' ? 'kronika/attlingar-portratt/'+file : embeddedTreePhotos[file];
  let source='MyHeritage · Johansson-trädet';
  let style='';
  if (Array.isArray(picture)) {
    const [page,width,x,y,size]=picture;
    source=page.startsWith('ancestry') ? 'Ancestry · Volsdal' : 'Familjens Baardsen-utredning · Sida '+Number(page.slice(-2));
    style=`style="width:${100*width/size}%;left:${50-100*x/size}%;top:${50-100*y/size}%"`;
  }
  return `<span class="likeness tree-photo" title="${source}"><span><img src="${url}" alt="" ${style}></span></span>`;
}

function treePortrait(id, person) {
  if (Object.hasOwn(treePhotos,id)) return treePhoto(id);
  if (!person.graphId && !fileMembers?.has(id) && !Object.hasOwn(attlingarExtra,id)) return portrait(id);
  const parts=person.name.trim().split(/\s+/);
  const letters=parts[0][0]+(parts.length>1 ? parts.at(-1)[0] : '');
  return `<span class="likeness letters" aria-hidden="true"><span>${treeText(letters)}</span></span>`;
}

function treeDetails(id, person) {
  if (person.graphId) return `<a class="tree-bio" href="#graf/${person.graphId}" aria-label="Visa ${treeText(person.name)} i släktgrafen">${svg('people')}</a>`;
  if (fileMembers?.has(id) || Object.hasOwn(attlingarExtra,id)) return '';
  const label = lives[id] ? 'Biografi' : 'Personnotis';
  const action = lives[id] ? `href="#person/${id}"` : `data-notice="${id}"`;
  const tag = lives[id] ? 'a' : 'button';
  return `<${tag} class="tree-bio" ${action} aria-label="${label} för ${treeText(person.name)}" title="${label}">${svg('book')}</${tag}>`;
}

// Den packade krönikan har de lokala källhänvisningarna.
function treeSources(members, child, parents) {
  if (members === fileMembers || typeof embeddedCousinSources === 'undefined') return '';
  const records = embeddedCousinSources[child];
  if (!records) return '';
  const rows = parents.filter(id => id && records[id]).map(id=>{
    const [status, source] = records[id];
    const label = treeText(members.get(id).name) + ' · ' + treeText(status);
    if (source.startsWith('https://')) {
      return `<a href="${treeText(source)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
    }
    return `<div>${label} · Lokal källa ${treeText(source.split('/').pop())}</div>`;
  });
  return rows.length ? `<details class="tree-sources"><summary>${rows.length > 1 ? 'Föräldrar och källor' : 'Förälder och källa'}</summary>${rows.join('')}</details>` : '';
}

function treeParents(members, root) {
  const parents = members.get(root).parents;
  if (!parents.size) return '';
  const order = role=>role.toLowerCase().includes('mor') ? 0 : 1;
  const links = [...parents].sort((a,b)=>order(a[1])-order(b[1])).map(([id,role])=>{
    const parent = members.get(id);
    const tentative = /^(Möjlig|Trolig|Sannolik|Förmodad|Uppgiven|Omstridd)/.test(role);
    return `<a class="tree-parent${tentative?' tentative':''}" href="${treeLink(id)}">
      ${treePortrait(id,parent)}
      <span><span class="tree-parent-role">${treeText(role)}</span> ${treeYears(parent)}
        <span class="tree-parent-name">${treeText(parent.name)}</span></span>
      ${svg('up')}
    </a>`;
  }).join('');
  return `<nav class="tree-parents" aria-label="Föräldrar till ${treeText(members.get(root).name)}">${links}</nav>`;
}

function attlingarPage(key) {
  const members = fileMembers?.has(key) ? fileMembers : chronicleMembers;
  const root = members.has(key) ? key : 'bernt';
  const start = members.get(root);
  const seen = new Set([root]);
  const matches = [];
  let depth = 0;
  const relation = level => ['','Barn','Barnbarn','Barnbarnsbarn'][level] || `Led ${level}`;

  function branches(id, level) {
    return members.get(id).groups.map(({partner,children})=>{
      const other = members.get(partner);
      const family = other ? `<div class="tree-partner">${treePhoto(partner)}Barn med <a href="${treeLink(partner)}">${treeText(other.name)}</a> ${treeYears(other)}</div>` : '';
      const rows = children.map(([child,status,note])=>{
        const person = members.get(child);
        const repeated = seen.has(child);
        if (!repeated && attlingarDna[child]) matches.push(child);
        seen.add(child);
        depth=Math.max(depth,level);
        const nested = repeated ? '' : branches(child,level+1);
        const details = [note,person.note,repeated?'Visas också i en annan gren.':''].filter(Boolean).join(' ');
        const label = {
          osäker:'Osäkert föräldraskap',
          omstridd:'Omstritt föräldraskap',
          olikaFäder:'Olika uppgifter om fadern',
          adopterad:'Adoptivbarn',
          hushåll:'Barn i hushållet',
          sannolik:'Sannolikt föräldraskap',
          familjeuppgift:'Familjeuppgift'
        }[status];
        const description = treeText(person.name);
        return `<li class="${status ? 'tree-marked' : ''}">
          <div class="tree-row">
            ${nested ? `<button class="tree-toggle" aria-expanded="true" aria-label="Grenen efter ${description}">${svg('chev')}</button>` : ''}
            <div class="tree-name">${treePortrait(child,person)}
              <div><a href="${treeLink(child)}"><span class="tree-label">${description}</span> ${treeYears(person)}
                ${label ? `<em>${label}</em>` : ''}
                ${details ? `<span class="tree-note">${treeText(details)}</span>` : ''}
              </a>${treeDnaButton(child)}${treeSources(members, child, [id, partner])}</div>
            </div>
            <span class="tree-level">${relation(level)}</span>
            ${treeDetails(child,person)}
          </div>
          ${nested ? `<div class="tree-nested">${nested}</div>` : ''}
        </li>`;
      }).join('');
      return `${family}<ul>${rows}</ul>`;
    }).join('');
  }

  const tree = branches(root,1);
  const count = seen.size-1;
  const fromFile = members===fileMembers;
  return `<div class="descendants">
    <div class="spread">
      <div>
        <div class="kicker">${fromFile ? 'GEDCOM' : 'Släktkrönikan'}</div>
        <h1>Ättlingar</h1>
      </div>
      <div class="tree-tools">
        <button class="quiet" data-choose>${svg('search')}Välj startperson</button>
        <button class="quiet" data-import>${svg('book')}Öppna GEDCOM</button>
        <input hidden type="file" accept=".ged,.gedcom,.txt" aria-label="Välj GEDCOM-fil">
      </div>
    </div>
    <p class="tree-error" role="alert"></p>
    <div class="tree-root">
      ${treePortrait(root,start)}
      <div class="tree-root-info">
        <h2>${treeText(start.name)}</h2>
        <div>${treeYears(start)} ${treeDetails(root,start)}</div>
        <p>${count ? `${count} ${count===1?'person':'personer'} i ${depth} ${depth===1?'generation':'generationer'}` : 'Inga kända barn i den här översikten.'}</p>
        ${start.note ? `<div class="tree-note">${treeText(start.note)}</div>` : ''}
        ${treeDnaButton(root)}
        ${root==='bernt' ? '' : '<a class="quiet" href="#attlingar/bernt">'+(fromFile?'Till krönikan':'Familjen Baardsen')+' '+svg('right')+'</a>'}
      </div>
      ${treeParents(members,root)}
    </div>
    ${tree ? `<div class="tree-toolbar">
      ${matches.length ? `<button data-match-list>${svg('search')}DNA i trädet (${matches.length})</button>` : '<span>Välj ett namn för att följa den personens ättlingar.</span>'}
      ${depth>1 ? '<button data-all>Fäll ihop grenarna</button>' : ''}
    </div>
    <div class="tree-branches">${tree}</div>` : ''}
    ${!fromFile ? `<div class="tree-related"><a class="quiet" href="#attlingar/bard">Bård Knutsens ättlingar ${svg('right')}</a>
      <a class="quiet" href="#attlingar/jorgen">Jørgen Paulsens ättlingar ${svg('right')}</a></div>` : ''}
    <div class="endnote"><a class="quiet" href="#biografier">Biografier ${svg('right')}</a>
      <button class="quiet" data-top>Upp till startpersonen ${svg('up')}</button>
    </div>
  </div>`;
}

panels.treeMatches = ids=>heading('Ättlingar','DNA i trädet')+
  '<p>Välj en DNA-rad för att se segment och referensintervall. Välj ett namn för att öppna personens gren.</p>'+
  ids.split(' ').map(id=>`<div class="tree-match"><a href="${treeLink(id)}">${treeText(chronicleMembers.get(id).name)}</a>${treeDnaButton(id)}</div>`).join('');

dialog.addEventListener('click',event=>{
  const id=event.target.closest('[data-tree-dna]')?.dataset.treeDna;
  if (id) show('treeDna',id);
});

panels.treePicker = source => heading('Ättlingar','Välj startperson')+
  `<label class="find">${svg('search')}<input type="search" aria-label="Sök på namn" placeholder="Sök på namn" id="tree-search"></label>
  <div id="tree-results"></div>
  ${source==='file' ? '<p class="fineprint">Filens släktträd finns kvar tills du laddar om sidan.</p>' : ''}`;

function chooseTreePerson(members, query='') {
  show('treePicker', members===fileMembers?'file':'book');
  const input = $('#tree-search');
  const list = $('#tree-results');
  const index = [...members].sort((a,b)=>a[1].name.localeCompare(b[1].name,'sv'));
  function search() {
    const term = normalize(input.value.trim());
    const results = index.filter(([,p])=>normalize(p.name+' '+p.years).includes(term));
    list.innerHTML = results.slice(0,60).map(([id,p])=>`<a class="source" href="${treeLink(id)}">
      <span>${treeText(p.name)} ${treeYears(p)}</span>${svg('right')}</a>`).join('') || '<p>Inga träffar.</p>';
    if (results.length>60) list.insertAdjacentHTML('beforeend','<p>Fortsätt skriva för att avgränsa sökningen.</p>');
  }
  input.value=query;
  input.oninput=search;
  search();
  input.focus();
}

function setupAttlingar(leaf) {
  const view = leaf.querySelector('.descendants');
  const file = view.querySelector('input[type=file]');
  const all = view.querySelector('[data-all]');
  const toggles = view.querySelectorAll('.tree-toggle');
  const matchList = view.querySelector('[data-match-list]');
  view.addEventListener('click',event=>{
    const id=event.target.closest('[data-tree-dna]')?.dataset.treeDna;
    if (id) show('treeDna',id);
  });
  if (matchList) matchList.onclick=()=>{
    const ids=[...view.querySelectorAll('.tree-branches [data-tree-dna]')].map(button=>button.dataset.treeDna);
    show('treeMatches',[...new Set(ids)].join(' '));
  };
  const setOpen = (button,open)=>{
    button.setAttribute('aria-expanded',open);
    button.closest('.tree-row').nextElementSibling.hidden=!open;
  };
  for (const button of toggles) button.onclick=()=>{
    setOpen(button,button.getAttribute('aria-expanded')==='false');
    all.textContent = view.querySelector('.tree-toggle[aria-expanded=true]') ? 'Fäll ihop grenarna' : 'Visa alla grenar';
  };
  if (all) all.onclick=()=>{
    const open = !view.querySelector('.tree-toggle[aria-expanded=true]');
    for (const button of toggles) setOpen(button,open);
    all.textContent = open ? 'Fäll ihop grenarna' : 'Visa alla grenar';
  };
  view.querySelector('[data-choose]').onclick=()=>chooseTreePerson(fileMembers?.has(location.hash.split('/')[1]) ? fileMembers : chronicleMembers);
  view.querySelector('[data-import]').onclick=()=>file.click();
  file.onchange=async()=>{
    const selected = file.files[0];
    if (!selected) return;
    file.value='';
    const error = view.querySelector('.tree-error');
    error.textContent='';
    try {
      const {familjer,extra} = lasGedcom(await selected.text());
      if (!view.isConnected) return;
      fileMembers = attlingarRegister(familjer,extra,true);
      chooseTreePerson(fileMembers, [...fileMembers.values()].some(p=>normalize(p.name).includes('baardsen'))?'Baardsen':'');
    } catch {
      error.textContent='Kunde inte läsa filen. Välj en GEDCOM-export i UTF-8 med personer och familjer.';
    }
  };
}
