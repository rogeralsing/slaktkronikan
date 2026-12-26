// Familjeexemplaret kan visa de namngivna jämförelserna. Webbupplagan saknar den filen.
const dnaNotes = typeof dnaFamilj === 'undefined' ? null : dnaFamilj;
const dnaLink = () => `<a class="quiet dna-link" href="#dna">Följ DNA-spåren ${svg('right')}</a>`;
const dnaVignette = () => `<span class="dna-vignette" aria-hidden="true">
  <img class="dna-coast" src="${water('alesund')}" alt="">
  ${portrait('bernt')}${portrait('regine')}
</span>`;

const dnaSources = {
  start: ['Från Jenny till Ålesund','DnaStart D02 H JennyDop BernhardDop NB1'],
  branches: ['De sju släktträden','DnaGrenar Regine1865 RegineDop KnudDop KarlGiske HansGiske JorgineDop PeterDop NB7 NB24 FrostadDop SkorgenDop'],
  matches: ['Släktled och jämförelsetal','DnaStart H DnaDiagram SharedCM DnaMetod'],
  betty: ['Två systrar i Hareid','DnaBetty DnaTest DnaSegment NB24 NB27 NB37 NB38 NB40 NB42'],
  spring: ['Våren 1922','DnaTid R37 R10 R50 R51 MH2 R18 R19 NB51 Bernhard1920 JennyDop'],
  fathers: ['Karl Evalds föräldrar','R07 N05 R08 R97 NM NP R12 R83 DnaTest DnaDiagram'],
  cousins: ['Kusinerna och deras barn','DnaGrenar DnaTest DnaDiagram KarlGiske HansGiske PeterDop'],
  sweden: ['Vilken gren hör träffen till?', 'DnaTest R12 R83'],
};
panels.dnaSource = id => {
  const [title,codes] = dnaSources[id];
  return heading('DNA-spåren · Källor',title)+sourceList(codes.split(' '));
};
const dnaCitation = id => `<button class="cite" data-dna-source="${id}">${svg('book')}Källor och underlag</button>`;

// Histogram i Shared cM Project 4.0, s. 32, 30, 34 och 29.
// Minsta gemensamma stapelbredd för de tre första släktleden är 50 centimorgan.
// Halvkusiner har bara en stapel för hela spannet. Dela inte upp den.
const dnaModels = [
  {
    label:'Karl Evald', relation:'Sysslingar med en generations förskjutning', code:'2C1R',
    mean:122, low:14, high:353, n:5281, counts:[1020+791,563+400], page:32,
    roots:['bernt','regine'], left:['berntine','karl','maj'], right:['bernhard','jenny'],
    story:'Berntine och Bernhard var syskon. Deras barn Karl Evald och Jenny var alltså kusiner. Om Karl var far till Maj-Britt var hon syssling till Jennys barn. På vår sida går DNA-jämförelsen ännu ett led, till Maj-Britts barn.',
    read:'Fyra led till anparet på vår sida, tre på den andra. Samma avstånd skulle uppstå om fadern var son till ett annat helsyskon till Bernhard.'
  },
  {
    label:'En morbror', relation:'Sysslingar', code:'2C',
    mean:229, low:41, high:592, n:4172, counts:[534,943], page:30,
    roots:['bernt','regine'], left:['En bror till Bernhard','maj'], right:['bernhard','jenny'],
    story:'Vi prövar en av Karl Evalds morbröder, en helbror till Bernhard. Då skulle Maj-Britt och Jenny vara kusiner. Deras barn blir sysslingar.',
    read:'Tre led på båda sidor. Båda träffarna ryms i spannet för sysslingar. Mängden delat DNA räcker därför inte för att avfärda bröderna.'
  },
  {
    label:'En kusin', relation:'Bryllingar', code:'3C',
    mean:73, low:0, high:234, n:4775, counts:[604+304,149+84], page:34,
    roots:['jorgen','nille'], left:['Ett syskon till Regine','En kusin till Bernhard','maj'], right:['regine','bernhard','jenny'],
    story:'Här är Maj-Britts far son till ett helsyskon till Regine. Vi måste gå tillbaka till Regines föräldrar för att förena träden. Maj-Britt och Jenny blir sysslingar och deras barn bryllingar.',
    read:'Fyra led på båda sidor. En kusin på Bernts sida ger samma avstånd. Vardera kusinvägen förklarar bara en sida av familjen, om det saknas andra släktband.'
  },
  {
    label:'Bernhard själv', relation:'Halvkusiner', code:'Half 1C',
    mean:449, low:156, high:979, n:691, counts:[9], page:29,
    roots:['bernhard'], left:['maj'], right:['jenny'],
    story:'Om Bernhard fick Maj-Britt med Astrid och Jenny med Jensine, hade flickorna samma far men olika mödrar. Deras barn skulle då vara halvkusiner.',
    read:'Två led på båda sidor till en enda gemensam ana. En träff ligger under referensintervallet och den andra nära dess nedre gräns. Den här förklaringen har svagt stöd.'
  }
];

const dnaBranches = {
  bernt: [
    [9,'Laura Konstanse','Bernts sannolika dotter',
      'I Hareid 1892 uppges den gifte fiskaren Bernt Baardsen i Ålesund som far till Ane Maries dotter Laura. Yrke, namn och hemort stämmer. Födelsedatum saknas för fadern. Om det är vår Bernt är Laura och Berntine halvsystrar. Trädet fortsätter genom Lauras dotter Nelly Marie.'],
    [14,'Ane Severine','Bernts halvsyster',
      'Ane Severines dop i Vestnes 1855 och Bernts dop 1858 pekar på samma far, Bård Knutsen Skorgen. Mödrarna var olika. Trädet går vidare genom Anna Emilie Rekdal. Ett senare led saknar namn och behöver beläggas.'],
    [13,'Ingelev Skorgen','Halvsyster till Bernts far',
      'Ingelev och Bård hade samma far, Knud Jacobsen Skorgen. I Ingelevs dopnotis står Birgithe Larsdatter som mor, trots att trädet anger Ingeborg. Vi följer Ingelevs son Jakob till familjen Vike. Här går den gemensamma vägen ända tillbaka till Bernts farfar. Dagens träd har en generation mer än rapporten i slutet av denna gren.']
  ],
  regine: [
    [10,'Knut Rasmus','Genom sonen Karl Herman',
      'Regines bror Knut Rasmus var far till Karl Herman Knutsen Giske. Nästa led är Kåre Elias. I presentationen visar rubriken ett DNA-värde medan själva trädet visar två. När vi slår upp namnet i de båda testlistorna ser vi varför. Samma person delar olika mycket DNA med var och en av de två systrarna.'],
    [11,'Knut Rasmus','Genom sonen Hans Gustav',
      'Den här vägen följer i stället Karl Hermans bror Hans Gustav och hans son Elias Kåre. Från vardera träffen är det tre led till Knut Rasmus. Genom den grenen är de två träffarna alltså sysslingar. Det är deras fäder som är kusiner.'],
    [12,'Jørgine Marie','Regines syster',
      'Jørgines gren går genom familjen Stiansen. Trädet ger fyra led tillbaka till Jørgen Paulsen och Nille Arnesdatter, lika många som för de två Giske-träffarna. Det ger bryllingar mellan grenarna.'],
    [15,'Peter Andreas Rasmus','Regines bror',
      'I trädet heter han Petter Jørgensson. Dopet i Borgund 1848 ger namnen Peter Andreas Rasmus. Trädet fortsätter genom sonen Severin Johan i Kvalsvik. Även den här vägen leder tillbaka till Jørgen och Nille.']
  ]
};

function dnaPerson(id) {
  if (Object.hasOwn(lives,id)) return `<a href="#person/${id}">${portrait(id)}${callName(id)}</a>`;
  if (id==='jenny') return `<button data-photo="jenny">${portrait(id)}Jenny</button>`;
  if (Object.hasOwn(notices,id)) return `<button data-notice="${id}">${portrait(id)}${callName(id)}</button>`;
  return `<span>${id}</span>`;
}
function dnaLine(nodes,ours) {
  const end = ours ? dnaNotes?.vanster || 'Vår gren' : dnaNotes?.hoger || 'Träffen i Jennys gren';
  return `<ol>${nodes.map(id=>`<li class="${id==='maj'?'dna-uncertain':''}">${dnaPerson(id)}</li>`).join('')}
    <li class="dna-end"><span>${end}</span></li></ol>`;
}
function dnaDiagram(model) {
  const {roots,left,right,relation,code,mean,low,high,story,read} = model;
  return `<div class="dna-descent">
    <div class="dna-roots">${roots.map(dnaPerson).join('')}</div>
    <div class="dna-fork">${dnaLine(left,true)}${dnaLine(right,false)}</div>
    <div class="dna-key">Streckad linje visar det prövade faderskapet.</div>
  </div>
  <div class="dna-explanation">
    <div class="kicker">${code} · ${left.length+1} och ${right.length+1} led</div>
    <h3>${relation}</h3>
    <p>${story}</p><p>${read}</p>
    <div class="dna-range"><span>Medel <b>${mean} cM</b></span><span>Referensintervall <b>${low}–${high} cM</b></span></div>
  </div>`;
}
function dnaColumn(id,name) {
  return `<div class="dna-side"><h3><a href="#person/${id}">${portrait(id)}${name}</a></h3>
    ${dnaBranches[id].map(([page,who,how,story])=>`<details>
      <summary><span>${who}<small>${how}</small></span></summary>
      <p>${story}</p>${dnaNotes?`<p class="dna-note">${dnaNotes.grenar[page]}</p>`:''}
      <small>Familjens utredning · s. ${page}</small>
    </details>`).join('')}</div>`;
}
const dnaBands = ['101–200','101–150','151–200'];
function dnaBars(index) {
  return dnaModels.map(({label,code,n,counts,page})=>{
    const count=index===0?counts.reduce((sum,c)=>sum+c,0):counts.length===2?counts[index-1]:null;
    const percent=(100*count/n).toFixed(1);
    return `<div class="dna-bar"><div>${label} <small>${code}</small></div>
      ${count===null ? '<span class="dna-nobin">Källan visar bara hela spannet för halvkusiner.</span>' :
        `<div class="dna-track" aria-hidden="true"><i style="width:${percent}%"></i></div><b>${percent.replace('.',',')} %</b>
         <small>${count.toLocaleString('sv-SE')} av ${n.toLocaleString('sv-SE')} par · s. ${page}</small>`}
    </div>`;
  }).join('')+`<p class="dna-interpret">${[
    'Båda våra jämförelser ligger i det här spannet. Det var vanligast i gruppen med en generations förskjutning. Byt till ett smalare spann så ser du varför ordningen kan ändras.',
    'Den lägre av våra två träffar ligger här. I detta spann är andelen högst bland sysslingar med en generations förskjutning.',
    'Den högre träffen ligger här. I detta spann är andelen i stället högst bland sysslingar, precis det släktled en morbror skulle ge.'
  ][index]}</p>`;
}
function dnaChoices(label,values,key) {
  return `<div class="dna-choices" role="group" aria-label="${label}">${values.map((name,i)=>
    `<button data-${key}="${i}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>`;
}
function setupDna(leaf) {
  const page=leaf.querySelector('.dna');
  page.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if (!button) return;
    if (button.dataset.dnaSource) return show('dnaSource', button.dataset.dnaSource);
    const group=button.closest('.dna-choices');
    if (!group) return;
    for (const option of group.querySelectorAll('button')) option.setAttribute('aria-pressed',String(option===button));
    const {model,band}=button.dataset;
    if (model!==undefined) page.querySelector('.dna-model').innerHTML=dnaDiagram(dnaModels[model]);
    if (band!==undefined) page.querySelector('.dna-plot').innerHTML=dnaBars(Number(band));
  });
}

function dnaPage() {
  const limits = {half3C:168, threeC1R:192}; // Shared cM Project, s. 52
  return `<article class="dna">
    <div class="dna-opening">
      <div class="kicker ruled">Vem var Maj-Britts far?</div>
      <h1>DNA-spåren</h1>
      <p>Rutan för fadern är tom i födelseboken. Ett sekel senare leder en DNA-träff oss till en flicka som döptes i Ålesund året före Maj-Britts födelse.</p>
    </div>

    <section class="dna-start">
      <div class="dna-pair">
        <a href="#person/maj">${portrait('maj')}Maj-Britt<small>Hammar · 1922</small></a>
        <button data-photo="jenny">${portrait('jenny')}Jenny<small>Ålesund · 1921</small></button>
      </div>
      <div>
        <h2>Två familjer, en träff i USA</h2>
        <p>Två nära släktingar i vår familj får träff på samma person i USA. Vi följer hennes släktträd bakåt genom Jenny Regine till Jennys föräldrar, Bernhard Rickard Baardsen och Jensine Theodora Helle.</p>
        <p>I dopboken från 1921 finns också två namn bland faddrarna som ska bli avgörande för sökandet. Det är Jennys farföräldrar, <a href="#person/bernt">Bernt Olaus</a> och <a href="#person/regine">Regine Oline</a>.</p>
        ${dnaNotes?`<p class="dna-note">${dnaNotes.huvud}</p>`:''}
        <p>Hur vet vi vilken av Jennys föräldrar vi ska följa? I de andra träden känner vi igen släktingar till både Bernhards far och hans mor. För Jensines gren har vi ännu inget lika tydligt mönster.</p>
        ${dnaCitation('start')}
      </div>
    </section>

    <section class="dna-copy">
      <div class="kicker">Sverige och Norge</div>
      <h2>Vilken gren hör träffen till?</h2>
      <p>En sökning på ”cM DNA” i familjens träd gav 32 namn. Vi öppnade släktskapsdiagrammet för vart och ett. Femton vägar gick genom svenska familjer. De andra sjutton ledde mot Norge, om de föreslagna föräldrarna stämmer.</p>
      <figure class="dna-counts">
        <figcaption>32 namn i släktträdet</figcaption>
        ${[['Astrids släkt',7],['Övriga svenska grenar',4],['Spåret till Westman',4],['Jenny och hennes familj',3],['Bernts släkt i Skorgen',4],['Regines släkt',9],['Bettys öppna fråga',1]].map(([label,count])=>
          `<div><span>${label}</span><i aria-hidden="true">${'<i></i>'.repeat(count)}</i><b>${count}</b></div>`).join('')}
      </figure>
      <p>På Astrids sida hittar vi både hennes mor Amanda och hennes far Johan Ferdinand. Andra vägar går via de testades far, en ingift familj och en annan svensk gren. De hjälper oss att hålla isär träffarna. Ett giftermål kan förklara hur trädet hänger ihop utan att förklara något gemensamt DNA.</p>
      <details><summary>Hur räknade vi namnen?</summary>
        <p>Varje namn hamnar i en grupp efter den väg som trädet visade. Fyra svenska träffar går via Johan Emil Westmans släkt. Vi återkommer till dem i slutet. Bettys plats på den norska sidan betyder inte att Bernt var hennes far.</p>
        <p>Söker vi bara på ”DNA” får vi 146 förslag, även poster utan siffror och anteckningar om uteblivna träffar. De är inte 146 bekräftade släktingar. En siffra i ett namn kan gälla endera systern. Därför sökte vi i båda testlistorna separat. Saknade namn får stå som okända värden.</p>
      </details>
      ${dnaCitation('sweden')}
    </section>

    <section>
      <div class="dna-copy">
        <div class="kicker">Ålesund och öarna utanför</div>
        <h2>Sju vägar tillbaka</h2>
        <p>Varje träff är en jämförelse mellan två personer som testat sig. Namnen längre bak hämtar vi ur släktträd, dopböcker och folkräkningar. Öppna en gren för att se var den möter familjen.</p>
      </div>
      <div class="dna-sides">${dnaColumn('bernt','Bernts sida')}${dnaColumn('regine','Regines sida')}</div>
      <div class="dna-copy">
        <p>I folkräkningen 1865 bor Regine på Bakken med modern Nille och syskonen Knut Rasmus, Jørgine och Peter. Här möts de fyra träden på Regines sida. Två av dem går genom samma bror.</p>
        <p>Familjens utredning nämner också ett trettiotal träffar via Regines morföräldrar Arne och Massi. Vi har ingen fullständig lista som visar hur många som överlappar. På Bernts mors sida är släktleden fortfarande oklara.</p>
        <p class="dna-note"><strong>Varför just det här paret?</strong> Om båda grupperna kommer från Maj-Britts okände far kan en enda ättling till Bernt och Regine förklara båda. Vi behöver fortfarande skilja arvet från Astrids släkt från arvet på fädernet. Flera förbindelser mellan familjerna är också möjliga.</p>
        ${dnaCitation('branches')}
      </div>
    </section>

    <section>
      <div class="dna-copy">
        <div class="kicker">Släktleden</div>
        <h2>Vad ändras om vi byter far?</h2>
        <p>Vi utgår från en generation efter Maj-Britt på vår sida och en generation efter Jenny på den andra. Följ linjerna från den gemensamma anan. Varje steg nedåt är en generation.</p>
      </div>
      ${dnaChoices('Välj en tänkbar far till Maj-Britt',dnaModels.map(m=>m.label),'model')}
      <div class="dna-model" aria-live="polite" aria-atomic="true">${dnaDiagram(dnaModels[0])}</div>
      <div class="dna-copy">
        <p class="dna-note">Centimorgan (cM) är ett mått på genetiskt avstånd. För en DNA-träff anger värdet den sammanlagda längden på de segment som två personer delar. Släktingar på samma avstånd i trädet kan ärva olika mycket gemensamt DNA.</p>
        <details><summary>Två mer avlägsna möjligheter</summary>
          <p>En halvkusin till Bernhard som far skulle ge halvbryllingar mellan de testade. Referensintervallet är 0–${limits.half3C} cM. Det högre av våra värden ligger utanför.</p>
          <p>En son till en helkusin till Bernhard skulle ge bryllingar med en generations förskjutning. Båda värdena ryms högt i intervallet 0–${limits.threeC1R} cM. Även här behöver man förklara hur båda sidor av familjen kommer in i trädet.</p>
        </details>
      </div>
    </section>

    <section>
      <div class="dna-copy">
        <div class="kicker">En kontroll av siffrorna</div>
        <h2>Hur vanliga är sådana träffar?</h2>
        <p>Vi har räknat om staplarna i Blaine Bettingers <em>Shared cM Project</em>. Välj ett spann. Varje rad visar hur stor andel av paren med det släktskapet som delade så mycket DNA.</p>
      </div>
      <div class="dna-stat">
        ${dnaChoices('Jämför mängden delat DNA i centimorgan',dnaBands.map(b=>b+' cM'),'band')}
        <div class="dna-plot" aria-live="polite" aria-atomic="true">${dnaBars(0)}</div>
      </div>
      <div class="dna-copy">
        <h3>Kan vi sätta en procentsats på faderskapet?</h3>
        <p>Nej. I den första utredningen står 98 mot 2 procent för olika delar av trädet och 21,4 procent för en av sönerna. Det saknas en beräkning som visar hur de talen skulle gälla just vår familj.</p>
        <p>Vi kan räkna hur ofta ett DNA-spann förekommer bland kända sysslingar. För att vända på frågan behöver vi också veta hur rimlig varje släktväg var från början. En far måste till exempel ha kunnat träffa Astrid. Våra två jämförelser gäller samma amerikanska släkting och nära släktingar på vår sida. Jämförelserna är beroende av varandra och får därför inte räknas som två fristående bevis.</p>
        <details><summary>Så räknade vi</summary>
          <p>Vi lade ihop staplarna för samma intervall i varje släktgrupp och delade med antalet rapporterade par i gruppen. För Karl Evalds släktled blir det (1 020 + 791 + 563 + 400) delat med 5 281. Det ger 52,5 procent i det breda spannet. Raderna har olika nämnare och ska inte summeras.</p>
          <p>Spannet är valt för att täcka våra två träffar. De smalare spannen visar hur resultatet beror på gränserna. På sidan 29 ligger alla värden för halvkusiner i detta spann i en enda stapel, så vi kan inte dela upp den.</p>
          <p>Projektet bygger på inskickade uppgifter. De yttersta värdena har gallrats och för mer avlägsna släktled gäller medelvärdet bara par med mätbar träff. Intervallen är vägledning. Ett avvikande värde utesluter inte ensamt ett släktskap.</p>
          <p>Sex av de sju personerna i de mindre träden gick att känna igen i minst en av systrarnas matchlistor. Deras resultat hör till andra släktled och ingår inte i staplarna.</p>
        </details>
        ${dnaCitation('matches')}
      </div>
    </section>

    <section class="dna-copy">
      <div class="kicker">En kusin i taget</div>
      <h2>När träffen blir för svag</h2>
      <p>En kusin till Bernhard kan passa med träffen i USA. Men om just den mannen var far till Maj-Britt skulle några av de andra träffarna plötsligt bli mycket närmare släkt med oss.</p>
      <details open><summary>Giske · två bröder kan prövas var för sig</summary>
        <p>Anta att Karl Herman var far till Maj-Britt. Då hade hon och hans son Kåre Elias varit halvsyskon. Deras barn skulle vara halvkusiner. Båda jämförelserna med Kåre Elias gren ligger under referensintervallet för halvkusiner.</p>
        <p>Byter vi till brodern Hans Gustav upprepas mönstret i den andra Giske-grenen. Det talar tydligt emot just de här två männen. En tredje helbror skulle ge sysslingar. Det alternativet är svårare att avfärda.</p>
      </details>
      <details><summary>Kvalsvik · en generation gör skillnad</summary>
        <p>Om Severin Johan var Maj-Britts far skulle även träffen genom hans dotter Petra Anni gälla halvkusiner. Båda värdena ligger långt under det vanliga spannet.</p>
        <p>I en annan Kvalsvik-gren skiljer ett helt led mellan familjens anteckning och en tolkning av MyHeritages teori. En sökning gav ett mätvärde hos den ena systern. Att namnet saknades hos den andra kan inte räknas som noll delat DNA.</p>
      </details>
      <p class="dna-note">Vi kan alltså få starka skäl mot vissa kusiner. För att utesluta hela kusinledet skulle vi behöva pröva varje möjlig gren för sig.</p>
      ${dnaCitation('cousins')}
    </section>

    <section class="dna-copy">
      <div class="kicker">Ett senare fynd</div>
      <h2>Betty och Laura hade samma mor</h2>
      <p>Efter den första utredningen dök ännu en DNA-träff upp, den här gången i Betty Rørens gren. Hennes mor Ane Marie var också mor till Laura, vars dopbok nämner Bernt Baardsen. Hade systrarna också samma far?</p>
      ${dnaNotes?`<p class="dna-note">${dnaNotes.betty}</p><p>${dnaNotes.bettyTest}</p>`:''}
      <p>I Bettys båda dopböcker står Andreas Eliassen Røren som far. Samma namn står vid vigseln. Den Bernt som var fadder hette Kristoffersen. Vi har inte hittat belägg för att Ane Marie och Bernt Baardsen fortsatte träffas.</p>
      <p>I vårt träd lade vi in Bernt som ett försök. I det andra släktträdet står Bernt som far till Laura och Andreas som far till Betty. En automatisk teori kan återanvända vår egen hypotes. Den synliga delen av teorin visar halvsyskon men saknar namn på den gemensamma anan.</p>
      <h3>En tredje gren i Skorgen</h3>
      <p>Laura och Betty hade samma mor. Därför väntar vi oss att deras ättlingar delar DNA. Det nya är att vi också hittat en väg genom familjen till Bernts halvsyster Ane Sevrine.</p>
      <p>I MyHeritages kromosomläsare delar vår familj, Bettys gren och den uppgivna grenen från Ane Sevrine två stycken DNA på samma kromosom. Alla i gruppen matchar varandra på samma avsnitt. Det kallas triangulering. När vi lägger till två släktingar från den tredje grenen återstår en stor del av det längre stycket.</p>
      ${dnaNotes?`<details class="dna-private"><summary>Familjens jämförelser i kromosomläsaren</summary>
        <table><thead><tr><th>Grupp</th><th>Krom.</th><th>Delat, cM</th></tr></thead><tbody>
          ${dnaNotes.grupper.map(row=>`<tr>${row.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}
        </tbody></table>
        <p>Samma avsnitt återkommer i flera grupper och ska bara räknas en gång. ${dnaNotes.olost}</p>
      </details>`:''}
      <p class="dna-note">Det stärker spåret till Skorgen. Vi vet ännu inte om DNA:t gick genom Betty. Det kan också ha kommit genom en annan gren eller en äldre gemensam ana. Andreas står kvar som hennes dokumenterade far.</p>
      <details><summary>Hur skiljer vi vägarna åt?</summary>
        <p>En jämförelse med släktingar enbart på fädernet kan visa om träffen kommer från en helt annan familj. På mödernet behöver vi skilja Bettys gren från maken Edmunds. Därefter kan vi jämföra samma avsnitt med släktingar till Andreas och Ane Marie var för sig.</p>
        <p>Vi behöver också styrka de saknade namnen i grenen genom Ane Sevrine. Korta DNA-stycken väger lättare. Flera nära släktingar kan ha ärvt samma stycke och ska inte räknas som oberoende bevis.</p>
      </details>
      ${dnaCitation('betty')}
    </section>

    <section class="dna-finish">
      <div class="dna-copy">
        <div class="kicker">Stockholm · våren 1922</div>
        <h2>Varför vi ändå följer Karl Evald</h2>
        <p>Maj-Britt föddes den 2 december. Om graviditeten var fullgången söker vi ett möte omkring mars. Då var Astrid 22 år och skriven på Döbelnsgatan 35. Berntines son Karl Evald var 18 och hade sitt hem i Solna.</p>
        <p>På Svartsjö står två datum. Han reste hem den 22 juli 1921 och kom tillbaka den 20 juli 1922. Däremellan fanns utrymme för ett möte. Var han befann sig i mars vet vi ännu inte.</p>
        <p>Morbrodern Knut hade också bott i Stockholm. Den 27 mars 1922 annonserade hans firma i Ålesund. Det visar var han hade sin verksamhet, men säger inget säkert om en resa den våren.</p>
        <details><summary>Vad hände med adresspåret och Erik Jansson?</summary>
          <p>Den äldre utredningen placerar Carl Evald Jansson på Rådmansgatan 51 nära Astrid. Den adressen har vi inte kunnat styrka för våren 1922. År 1917 flyttade han till Saltmätaregatan 11. Det gäller dessutom den äldre mannen.</p>
          <p>I barnavårdsakten står Erik Jansson som uppgiven far. Vem som lämnade namnet vet vi inte. Att även Carl Evald hette Jansson räcker inte för att binda ihop männen.</p>
          <button class="cite" data-photo="fadern">${svg('search')}Läs sidan ”Fadern”</button>
        </details>
        ${dnaCitation('spring')}
        <p class="dna-note">Vi ser <a href="#person/karl">Karl Evald Westman</a> som Maj-Britts förmodade far. Släktleden och tidpunkten passar. Ingen känd handling binder honom till Astrid.</p>
        <h3>Westman eller Jansson?</h3>
        <p>Oavsett vem som var Karl Evalds far leder hans mor Berntine till samma norska familj. Därför går vi tillbaka till de fyra svenska träffarna i början. Alla fyra har en ritad väg till Johan Emil Westmans mor <button class="dna-inline" data-notice="engren">Anna Margaretha Erngren</button>. I tre flyttböcker står att hon föddes i Vendel den 28 mars 1835.</p>
        <p>Familjeträdet fortsätter bakåt genom Per Erngren till Brita Wikström. På andra sidan följer alla fyra Britas syster Kristina och hennes dotter Katarina Stina. Först där delar de sig. Fyra namn ger alltså ett enda spår bakåt till systrarna.</p>
        ${dnaNotes?`<p class="dna-note">${dnaNotes.westman}</p>`:''}
        <details><summary>Hur starkt är det svenska spåret?</summary>
          <p>Med Johan Emil som Karl Evalds far blir det sju led från vår sida till Bengt Wikström och Stina Matsdotter. Från den andra sidan är det sex eller sju. Trädets fyra värden ryms inom vad som rapporterats för så avlägsna släktingar.</p>
          <p>Två namn har vi inte säkert kunnat knyta till ett testresultat. Vi behöver också belägga leden från Anna Margaretha till Per och Brita och undersöka om samma släkt finns hos Astrid, Jansson eller på annat håll i familjen.</p>
        </details>
        ${dnaCitation('fathers')}
        <div class="endnote"><a class="quiet" href="#slakttrad">${svg('left')}Till släktträdet</a><button class="quiet" data-top>Upp till början ${svg('up')}</button></div>
      </div>
    </section>
  </article>`;
}
