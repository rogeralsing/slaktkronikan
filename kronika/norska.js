// Registret omfattar alla grenar och är oberoende av vald startperson i trädet.
const norskaTraffar = norskaPoster(norskaKallor, norskaKort);
function norskaIngang() {
  const antal = n => n.toLocaleString('sv-SE');
  const oppna = norskaTraffar.filter(rad => !rad.linked).length;
  return `<div class="norsk-ingang">
    <a href="#attlingar/dna"><b>Norska DNA-träffar</b> <span>${antal(norskaTraffar.length)}</span> ${svg('right')}</a>
    <a href="#attlingar/dna/okopplade">Okopplade <span>${antal(oppna)}</span> ${svg('right')}</a>
  </div>`;
}

function norskaPage() {
  const val = (typ, nyckel, text) => `<button data-${typ}="${nyckel}" aria-pressed="false">${text} <span></span></button>`;
  return `<section class="norska" aria-labelledby="norsk-titel">
    <a class="quiet" href="#attlingar">${svg('left')} Ättlingar</a>
    <h1 id="norsk-titel">Norska DNA-träffar</h1>
    <p class="norsk-intro">Doris och Mauds DNA-träffar med Norge som plats i MyHeritage eller ett norskt spår i familjens forskning.</p>
    <details class="norsk-info">
      <summary>Så läser du listan</summary>
      <p>Okopplade träffar saknar en väg till familjens gemensamma anor i <a href="#dna/grenar">grenöversikten</a>. Tjänsterna kan ändå ha föreslagit ett släktskap. Profilens land säger inget säkert om härkomst.</p>
      <p>Varje rad gäller en tjänst. Doris och Maud har var sitt test. Ett streck betyder att träffen inte har dokumenterats för den systern. ”Okänt” betyder att träffen finns men att totalsumman saknas.</p>
      <p>ThruLines och Theory of Family Relativity bygger på släktträd. Ett godkänt förslag i tjänsten bevisar inte släktvägen. Öppna en rad för att se det synliga förslaget och källorna.</p>
      <p>Avläst 27 december 2026. <a href="${grafSourceUrl('NORSKA-DNA.md')}" target="_blank" rel="noopener noreferrer">Urval och begränsningar ${svg('out')}</a></p>
    </details>
    <div class="norsk-val">
      <div role="group" aria-label="Släktväg" class="norsk-vag">
        ${val('vag','','Alla')}${val('vag','okopplade','Okopplade')}${val('vag','kopplade','Med föreslagen väg')}
      </div>
      <div role="group" aria-label="Filtrera på släktförslag" class="norsk-metod">
        ${val('metod','thrulines','ThruLines')}${val('metod','teorier','Theory of Family Relativity')}
      </div>
    </div>
    <div class="norsk-filter">
      <label class="find">${svg('search')}<input type="search" aria-label="Sök på namn, ort eller gren" placeholder="Namn, ort eller gren" autocomplete="off"></label>
      <label>Testperson<select data-kit>
        <option value="">Alla tester</option><option value="D">Doris</option><option value="M">Maud</option><option value="DM">Båda systrarna</option>
      </select></label>
      <label>Tjänst<select data-tjanst>
        <option value="">Alla tjänster</option><option>Ancestry</option><option>MyHeritage</option><option value="NO">MyHeritage · Norge som plats</option>
      </select></label>
      <label>Sortera efter<select data-ordning>
        <option value="">Högst cM</option><option value="namn">Namn A–Ö</option><option value="d">Doris cM</option><option value="m">Maud cM</option>
      </select></label>
    </div>
    <div class="norsk-resultat">
      <strong role="status"></strong>
      <button data-rensa hidden>Rensa filter</button>
      <button data-csv title="Spara alla rader som matchar filtren">${svg('down')}Spara urval som CSV</button>
    </div>
    <div class="norsk-rad norsk-rubriker" aria-hidden="true">
      <span>Träff och källa</span><span>Doris · cM</span><span>Maud · cM</span><span>Släktväg och spår</span>
    </div>
    <div class="norsk-lista"></div>
    <p class="norsk-tomt" hidden>Inga träffar med de här filtren. Prova ett annat sökord eller rensa filtren.</p>
    <div class="norsk-fot">
      <button data-fler></button>
      <button class="quiet" data-top>Till filtren ${svg('up')}</button>
    </div>
  </section>`;
}

function setupNorska(leaf) {
  const sida = leaf.querySelector('.norska');
  const finn = selector => sida.querySelector(selector);
  const lista = finn('.norsk-lista');
  const sok = finn('input'), kit = finn('[data-kit]'), tjanst = finn('[data-tjanst]'), ordning = finn('[data-ordning]');
  const fler = finn('[data-fler]'), csv = finn('[data-csv]'), rensa = finn('[data-rensa]');
  const antal = n => n.toLocaleString('sv-SE');
  const tal = v => v ? Number(String(v).replace(',','.')) : -1;
  const vik = text => normalize(text).replaceAll('æ','ae').replaceAll('aa','a');
  const namn = new Intl.Collator('sv', {sensitivity:'base', numeric:true});
  const personer = new Map(grafData.nodes.map(n => [n.id,n]));
  const index = norskaTraffar.map((rad, i) => {
    const {id, name, country, branch, note, theory, service} = rad;
    const person = personer.get(id);
    return {i, rad, text:vik([name, person?.name, person?.other, country, branch, note, theory, service, rad.group].join(' '))};
  });
  const steg = 50;
  const hash = location.hash.split('/');
  const sparat = history.state?.page===location.hash ? history.state.norska : null;
  let vag = hash.find(del => ['okopplade','kopplade'].includes(del)) || '';
  let metod = hash.find(del => ['thrulines','teorier'].includes(del)) || '';
  let grans = sparat?.grans || steg;
  let urval = [];
  sok.value = sparat?.sok || '';
  kit.value = sparat?.kit || '';
  tjanst.value = sparat?.tjanst || '';
  ordning.value = sparat?.ordning || '';

  // Sökord och öppnade kort hör till historikposten, aldrig till den delade länken.
  function spara() {
    const oppna = [...lista.querySelectorAll('details[open]')].map(el => Number(el.dataset.rad));
    const norska = {sok:sok.value, kit:kit.value, tjanst:tjanst.value, ordning:ordning.value, grans, oppna};
    const page = ['#attlingar/dna',vag,metod].filter(Boolean).join('/');
    try { history.replaceState({...history.state, page, norska},'',page); }
    catch { /* Lokala filvisare kan begränsa åtkomst till historiken. */ }
  }

  function lankar(rad) {
    const person = personer.get(rad.id);
    const vy = person?.view;
    const lank = (url, namn) => `<a href="${treeText(grafSourceUrl(url))}" target="_blank" rel="noopener noreferrer">${treeText(namn)} ${svg('out')}</a>`;
    const visaGren = vy && chronicleMembers.has(vy);
    const extra = {'rf-ancestry-maud':'Akt för Mauds träff','kk-ancestry':'Akt för K. K.','andrea-haahjem':'Akt för andrea_haahjem'};
    const knappar = [
      rad.id === 'barbara-jensen' && `<a href="output/norska-dna/mormor-barbara.html">Mormor och Barbara ${svg('right')}</a>`,
      visaGren && attlingarDna[vy] && `<button data-tree-dna="${treeText(vy)}">DNA och segment ${svg('right')}</button>`,
      visaGren && `<a href="${treeLink(vy)}">Visa i trädet ${svg('right')}</a>`,
      person?.source?.startsWith('personer/') && lank(person.source,rad.extraId==='rf-ancestry-maud'?'Akt för Doris träff':'Personakt'),
      rad.extraId && lank('personer/'+rad.extraId+'.md',extra[rad.extraId]),
      rad.source && lank(rad.source,'Källprotokoll')
    ].filter(Boolean);
    return knappar.length ? `<div class="norsk-lankar">${knappar.join('')}</div>` : '';
  }

  function radHtml({i,rad}, oppen=false) {
    const metodnamn = rad.thru ? 'ThruLines' : rad.theory ? 'Theory of Family Relativity' : '';
    const avvisad = /avvisad|avvisat|reject/i.test(rad.theory);
    const status = rad.linked ? 'Föreslagen väg' : 'Okopplad';
    const varde = (kod, syster, cm) => {
      const okant = rad.kits.includes(kod) ? 'Okänt' : '—';
      return `<span class="norsk-cm" aria-label="${syster} ${cm ? treeText(cm)+' cM' : okant}"><span>${syster} </span>${cm ? treeText(cm) : '<small>'+okant+'</small>'}</span>`;
    };
    const spar = rad.branch && rad.branch!=='Okänd gren' ? rad.branch : '';
    const forklaring = rad.theory || rad.thru ? 'Vi har inte kunnat knyta förslaget till en gren i familjens träd.' :
      'Vi saknar en släktväg från träffen till en gemensam ana med systrarna.';
    return `<details data-rad="${i}"${oppen ? ' open' : ''}>
      <summary class="norsk-rad">
        <span class="norsk-namn"><b>${treeText(rad.name)}</b>
          <small>${treeText([rad.service,metodnamn,rad.country].filter(Boolean).join(' · '))}${avvisad ? ' <strong>Avvisad teori</strong>' : ''}</small>
        </span>
        ${varde('D','Doris',rad.d)}${varde('M','Maud',rad.m)}
        <span class="norsk-spar"><span>${status}</span>${spar ? ' · '+treeText(spar) : ''}</span>
        ${svg('chev')}
      </summary>
      <div class="norsk-detaljer">
        ${rad.note || !rad.linked ? '<p>'+treeText(rad.note || forklaring)+'</p>' : ''}
        ${rad.theory ? '<p><b>Theory of Family Relativity</b><br>'+treeText(rad.theory).replaceAll('\n','<br>')+'</p>' : ''}
        ${rad.group ? '<div class="norsk-kort">Familjens etikett · '+treeText(rad.group)+'</div>' : ''}
        ${rad.observations.length ? '<div class="norsk-kort">Profil '+rad.observations[0][0]+' i avläsningen den 27 december 2026</div>' : ''}
        ${lankar(rad)}
      </div>
    </details>`;
  }

  function visa(fran=0, oppna=[]) {
    const rader = urval.slice(fran,grans).map(post => radHtml(post,oppna.includes(post.i))).join('');
    if (fran) lista.insertAdjacentHTML('beforeend',rader);
    else lista.innerHTML = rader;
    fler.hidden = grans>=urval.length;
    if (!fler.hidden) fler.textContent = 'Visa '+Math.min(steg,urval.length-grans)+' till';
    finn('[role=status]').textContent = 'Visar '+antal(Math.min(grans,urval.length))+' av '+antal(urval.length)+(urval.length===1 ? ' träff' : ' träffar');
    finn('.norsk-tomt').hidden = urval.length>0;
    csv.disabled = !urval.length;
  }

  function filtrera(aterstall=false) {
    if (!aterstall) grans = steg;
    const ord = vik(sok.value.trim()).split(/\s+/);
    const urMetod = (rad, val) => {
      if (!val || val==='thrulines') return !val || rad.thru;
      if (!rad.theory || !kit.value) return !!rad.theory;
      return [...kit.value].every(kod => rad.observations.some(o => o[1]===kod && o[5]));
    };
    const urVag = (rad, val) => !val || (val==='kopplade')===rad.linked;
    const kandidater = index.filter(({rad,text}) => (tjanst.value==='NO' ? rad.country==='Norge' : !tjanst.value || rad.service===tjanst.value) &&
      rad.kits.includes(kit.value) && ord.every(del => text.includes(del)));
    const medMetod = kandidater.filter(({rad}) => urMetod(rad,metod));
    const medVag = kandidater.filter(({rad}) => urVag(rad,vag));
    for (const knapp of sida.querySelectorAll('[data-vag],[data-metod]')) {
      const arVag = 'vag' in knapp.dataset;
      const val = arVag ? knapp.dataset.vag : knapp.dataset.metod;
      const n = arVag ? medMetod.filter(({rad}) => urVag(rad,val)) : medVag.filter(({rad}) => urMetod(rad,val));
      knapp.setAttribute('aria-pressed',String((arVag ? vag : metod)===val));
      knapp.querySelector('span').textContent = antal(n.length);
    }
    const vikt = rad => ordning.value==='namn' ? 0 : ordning.value ? tal(rad[ordning.value]) : Math.max(tal(rad.d),tal(rad.m));
    urval = medMetod.filter(({rad}) => urVag(rad,vag)).sort(({rad:a},{rad:b}) =>
      vikt(b)-vikt(a) || namn.compare(a.name,b.name));
    rensa.hidden = !(vag || metod || sok.value || kit.value || tjanst.value || ordning.value);
    visa(0,aterstall ? sparat?.oppna : []);
    if (!aterstall) spara();
  }

  sida.onclick = e => {
    const knapp = e.target.closest('button');
    if (!knapp) return;
    if ('treeDna' in knapp.dataset) return show('treeDna',knapp.dataset.treeDna);
    if ('vag' in knapp.dataset) vag = knapp.dataset.vag;
    else if ('metod' in knapp.dataset) metod = metod===knapp.dataset.metod ? '' : knapp.dataset.metod;
    else if (knapp===rensa) {
      vag = metod = kit.value = tjanst.value = ordning.value = sok.value = '';
      sok.focus();
    } else if (knapp===fler) {
      const fran = grans;
      grans += steg;
      visa(fran);
      lista.children[fran]?.querySelector('summary').focus({preventScroll:true});
      spara();
      return;
    } else if (knapp===csv) return norskaCsv(urval.map(p => p.rad),vag);
    else return;
    filtrera();
  };
  lista.addEventListener('toggle',() => { if (sida.isConnected) spara(); },true);
  sok.oninput = () => filtrera();
  for (const val of [kit,tjanst,ordning]) val.onchange = () => filtrera();
  filtrera(true);
}

// En rad per träff i hela urvalet, även om bara de första raderna har visats.
function norskaCsv(rader,vag) {
  const cell = varde => {
    const text = String(varde ?? '').replace(/[\r\n\t]/g,' ');
    const skydd = /^\s*[=+@\-＝＋＠－]/u.test(text) ? "'" : '';
    return '"'+skydd+text.replaceAll('"','""')+'"';
  };
  const tabell = [['Namn','Tjänst','Testperson','Doris (cM)','Maud (cM)','Profilens land','Status','Släktväg eller spår',
    'ThruLines','Theory of Family Relativity','Anteckning','Källprotokoll','Familjens etikett','Lokalt profilnummer']];
  for (const rad of rader) {
    const test = {D:'Doris',M:'Maud',DM:'Doris och Maud'}[rad.kits];
    tabell.push([rad.name,rad.service,test,rad.d,rad.m,rad.country,rad.linked?'Föreslagen väg':'Okopplad',
      rad.branch,rad.thru?'Ja':'',rad.theory.replaceAll('\n',' / '),rad.note,rad.source,rad.group,rad.observations[0]?.[0]]);
  }
  const csv = tabell.map(rad => rad.map(cell).join(';')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));
  const lank = document.createElement('a');
  lank.href = url;
  lank.download = 'norska-dna-traffar'+(vag ? '-'+vag : '')+'.csv';
  lank.click();
  setTimeout(() => URL.revokeObjectURL(url),1000);
}
