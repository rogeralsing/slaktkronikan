const places = {
  alesund: ['Ålesund, Norge', 'Hamnen i Ålesund vid slutet av 1800-talet'],
  kristiania: ['Kristiania, Norge', 'Grünerløkka vid Akerselva kring 1900'],
  hareid: ['Hareid, Norge', 'En gård vid fjorden i Hareid kring 1900'],
  hammar: ['Hammar, Sverige', 'Trakten kring Hammar vid Vättern'],
  stockholm: ['Stockholm, Sverige', 'En gata i Vasastan i början av 1900-talet'],
  rymningen: ['Stockholm, Sverige', 'Ut genom kasernporten', 'rymningen', 'En tänkt rymning från Svea artilleriregemente. Kyrkboken ger oss samma datum för Westman och Ström. Hur de tog sig därifrån och om de slog följe vet vi inte.'],
  villan: ['Hagalund, Solna', 'Mårtenssonska villan på Hagavägen 60', 'hagavagen-60', 'Familjens första adress i Solna. Akvarellen bygger på ett fotografi från 1912, fem år efter inflyttningen. Färgerna och omgivningarna utanför fotografiet är tolkningar. Personerna i dörren är oidentifierade.'],
  hagalund: ['Hagalund, Solna', 'Gamla Hagalunds trähus kring 1907'],
  langholmen: ['Långholmen, Stockholm', 'Långholmen sedd från Mälaren på 1920-talet'],
  angare: ['Ålesund, Norge', 'En ångare på väg ut ur en norsk hamn'],
  bergen: ['Bergen, Norge', 'En ångare på väg ut ur en norsk hamn', 'angare'],
  stavanger: ['Stavanger, Norge', 'En ångare på väg ut ur en norsk hamn', 'angare'],
  amerika: ['New York, USA', 'Resan västerut från en norsk hamn', 'angare']
};
const people = {
  astrid: ['Astrid Elvira Ingeborg Karlsson', 'Gammelmormor. Född 1899 i Hammar. Tjänarinna i Stockholm och mor till Maj-Britt.'],
  maj: ['Maj-Britt Elvira Monika Karlsson', 'Mormor. Född i Hammar 1922. Växte upp hos sina morföräldrar på Norrtorp.'],
  amanda: ['Amanda Karlsdotter', 'Astrids mor och Maj-Britts mormor. Dog den 15 april 1937 på Norrtorp.'],
  ferdinand: ['Johan Ferdinand Karlsson', 'Astrids far och Maj-Britts morfar.'],
  augusta: ['Augusta Lothigius', 'Änka på Döbelnsgatan i Stockholm. Enligt familjen arbetade Astrid hos henne.'],
  signe: ['Signe Amelie Sofia Lothigius', 'Augustas dotter. Delade mantalsnummer med Astrid på Döbelnsgatan 35 år 1921.'],
  louise: ['Louise Euphrosyne Maria Lothigius', 'Augustas dotter. Arbetade som postexpeditör och bodde på Döbelnsgatan 35.'],
  berntine: ['Berntine Baardsen', 'Född i Borgund 1877. Arbetade som barnflicka i Ålesund vid tretton års ålder. Flyttade till Kristiania 1896 och till Solna 1907. Mor till Marianne, Margareta och Karl Evald. Dog den 1 januari 1951. Hennes sista adress var Hagavägen 58 i Hagalund. I trädet har hon en DNA-symbol. Här visas hennes namnteckning.'],
  karl: ['Karl Evald Westman', 'Berntines son, född i Stockholm 1903. Konfirmerades med Margareta i Hagalund 1917. Kallades Bassen. Maj-Britts förmodade far enligt familjens bedömning.'],
  marianne: ['Marianne Westman', 'Berntines äldsta dotter, född i Kristiania i december 1899. Konfirmerades i Hagalund 1916. Mor till Bertil Torbjörn.'],
  margareta: ['Margareta Westman', 'Berntines andra dotter. Född i Kristiania i januari 1901. Konfirmerades tillsammans med Karl Evald i Hagalunds kyrka den 15 maj 1917.'],
  johan: ['Johan Emil Westman', 'Betjänt på Sörby säteri, därefter kemigrafelev hos Justus Cederquist i Stockholm. Kyrkboken kallar honom fotograf. År 1897 blir han artillerist. I Kristiania står han som lagerarbetare och i Solna som maskinreparatör. Rymde 1898 och stod som obefintlig 1899–1902. Uppgav vid vigseln med Berntine 1906 att han hade vistats omkring fem år i Norge med avbrott för resor till Sverige.'],
  bertil: ['Bertil Torbjörn Andersson', 'Mariannes son, född den 3 september 1918 i Stockholm. Karl Evald var hans morbror.'],
  gustaf: ['Gustaf Helmer Andersson', 'Bertils far. Gifte sig med Marianne Westman i juli 1922.'],
  nils: ['Nils Artur Larsson', 'Gifte sig med Margareta Westman i december 1947.'],
  evald: ['Evald Janson', 'Körkarl i Kristiania, troligen hos O. Chr. Arnesen. Berntine uppger honom som far till båda flickorna. I böckerna står Janson, Jansson och Jansen. Hans identitet är fortfarande öppen.'],
  aldre: ['Carl Evald Jansson den äldre', 'Född i Stockholm den 3 oktober 1876. Den ende av fyra bröder som nådde vuxen ålder. Som femtonåring anställd hos grosshandlare Mattsson, senare byggnadshantlangare och grovarbetare. Vi vet ännu inte om han var körkarlen i Kristiania.'],
  annaSofia: ['Anna Sofia Jacobsdotter', 'Född den 26 mars 1843 i Fröskog i Dalsland. Skrevs ut till Stockholm som piga 1864. Mor till fyra söner. Änka 1894. Vi kan följa henne till Linnégatan 50 med hjälp av hennes sannolika syster Kristina.'],
  olofJ: ['Olof Jansson', 'Carl Evalds far. Född den 21 juli 1838 i Sunne i Värmland. Timmerman och snickare i Stockholm. Dog i lungtuberkulos den 31 januari 1894.'],
  olofAlbert: ['Olof Albert Jansson', 'Äldst av bröderna. Född 1871. Konfirmerad 1886. Dog i lungtuberkulos den 2 mars 1887, femton år gammal.'],
  carlJohan: ['Carl Johan Jansson', 'Olof och Anna Sofias andra son, född den 26 juli 1873. Han dog den 27 maj 1874 på den adress där Carl Evald senare skulle födas.'],
  johnAlfred: ['John Alfred Jansson', 'Yngst av fyra söner. Född den 21 september 1882. Dog av difteri på epidemisjukhuset i Stockholm den 25 mars 1893.'],
  erik: ['Erik Jansson', 'Namnet i Maj-Britts barnavårdsakt. Hans identitet är okänd. Det finns inget belägg för att han är någon av de andra männen i krönikan.'],
  vittne: ['J. E. Westman', 'Vittne till två namnteckningar i ett intyg 1939. Initialerna stämmer med Johan Emils. Vittnets identitet är inte fastställd.'],
  hedvig: ['Hedvig Andersson', 'Den äldre Jansson hade varit inneboende hos henne. Intyget från 1939 gäller två av hennes premieobligationer.'],
  strom: ['Karl Gottfrid Teodor Ström', 'Artillerist nummer 11. Regementets kyrkbok anger samma rymningsdag för honom som för Johan Emil Westman.'],
  peter: ['Peter Knud Andreas Baardsen', 'Berntines bror. Född 1882. Typograf. Köpte huset på Øvre Strandgate 6 där han senare bodde med föräldrarna.'],
  nikolai: ['Johan Nikolai Severin Baardsen', 'En av Berntines yngre bröder. Familjen kallas Baarsen i folkräkningen 1900.'],
  severin: ['Karl Severin Baardsen', 'Berntines yngste bror, 1896–1970. Springpojke och senare rörläggare i Ålesund. Gift med Valborg Larsen, tidigare Bjåstad.'],
  ragnhild: ['Ragnhild Mary Baardsen', 'Knut och Magdalenas dotter, född i Stockholm 1912.'],
  jenny: ['Jenny Regine Baardsen', 'Bernhards och Jensines dotter. Registrerad för resa från Stavanger till USA 1929.'],
  bernt: ['Bernt Olaus Baardsen', 'Berntines far, född 1857. Sjöman och fiskare i Ålesund, senare eldare och lagerarbetare. Dog 1923. På parets porträtt från 1912 har familjen identifierat Regine. Mannen är sannolikt Bernt.'],
  regine: ['Regine Oline Jørgensdatter', 'Berntines mor. Tjänstepiga på Valderhaug när Berntine föddes. Gifte sig med Bernt 1882.'],
  knut: ['Knud Anton Martin Baardsen', 'Berntines bror Knut, född 1890. Familjen hade band till både Ålesund och Stockholm.'],
  bernhard: ['Bernhard Rickard Emil Baardsen', 'Berntines bror. Reste till Amerika 1908. I handlingarna förekommer också Richard och Rikard.'],
  peder: ['Peder Johan Baardsen', 'Berntines bror, född 1892 i Ålesund.'],
  marie: ['Marie Karoline Baardsen', 'Berntines syster. Mor till Ruth Bergljot och Bernt Reidar.'],
  ane: ['Ane Marie Andreasdatter', 'Mor till Laura Konstanse och Betty Kristine.'],
  laura: ['Laura Konstanse Liset', 'Dotter till Ane Marie. Dopböckerna anger Bernt Baardsen som far. Även stavat Liseth.'],
  betty: ['Betty Kristine Røren', 'Lauras halvsyster på mödernet. I dopböckerna står Andreas Røren som far.'],
  farbror: ['Johan Andreas Baardsen', 'Berntines farbror. Född 1869. Dog den 25 februari 1936 i Ålesund.'],
  magdalena: ['Magdalena Charlotte Tronsen', 'Gifte sig med Knut Baardsen 1912. Mor till Ragnhild Mary. Kallas även Magdalene.'],
  jensine: ['Jensine Theodora Helle', 'Bernhards hustru och mor till Birger och Jenny. I Brooklyn står hon som Jensine T. Jensen.'],
  birger: ['Birger Emil Baardsen', 'Son till Jensine och Bernhard. Registrerades för resa till USA med sin mor och syster 1929.'],
  sigvart: ['Sigvart Kornelius Lauritz Søvig', 'Marie Karolines make och far till Bernt Reidar.'],
  ruth: ['Ruth Bergljot Bårdsen', 'Dotter till Marie Karoline och Petter Jangaard. Född i Ålesund 1917. Senare gift Brekke.'],
  petter: ['Petter Jangaard', 'Styrman på ångfartyget Borgund. Står som far i Ruths dopnotis.'],
  reidar: ['Bernt Reidar Petter Søvik', 'Marie Karolines och Sigvarts son. Två år gammal när modern dog 1927.'],
  andreas: ['Andreas Eliassen Røren', 'Fiskare i Hareid. Gifte sig med Ane Marie 1895. Dopböckerna anger honom som Bettys far.'],
  arnvid: ['Arnvid Marion', 'Lauras son. Född den 21 juni 1913. Drunknade i Hareid den 9 maj 1916.'],
  myre: ['Nikolai Herman Myre Henriksen', 'Telegrafist. Står som far i Arnvids dopnotis.'],
  paulsen: ['Bernhard Olaf Severin Paulsen', 'Gifte sig med Laura Konstanse i Ålesund i december 1919.'],
  edmund: ['Edmund Johansen Melumsvik', 'Maskinist. Gifte sig med Betty Kristine Røren i Ålesund 1915.'],
  kristine: ['Kristine Pernille Johansen', 'Bettys dotter. Född den 8 december 1915 i Hareid.']
};

const shapes = {
  clues: '<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 5 2.2c-1.6 1.1-2 1.4-2 2.8m0 3h.01"/>',
  timeline: '<path d="M5 2v3m0 4v6m0 4v3M11 7h10M11 17h10"/><circle cx="5" cy="7" r="2"/><circle cx="5" cy="17" r="2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7.5 3v4m9-4v4M3 10h18m-14 4h1m3 0h1m3 0h1m-9 3.5h1m3 0h1"/>',
  people: '<circle cx="9" cy="7.5" r="3.5"/><path d="M2 20v-1a7 5 0 0 1 14 0v1M16 4.5a3.3 3.3 0 0 1 0 6.3M18 14a5 5 0 0 1 4 5v1"/>',
  book: '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  pin: '<path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  right: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
  left: '<path d="M21 12H4m6-6-6 6 6 6"/>',
  down: '<path d="M12 3v18m-6-6 6 6 6-6"/>',
  out: '<path d="M5 19 19 5M7 5h12v12"/>',
  close: '<path d="M5 5l14 14m0-14L5 19"/>',
  house: '<path d="m2 11 10-8 10 8M5 9v12h14V9M10 21v-7h4v7"/>',
  rings: '<circle cx="8" cy="13" r="6"/><circle cx="16" cy="13" r="6"/><path d="m6 4 2-2 2 2-2 3Z"/>',
  case: '<rect x="2" y="7" width="20" height="13" rx="2"/><path d="M9 7V4h6v3m-9 0v13m12-13v13"/>',
  seed: '<path d="M12 22c1-5 .3-9-3-12M12.4 18c0-5.3 2-8.3 5.3-11M11.5 15C6 15 3 11 2.5 7 9 7 12 9 11.5 15Zm2-3C13 6 17 3 22 2c-.3 5-2.5 9-8.5 10Z"/>',
  feather: '<path d="M3 21 17 7M7 17C4 10 13 3 22 2c-1 6-3 9-6 12l-4 .2 1.8 1.8Q11 18 7 17Z"/>'
};
const svg = key => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+shapes[key]+'</svg>';
const flourish = '<svg aria-hidden="true" viewBox="0 0 250 32" fill="currentColor"><g id="vine"><path d="M0 16l77-.55 12 .55-12 .55Z"/><circle cx="87" cy="16" r="1.7"/><path d="M91 15c12 5 21 3 34-1v1c-12 5-23 6-34 0Z"/><path d="M110 18C98 17 99 10 92 10c10-1 13 6 18 8m7-1c-10-2-8-10-16-13 12 1 9 10 16 13m0 1c-7 1-8 7-14 7 11 2 10-4 14-7m8-3c-6-1-8-8-12-10 9 0 7 7 12 10m0 0c-5 5-5 10-12 12 7 2 9-5 12-12Z"/></g><use href="#vine" transform="translate(250 0) scale(-1 1)"/><path d="M125 14q-5-8 0-13 5 5 0 13m0 4q-5 8 0 13 5-5 0-13"/></svg>';
const $ = selector => document.querySelector(selector);
const dialog = $('dialog');
const contents = $('#contents');
const allYears = years.map(([year,place,object,date,category,title,story,more,refs,who]) =>
  ({year, place, object, date, category, title, story, more, refs: refs.split(' '), who: who.split(' ')}));
const mainYears = [1890,1891,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1913,1914,1917,1918,1919,1920,1921,1922,1923,1924,1939,1943,1951];
const start = allYears[0].year, end = allYears.at(-1).year;
let list = allYears;
const yearIndex = year => list.findIndex(row=>row.year===Number(year));
const entry = year => allYears.find(row=>row.year===Number(year));
const shift = delta => jump(list[yearIndex(target||current)+delta]?.year || current);
function picture(row) {
  const key = places[row.place][2] || row.place;
  return typeof embeddedPictures === 'undefined' ? 'kronika/bilder/' + key + '.webp' : embeddedPictures[key];
}
const seals = { vagga: 'seed', blommor: 'seed', vaska: 'case', ringar: 'rings', fonster: 'house', brev: 'feather', tidning: 'feather', bok: 'book' };
const byline = row => row.date + '<span class="dot">✦</span>' + row.category;

document.querySelectorAll('[data-icon]').forEach(i => i.outerHTML = svg(i.dataset.icon));
const chronicle = $('#chronicle');
function prepareYears() {
  if (pages) return;
$('#tidslinje').innerHTML = list.map((row,i) => {
  const {year,object,title,story,place} = row;
  const [location, caption] = places[place];
  const ornament = flourish.replaceAll('vine','vine'+year);
  return `<section class="page" id="${year}" aria-labelledby="year-${year} title-${year}">
    <div class="opening">
      <button class="landscape ${place}" data-art="${year}" aria-label="Visa akvarell. ${caption}">
        <img src="${picture(row)}" width="1774" height="887" fetchpriority="${i===0?'high':'low'}" alt="">
      </button>
      <div class="dateline">
        <div class="flourish">${ornament}</div>
        <h2 id="year-${year}">${year}</h2>
        <div class="location">${svg('pin')}${location}</div>
      </div>
    </div>
    <div class="story">
      <div class="marker"><div>${svg(seals[object])}</div></div>
      <article>
        <div class="label">${byline(row)}</div>
        <h3 id="title-${year}">${title}</h3>
        <p>${story}</p>
        <div class="cast" role="group" aria-label="Personer i berättelsen">${svg('people')}${eventPeople(row).map(id=>`<button data-person="${id}" aria-label="${people[id][0]}" title="${people[id][0]}">${labels[id]}</button>`).join('')}</div>
        <button class="read" data-detail="${year}">${svg('book')} Läs mer och se källor ${svg('right')}</button>
      </article>
      ${eventAlbum(row)}
    </div>
    <footer><button></button></footer>
  </section>`;
}).join('');
}

let pages, ticks, current, target, readingChanged;
const readingSwitch = (first=false) => `<button class="source compare" data-reading="${first?'start':'toggle'}">
  ${svg('timeline')}<span>${first || list===allYears ? 'Följ de fem' : 'Visa hela släktkrönikan'}<small>${first || list===allYears ? 'Berntine, Johan Emil, Carl Evald Jansson, Karl Evald Westman och Astrid' : 'Alla år och släktgrenar'}</small></span>${svg('right')}</button>`;
function setReading(focus) {
  list = focus ? allYears.filter(row=>mainYears.includes(row.year)) : allYears;
  const toggle = $('nav [data-reading]');
  toggle.querySelector('span').textContent = focus ? 'Visa alla år' : 'Följ de fem';
  toggle.title = focus ? 'Visa även de andra släktgrenarna' : 'Följ Berntine, Johan Emil, Carl Evald Jansson, Karl Evald Westman och Astrid';
  const url = new URL(location.href);
  if (focus) url.searchParams.set('las','fem');
  else url.searchParams.delete('las');
  if (url.href!==location.href) {
    try { history.replaceState(null,'',url); } catch { /* Lokala filer kan sakna stöd för ändrad söksträng. */ }
  }
  for (const {year} of allYears) document.getElementById(year).hidden = focus && !mainYears.includes(year);
  pages = list.map(({year},i)=>{
    const page = document.getElementById(year);
    const next = list[i+1]?.year;
    const link = page.querySelector('footer button');
    link.dataset.year = next || start;
    link.innerHTML = (next || 'Till början') + ' ' + svg(next?'down':'up');
    return page;
  });
  $('.scale').style.setProperty('--inset', 50 / list.length + '%');
  $('.scale').innerHTML = list.map(({year},i) =>
    `<button data-year="${year}" aria-label="År ${year}" class="tick ${(focus ? i%3 : year%5) && year!==end ? '' : 'fifth'}"><span>${year}</span></button>`
  ).join('');
  ticks = Array.from(document.querySelectorAll('.tick'));
  target=null;
  readingChanged=true;
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function update() {
  if (chronicle.hidden || !pages) return;
  const middle = (window.innerHeight + $('header').offsetHeight) / 2;
  const index = pages.findIndex(page => page.getBoundingClientRect().bottom > middle);
  if (index < 0 || (!readingChanged && current === list[index].year)) return;
  readingChanged=false;
  current = list[index].year;
  ticks.forEach((tick,i) => {
    if (i===index) tick.setAttribute('aria-current','date');
    else tick.removeAttribute('aria-current');
    tick.classList.toggle('near', Math.abs(i-index) === 1);
  });
  $('[data-step="-1"]').disabled = current === start;
  $('[data-step="1"]').disabled = current === end;
  $('#yearMenu b').textContent = current;
  $('.scale').style.setProperty('--pos', 100 * index / (list.length-1) + '%');
  if ((location.hash || current!==start) && location.hash!=='#'+current) {
    try { history.replaceState(null, '', '#'+current); }
    catch { /* Vissa lokala filvisare saknar tillgång till historiken. */ }
  }
}
function jump(n, immediate=false) {
  const year = Math.max(start,Math.min(end,Number(n)));
  if (!entry(year)) return;
  if (chronicle.hidden) {
    location.hash = year;
    return;
  }
  if (yearIndex(year)<0) { setReading(false); immediate=true; }
  if (dialog.open) dialog.close();
  target = year;
  const instant = immediate || Math.abs(current-year)>2 || reduced.matches;
  document.getElementById(year).scrollIntoView({behavior:instant?'instant':'smooth'});
  // Ett annat år kan ligga på samma höjd efter ett byte av läsläge.
  if (instant) { target=null; update(); }
}
let pending = false;
function schedule() {
  if (!pending) requestAnimationFrame(() => { pending=false; update(); });
  pending = true;
}
addEventListener('scroll', schedule, {passive:true});
addEventListener('resize', schedule);
addEventListener('scrollend', () => {target=null;});
addEventListener('wheel', () => {target=null;}, {passive:true});
addEventListener('touchstart', () => {target=null;}, {passive:true});
function openYear(requested) {
  prepareYears();
  setReading(new URLSearchParams(location.search).get('las')==='fem' && mainYears.includes(Number(requested)));
  jump(requested,true);
}

const heading = (label,title) => `<div class="label">${label}</div><h2 id="dialogTitle" tabindex="-1">${title}</h2>`;
const linkedYears = rows => rows.map(row => `<button class="result" data-year="${row.year}"><b>${row.year}</b><span>${row.title}</span>${svg('right')}</button>`).join('');
const personButton = id => `<button class="person" data-person="${id}">${faceOf(id)?`<img alt="" src="${portraitImage(faceOf(id))}">`:''}<span>${people[id][0]}</span>${svg('right')}</button>`;
const details = row => `<button class="result" data-detail="${row.year}"><b>${row.year}</b><span>${row.title}</span>${svg('right')}</button>`;
const normalize = text => text.toLowerCase().replaceAll('ø','o').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/\bcarl\b/g,'karl').replace(/\bewald\b/g,'evald').replace(/\bbertine\b/g,'berntine')
  .replace(/\bvestman\b/g,'westman').replace(/\bberent\b/g,'bernt').replace(/\bjanss?[oe]n\b/g,'janson');
const indexText = allYears.map(row => normalize([row.year, places[row.place][0], row.title, row.story, row.more, row.category, row.date,
  ...row.who.map(id=>people[id][0]+' '+labels[id])].join(' ')));
function filterResults(query) {
  const words = normalize(query.trim()).split(/\s+/);
  const hits = allYears.filter((_,i) => words.every(word => indexText[i].includes(word)));
  $('#count').textContent = hits.length === 0 ? 'Inga träffar. Prova en annan stavning eller sök på ett årtal.' : hits.length + (hits.length===1?' träff':' träffar');
  $('#results').innerHTML = linkedYears(hits);
}
const artInfo = 'Akvarellerna är nygjorda, AI-genererade tolkningar av platser och föremål. Hus, personer och andra detaljer är fritt gestaltade.';
const caseYears = years => years.map(y=>details(entry(y))).join('');
const compareLink = `<button class="source compare" data-go="norway">
    ${svg('timeline')}<span>Westman och Jansson<small>Jämför adresserna, yrkena och datumen</small></span>${svg('right')}</button>`;
const childRows = () => `<div class="excerpts">
    ${['familjen1905','familjen1907'].map((key,i)=>`<button data-photo="${key}">
      <span class="excerpt"><img src="${photo(key)}" alt=""></span>
      <span>${i?'Solna 1907 · d, d, s':'Kristiania 1905 · datter, datter, søn'} ${svg('search')}</span>
    </button>`).join('')}</div>`;
const registerDates = [
  ['29 juli 1900','Marianne döps','Körkarlen Evald Janson','NM'],
  ['3 dec 1900','Folkräkning','Evald Janson, född 1876 i Stockholm','NF'],
  ['13 okt 1901','Margareta döps','Evald Jansson, född 1876','NP'],
  ['31 dec 1901','Folkräkning','Evald Janson, född 1876 i Stockholm','N01']
];
function sourceList(codes) {
  return codes.flatMap(code=>sources[code].map(([label,url]) =>
    !url ? `<p class="private-source">${label}</p>` :
    url.startsWith('@') ? `<button class="source" data-photo="${url.slice(1)}"><span>${label}<small>Visa bild · ${code}</small></span>${svg('search')}</button>` :
    `<a class="source" href="${url}" rel="noopener noreferrer" target="_blank"><span>${label}<small>${new URL(url).hostname.replace(/^www\./,'')}${/^[A-Z]+\d*$/.test(code)?' · '+code:''}</small></span>${svg('out')}</a>`)).join('');
}
const panels = {
  norway: () => heading('Stockholm och Kristiania · 1891–1943','Lånade Westman ett namn?') +
    `<p>Tänk om Johan Emil Westman, på flykt från regementet, presenterade sig som Evald Janson i Kristiania. Då kan Berntine ha uppgett samma mans namn vid båda dopen och sedan gift sig med honom under ett annat namn. Hur långt bär den förklaringen?</p>
    <h3>Kände pojkarna varandra?</h3>
    <p>Johan Emil föds den 6 september 1876, Carl Evald Jansson den 3 oktober. Som små finns de i samma rote i Stockholm. Som tonåringar får de var sin rad bland ”Gossar 1891” i Hedvig Eleonora. Titta i adresskolumnen.</p>
    ${imageList(['konf-jansson','konf-westman','sibyllegatan39'])}
    <p>Jungfrugatan 36 och Sibyllegatan 39. Olika adresser, olika präster. Den gemensamma fastigheten på Saltmätaregatan kommer in i berättelsen två gånger. Jansson föds där. Westman flyttar dit vid 26 års ålder, fem veckor innan Berntine föder sin son.</p>
    <h3>Medan Johan Emil är borta</h3>
    <p>Han rymmer den 15 juli 1898. Det dröjer nästan ett och ett halvt år innan regementet skriver honom som obefintlig. Då är Marianne redan tre dagar gammal.</p>
    <div class="register">
      <button class="bookend" data-photo="obefintliga"><b>31 dec 1899</b><span>Westman förs till de obefintliga ${svg('search')}</span></button>
      <div class="parallel">
        <div class="label">Fyra notiser i Kristiania</div>
        ${registerDates.map(([date,event,name,code])=>`<a href="${sources[code].at(-1)[1]}" target="_blank" rel="noopener noreferrer">
          <b>${date}</b><span>${event} ${svg('out')}<small>${name}</small></span></a>`).join('')}
      </div>
      <button class="bookend" data-detail="1902"><b>28 nov 1902</b><span>Westman skrivs ut till Adolf Fredrik ${svg('right')}</span></button>
    </div>
    <p>De fyra datumen passar. Ändå står Evald kvar i Kristianias adressbok för 1903. Vid kontrollerna av samma hus i folkräkningarna 1902 och 1903 saknas familjen. När uppgiften till adressboken samlades in är okänt.</p>
    <h3>Var var Carl Evald?</h3>
    <button class="bookend" data-photo="rotelista1900"><b>31 dec 1900</b><span>Karl Evald i Stockholms folkräkning ${svg('search')}</span></button>
    <p>I 1900 års mantalslängd hittar vi honom med stor sannolikhet på samma adress som vid konfirmationen. I tre tidigare längder står Carl uttryckligen som son till änkan Anna Sofia Jansson. Åren 1899 och 1900 står de på var sin rad i samma hus. Längden speglar slutet av 1899. I nästa längd står Karl Evald på Storgatan 6. Den 31 december 1900 finns samma grannar kring honom i folkräkningen. Där står också hans födelseförsamling, Adolf Fredrik. Det gör identifieringen betydligt starkare. Han är skriven i Stockholm 28 dagar efter att körkarlen räknats som närvarande i Kristiania. Den svenska raden visar inte var han befann sig den 3 december.</p>
    ${imageList(['son1895','arbetare1899','mantal1900','mantal1901','rotelista1900','franvaro1900','neptunus1900','storgatan29','mantal1903'])}
    <p>Kan en man stå i båda städernas böcker? Ja. Westman själv står 1905 både på Saltmätaregatan i Stockholm och som husfar hos Berntine i Kristiania.</p>
    <h3>En ledtråd inom parentes</h3>
    <p>Slå upp Jansen i Kristianias adressbok 1901. Efter körkarlens yrke står O. Chr. Arnesen. Under A finns en livsmedelshandlare med det namnet på Torvgaden 13 A. Det stämmer med vad Evald körde ut.</p>
    ${imageList(['korkarl','arnesen','janson1903'])}
    <p>Johan Emil var betjänt, kemigrafelev och artillerist i Sverige. Kyrkboken kallar honom fotograf. I mantalslängden står han som elev på en verkstad som gjorde tryckplåtar. I Kristiania kallas han lagerarbetare. Carl Evald arbetade redan som femtonåring hos grosshandlare Mattsson på Slottsbacken. Senare kallas han byggnadshantlangare, arbetare och grovarbetare. Ingen av dem har vi hittat som körkarl i Sverige. Hade Arnesen även en lagerarbetare som hette Westman? Det skulle vara en betydligt bättre ledtråd än yrkestitlarna.</p>
    ${imageList(['kemigraf1897','lager','carljobb','hugomattsson','slottsbacken6','bygg1897','grovarbetare'])}
    <h3>Det svåraste datumet är Mariannes</h3>
    <p>Hon föds den 28 december 1899. Om Westman var hennes biologiske far behöver vi få honom och Berntine till samma plats omkring våren 1899. När de gifter sig i januari 1906 uppger han omkring fem år i Norge med korta resor till Sverige. Det för oss till omkring 1901.</p>
    <p>Två män är därför fortfarande en möjlig förklaring. Berntine kan ha fått flickorna med körkarlen och sonen med Westman. Vi vet heller inte säkert om körkarlen var den Carl Evald Jansson vi hittat i Stockholm.</p>
    <h3>Vilka barn räknades som hans?</h3>
    <p>Redan i Kristiania, tre dagar före vigseln, räknas alla tre som döttrar och son. Två år senare står samma sak i Solna. Båda böckerna är äldre än ländernas första adoptionslagar.</p>
    ${childRows()}
    <p>Enligt familjens sammanställning kallas de hans barn också 1943. De tre uppgifterna följer samma familjeband genom livet. Vi saknar fortfarande originalet från 1943, arvingeförteckningen efter Jansson och båda arvskiftena.</p>
    <p>Den norska uppgift vi helst vill åt är körkarlens födelsedag. Den 3 oktober skulle tala för Jansson. Den 6 september skulle göra Westmans namnbyte till en mycket starkare förklaring.</p>
    <h3>Berättelser och källor</h3>${caseYears([1891,1894,1895,1898,1900,1901,1902,1903,1904,1905,1906,1907,1913,1917,1939,1943])}`,
  mysteries: () => heading('Två generationer','Två tomma rutor') +
    `<p>I Stockholm 1903 föder Berntine en son. I Hammar 1922 föder Astrid en dotter. Båda gångerna lämnar prästen platsen för faderns namn tom. Kan pojken i den första boken vara den far som saknas i den andra?</p>
    ${readingSwitch(true)}
    <h3>Berntine och de två Stockholms­pojkarna</h3>
    <p>Två pojkar, födda med 27 dagars mellanrum, står i samma konfirmationsbok. Den ene rymmer från Svea artilleri. Den andres namn liknar det som Berntine uppger i Kristiania när hon döper sina döttrar.</p>
    <p>Så kommer Berntine till Stockholm och får en son. Pojken får Janssons båda förnamn och växer upp som Westman. Vad hände i Norge?</p>
    ${compareLink}
    <h3>Karl Evald och Astrid</h3>
    ${imageList(['karl-1','astrid','maj'])}
    <p>I mars 1922 är Karl Evald Westman 18 år och på fri fot. Gammelmormor Astrid Karlsson är 22 och skriven på Döbelnsgatan i Stockholm. Vi har ingen källa som visar att de träffades. I barnavårdsakten står Erik Jansson, som utredaren inte hittar på angiven adress.</p>
    <p>Varför söker vi då efter Karl Evald? Två av vår mormor Maj-Britts tre döttrar delar 135 respektive 175 cM med ett barnbarn till Berntines bror Bernhard. Karl Evald är en möjlig väg till familjen Baardsen. En av Bernhards bröder är en annan.</p>
    <p>Berntine är Karl Evalds mor oavsett vem hans far var. Just den här DNA-matchningen kan därför inte avgöra om det var Westman eller Jansson.</p>
    <a class="source" href="#dna">Följ DNA-spåren och jämför släktleden ${svg('right')}</a>
    ${caseYears([1903,1920,1921,1922,1924,1939,1943,1951])}`,
  photo: id => {
    const [title,ref,description] = album[id];
    const record = typeof ref==='object';
    const compare=painted.has(id) ? `<div class="compare-portraits" role="group" aria-label="Visa porträtt" data-original="${id}">
      <button data-version="photo" aria-pressed="true">Fotografi</button>
      <button data-version="art" aria-pressed="false">Akvarell</button>
    </div>` : '';
    return heading(record?'Ur arkivet':'Familjens album',title) +
      compare+`<button class="zoom" data-zoom="true" aria-label="Förstora eller förminska" aria-pressed="false"><img src="${photo(id)}" alt="${title}"></button>
       <p class="credit">${credit(id)}</p><p>${description || 'Identifikationen följer familjens bildtext. Fotograf och årtal är okända.'}</p>
       ${record?`<a class="source" href="${sources[ref.code][ref.index || 0][1]}" target="_blank" rel="noopener noreferrer">Öppna källan · ${ref.code} ${svg('out')}</a>`:''}`;
  },
  years: () => heading('1890–1951','Gå till år') +
    readingSwitch() + '<div class="years">'+allYears.map(({year})=>`${year===1939?'<h3>Efterspel · utvalda år</h3>':''}<button data-year="${year}" ${year===current?'aria-current="date"':''}>${year}</button>`).join('')+'</div>',
  people: () => heading('Släktkrönikan','Personer') + '<p>Välj ett namn för att följa personen genom åren.</p>' +
    Object.keys(people).map(id=>{
      const title={astrid:'Astrid och hennes närmaste',berntine:'Berntine och hennes familj',evald:'Namnen i handlingarna',peter:'Familjen Baardsen och släkten i Norge'}[id];
      return (title?`<h3>${title}</h3>`:'')+personButton(id);
    }).join(''),
  person: id => heading('Personregister', people[id][0]) + `<p>${people[id][1]}</p>` +
    (lives[id] ? `<a class="source" href="#person/${id}">Öppna biografin ${svg('right')}</a>` : '') +
    imageList(photosOf(id))+'<h3>År i krönikan</h3>' +
    linkedYears(allYears.filter(row=>row.who.includes(id))),
  search: () => heading('Släktkrönikan','Sök i tidslinjen') +
    '<input aria-label="Sök på person, plats, år eller ord" type="search" placeholder="Namn, plats, år eller ord…" id="query" autocomplete="off"><p role="status" id="count"></p><div id="results"></div>',
  sources: () => heading('1890–1951','Källor') +
    '<p>Berättelserna bygger på familjens forskning i svenska och norska arkiv. Välj ett år för att läsa mer och öppna handlingarna. En del arkiv kräver inloggning eller biblioteksbesök.</p>' +
    '<h3>Fotografier och handlingar</h3><p>Familjens MyHeritage-träd och Baardsen-utredning ger namn till porträtten. Flera är kolorerade eller bearbetade. Fotona visar personerna vid olika åldrar, ibland långt efter det år du läser. Klassbilderna och vyn mot Hagalunds kyrka kommer från Solna stads bildarkiv. Inget av syskonen Westman har identifierats på dessa bilder. Öppna en bild för att se var den kommer ifrån.</p>' +
    '<p class="fineprint">'+artInfo+'</p><h3>Året du läser</h3>'+details(entry(current))+'<h3>Alla år</h3>'+allYears.map(details).join(''),
  detail: year => {
    const row = entry(year);
    return heading(row.date.includes(year)?row.date:row.date+' '+year,row.title) +
      `<p>${row.story}</p>${row.year===1905?childRows():imageList(documentsByYear[year])}<p>${row.more.replaceAll('\n\n','</p><p>')}</p>
       ${row.year===1891 || (row.year>=1898 && row.year<=1907) || [1913,1917,1939,1943].includes(row.year) ? compareLink : ''}
       <h3>Källor</h3>${sourceList(row.refs)}<h3>Personer</h3>${row.who.map(personButton).join('')}`;
  },
  art: year => {
    const row = entry(year);
    const [,title,,note]=places[row.place];
    return heading('Akvarell',title) + `<img class="full-art" alt="${title}" src="${picture(row)}"><p class="fineprint">${note || artInfo}</p>
      ${row.place==='villan'?`<button class="source" data-photo="villan">Se fotografiet från 1912 ${svg('search')}</button>`:''}
      ${note?details(row):''}`;
  }
};

let trail = [];
function show(mode, id, back=false) {
  if (!dialog.open) trail = [];
  if (!back) {
    if (trail.length) trail.at(-1).top = dialog.scrollTop;
    trail.push({mode,id,top:0});
  }
  $('#back').hidden = trail.length===1;
  dialog.classList.toggle('wide',mode==='art'||mode==='photo');
  contents.innerHTML = panels[mode](id);
  if (!dialog.open) dialog.showModal();
  if (mode==='search') {
    $('#query').addEventListener('input',e=>filterResults(e.target.value));
    filterResults('');
    $('#query').focus();
  } else $('#dialogTitle').focus({preventScroll:true});
  dialog.scrollTop = trail.at(-1).top;
}
$('#back').onclick=()=>{
  trail.pop();
  show(trail.at(-1).mode,trail.at(-1).id,true);
};
$('#close').onclick=()=>dialog.close();
dialog.addEventListener('click', e=>{
  if (e.target!==dialog) return;
  const r=dialog.getBoundingClientRect();
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
});
document.addEventListener('click', e=>{
  const button = e.target.closest('button, [data-year]');
  if (!button) return;
  const {step,year,go,person,detail,art} = button.dataset;
  if (button.dataset.reading) {
    const first = button.dataset.reading==='start';
    setReading(first || list===allYears);
    jump(first ? 1891 : (list.find(row=>row.year>=current)?.year || start),true);
    return;
  }
  if (button.dataset.photo) {show('photo',button.dataset.photo);return;}
  if (button.dataset.version) {
    const picker=button.closest('[data-original]');
    const id=picker.dataset.original;
    const art=button.dataset.version==='art';
    const zoom=contents.querySelector('.zoom');
    for (const option of picker.querySelectorAll('button')) option.setAttribute('aria-pressed',String(option===button));
    zoom.classList.remove('enlarged');
    zoom.setAttribute('aria-pressed','false');
    zoom.querySelector('img').src=art ? portraitImage(id) : photo(id);
    zoom.querySelector('img').alt=(art?'Akvarell efter fotografi av ':'')+album[id][0];
    contents.querySelector('.credit').textContent=(art?'AI-genererad akvarell efter fotografi · ':'')+credit(id);
    return;
  }
  if (button.dataset.zoom) {
    const zooming = button.classList.toggle('enlarged');
    button.setAttribute('aria-pressed',String(zooming));
    return;
  }
  if (year) { e.preventDefault(); jump(year); }
  else if (step) shift(Number(step));
  else if (go) show(go);
  else if (person) show('person',person);
  else if (detail) show('detail',detail);
  else if (art) show('art',art);
});
document.addEventListener('keydown', e=>{
  if (chronicle.hidden || e.metaKey || e.ctrlKey || e.altKey || dialog.open) return;
  if (e.key==='/') {e.preventDefault(); show('search'); return;}
  if (e.key==='Home' || e.key==='End') {e.preventDefault(); jump(e.key==='Home'?start:end); return;}
  if (['ArrowDown','ArrowUp','PageDown','PageUp'].includes(e.key)) {
    const down = e.key.endsWith('Down');
    const page = document.getElementById(current).getBoundingClientRect();
    if (page.height > innerHeight - $('header').offsetHeight + 3 &&
        (down ? page.bottom > innerHeight+3 : page.top < $('header').offsetHeight-3)) return;
    e.preventDefault();
    shift(down?1:-1);
  }
});
