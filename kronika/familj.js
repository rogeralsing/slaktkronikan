// En sida per liv. Hashlänkar fungerar även när filen öppnas utan webbserver.
const book = $('#book'), leaf = $('#leaf');
const ornament = key => flourish.replaceAll('vine','vine-'+key);
const initials = id=> {
  const parts=printName(id).split(' ');
  return parts[0][0]+parts.at(-1)[0];
};
function portrait(id) {
  const key=faceOf(id);
  const mark=key ? `<img alt="" src="${portraitImage(key)}">` : `<span>${initials(id)}</span>`;
  return `<span class="likeness ${key?'':'letters'}" aria-hidden="true">${mark}</span>`;
}
const oldLink = `<a class="quiet" href="#1890">${svg('timeline')}År för år</a>`;
const albumLink = id=>photosOf(id).length ? `<button class="quiet" data-gallery="${id}">${svg('book')}Bilder och handlingar</button>` : '';
const bioLink = id=>`<a class="source" href="#person/${id}">${portrait(id)}<span>${lives[id].name}<small>${lives[id].years}</small></span>${svg('right')}</a>`;
const nameIndex = (id)=>normalize([printName(id),labels[id],people[id]?.[0],lives[id].place,
  {karl:'Bassen Karl Ewald Carl Evald',berntine:'Bertine Westman',bernt:'Berent',bernhard:'Richard Rikard',aldre:'Karl Evald Jansson',marianne:'Andersson Baardsen',margareta:'Larsson'}[id]].join(' '));

panels.aboutBook = () => heading('Om krönikan','Mormors släkt') +
  `<p>Vem var Maj-Britts far? Den frågan förde oss från Hammar vid Vättern till Stockholm och vidare till Norge. Här samlar vi berättelserna om människorna vi mött på vägen.</p>
  <h3>Att läsa trädet</h3><p>Trädet utgår från Maj-Britt. Karl Evald Westman är hennes förmodade far enligt familjens bedömning. En streckad linje markerar ett obekräftat föräldraskap. För Karl Evalds egen far visar vi två hypoteser sida vid sida.</p>
  <h3>Bilder och källor</h3><p>De runda porträtten är AI-genererade akvareller efter fotografier i familjens album och släktträd. Bernts porträtt följer familjens identifiering av mannen bredvid Regine 1912. Där vi saknar porträtt visas initialer. Öppna porträttet mitt i en familjekrets för att se fotografiet som akvarellen bygger på. Vissa fotografier har koloriserats.</p><p>Under varje händelse kan du läsa vilka handlingar uppgifterna bygger på. Några arkiv kräver inloggning eller biblioteksbesök.</p>
  <p class="fineprint">${artInfo}</p><a class="source" href="#1890">Läs krönikan år för år, 1890–1951 ${svg('right')}</a>`;
panels.gallery = id=>heading('Bilder och handlingar',printName(id))+imageList(photosOf(id));
panels.notice = id=>{
  const [name,note,refs]=notices[id] || people[id];
  return heading('Nära anhörig',name)+`<p>${note}</p>`+imageList(photosOf(id))+
    (notices[id] && refs ? sourceList(refs.split(' ')) : '');
};
panels.citation = key=>{
  const [id,index]=key.split('/');
  const [year,,title,,codes,pic]=lives[id].events[index];
  return heading(printName(id)+' · '+year,title)+imageList(pic?[pic]:[])+
    '<h3>Källor</h3>'+sourceList(codes.split(/\s+/));
};
panels.paternity = () => heading('Maj-Britt · 1922','Spåret till Baardsen') +
  `<p>Två av Maj-Britts tre döttrar delar 135 respektive 175 cM DNA med ett barnbarn till Bernhard Baardsen. Bernhard var bror till Berntine, Karl Evalds mor.</p>
  <p>Träffarna talar för ett nära släktskap med familjen Baardsen. Vi ser Karl Evald Westman som Maj-Britts förmodade far. Flera grenar kan förklara mängden delat DNA och vi har ännu ingen handling som visar att han och Astrid träffades.</p>
  <a class="source" href="#dna">Följ DNA-spåren och jämför möjliga fäder ${svg('right')}</a>
  ${bioLink('karl')}${bioLink('bernhard')}
  <h3>Namnet i barnavårdsakten</h3><p>Fadersrutan i födelseboken är tom. I barnavårdsakten står Erik Jansson som uppgiven far. Mannen kunde inte hittas. Vi vet inte vem som lämnade namnet.</p>
  ${imageList(['fadern'])}${bioLink('erik')}
  <h3>Källor</h3>${sourceList(['H','D02','SharedCM','R51','MH2'])}`;
panels.fatherKarl = () => heading('Karl Evald · 1903','Westman eller Jansson?')+
  `<p>Karl Evalds födelsenotis namnger bara modern Berntine. De norska DNA-spåren går genom henne. Fyra andra uppgifter i trädet leder till släkten Erngren på Johan Emils sida. Flera led är ännu osäkra.</p>
  <h3>Johan Emil Westman</h3><p>I Kristiania och Solna räknas Karl Evald som son i Johan Emils hushåll. Vid konfirmationen 1917 står J. E. Vestman i föräldrakolumnen.</p>
  <a class="source" href="#dna">Läs om det svenska DNA-spåret ${svg('right')}</a>
  ${bioLink('johan')}
  <h3>Carl Evald Jansson</h3><p>Vid systrarnas dop i Kristiania uppgav Berntine körkarlen Evald Janson som far. Vi vet ännu inte om han var Carl Evald Jansson från Stockholm, om Johan Emil använde det namnet eller om det rörde sig om en tredje man.</p>
  ${bioLink('aldre')}${bioLink('evald')}
  <h3>Källor</h3>${sourceList(['R07','N05','R08','R97','NM','NP','H'])}`;

function mast(view) {
  const currentPage = view==='person'?'biografier':view;
  const paths=[['start','Start'],['slakttrad','Släktträd'],['biografier','Biografier'],['dna','DNA-spåren']];
  if (typeof attlingarPage==='function') paths.splice(2,0,['attlingar','Ättlingar']);
  const hasGraph=typeof grafPage==='function';
  if (hasGraph) paths.splice(3,0,['graf','Släktgraf']);
  $('#paths').innerHTML = view==='start' ?
    `${hasGraph?'<a href="#graf">'+svg('people')+'Släktgraf</a>':''}<button data-go="aboutBook">${svg('book')}<span>Om krönikan</span></button>` :
    paths.map(([path,label])=>
      `<a href="#${path}" ${currentPage===path?'aria-current="page"':''}>${label}</a>`).join('');
}
function cover() {
  const plate = (link,art,title,line) => `<a class="plate" href="#${link}">
    ${art ? `<img alt="" fetchpriority="high" src="${water(art)}">` : dnaVignette(link)}
    <h2>${title}</h2><p>${line}</p><span class="enter">${svg('right')}</span>
  </a>`;
  return `<div class="cover">
    <div class="panorama" aria-hidden="true"><img src="${water('alesund')}" alt=""><img src="${water('hammar')}" alt=""></div>
    <div class="cover-title">
      <div class="kicker ruled">Sverige <i></i> Norge</div>
      <h1>Mormors släkt</h1>
      ${ornament('cover')}
    </div>
    <div class="plates">
      ${plate('slakttrad','slakttrad','Släktträd','Följ Maj-Britts anor bakåt i tiden.')}
      ${typeof attlingarPage==='function' ? plate('attlingar',null,'Ättlingar','Följ familjen Baardsen framåt i tiden.') : ''}
      ${plate('biografier','dagbok','Biografier','Lär känna en person i taget.')}
      ${plate('dna',null,'DNA-spåren','Hur hittade vi familjen Baardsen?')}
    </div>
    <div class="colophon">${ornament('colophon')}</div>
  </div>`;
}
let searchText='';
function directory() {
  const rows = bookGroups.map(([title,items])=>`<div class="group"><h2>${title}</h2><div class="shelf">
    ${items.map(id=>`<a class="entry" data-life="${id}" href="#person/${id}">${portrait(id)}
      <span>${printName(id)}<small>${lives[id].years}</small></span>${svg('right')}</a>`).join('')}
    </div></div>`).join('');
  return `<div class="library">
    <div class="spread">
      <div><h1>Biografier</h1><p>Välj en person för att se familjen och följa livet år för år.</p></div>
      <label class="find">${svg('search')}<input type="search" aria-label="Sök på namn eller plats" placeholder="Sök på namn eller plats" id="find"></label>
    </div>
    <div id="matches" role="status"></div>${rows}
    <div class="endnote">${oldLink}</div>
  </div>`;
}
function filterNames(value) {
  searchText = value;
  const terms = normalize(searchText).trim().split(/\s+/);
  let count=0;
  leaf.querySelectorAll('[data-life]').forEach(a=>{
    const words=nameIndex(a.dataset.life);
    a.hidden=!terms.every(term=>words.includes(term));
    if (!a.hidden) count++;
  });
  leaf.querySelectorAll('.group').forEach(group=>group.hidden=!group.querySelector('.entry:not([hidden])'));
  const status=$('#matches');
  status.textContent = !value ? '' : count ? count+(count===1?' person':' personer') : 'Ingen träff. Prova ett annat namn eller en annan ort.';
}

const ringNames={aldre:'Carl Evald',erik:'Erik',evald:'Evald',ferdinand:'Ferdinand',katherine:'Katherine',engren:'Anna M.',fredrik:'Carl Fredrik'};
const callName=id=>ringNames[id] || labels[id] || printName(id).split(' ')[0];
function familyRing(id,part=0) {
  const members=kin[id];
  const count=Math.ceil(members.length/6);
  // Spara minst tre namn till den sista sidan i större familjer.
  const size=count===1 ? members.length : Math.min(6,Math.floor((members.length-3)/(count-1)));
  const group=members.slice(part*size,(part+1)*size);
  const seal=faceOf(id) ? `<button class="seal" data-photo="${faceOf(id)}" aria-label="Visa porträtt av ${printName(id)}">${portrait(id)}</button>` :
    `<div class="seal">${portrait(id)}</div>`;
  const kinship=group.map(({id:other,role,uncertain},i)=>{
    const angle=(2*i/group.length - (group.length===2?0:.5))*Math.PI;
    const pos=`left:${50+36*Math.cos(angle)}%;top:${50+36*Math.sin(angle)}%`;
    const tag=lives[other]?'a':'button';
    const action=lives[other]?`href="#person/${other}"`:`data-notice="${other}"`;
    return `<${tag} class="relative ${uncertain?'tentative':''}" style="${pos}" ${action} aria-label="${printName(other)}, ${role}" title="${printName(other)} · ${role}">
      ${portrait(other)}<span class="caption">${callName(other)}<small>${role}</small></span></${tag}>`;
  }).join('');
  return `<div class="orbit" data-count="${group.length}">${seal}${kinship}</div>
    ${count>1?`<div class="turns">
      <button data-turn="${(part-1+count)%count}" aria-label="Föregående anhöriga">${svg('left')}</button>
      <span aria-live="polite">Anhöriga ${part*size+1}–${part*size+group.length} av ${members.length}</span>
      <button data-turn="${(part+1)%count}" aria-label="Nästa anhöriga">${svg('right')}</button>
    </div>`:''}`;
}
function biography(id) {
  const {name,years,place,intro,events}=lives[id];
  const moments=events.map(([year,date,title,story,refs,key],i)=>`<div class="moment">
    <div class="when">${year}</div>
    <div class="memory">
      <div class="kicker">${date}</div>
      <h3>${title}</h3><p>${story}</p>
      <button class="cite" data-citation="${id}/${i}">${svg('book')}Källor</button>
    </div>
    ${key?`<button class="evidence" data-photo="${key}">
      <img alt="" loading="lazy" src="${photo(key)}"><span>${album[key][0]}</span></button>`:''}
    </div>`).join('');
  return `<div class="bio">
    <div class="profile">
      <div class="introduction">
        <a class="quiet" href="#biografier">${svg('left')}Alla biografier</a>
        <div class="kicker">${years}</div><h1>${name}</h1>
        <div class="where">${svg('pin')}${place}</div><p>${intro}</p>
        <div class="bio-actions"><button class="read-life" data-story>Livsberättelsen ${svg('down')}</button>${albumLink(id)}
          ${typeof attlingarPage==='function' ? `<a class="quiet" href="#attlingar/${id}">Ättlingar ${svg('right')}</a>` : ''}</div>
        ${['karl','maj','astrid','berntine','bernhard','bernt','regine','knut','peder'].includes(id)?dnaLink():''}
      </div>
      <div class="circle" role="group" aria-label="Familj och relationer för ${name}" data-family="${id}">${familyRing(id)}</div>
    </div>
    <div class="life-story" tabindex="-1">
      <div class="chapter">${ornament('story')}<h2>${labels[id]}${/s$/.test(labels[id])?'':'s'} liv</h2></div>
      ${moments}
      <div class="endnote"><a class="quiet" href="#biografier">${svg('left')}Alla biografier</a><button class="quiet" data-top>Upp till familjen ${svg('up')}</button></div>
    </div>
  </div>`;
}

// Varje led upptar en egen rad. Båda fadershypoteserna syns från början.
panels.ana = id=>{
  const person = grafData.nodes.find(node=>node.id===id);
  const evidence = person.evidence.map(text=>`<p>${treeText(text)}</p>`).join('');
  const images = person.archive.map(([url,label])=>`<a class="source" href="${treeText(url)}"
    target="_blank" rel="noopener noreferrer"><span>${treeText(label)}</span>${svg('out')}</a>`).join('');
  return heading('Angranskning',treeText(person.name))+evidence+
    (images ? '<h3>Riksarkivet</h3>'+images : '')+
    `<a class="source" href="${treeText(grafSourceUrl(person.review || person.source))}"
      target="_blank" rel="noopener noreferrer">Hela granskningen ${svg('out')}</a>`;
};

// Följ föräldrar bakåt. Ett osäkert led påverkar alla anor ovanför det.
function astridAnor() {
  const people = new Map(grafData.nodes.map(person=>[person.id,person]));
  const parents = grafData.links.filter(link=>link.type==='förälder');
  const root = people.get('astrid');
  function branch(person, status, inherited) {
    const links = parents.filter(link=>link.b===person.id);
    const uncertain = status!=='belagd';
    const conditional = inherited || uncertain;
    const mark = status==='öppen' ? 'Möjlig förälder' : status==='sannolik' ? 'Sannolik förälder' : '';
    const name = treeText(person.name);
    const label = `<span>${name}</span> ${treeYears(person)} ${mark ? `<em>${mark}</em>` : ''}`;
    const actions = `<span class="ana-actions">
      <button data-ana="${person.id}" aria-label="Källor för ${name}">Källor</button>
      <a href="#graf/${person.id}" aria-label="Visa ${name} i släktgrafen">Graf</a>
    </span>`;
    const missing = person.id==='amanda-karlsdotter' || person.id==='ana-maria-josefina-andersdotter'
      ? '<li class="tree-marked"><div class="tree-row"><em>Far okänd</em></div></li>' : '';
    const list = links.map(link=>branch(people.get(link.a),link.status,conditional)).join('');
    const content = list ? `<details ${uncertain ? '' : 'open'}>
      <summary class="tree-row">${label}</summary><ul>${missing}${list}</ul>
    </details>` : `<div class="tree-row">${label}</div>`;
    return `<li class="${conditional ? 'tree-marked' : ''}">${actions}${content}</li>`;
  }
  return `<div class="descendants antavla">
    <a class="quiet" href="#slakttrad">${svg('left')}Släktträd</a>
    <h1>Astrids anor</h1>
    <div class="tree-key"><span>Belagt släktled</span><span>Osäker härstamning</span></div>
    <div class="tree-branches"><ul>${branch(root,'belagd',false)}</ul></div>
  </div>`;
}

// Den gamla länken #slakttrad/karl går till samma vy som #slakttrad.
function ancestry(branch) {
  if (branch==='astrid') return astridAnor();
  const older=branch==='norge';
  const nodes=[
    // Person, generation från roten, mittkolumn på en skala 0–20, år
    ['maj',0,10], ['astrid',1,4], ['karl',1,14],
    ['amanda',2,2], ['ferdinand',2,6], ['berntine',2,10],
    ['johan',2,14], ['aldre',2,18],
    ['regine',3,older?5:8], ['bernt',3,older?15:12]
  ];
  const paths=[
    ['maj','astrid'],['maj','karl'],
    ['astrid','amanda'],['astrid','ferdinand'],
    ['karl','berntine'],['karl','johan'],['karl','aldre'],
    ['berntine','regine'],['berntine','bernt']
  ];
  if (older) {
    nodes.push(['nille',4,3,'ca 1815–1908'],['jorgen',4,7,'ca 1815–1859'],
      ['berthe',4,13,'ca 1832–1909'],['bard',4,17,'1832–1914']);
    paths.push(['regine','nille'],['regine','jorgen'],['bernt','berthe'],['bernt','bard']);
  }
  // Samma relation styr bildtexten i familjekretsen och markeringen i trädet.
  const hypotheses=new Map();
  const branches=paths.map(([child,parent])=>{
    const relation=kin[child].find(member=>member.id===parent);
    if (relation.uncertain) hypotheses.set(parent,relation.role);
    return `<path ${relation.uncertain?'class="unproven"':''} data-child="${child}" data-parent="${parent}"/>`;
  }).join('');
  const cards=nodes.map(([id,generation,col,years])=>{
    const role=hypotheses.get(id);
    const tag=lives[id]?'a':'button';
    const action=notices[id]?`data-notice="${id}"`:`href="#person/${id}"`;
    const compact={johan:'Johan Emil Westman',aldre:'Carl Evald Jansson',ferdinand:'Ferdinand',
      karl:'Karl Evald Westman',regine:'Regine Oline',bernt:'Bernt Olaus'}[id] || callName(id);
    const name=printName(id);
    const yearLabel=years || lives[id].years;
    return `<${tag} ${action} data-ancestor="${id}" aria-label="${name}${role?', '+role:''}, ${yearLabel}"
      style="grid-column:${col-1} / span 4;grid-row:${(older?5:4)-generation}"
      class="ancestor ${role?'tentative':''} ${generation===0?'root':''} ${generation===1?'parent':''}">
      ${portrait(id)}
      <span class="lineage-name">${role?`<em>${role}</em>`:''}<span class="formal">${name}</span><span class="familiar">${compact}</span><small>${yearLabel}</small></span>
    </${tag}>`;
  }).join('');
  return `<div class="tree">
    <div class="tree-heading"><h1>Släktträd</h1>
      <a href="#slakttrad/astrid">${svg('up')}Visa Astrids anor</a>
      <a href="#slakttrad${older?'':'/norge'}">${svg(older?'chev':'up')}${older?'Dölj det äldsta ledet':'Visa Regines och Bernts föräldrar'}</a>
    </div>
    <div class="grove">
      <img class="horizon" src="${water('hammar')}" alt="">
      <img class="horizon opposite" src="${water('alesund')}" alt="">
      <div class="canvas"><svg class="branches" aria-hidden="true">${branches}</svg>
        ${cards}
      </div>
    </div>
    <div class="tree-key"><span>Belagt släktskap</span><span>Hypotes</span></div>
    ${dnaLink()}
    <div class="trail-notes">
      <button data-go="paternity"><span>Maj-Britts far ${svg('right')}</span>
        DNA-träffarna pekar mot familjen Baardsen. I barnavårdsakten står namnet Erik Jansson.</button>
      <button data-go="fatherKarl"><span>Westman eller Jansson? ${svg('right')}</span>
        För Karl Evald står fadersrutan tom. Systrarnas dopböcker och hans egen konfirmationsbok ger olika ledtrådar.</button>
    </div>
  </div>`;
}

// Mät även radbrutna namn, så att grenarna aldrig korsar bildtexterna.
function drawBranches() {
  const canvas=$('.canvas');
  if (!canvas) return;
  const edges=canvas.getBoundingClientRect();
  const portraits={};
  for (const node of canvas.querySelectorAll('.ancestor')) {
    const face=node.querySelector('.likeness').getBoundingClientRect();
    const tag=node.querySelector('.lineage-name').getBoundingClientRect();
    portraits[node.dataset.ancestor]={x:face.x+face.width/2-edges.x,top:face.y-edges.y-3,bottom:tag.bottom-edges.y+5};
  }
  for (const path of canvas.querySelectorAll('.branches path')) {
    const {x,top}=portraits[path.dataset.child];
    const {x:x2,bottom}=portraits[path.dataset.parent];
    const bend=(top-bottom)*.64;
    path.setAttribute('d',`M${x} ${top} C${x} ${top-bend} ${x2} ${bottom+bend} ${x2} ${bottom}`);
  }
}
const familySize = new ResizeObserver(drawBranches);
// Spara läsplatsen i just den här historikposten, även vid lokal filvisning.
book.addEventListener('click',e=>{
  if (!e.target.closest('a[href^="#"]') || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const turn=Number($('.circle')?.dataset.current || 0);
  try { history.replaceState({page:location.hash,top:scrollY,turn},''); }
  catch { /* En del filvisare tillåter inte historikändringar. */ }
});
let closeGraph;
function navigate() {
  closeGraph?.();
  closeGraph=null;
  familySize.disconnect();
  if (dialog.open) dialog.close();
  const hash=location.hash.slice(1);
  const old=entry(hash) || (hash==='tidslinje' || (!hash && new URLSearchParams(location.search).has('las')) ? entry(start):null);
  document.documentElement.classList.toggle('reading',!!old);
  chronicle.hidden=!old;
  book.hidden=!!old;
  if (old) {
    document.title='Släktkrönikan · 1890–1951';
    leaf.replaceChildren();
    openYear(old.year);
    return;
  }
  const [route,key]=hash.split('/');
  const view=route==='person' && Object.hasOwn(lives,key) ? 'person' :
    route==='graf' && typeof grafPage==='function' ? route :
    route==='attlingar' && typeof attlingarPage==='function' ? route :
    ['slakttrad','biografier','dna'].includes(route)?route:'start';
  const saved=history.state?.page===location.hash ? history.state : null;
  const compareDna = view==='dna' && key==='grenar' && typeof dnaGrenarPage==='function';
  mast(view);
  leaf.innerHTML = compareDna?dnaGrenarPage():view==='person'?biography(key):
    view==='biografier'?directory():view==='slakttrad'?ancestry(key):view==='dna'?dnaPage():
    view==='graf'?grafPage():view==='attlingar'?attlingarPage(key):cover();
  if (view==='graf') closeGraph=setupGraf(leaf,key);
  if (view==='attlingar') setupAttlingar(leaf);
  if (compareDna) setupDnaGrenar(leaf);
  else if (view==='dna') setupDna(leaf);
  if (view==='biografier') {
    $('#find').value=searchText;
    filterNames(searchText);
    $('#find').oninput=e=>filterNames(e.target.value);
  }
  if (view==='slakttrad' && key!=='astrid') {
    familySize.observe($('.canvas'));
    for (const label of leaf.querySelectorAll('.lineage-name,.likeness')) familySize.observe(label);
  }
  if (view==='person' && saved?.turn) {
    $('.circle').dataset.current=saved.turn;
    $('.circle').innerHTML=familyRing(key,saved.turn);
  }
  document.title=leaf.querySelector('h1').textContent+' · Släktkrönikan';
  leaf.focus({preventScroll:true});
  window.scrollTo(0,saved?.top || 0);
}
leaf.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if (!button) return;
  const data=button.dataset;
  if ('turn' in data) {
    const ring=button.closest('.circle');
    const which=button.getAttribute('aria-label');
    ring.dataset.current=data.turn;
    ring.innerHTML=familyRing(ring.dataset.family,Number(data.turn));
    ring.querySelector(`[aria-label="${which}"]`).focus({preventScroll:true});
  }
  for(const key of ['citation','gallery','notice','ana']) if(data[key]) show(key,data[key]);
  if ('story' in data || 'top' in data) {
    const dest='story' in data?$('.life-story'):leaf;
    dest.focus({preventScroll:true});
    if (dest===leaf) window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
    else dest.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
  }
});
dialog.addEventListener('click',e=>{
  if(e.target.closest('a[href^="#"]')) dialog.close();
});
addEventListener('hashchange', navigate);
navigate();
