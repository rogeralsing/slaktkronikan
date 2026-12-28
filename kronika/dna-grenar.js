// En bock öppnar samtliga föreslagna vägar för en kandidat och en gren.
function dnaGrenarPage() {
  return `<article id="mb-grenar">
    <div class="crest">
    <img class="paint west" alt="" src="${water('hammar')}">
    <img class="paint east" alt="" src="${water('alesund')}">
    <span class="cameo maj"><img src="${portraitImage('maj')}" alt="Maj-Britt"></span>
    <div class="overline">Maj-Britts okände far</div>
    <h1 class="main-title">Vem passar in på båda sidor?</h1>
    <div class="vine">${ornament('dna-grenar')}</div>
    </div>
    <div class="legend"><span>Visa möjlig släktväg</span><span>Ingen känd väg</span><a href="output/norska-dna/mormor-barbara.html">Mormor och Barbara</a></div>
    <div class="sheet">
    <table class="mb-compare" aria-label="Kandidater och släktgrenar">
    <colgroup><col class="mb-people"><col><col><col></colgroup>
    <thead><tr><th scope="col">Kandidat</th><th scope="col">Bernt<span class="fulllabel">s släkt</span></th><th scope="col">Regine<span class="fulllabel">s släkt</span></th><th scope="col">Barbara<span class="fulllabel">s gren</span></th></tr></thead>
    <tbody id="mb-table"></tbody>
    </table>
    </div>
    <div class="notes"><div>Barbara är barnbarn till Bernhard Rickard. Hennes gren kan nås via både Bernt och Regine.</div><div>41 spårade poster från MyHeritage och Ancestry. Bland andra Bjørg, Kathrin och Karete saknar en säker placering. En bock visar en möjlig släktväg, inte ett fastställt faderskap.</div></div>
    <div class="sr-only" aria-live="polite" id="mb-msg"></div>
  </article>`;
}

function setupDnaGrenar(leaf) {
  const host = leaf.querySelector('#mb-grenar');
  const db = dnaGrenData();
  const photos = {
    "berent-olaus-baardsen": "bernt",
    "regine-oline-valderhaug": "regine",
    "karl-evald-westman-1903": "karl-1",
    "knud-anton-martin-baardsen": "knut",
    "peter-knud-andreas-baardsen": "peter",
    "johan-nikolai-severin-baardsen": "nikolai",
    "karl-severin-baardsen": "severin",
    "bernhard-rickard-emil-baardsen": "bernhard",
    "jenny-r-baardsen": "jenny",
    "laura-konstanse-baardsen": "laura"
  };
  const body=host.querySelector('#mb-table'),msg=host.querySelector('#mb-msg')
  const sides=['Bernts släkt','Regines släkt','Barbaras gren']
  const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
  const rows=[],checks=new Map()
  let active='',panel=null

  const ns='http://www.w3.org/2000/svg'
  function shape(tag,attributes){
   const n=document.createElementNS(ns,tag)
   for(const [k,v] of Object.entries(attributes))n.setAttribute(k,v)
   return n
  }
  function icon(ok){
   const svg=shape('svg',{class:'mb-icon '+(ok?'mb-yes':'mb-no'),viewBox:'0 0 32 32','aria-hidden':'true'})
   if(ok)svg.append(shape('circle',{class:'seal-wash',cx:16,cy:16,r:15}))
   const mark=shape('path',{d:ok?'M8.8 16.4l4.7 4.7 9.9-10.4':'M8 8l16 16M24 8 8 24',fill:'none',stroke:'currentColor','stroke-width':ok?2.45:2.5,'stroke-linecap':'round','stroke-linejoin':'round'})
   if(ok)mark.setAttribute('class','seal-tick')
   svg.append(mark)
   return svg
  }
  function cameo(id,letters){
   const shell=el('span','cameo')
   shell.setAttribute('aria-hidden','true')
   if(photos[id]){
    const img=el('img');img.alt='';img.src=portraitImage(photos[id]);shell.append(img)
   }else if(letters)shell.append(el('span','',letters))
   else{
    shell.classList.add('family-seal')
    const svg=shape('svg',{viewBox:'0 0 40 40',fill:'none',stroke:'currentColor','stroke-width':'1.6','stroke-linejoin':'round','stroke-linecap':'round'})
    svg.append(shape('path',{d:'M20 13v6M7 25v-6h26v6M20 19v6'}))
    for(const [cx,cy] of [[20,8],[7,30],[20,30],[33,30]])svg.append(shape('circle',{cx,cy,r:4.6}))
    shell.append(svg)
   }
   return shell
  }
  const headers=host.querySelectorAll('thead th')
  headers[1].prepend(cameo('berent-olaus-baardsen'))
  headers[2].prepend(cameo('regine-oline-valderhaug'))
  headers[3].prepend(cameo(null,'BJ'))
  host.querySelectorAll('.legend>span').forEach((item,i)=>item.prepend(icon(i===0)))
  function nest(f){
   const top={children:new Map()}
   for(const [kind,seqs] of [['candidate',f.cand],['match',f.links]]){
    for(const path of seqs){
     let n=top
     for(const [id,state] of path){
      if(!n.children.has(id))n.children.set(id,{id,state,children:new Map(),candidate:false,match:false,containsCandidate:false})
      n=n.children.get(id)
      if(kind==='candidate')n.containsCandidate=true
     }
     n[kind]=true
    }
   }
   return [...top.children.values()]
  }
  function drawBranches(nodes){
   const list=el('ul','twigs')
   for(const n of nodes){
    const li=el('li','limb'+(n.state==='belagd'?'':' doubt'))
    li.dataset.person=n.id
    const tag=el('div','member'+(n.candidate?' subject':n.match?' hit':''))
    if(photos[n.id]){
     const img=el('img','mini');img.alt='';img.src=portraitImage(photos[n.id]);tag.append(img)
    }
    if(n.candidate)tag.append(el('div','kind','Kandidat'))
    tag.append(el('div','node',db.names[n.id]))
    if(n.match){
     for(const [val,service] of db.obs[n.id])tag.append(el('div','mb-reading',val),el('div','service',service))
    }
    if(n.state==='omstridd')tag.append(el('div','status',n.id.includes('|')?'Två möjliga fäder':'Omstritt föräldraled'))
    else if(n.state==='sannolik')tag.append(el('div','status','Sannolikt led'))
    li.append(tag)
    if(n.children.size)li.append(drawBranches([...n.children.values()]))
    list.append(li)
   }
   return list
  }
  function drawTree(f){
   const box=el('figure','mb-tree'),cap=el('figcaption','mb-ancestor'),duo=el('div','couple'),num=f.links.length
   cap.append(el('div','count',(f.root.length===1?'Möjlig gemensam ana':'Möjliga gemensamma anor')+' · '+num+(num===1?' träff':' träffar')))
   f.root.forEach((id,j)=>{
    if(j)duo.append(el('span','','och'))
    const name=el('span','pair')
    if(photos[id]){const img=el('img');img.src=portraitImage(photos[id]);img.alt='';name.append(img)}
    name.append(el('span','',db.names[id]));duo.append(name)
   })
   cap.append(duo);box.append(cap)
   const cols=el('div','forest')
   const branches=nest(f)
   let left=branches.filter(n=>n.containsCandidate),right=branches.filter(n=>!n.containsCandidate)
   if(!right.length){
    const size=n=>1+(n.match?1:0)+[...n.children.values()].reduce((s,z)=>s+size(z),0)
    const sorted=[...left].sort((a,b)=>size(b)-size(a))
    left=[];right=[]
    for(const q of sorted){
     const sum=l=>l.reduce((s,z)=>s+size(z),0)
     ;(sum(left)<=sum(right)?left:right).push(q)
    }
    cols.classList.add('equal')
   }
   if(left.length)cols.append(drawBranches(left))
   if(right.length)cols.append(drawBranches(right))
   box.append(cols);return box
  }

  function hide(){
   if(!active)return
   const prev=checks.get(active)
   prev.setAttribute('aria-expanded','false');prev.removeAttribute('aria-controls')
   prev.closest('tr').classList.remove('chosen')
   panel.remove();panel=null;active='';msg.textContent=''
  }
  function closePanel(){
   const back=checks.get(active);hide()
   if(back)back.focus()
  }
  function showBranch(key){
   if(key===active){closePanel();return}
   hide()
   if(!checks.has(key))return
   active=key
   const [i,j]=key.split('-').map(Number),button=checks.get(key),group=db.rows[i],trees=group.sides[j]
   const count=trees.reduce((v,t)=>v+t.links.length,0)
   rows[i].classList.add('chosen')
   button.setAttribute('aria-expanded','true');button.setAttribute('aria-controls','mb-selected')
   panel=el('tr');panel.id='mb-selected'
   const td=el('td','branch-cell');td.colSpan=4
   const area=el('div','mb-area'),line=el('div','mb-line')
   const title=group.title+' · '+sides[j]
   line.append(el('h3','mb-detail-title',title))
   function closeButton(label){const b=el('button','close-branch',label);b.type='button';b.addEventListener('click',closePanel);return b}
   line.append(closeButton('Stäng'))
   area.append(line)
   let desc=count+' träffar'
   if(j===2)desc+=' · '+(i===3||i===6?'Via Bernts sida':i===4||i===5?'Via Regines sida':'Via Bernt och Regine')
   if(j===1)desc+=' · De två raderna för R. F. avser samma DNA-profil.'
   area.append(el('div','context',desc))
   area.append(el('div','context','Heldragen linje för belagda led. Streckad linje för osäkra led.'))
   for(const tree of trees)area.append(drawTree(tree))
   if(count>5){const tail=el('div','tail');tail.append(closeButton('Stäng släktträdet'));area.append(tail)}
   td.append(area);panel.append(td);rows[i].after(panel)
   msg.textContent=title+' · '+count+' träffar'
   if(rows[i].getBoundingClientRect().top>window.innerHeight*.52)rows[i].scrollIntoView({block:'start'})
  }
  db.rows.forEach((r,i)=>{
   const tr=el('tr'),name=el('th'),person=el('div','mb-person')
   name.scope='row'
   person.append(cameo(i===0?'karl-evald-westman-1903':i===1?'knud-anton-martin-baardsen':null,i===3?'HO':''),el('span','surname',r.title))
   name.append(person);tr.append(name)
   rows.push(tr);body.append(tr)
   r.sides.forEach((trees,j)=>{
    const td=el('td'),key=i+'-'+j,caption=r.title+', '+sides[j]
    if(trees.length){
     const btn=el('button','branch-toggle')
     btn.type='button';btn.setAttribute('aria-label','Visa släktträdet för '+caption);btn.setAttribute('aria-expanded','false')
     btn.append(icon(true));btn.addEventListener('click',()=>showBranch(key))
     checks.set(key,btn);td.append(btn)
    }else{
     td.append(icon(false),el('span','sr-only','Ingen känd väg för '+caption))
    }
    tr.append(td)
   })
  })
  host.addEventListener('keydown',e=>{if(active&&e.key==='Escape'){e.preventDefault();closePanel()}})
}
