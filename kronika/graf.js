// Alla val och flyttningar stannar i vyn.
const grafLayers = {
  family:['Familj','#28584b','Föräldrar, barn, syskon, makar och andra släktled. Se källstatus på personkortet.'],
  possible:['Osäkra band','#ab582f','Sannolika, öppna eller omstridda familjeband.'],
  dna:['DNA','#396e99','Testpar och uppgifter om gemensamma matchningar. De visar inget bestämt släktled.'],
  contact:['Kontakter','#896727','Bland annat faddrar och personer i samma hushåll.'],
  reference:['Aktlänkar','#75637e','Akter som nämner varandra. En hänvisning kan även gälla en namne.']
};
function grafLayer({type,status}) {
  if (type==='dna') return 'dna';
  if (type==='akt') return 'reference';
  if (type==='kontakt') return 'contact';
  return ['öppen','sannolik','omstridd'].includes(status) ? 'possible' : 'family';
}
function grafPage() {
  const icon = path => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
  return `<section class="graf">
    <div class="graf-head">
      <div><h1>Släktgraf</h1><span class="graf-count" role="status"></span></div>
      <div class="graf-options" role="group" aria-label="Visa förbindelser">
        ${Object.entries(grafLayers).map(([key,[label,color,info]])=>
          `<button data-layer="${key}" aria-pressed="${key!=='reference'}" title="${info}" style="--edge:${color}"><i></i>${label}</button>`).join('')}
      </div>
      <div class="graf-search">
        <label>${icon('<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/>')}
          <input type="search" autocomplete="off" placeholder="Sök namn eller år" aria-label="Sök i hela personregistret" aria-controls="graf-results">
        </label>
        <div id="graf-results" hidden></div>
      </div>
    </div>
    <div class="graf-stage">
      <canvas tabindex="0" aria-label="Släktgraf. Dra en person eller bakgrunden. Zooma med hjul eller två fingrar. Sök ovan för att välja med tangentbordet."></canvas>
      <div class="graf-range" role="group" aria-label="Område kring vald person">
        <button data-depth="0" aria-pressed="true">Alla</button><button data-depth="1" aria-pressed="false">1 steg</button><button data-depth="2" aria-pressed="false">2 steg</button>
      </div>
      <div class="graf-zoom">
        <button data-zoom="1.35" title="Zooma in" aria-label="Zooma in">${icon('<path d="M5 12h14M12 5v14"/>')}</button>
        <button data-zoom="0.74" title="Zooma ut" aria-label="Zooma ut">${icon('<path d="M5 12h14"/>')}</button>
        <button data-fit title="Passa in grafen" aria-label="Passa in grafen">${icon('<path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/>')}</button>
      </div>
      <div class="graf-motion">
        <button data-pause></button>
        <label>Fjäderlängd<input type="range" min="55" max="190" value="100" step="5"></label>
      </div>
      <div class="graf-hint">Dra i en person · Rulla för att zooma</div>
      <div class="graf-tip" hidden></div>
    </div>
    <div class="graf-reader" aria-label="Vald person"></div>
  </section>`;
}

const onPages=location.hostname==='rogeralsing.github.io';
function grafSourceUrl(url) {
  return onPages && !url.startsWith('https://')
    ? 'https://github.com/rogeralsing/slaktkronikan/blob/main/'+url : url;
}

function setupGraf(leaf, key) {
  const root=leaf.querySelector('.graf'), find=selector=>root.querySelector(selector);
  const canvas=find('canvas'), ctx=canvas.getContext('2d'), reader=find('.graf-reader');
  const input=find('input[type=search]'), results=find('#graf-results'), tip=find('.graf-tip');
  const standalone=typeof lives==='undefined';
  const safe = text=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const fold = value=>value.toLowerCase().replaceAll('ø','o').replaceAll('æ','ae')
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\bcarl\b/g,'karl').replace(/\bewald\b/g,'evald')
    .replace(/\bvestman\b/g,'westman').replace(/\bbertine\b/g,'berntine').replace(/\bberent\b/g,'bernt')
    .replace(/\bmaude\b/g,'maud').replaceAll('aa','a').replace(/[^a-z0-9]+/g,' ').trim();
  const portraits=new Map();
  const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
  const shortName=name=>{
    const clean=name.split(/,| \(| \/ /)[0] || name;
    const words=clean.split(' ');
    return words.length>2 ? words[0]+' '+words.at(-1) : clean;
  };
  const names={maj:'Maj-Britt',karl:'Karl Evald',berntine:'Berntine',bernt:'Bernt Olaus',regine:'Regine',astrid:'Astrid',
    doris:'Doris',maud:'Maud',anitaKarlsson:'Anita',johnBertil:'John Bertil',bernhard:'Bernhard',barbara:'Barbara',
    bjorg:'Bjørg',betty:'Betty Røren',ane:'Ane Marie',ferdinand:'Johan Ferdinand'};
  const all=grafData.nodes.map(n=>{
    const spellings=[n.name,...(n.aliases || []).map(a=>a.name),n.other || ''].map(fold);
    const words=fold([...spellings,n.id,n.years,n.view==='karl'?'Bassen':''].join(' '));
    return {...n,words,spellings,label:names[n.view] || shortName(n.name),size:n.painting || n.photo?19:2,
      degree:0,vx:0,vy:0,edges:[]};
  });
  const byId=new Map(all.map(n=>[n.id,n]));
  const edges=grafData.links.map(e=>{
    const from=byId.get(e.a),to=byId.get(e.b),edge={...e,from,to,layer:grafLayer(e)};
    from.edges.push(edge); to.edges.push(edge);
    return edge;
  });
  const other=(e,n)=>e.from===n ? e.to : e.from;
  const enabled=new Set(Object.keys(grafLayers).filter(k=>k!=='reference'));
  const active=e=>enabled.has(e.layer);
  let selected=byId.get(key) || all.find(n=>n.view===(key || 'maj') || n.aliases?.some(a=>a.source==='personer/'+key+'.md')) || all[0];
  let depth=0, nodes=[], links=[], order=[], step, near, hover, matches, dragging;
  let width=0,height=0,scale=1,cx=0,cy=0,frame=0,heat=0,spacing=1,stopped=false;
  let paused=matchMedia('(prefers-reduced-motion: reduce)').matches, autoFit=true;
  const pointers=new Map();
  const posX=x=>(x-cx)*scale+width/2, posY=y=>(y-cy)*scale+height/2;
  const worldX=x=>(x-width/2)/scale+cx, worldY=y=>(y-height/2)/scale+cy;
  const source=(url,title)=>{
    const href=grafSourceUrl(url);
    return `<a href="${safe(href)}" target="_blank" rel="noopener noreferrer">${safe(title)}</a>`;
  };
  function showPerson() {
    const n=selected, pic=portraits.get(n.id), files=[];
    if (n.source.startsWith('personer/')) files.push(source(n.source,'Personakt'));
    if (n.review || n.source.startsWith('ANGRANSKNING')) files.push(source(n.review || n.source,'Angranskning'));
    if (n.bio) files.push(`<a href="${standalone?'index.html':''}#person/${n.view}">Biografi</a>`);
    else if (n.view && n.edges.some(e=>e.from===n && e.type.endsWith('förälder'))) files.push(`<a href="${standalone?'index.html':''}#attlingar/${n.view}">Ättlingar</a>`);
    const labels={förälder:['Barn','Förälder'],gift:['Gift med'],syskon:['Syskon'],släkt:['Släktled'],
      fosterförälder:['Fosterbarn','Fosterförälder'],adoptivförälder:['Adoptivbarn','Adoptivförälder'],dna:['DNA-träff'],kontakt:['Kontakt'],akt:['Hänvisar till','Nämns i']};
    const rank=e=>e.type==='förälder' ? (e.to===n ? 0 : 1) :
      ({gift:2,syskon:3,släkt:4,kontakt:5,dna:6,akt:7})[e.type] ?? 2;
    const list=n.edges.filter(active).sort((a,b)=>rank(a)-rank(b)||other(a,n).name.localeCompare(other(b,n).name,'sv'));
    const rows=list.map(e=>{
      const who=other(e,n), titles=labels[e.type];
      const label=titles[e.to===n ? 1 : 0] || titles[0];
      const status=e.type==='akt' ? '' : ' · '+({uppgift:'enligt uppgift',belagd:'belagt i källa',öppen:'öppet',sannolik:'sannolikt',omstridd:'omstritt'})[e.status];
      const archive=e.detail?.startsWith('https://');
      const citation=e.source==='kronika/attlingar-data.js' ?
        `<a href="${standalone?'index.html':''}#attlingar/${e.from.view}">Träd</a>` :
        source(archive?e.detail:e.source,archive?'Arkiv':'Källa');
      return `<div class="graf-rel" style="--edge:${grafLayers[e.layer][1]}">
        <button data-choose="${who.id}"><small>${label}${status}</small>${safe(who.name)}</button>
        ${citation}
        ${e.detail && !archive ? '<p>'+safe(e.detail)+'</p>' : ''}
      </div>`;
    }).join('');
    reader.innerHTML=`<article>
      <div class="graf-person">
      ${pic ? `<img alt="" src="${pic.src}" title="${n.painting?'Akvarell efter fotografi':'Porträtt'}">` : ''}
      <div><h2>${safe(n.name)}</h2><small>${safe(n.years)}</small></div></div>
      ${n.role ? '<p>'+safe(n.role)+'</p>' : ''}
      ${(n.aliases || []).map(a=>`<p>Hänvisning · ${source(a.source,a.name)} (${a.placeholder?'tidigare platshållare':'sannolikt samma person'})</p>`).join('')}
      <div class="graf-files">${files.join('')}<button data-locate>Visa i grafen</button></div>
      <h3>Förbindelser <span>${list.length}</span></h3>
      ${rows || '<p>'+(n.edges.length?'Inga förbindelser med valda filter.':'Ingen koppling registrerad.')+'</p>'}
      <details><summary>Om underlaget</summary>
      <p>${grafData.records} personakter, krönikans familjer och granskade anor. Maj-Britts gren slutar med Doris, Maud och Anita. Hänvisningar till huvudakter räknas en gång. Även oidentifierade personer och testprofiler ingår.</p>
      <p>En linje visar en registrerad förbindelse. Uppgift betyder att ingen särskild källbedömning visas. Belägg i en handling avgör inte alltid biologiskt släktskap.</p>
      <p>DNA omfattar även gemensamma matchningar. Aktlänkar visar hänvisningar, inklusive jämförelser med namnar. Avstånden i grafen styrs av fjädrarna.</p>
      <p>Källor och personakter öppnas ${onPages?'på GitHub':'från projektmappen'}. Externa arkiv kräver internet.</p></details>
    </article>`;
    reader.scrollTop=0;
  }
  function updateGraph() {
    const available=edges.filter(active);
    const visible=new Set([selected]);
    for (let i=0;i<depth;i++) {
      for (const n of [...visible]) for (const edge of n.edges) if (active(edge)) visible.add(other(edge,n));
    }
    nodes=depth ? [...visible] : all;
    links=depth ? available.filter(e=>visible.has(e.from) && visible.has(e.to)) : available;
    near=new Set(selected.edges.filter(active).map(e=>other(e,selected)));
    for (const n of all) n.degree=0;
    for (const e of links) {e.from.degree++; e.to.degree++;}
    for (const n of nodes) n.priority=(n===selected?1000:0)+(near.has(n)?70:0)+(names[n.view]?30:0)+(portraits.has(n.id)?10:0)+Math.min(18,n.degree);
    order=nodes.slice().sort((a,b)=>a.priority-b.priority);
    step=grafFysik(nodes,links);
    find('.graf-count').textContent=nodes.length+(depth?' av '+all.length:'')+' personer · '+links.length+' förbindelser';
    for (const button of root.querySelectorAll('[data-depth]')) button.setAttribute('aria-pressed',Number(button.dataset.depth)===depth);
    showPerson();
  }
  // Ett eget utsnitt får börja nära mitten. Spara hela grafens läge under tiden.
  function changeArea(next) {
    if (depth===0 && next) for (const n of all) n.home=[n.x,n.y];
    if (depth && !next) for (const n of all) {
      [n.x,n.y]=n.home; n.vx=n.vy=0;
    }
    depth=next;
    updateGraph();
    if (depth) {
      for (let i=0;i<nodes.length;i++) {
        const n=nodes[i], r=53*Math.sqrt(i), t=i*2.39996;
        n.x=r*Math.cos(t); n.y=r*Math.sin(t); n.vx=n.vy=0;
      }
      for (let i=0;i<65;i++) step(spacing);
    }
    fit();
    animate(1);
  }
  function fit() {
    const xs=nodes.map(n=>n.x),ys=nodes.map(n=>n.y);
    const lowX=Math.min(...xs),highX=Math.max(...xs),lowY=Math.min(...ys),highY=Math.max(...ys);
    cx=(lowX+highX)/2; cy=(lowY+highY)/2;
    const padding=nodes.length<30 ? 170 : 124;
    scale=clamp(Math.min((width-72)/Math.max(1,highX-lowX),(height-padding)/Math.max(1,highY-lowY)),.03,2.4);
    autoFit=true;
    animate();
  }
  function zoom(x,y,ratio) {
    const beforeX=worldX(x),beforeY=worldY(y);
    autoFit=false;
    scale=clamp(scale*ratio,.03,6);
    cx+=beforeX-worldX(x); cy+=beforeY-worldY(y);
    animate();
  }
  function choose(n,locate=false) {
    if (!n) return;
    selected=n;
    clearSearch();
    hideTip();
    if (depth) changeArea(depth);
    else {
      updateGraph();
      if (locate) {
        cx=n.x; cy=n.y; scale=Math.max(scale,1.08); autoFit=false;
      }
      animate();
    }
  }
  function animate(power=0) {
    heat=Math.max(heat,power);
    if (!frame && !stopped) frame=requestAnimationFrame(tick);
  }
  function tick() {
    frame=0;
    if (!paused && heat>.01 && !document.hidden) {
      step(spacing,Math.min(1,heat*3));
      heat*=.975;
      if (autoFit) fit();
      animate();
    }
    paint();
  }
  const pad='#fbf8ee', ink='#1c453a', rust='#994422';
  function paint() {
    ctx.clearRect(0,0,width,height);
    const focus=hover || selected;
    const adj=hover ? new Set(hover.edges.filter(active).map(e=>other(e,hover))) : near;
    for (const n of nodes) {
      n.px=posX(n.x); n.py=posY(n.y);
      const photo=portraits.get(n.id);
      n.pictured=photo?.naturalWidth && (scale>.5 || (scale>.24 && names[n.view]) || n===focus || n===selected);
      const base=clamp(scale*1.35+.3,.41,1.45)*(2.25+Math.min(3,Math.sqrt(n.degree)*.87));
      n.r=n.pictured ? clamp(scale*19,8,26)+(n===selected?6:0) :
        base + (n===focus || n===selected?4:adj.has(n)?1.8:0);
    }
    for (const strong of [false,true]) for (const e of links) {
      const a=e.from,b=e.to;
      if ((a===focus || b===focus)!==strong) continue;
      ctx.strokeStyle=grafLayers[e.layer][1];
      ctx.globalAlpha=strong ? .98 : hover || matches ? .12 :
        ({family:.51,possible:.64,dna:.135,reference:.22,contact:.36})[e.layer];
      ctx.lineWidth=strong ? 2 : e.type==='dna' ? .85 : 1.15;
      ctx.setLineDash(e.layer==='possible' ? [4,3] : e.layer==='reference' || e.type==='kontakt' ? [1.5,3] : []);
      ctx.beginPath(); ctx.moveTo(a.px,a.py); ctx.lineTo(b.px,b.py); ctx.stroke();
    }
    ctx.setLineDash([]);
    for (const n of order) {
      const {px:x,py:y,r}=n;
      if (x< -r || y< -r || x>width+r || y>height+r) continue;
      const hot=n===focus || n===selected || matches?.has(n);
      ctx.globalAlpha=hot || (adj.has(n) && !matches) ? 1 : hover || matches ? .36 : 1;
      const circle=radius=>{ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);};
      if (hot) {
        circle(r+3.5);ctx.strokeStyle=rust;ctx.lineWidth=1.8;ctx.stroke();
      }
      circle(r);
      ctx.fillStyle=hot ? rust : n.degree===0 ? '#aaa18d' : n.dnaOnly ? '#4478a0' : ink;
      ctx.fill();ctx.strokeStyle=pad;ctx.lineWidth=1.2;ctx.stroke();
      if (n.pictured) {
        ctx.save();ctx.clip();ctx.drawImage(portraits.get(n.id),x-r,y-r,r*2,r*2);ctx.restore();
        ctx.strokeStyle=hot?rust:'#996d30';ctx.lineWidth=1.25;ctx.stroke();
      }
    }
    ctx.globalAlpha=1;
    // Texten ligger i skärmpixlar. Ge utvalda personer företräde och prova flera
    // lägen innan ett namn får vänta till nästa zoomnivå.
    const boxes=[{left:0,top:0,right:215,bottom:56},{left:width-56,top:0,right:width,bottom:133},
      {left:0,top:height-57,right:318,bottom:height}],labels=[];
    const candidates=order.slice().reverse();
    if (hover) candidates.unshift(hover);
    if (matches) candidates.unshift(...matches);
    const placed=new Set();
    for (const n of candidates) {
      if (placed.has(n)) continue;
      placed.add(n);
      const hot=n===focus || n===selected || matches?.has(n);
      if (!hot && (matches || (hover && !adj.has(n)))) continue;
      const {px:x,py:y,r}=n;
      if (!Number.isFinite(x) || x<0 || y<0 || x>width || y>height) continue;
      if (!hot && !depth && scale<.7 && n.priority<8) continue;
      if (!hot && scale<.7 && labels.length>=Math.floor(width*height/32000)) continue;
      const name=scale>1.3 || nodes.length<16 ? n.name.split(/,| \(| \/ /)[0] || n.name : n.label;
      const font=hot ? '600 16px Labels, sans-serif' : n.priority>=20 ? '600 14px Labels, sans-serif' : '500 13px Labels, sans-serif';
      ctx.font=font;
      const w=ctx.measureText(name).width+8, h=hot ? 23 : 19;
      const centered=clamp(x-w/2,2,width-w-2);
      const positions=[[centered,y+r+5],[centered,y-r-h-5],[x+r+5,y-h/2],[x-r-w-5,y-h/2]];
      for (const [left,top] of positions) {
        if (left<1 || top<0 || left+w>width-1 || top+h>height) continue;
        if (boxes.some(b=>left<b.right+4 && left+w>b.left-4 && top<b.bottom+2 && top+h>b.top-2)) continue;
        if (!hot && nodes.some(b=>b!==n && b.px+b.r>left && b.px-b.r<left+w && b.py+b.r>top && b.py-b.r<top+h && (b.pictured || b.priority>=n.priority || (scale>.62 && b.degree>0)))) continue;
        boxes.push({left,top,right:left+w,bottom:top+h});
        labels.push({left,top,w,h,name,font,hot,n});
        break;
      }
    }
    ctx.textBaseline='middle';
    for (const l of labels) {
      ctx.fillStyle=l.hot ? rust : '#fcf9eff0';
      ctx.fillRect(l.left,l.top,l.w,l.h);
      ctx.font=l.font;ctx.fillStyle=l.hot ? '#fffdf8' : ink;
      ctx.fillText(l.name,l.left+4,l.top+l.h/2);
    }
    labelHits=labels;
  }
  let labelHits=[];
  function hit(x,y,touch=false) {
    let candidate, min=Infinity;
    for (const n of order) {
      const d=(n.px-x)**2+(n.py-y)**2;
      if (d<min && d<Math.max(touch?17:7,n.r+3)**2) {min=d; candidate=n;}
    }
    const label=labelHits.find(l=>x>=l.left && x<=l.left+l.w && y>=l.top && y<=l.top+l.h);
    return label?.n || candidate;
  }
  function hideTip() {
    hover=null; tip.hidden=true; canvas.style.cursor='';
    animate();
  }
  function position(e) {
    const rect=canvas.getBoundingClientRect();
    return {x:e.clientX-rect.left,y:e.clientY-rect.top};
  }
  const gap=([a,b])=>Math.hypot(a.x-b.x,a.y-b.y);
  canvas.onpointerdown=e=>{
    if (e.button!==0) return;
    canvas.setPointerCapture(e.pointerId);
    const p=position(e);
    pointers.set(e.pointerId,p);
    hideTip();
    if (dragging?.node) dragging.node.fixed=false;
    const node=hit(p.x,p.y,e.pointerType!=='mouse');
    dragging=pointers.size===1 ? {node,...p,startX:node?.x,startY:node?.y} : null;
    canvas.style.cursor='grabbing';
  };
  canvas.onpointermove=e=>{
    const p=position(e);
    if (!pointers.has(e.pointerId)) {
      if (pointers.size || e.pointerType!=='mouse') return;
      const n=hit(p.x,p.y);
      if (!n) { if (hover) hideTip(); return; }
      if (hover!==n) {
        hover=n;
        canvas.style.cursor='pointer';
        tip.textContent=n.name+(n.years?' · '+n.years:'');
        tip.hidden=false;
        animate();
      }
      tip.style.left=clamp(p.x+16,6,width-tip.offsetWidth-6)+'px';
      tip.style.top=(p.y+tip.offsetHeight+24>height ? p.y-tip.offsetHeight-12 : p.y+14)+'px';
      return;
    }
    const previous=pointers.get(e.pointerId);
    const oldGap=pointers.size===2 && gap([...pointers.values()]);
    pointers.set(e.pointerId,p);
    if (oldGap) {
      const pts=[...pointers.values()];
      zoom((pts[0].x+pts[1].x)/2,(pts[0].y+pts[1].y)/2,gap(pts)/oldGap);
    } else if (dragging) {
      const dx=p.x-dragging.x,dy=p.y-dragging.y;
      if (!dragging.moved && Math.hypot(dx,dy)<4) return;
      autoFit=false;
      const n=dragging.node;
      if (n) {
        n.fixed=true;
        n.x=dragging.startX+dx/scale; n.y=dragging.startY+dy/scale;
        animate(1);
      } else {
        cx-=(p.x-previous.x)/scale; cy-=(p.y-previous.y)/scale; animate();
      }
      dragging.moved=true;
    }
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if (!pointers.delete(e.pointerId)) return;
    const n=dragging?.node;
    if (n) {
      n.fixed=false;
      if (!dragging.moved && e.type==='pointerup') choose(n);
      else animate(1);
    }
    dragging=null;
    canvas.style.cursor='';
  };
  canvas.onpointerleave=hideTip;
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    hideTip();
    const p=position(e);
    zoom(p.x,p.y,Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1)*(e.ctrlKey ? .009 : .002),-.45,.45)));
  },{passive:false});
  canvas.onkeydown=e=>{
    if (e.key==='+' || e.key==='=') zoom(width/2,height/2,1.35);
    else if (e.key==='-') zoom(width/2,height/2,.74);
    else if (e.key==='0') fit();
    else if (e.key===' ') find('[data-pause]').click();
    else if (e.key.startsWith('Arrow')) {
      autoFit=false;
      cx+=({'ArrowLeft':-55,'ArrowRight':55}[e.key] || 0)/scale;
      cy+=({'ArrowUp':-55,'ArrowDown':55}[e.key] || 0)/scale;
      animate();
    } else return;
    e.preventDefault();
  };
  // Låt även Safari välja ett sökresultat innan fältet tappar fokus.
  results.onmousedown=e=>e.preventDefault();
  function clearSearch() {
    results.hidden=true; input.value=''; matches=null; animate();
  }
  function search() {
    const query=fold(input.value);
    if (!query) {clearSearch(); return;}
    const terms=query.split(' ');
    const initials=terms.length>1 && terms.every(t=>t.length===1);
    const hits=all.filter(n=>initials ? n.words.includes(query) : terms.every(t=>n.words.includes(t)));
    const rank=n=>n.spellings.includes(query)?0:n.spellings.some(s=>s.startsWith(query))?1:2;
    hits.sort((a,b)=>rank(a)-rank(b) || a.name.localeCompare(b.name,'sv'));
    matches=new Set(hits.filter(n=>!depth || nodes.includes(n)));
    results.innerHTML=`<small role="status">${hits.length} ${hits.length===1?'träff':'träffar'}</small>`+hits.map(n=>
      `<button data-choose="${n.id}">${safe(n.name)}<small>${safe(n.years || n.group)}</small></button>`).join('');
    results.hidden=false;
    animate();
  }
  input.oninput=search;
  input.onfocus=()=>{ if (input.value) search(); };
  const searchBox=find('.graf-search');
  searchBox.onfocusout=e=>{
    if (!searchBox.contains(e.relatedTarget)) {
      results.hidden=true; matches=null; animate();
    }
  };
  searchBox.onkeydown=e=>{
    if (e.key==='Escape') {input.focus(); clearSearch();}
    if (e.key==='Enter' && e.target===input) {
      e.preventDefault(); results.querySelector('button')?.click(); input.blur();
    }
    if (e.key==='ArrowDown' || e.key==='ArrowUp') {
      e.preventDefault();
      if (e.target===input) results.querySelector('button')?.focus();
      else if (e.key==='ArrowDown') e.target.nextElementSibling?.focus();
      else if (e.target.previousElementSibling?.matches('button')) e.target.previousElementSibling.focus();
      else input.focus();
    }
  };
  const pause=find('[data-pause]');
  function pauseLabel() {
    pause.innerHTML=paused ? '<i class="graf-play"></i>Starta' : '<i></i>Pausa';
    pause.setAttribute('aria-label',paused?'Starta rörelse':'Pausa rörelse');
  }
  root.addEventListener('click',e=>{
    const button=e.target.closest('button');
    if (!button) return;
    const d=button.dataset;
    if (d.layer) {
      if (enabled.has(d.layer)) enabled.delete(d.layer);
      else enabled.add(d.layer);
      button.setAttribute('aria-pressed',enabled.has(d.layer));
      if (depth) changeArea(depth);
      else {updateGraph(); animate(1);}
    }
    if (d.choose) choose(byId.get(d.choose),true);
    if ('locate' in d) {cx=selected.x; cy=selected.y; scale=Math.max(scale,1.25); autoFit=false; animate();}
    if ('pause' in d) {paused=!paused; pauseLabel(); animate(1);}
    if (d.zoom) zoom(width/2,height/2,Number(d.zoom));
    if ('fit' in d) fit();
    if (d.depth) changeArea(Number(d.depth));
  });
  find('input[type=range]').oninput=e=>{
    spacing=Number(e.target.value)/100;
    if (paused) {paused=false;pauseLabel();}
    animate(1);
  };
  function resize() {
    const pixelRatio=Math.min(devicePixelRatio || 1,2);
    width=canvas.clientWidth; height=canvas.clientHeight;
    canvas.width=Math.round(width*pixelRatio); canvas.height=Math.round(height*pixelRatio);
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    if (autoFit) fit(); else animate();
  }
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);
  for (const n of all) {
    n.dnaOnly=n.edges.some(e=>e.type==='dna') && n.edges.every(e=>['dna','akt','kontakt'].includes(e.type));
    if (!n.painting && !n.photo) continue;
    const img=new Image();
    img.onload=()=>animate();
    img.src=n.painting ?
      (typeof embeddedPictures==='undefined'?'kronika/bilder/'+n.painting+'.webp':embeddedPictures[n.painting]) :
      (typeof embeddedTreePhotos==='undefined'?'kronika/attlingar-portratt/'+n.photo:embeddedTreePhotos[n.photo]);
    portraits.set(n.id,img);
  }
  pauseLabel();updateGraph();resize();
  if (key) choose(selected,true);
  document.fonts.ready.then(()=>animate());
  animate(.52);
  return ()=>{
    stopped=true;
    observer.disconnect();
    cancelAnimationFrame(frame);
    for (const img of portraits.values()) img.onload=null;
  };
}
