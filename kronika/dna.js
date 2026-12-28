// Familjeexemplaret kan visa de namngivna jämförelserna. Webbupplagan saknar den filen.
const dnaNotes = typeof dnaFamilj === 'undefined' ? null : dnaFamilj;
const dnaLink = () => `<a class="quiet dna-link" href="#dna">Följ DNA-spåren ${svg('right')}</a>`;
const dnaVignette = link => `<span class="dna-vignette" aria-hidden="true">
  <img class="dna-coast" src="${water(link==='attlingar'?'hareid':'alesund')}" alt="">
  ${link==='attlingar' ? portrait('bernhard')+portrait('marie') : portrait('bernt')+portrait('regine')}
</span>`;

const dnaSources = {
  start: ['Från Jenny till Ålesund','DnaStart D02 H JennyDop BernhardDop NB1'],
  branches: ['De sju släktträden','DnaGrenar Regine1865 RegineDop KnudDop KarlGiske HansGiske JorgineDop PeterDop Skifte1824 NB7 NB24 FrostadDop SkorgenDop'],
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
    story:'Berntine och Rickard var syskon. Deras barn Karl Evald och Jenny var alltså kusiner. Om Karl var far till Maj-Britt var hon syssling till Jennys barn. På vår sida går DNA-jämförelsen ännu ett led, till Maj-Britts barn.',
    read:'Fyra led till anparet på vår sida, tre på den andra. Samma avstånd skulle uppstå om fadern var son till ett annat helsyskon till Rickard.'
  },
  {
    label:'En av fem morbröder', relation:'Sysslingar', code:'2C',
    mean:229, low:41, high:592, n:4172, counts:[534,943], page:30,
    roots:['bernt','regine'], left:['En bror till Rickard','maj'], right:['bernhard','jenny'],
    story:'Vi prövar en av Karl Evalds fem andra morbröder, en helbror till Rickard. Då skulle Maj-Britt och Jenny vara kusiner. Deras barn blir sysslingar.',
    read:'Tre led på båda sidor. Båda träffarna ryms i spannet för sysslingar. Mängden delat DNA räcker därför inte för att avfärda bröderna.'
  },
  {
    label:'En kusin', relation:'Bryllingar', code:'3C',
    mean:73, low:0, high:234, n:4775, counts:[604+304,149+84], page:34,
    roots:['jorgen','nille'], left:['Ett syskon till Regine','En kusin till Rickard','maj'], right:['regine','bernhard','jenny'],
    story:'Här är Maj-Britts far son till ett helsyskon till Regine. Vi måste gå tillbaka till Regines föräldrar för att förena träden. Maj-Britt och Jenny blir sysslingar och deras barn bryllingar.',
    read:'Fyra led på båda sidor. En kusin på Bernts sida ger samma avstånd. Vardera kusinvägen förklarar bara en sida av familjen, om det saknas andra släktband.'
  }
];

const dnaBranches = {
  bernt: [
    [9,'Laura Konstanse','Bernts sannolika dotter',
      'I Hareid 1892 uppges den gifte fiskaren Bernt Baardsen i Ålesund som far till Ane Maries dotter Laura. Yrke, namn och hemort stämmer. Födelsedatum saknas för fadern. Om det är vår Bernt är Laura och Berntine halvsystrar. Trädet fortsätter genom Lauras dotter Nelly Marie.'],
    [14,'Ane Severine','Bernts halvsyster',
      'Ane Severines dop i Vestnes 1855 och Bernts dop 1858 pekar på samma far, Bård Knutsen Skorgen. Mödrarna var olika. Trädet går vidare genom Anna Emilie Rekdal. Ett senare led saknar namn och behöver beläggas.'],
    [13,'Ingelev Skorgen','Halvsyster till Bernts far',
      'Ingelev och Bård hade samma far, Knud Jacobsen Skorgen. Dopboken kallar hennes mor Birgithe Larsdatter. I skiftet 1824 står båda förnamnen, Ingeborg Bergitte. Där står också änklingen Knud och dottern Ingelev. Vi följer Ingelevs son Jakob till familjen Vike. Här går den gemensamma vägen ända tillbaka till Bernts farfar. Från den här DNA-träffen är det fem led tillbaka till Knud, via Jon, Karolina, Jakob och Ingelev.']
  ],
  regine: [
    [10,'Knut Rasmus','Genom sonen Karl Herman',
      'Regines bror Knut Rasmus var far till Karl Herman Knutsen Giske. Släktträden anger olika söner i nästa led. Kyrkböckerna visar att Karl Herman hade båda sönerna. I presentationen visar rubriken ett DNA-värde medan själva trädet visar två. När vi slår upp namnet i de båda testlistorna ser vi varför. Samma person delar olika mycket DNA med var och en av de två systrarna.'],
    [11,'Knut Rasmus','Genom sonen Hans Gustav',
      'Den här vägen följer Karl Hermans bror Hans Gustav. Här skiljer sig också uppgifterna om nästa led. Båda träden anger samma farfar. Från vardera träffen är det tre led till Knut Rasmus. Genom den grenen är de två träffarna alltså sysslingar. Det är deras fäder som är kusiner.'],
    [12,'Jørgine Marie','Regines syster',
      'När Nille dog 1908 hade hon en dotter i Australien. Det passar systern Jørgine och familjen Stiansen i Adelaide. Ett led mellan far och son återstår att bekräfta. Trädet ger fyra led tillbaka till Jørgen Paulsen och Nille Arnesdatter, lika många som för de två Giske-träffarna. Det ger bryllingar mellan grenarna.'],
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
    ${dnaNotes?.vagTillParet ? `<p class="dna-both"><strong>${dnaNotes.vagTillParet[code]}</strong></p>` : ''}
    <div class="dna-range"><span>Medel <b>${mean} cM</b></span><span>Referensintervall <b>${low}–${high} cM</b></span></div>
    ${dnaNotes?.jamforelse ? `<div class="dna-note dna-next"><strong>${dnaNotes.extraTitel}</strong>
      <p>${dnaNotes.jamforelse[code]}</p></div>` : ''}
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
      ${typeof norskaPage==='function' ? `<a class="dna-branches-link" href="#attlingar/dna">Norska DNA-träffar ${svg('right')}</a>` : ''}
      <p>Rutan för fadern är tom i födelseboken. Ett sekel senare leder en DNA-träff oss till en flicka som döptes i Ålesund året före Maj-Britts födelse.</p>
      <a class="dna-branches-link" href="output/norska-dna/dna-traden.html">Se DNA-träden mötas ${svg('right')}</a>
      ${typeof dnaGrenarPage==='function' ? `<a class="dna-branches-link" href="#dna/grenar">Jämför kandidaternas släktträd ${svg('right')}</a>` : ''}
      <a class="dna-branches-link" href="output/norska-dna/mormor-barbara.html">Mormor och Barbara ${svg('right')}</a>
    </div>

    <section class="dna-start">
      <div class="dna-pair">
        <a href="#person/maj">${portrait('maj')}Maj-Britt<small>Hammar · 1922</small></a>
        <button data-photo="jenny">${portrait('jenny')}Jenny<small>Ålesund · 1921</small></button>
      </div>
      <div>
        <h2>Två familjer, en träff i USA</h2>
        <p>Två nära släktingar i vår familj får träff på samma person i USA. Vi följer hennes släktträd bakåt genom Jenny Regine till Jennys föräldrar, Bernhard Rickard Emil Baardsen och Jensine Theodora Helle.</p>
        <p>I dopboken från 1921 finns också två namn bland faddrarna som ska bli avgörande för sökandet. Det är Jennys farföräldrar, <a href="#person/bernt">Bernt Olaus</a> och <a href="#person/regine">Regine Oline</a>.</p>
        ${dnaNotes?`<p class="dna-note">${dnaNotes.huvud}</p>`:''}
        <p>Vi kallar Jennys far Rickard. Hur vet vi vilken av Jennys föräldrar vi ska följa? I de andra träden känner vi igen släktingar till både Rickards far och hans mor. För Jensines gren har vi ännu inget lika tydligt mönster.</p>
        ${dnaCitation('start')}
      </div>
    </section>

    ${dnaNotes?.ledkontroll ? `<section class="dna-copy dna-private">
      <div class="kicker">Källkontroll</div>
      <h2>Hur många led kan vi följa?</h2>
      <p>En DNA-träff visar hur mycket två personer delar. För att räkna generationerna behöver vi följa varje barn till rätt förälder i båda familjerna. En privat ruta kan dölja en avgörande länk.</p>
      <p>Hos oss når vi Maj-Britt genom båda hennes döttrar. Vem som var hennes far är fortfarande öppet. Därför gäller varje släktavstånd nedan bara om den föreslagna vägen stämmer.</p>
      <details>
        <summary>Vilka länkar i de fem familjerna återstår?</summary>
        ${dnaNotes.ledkontroll.map(([name,detail])=>`<p><strong>${name}.</strong> ${detail}</p>`).join('')}
        <p>Barbaras träffar passar både Karl och Rickards fem bröder. De fyra övriga grenarna påverkar hur vi jämför dem.</p>
      </details>
      <details>
        <summary>När träden skiljer en generation</summary>
        <p>Vi prövade ett led åt båda håll. Om Kristin, Lill, Kjell Arne och Turid alla låg en generation närmare än vi trott fick Karl och en bror till Rickard nästan samma resultat. Det är ett räkneexempel. Vi har inget belägg för fyra sådana fel.</p>
        <p>Vi jämförde samma tre gruppmedel som i avsnittet om båda sidorna, med 30 procents marginal. Varje testpar måste dela minst 8 cM. Siffrorna är inga sannolikheter för faderskap.</p>
        <p>En anteckning kallar Audun barnbarn till Andreas. Vid hans test står Osvald som far, Ole Joakim som farfar och Andreas som farfarsfar. Vi har stöd för de äldre leden. Länken från Audun till Osvald behöver en egen källa.</p>
        <p>MyHeritage föreslår att Lill är brylling till Doris och förälders brylling till Maud. Om systrarna når samma ana genom Maj-Britt måste vägen vara lika lång för båda. Vi jämför därför föräldrarna led för led.</p>
        <p>Ancestry placerar K. K. hos Christine, dotter till Lynne. Lynne och Barbara är systrar. Kristian är alltså två generationer under Barbara om familjens uppgift om hans mor stämmer. Vi räknar K. K. och Kristian som en person och håller tjänsternas värden isär.</p>
        <p>Vi har lagt Rickard åt sidan som möjlig far till Maj-Britt. Den lilla träffen med Kristian väger tungt i beslutet. Rickard finns kvar som Jennys far och Barbaras morfar.</p>
      </details>
    </section>` : ''}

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
        <p>Varje träff är en jämförelse mellan två personer som testat sig. Namnen längre bak hämtar vi ur släktträd, dopböcker och folkräkningar. Öppna en gren för att se var den kan möta familjen.</p>
      </div>
      <div class="dna-sides">${dnaColumn('bernt','Bernts sida')}${dnaColumn('regine','Regines sida')}</div>
      <div class="dna-copy">
        <p>I folkräkningen 1865 bor Regine på Bakken med modern Nille och syskonen Knut Rasmus, Jørgine och Peter. Här möts de fyra träden på Regines sida. Två av dem går genom samma bror.</p>
        <p>Familjens utredning nämner också ett trettiotal träffar via Regines morföräldrar Arne och Massi. Vi har ingen fullständig lista som visar hur många som överlappar. På Bernts mors sida är släktleden fortfarande oklara.</p>
        <p class="dna-note"><strong>Varför just det här paret?</strong> Om båda grupperna kommer från Maj-Britts okände far kan en enda ättling till Bernt och Regine förklara båda. Vi behöver fortfarande skilja arvet från Astrids släkt från arvet på fädernet. Flera förbindelser mellan familjerna är också möjliga.</p>
        ${dnaCitation('branches')}
      </div>
      ${dnaNotes?.badaSidor ? `<div class="dna-copy dna-private">
        <h3>Vilka män förklarar båda sidorna?</h3>
        <p>Barbara är barnbarn till Rickard, son till både Bernt och Regine. Vi skulle kunna dela DNA med henne genom bara en av dem. Det är släktingarna utanför parets egna barn som gör skillnad.</p>
        <table aria-label="Släktvägar till Bernts och Regines familjer" class="dna-coverage">
          <thead><tr><th scope="col">Tänkt far</th><th scope="col">Bernts sida</th><th scope="col">Regines sida</th></tr></thead>
          <tbody>${dnaNotes.badaSidor.map(([kandidat,bernt,regine])=>`<tr><th scope="row">${kandidat}</th>${[bernt,regine].map(v=>`<td class="${v?'known-path':'open-path'}">${v||'Ej visad'}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
        <p>Tabellen visar den person som förbinder en man med respektive familj. Om Maj-Britts far förde vidare båda sidornas DNA behöver en kusin ytterligare en släktväg. Någon sådan har vi ännu inte kunnat belägga.</p>
        <h3>Vem passar med båda gruppernas DNA?</h3>
        <p>Om alla fem släktvägarna stämmer får vi oftare liknande medelvärden med en av Rickards fem bröder som far. Karl Evald hade den tydligaste anknytningen till Stockholm. Vi vet ännu inte vem som träffade Astrid.</p>
        <details><summary>Fem släktingar i samma beräkning</summary>
          <p>Vi jämförde Doris och Maud med Barbara, med Kristin och Lill på Bernts sida och med Kjell Arne och Turid på Regines. Vi tog medelvärdet för varje grupp. Det blev 155, 60,75 och 69,125 cM.</p>
          <p>För varje väg simulerade vi 20 000 familjer. Vi visar de två återstående modellerna för Karl och hans morbröder. Vi räknar bara familjer där alla tio testparen nådde minst 8 cM. Sista kolumnen räknar familjer där alla tre medelvärdena låg inom 30 procent från våra.</p>
          <table aria-label="Tre släktvägar i simulerade familjer">
            <thead><tr><th scope="col">Tänkt far</th><th scope="col">Alla par syns</th><th scope="col">Inom 30 %</th></tr></thead>
            <tbody>
              <tr><th scope="row">Karl Evald</th><td>1 264</td><td>15</td></tr>
              <tr><th scope="row">En av Rickards bröder</th><td>6 626</td><td>736</td></tr>
            </tbody>
          </table>
          <p><strong>Urvalet kan ändra bilden.</strong> Om minst en syster måste nå 40 cM med varje profil återstår 5 av 41 för Karl och 332 av 1 449 för en annan bror. Vi vet inte hur många svagare träffar som aldrig skrevs in. Siffrorna beskriver simuleringen och ger ingen sannolikhet för faderskap.</p>
          <p>Vi räknade sträckor från 6 cM. När Kristin utgår är mönstret detsamma. Uppgifterna om föräldrarna i de andra träden behöver fortfarande bekräftas.</p>
        </details>
        <details><summary>Vad ser vi när Bjørg lämnas utanför?</summary>
          <p><strong>Bernts sida.</strong> På kromosom 3 delar Doris samma 24,4 cM med Kristin och Lill som Maud delar med dem. Kristin går enligt trädet genom Laura, sannolikt dotter till Bernt. Lill går genom hans halvsyster Ane. Båda vägarna leder till Bernts far Bård om träden stämmer.</p>
          <p><strong>Regines sida.</strong> För Kjell Arne och Line pekar träden mot hennes bror Knut Rasmus. För Turid föreslås brodern Peter och för Audun brodern Andreas. De sista leden kommer delvis från testpersonernas träd.</p>
          <p><strong>Giske och Uggedal.</strong> Doris, Asbjørg och Bjørn Peter delar samma 37,6 cM på kromosom 15. Med Bjørn Peters son Erik återstår 36,9 cM. Om de yngre släktleden stämmer möts familjerna hos Regines morföräldrar Arne och Massi. Det är en enda sträcka att följa.</p>
          <p><strong>En sträcka går på tvären.</strong> Doris, Silje Schild och Turid delar 8,4 cM på kromosom 4. Silje och Turid har placerats på var sin sida. De kan också ha andra gemensamma anor. Den korta sträckan räcker inte för att säga vilka.</p>
          <p>Vi behöver fortfarande skilja Maj-Britts fars DNA från Astrids. Barn till Bernt och Regine kan ärva olika sträckor från vardera föräldern. Alla behöver därför inte dela samma segment.</p>
        </details>
        <details><summary>Karl Evald och fem morbröder våren 1922</summary>
          <p>Berntines dop 1877 namnger både Bernt och Regine. Hennes son Karl Evald var 18 år våren 1922. Han hade en hemadress i Solna. Vem som var Karls egen far ändrar inte hans väg genom Berntine.</p>
          <p>De fem bröder vi följer är Peter Knud Andreas, Johan Nikolai, Knut, Peder Johan och Karl Severin. De står alla på samma släktavstånd till Barbara.</p>
          <p>Knut hade tidigare bott i Stockholm. Hans firma annonserade i Ålesund i mars 1922. Ingen av de sex har kunnat knytas till Astrid den våren.</p>
        </details>
      </div>` : ''}
    </section>

    ${dnaNotes?.kusiner46 ? `<section class="dna-copy">
      <div class="kicker">Mormors far · Det norska trädet</div>
      <h2>Sex möjliga vägar till två bröder</h2>
      <p>Regines mor Nille växte upp på Molnes. Hennes bröder Elias och Knud återkommer bakom sex av de elva namnen märkta DNA i vårt norska träd. Arne och Massi är föräldrar till Nille och hennes bröder. De ligger två generationer ovanför Regine. Hos flera av de sex saknas källor för de yngre leden.</p>
      <p>I den generationen möts flera tänkbara vägar. För att skilja två män åt behöver vi veta vilka träffar som skulle bli nära släkt med oss om just den ene var far.</p>
      ${['Elva namn märkta DNA','Åtta jämförelser i samma familjer'].map((title,i)=>`<details class="dna-private"><summary>${title}</summary>
        <p>Delat DNA i cM hos MyHeritage om inget annat anges. Ett streck betyder att en säker uppgift saknas. Varje släktväg behöver prövas för sig.</p>
        <table aria-label="${title} i centimorgan">
          <thead><tr><th scope="col">Träff och spår</th><th scope="col">Doris</th><th scope="col">Maud</th></tr></thead>
          <tbody>${dnaNotes.kusiner46.slice(i ? 11 : 0,i ? undefined : 11).map(([name,branch,d,m])=>`<tr><th scope="row">${name}<br><small>${branch}</small></th><td>${d ?? '–'}</td><td>${m ?? '–'}</td></tr>`).join('')}</tbody>
        </table>
        ${i ? '<p>Peder och Jan Ove delar 3 535,4 cM. Fadern står också i sonens antavla. Sonens högre värde mot Maud kan ha flera förklaringar. Vi behöver se var på kromosomerna sträckorna ligger.</p>' : '<p>Nio namn saknade längd i trädet. Värdena kommer från testernas träfflistor. K. K. på Ancestry delar 13 cM med Doris. Han är sannolikt samma Kristian. Vi räknar honom en gång. Kopplingen mellan Katrin och Kathrin är öppen.</p>'}
      </details>`).join('')}
      <details class="dna-private"><summary>Hur nära står Peder de båda systrarna?</summary>
        <p>Doris delar 50,0 cM med Peder och Maud 44,9. Fyra led till Arne och Massi har starkt källstöd för Peder. Med Karl Evald har systrarna sex. Med en bror till Berntine eller en son till Regines bror blir det fem.</p>
        <p>Vi simulerade 20 000 familjer per väg. I tabellen räknar vi bara familjer där Peder och vardera systern delade minst 8 cM. Hur ofta nådde båda systrarna de nivåer vi ser?</p>
        <table aria-label="Båda systrarnas träffar med Peder">
          <thead><tr><th scope="col">Antagen far</th><th scope="col">Familjer</th><th scope="col">Andel</th></tr></thead>
          <tbody><tr><th scope="row">Karl Evald</th><td>192 av 6 550</td><td>2,9 %</td></tr>
          <tr><th scope="row">Berntines bror</th><td>1 283 av 11 771</td><td>10,9 %</td></tr>
          <tr><th scope="row">Son till Regines bror</th><td>1 412 av 11 584</td><td>12,2 %</td></tr></tbody>
        </table>
        <p>Peders två värden är lättare att förklara med fem led än med sex. De skiljer dåligt mellan brodern och kusinen. Bara brodern förklarar samtidigt träffarna på Bernts sida via den kända släkten. Vi har räknat med en enda släktväg och segment från 6 cM. Vi valde Peder bland redan kända träffar. Andelarna anger hur ofta vi fick så höga värden i modellen. De ger ingen sannolikhet för faderskap.</p>
      </details>
      <details><summary>Två vägar genom samma familj</summary>
        <p>Anna Nora var mor till Peder. Hennes föräldrar Peter Johan och Martha var av allt att döma kusiner. Deras mödrar var systrar. Peder har därför två vägar tillbaka till samma par på Giskeødegård. Bara Martha leder här till Nilles bror Elias.</p>
        <p>Hos Maud delar May Linn, Karete, Turid och Vibeke samma 18,8 cM på kromosom 4. Fyra namn kan alltså berätta om en enda ärvd sträcka.</p>
      </details>
      <details class="dna-private"><summary>Hur mycket Norge visar testerna?</summary>
        <table aria-label="Andel Norge i två ursprungsrapporter">
          <thead><tr><th scope="col">Tjänst</th><th scope="col">Doris</th><th scope="col">Maud</th></tr></thead>
          <tbody><tr><th scope="row">Ancestry</th><td>11 %</td><td>20 %</td></tr><tr><th scope="row">MyHeritage</th><td>21,7 %</td><td>24,2 %</td></tr></tbody>
        </table>
        <p>Ancestry fördelar Doris elva procentenheter med åtta på moderns sida och tre på faderns. Mauds tjugo ligger alla på moderns sida. MyHeritage anger även Møre og Romsdal som genetisk grupp för Maud.</p>
        <p>En morfar bidrar i genomsnitt med 25 procent av arvet. Hans mor bidrar med 12,5 procent. Företagen jämför DNA från hela släkten med olika referensgrupper. Svenska och norska grupper överlappar. Vi kan därför inte välja mellan Karl Evald och en norsk morfar utifrån procenten.</p>
      </details>
    </section>` : ''}

    ${dnaNotes?.perAna ? `<section class="dna-copy">
      <div class="kicker">Ancestry · Per ana</div>
      <h2>Tre namn återkommer på tre håll</h2>
      <p>${dnaNotes.antal}</p>
      <p>Förklaringen finns hos Regines syster Jørgine. Hennes far Jørgen kom från Tronstad och hans far från Langeland. Hennes mor Nille var barnbarn till Knut på Volsdal. Ancestry kan därför visa samma ättling under samtliga tre män.</p>
      <details class="dna-private"><summary>Jämför ${dnaNotes.systrar.join(" och ")} i cM</summary>
        <table aria-label="Föreslagna norska grenar i Ancestry, delat DNA i centimorgan">
          <thead><tr><th scope="col">Träff och gren</th>${dnaNotes.systrar.map(n=>`<th scope="col">${n}</th>`).join("")}</tr></thead>
          <tbody>${dnaNotes.perAna.map(([name,branch,d,m])=>`<tr><th scope="row">${name}<br><small>${name==="Ragnhild Hellebostad"?"Via Paul ifrågasatt":name==="K. K."?"Troligen Kristian · via Rickard":"Förslag via "+branch}</small></th><td>${d ?? '–'}</td><td>${m ?? '–'}</td></tr>`).join('')}</tbody>
          <tfoot><tr><th scope="row">Antal träffar</th><td>${dnaNotes.perAna.filter(r=>r[2]!=null).length}</td><td>${dnaNotes.perAna.filter(r=>r[3]!=null).length}</td></tr></tfoot>
        </table>
        <p>Streck betyder att vi inte såg namnet i de norska diagrammen för den systern. Länkarna för R. F. går till samma DNA-profil trots olika könsmarkörer. Ancestry förkortar andrea_haahjem till andrea_haa.</p>
        <p>Ragnhilds 14 cM är en träff hos Maud. Vägen till Paul är osäker. Två olika Magnus var gifta med var sin Brit, och i de norska böckerna går familjerna att skilja åt.</p>
        <p>${dnaNotes.jennyUSA}</p>
      </details>
      <details><summary>Två systrar på Molnes</summary>
        <p>Massi och Dorthe växte upp på Volsdal. När Dorthe döpte sin son Severin 1840 står Massi bland faddrarna. Sex år tidigare stod Dorthe som fadder till en av Massis döttrar.</p>
        <p>${dnaNotes.dorthe}</p>
      </details>
      <details><summary>Tre bröder på Langeland</summary>
        <p>I ett av diagrammen ser Lars och Jacob ut som halvbröder till Paul. Dopböckerna och föräldrarnas skifte 1802 pekar på att alla tre var söner till Magnus Larssen och Marthe Jacobsdatter. När Paul gifter sig med Anne 1813 står både Langeland och Tronstad i samma notis.</p>
      </details>
      <p class="dna-note">Släktvägarna föreslås utifrån träden. Karl Evald står redan som morfar där. De äldre norska grenarna kan också passa andra män i släkten.</p>
    </section>` : ''}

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
        ${dnaNotes?.jamforelse ? `<details class="dna-private"><summary>${dnaNotes.extraFraga}</summary>
          <p>${dnaNotes.extraVag}</p><p>${dnaNotes.extraVikt}</p>
          <p><a href="https://thegeneticgenealogist.com/wp-content/uploads/2020/03/Shared-cM-Project-Version-4.pdf#page=33">Shared cM Project, s. 33, 34 och 36</a></p>
        </details>` : ''}
        <details><summary>Två mer avlägsna möjligheter</summary>
          <p>En halvkusin till Rickard som far skulle ge halvbryllingar mellan de testade. Referensintervallet är 0–${limits.half3C} cM. Det högre av våra värden ligger utanför.</p>
          <p>En son till en helkusin till Rickard skulle ge bryllingar med en generations förskjutning. Båda värdena ryms högt i intervallet 0–${limits.threeC1R} cM. Även här behöver man förklara hur båda sidor av familjen kommer in i trädet.</p>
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
          <p>Spannet är valt för att täcka våra två träffar. De smalare spannen visar hur resultatet beror på gränserna. Här jämför vi de tre vägar som vi fortfarande följer.</p>
          <p>Projektet bygger på inskickade uppgifter. De yttersta värdena har gallrats och för mer avlägsna släktled gäller medelvärdet bara par med mätbar träff. Intervallen är vägledning. Ett avvikande värde utesluter inte ensamt ett släktskap.</p>
          <p>Sex av de sju personerna i de mindre träden gick att känna igen i minst en av systrarnas matchlistor på MyHeritage. Deras resultat hör till andra släktled och ingår inte i staplarna.</p>
        </details>
        ${dnaCitation('matches')}
      </div>
    </section>

    <section class="dna-copy">
      <div class="kicker">En kusin i taget</div>
      <h2>När träffen blir för svag</h2>
      <p>En kusin till Rickard kan passa med träffen i USA. Men om just den mannen var far till Maj-Britt skulle några av de andra träffarna plötsligt bli mycket närmare släkt med oss.</p>
      ${dnaNotes?.kusiner46 ? `<details class="dna-private"><summary>Vilka träffar prövar vilken kusin?</summary>
        <p>Vänster kolumn visar vem som skulle bli nära släkt med oss och varför. Talen är uppmätt DNA i cM. Streck betyder att värdet är okänt.</p>
        <table aria-label="Test av kusinerna till Baardsen-syskonen">
          <thead><tr><th scope="col">Träff och släktväg</th><th scope="col">Doris</th><th scope="col">Maud</th></tr></thead>
          <tbody>${dnaNotes.provadeGrenar.map(([who,branch,d,m])=>`<tr><th scope="row">${who}<br><small>${branch}</small></th><td>${d ?? '–'}</td><td>${m ?? '–'}</td></tr>`).join('')}</tbody>
        </table>
        <p>För Giske prövar vi även en tredje bror, Johan Peder. Lill och Silje går genom var sin syster till Anders och Hans Rekdal. Audun prövar Ole Joakim direkt och bröderna Gjert och Johan Olav på större avstånd.</p>
        <p>Familjen i Vanylven hade två pojkar som hette Osvald. Den förste dog åtta dagar gammal i juni 1922. Auduns far föddes två år senare. Ingen av de granskade källorna placerar bröderna hos Astrid i Stockholm våren 1922.</p>
      </details>` : ''}
      <details open><summary>Giske · två bröder kan prövas var för sig</summary>
        <p>Anta att Karl Herman var far till Maj-Britt. Då skulle hans barnbarn i den grenen vara halvkusin till Maj-Britts döttrar. Båda jämförelserna ligger under referensintervallet för halvkusiner.</p>
        <p>Byter vi till brodern Hans Gustav upprepas mönstret i den andra Giske-grenen. Det talar tydligt emot just de här två männen. En tredje helbror skulle ge sysslingar i båda grenarna. Då kan vi pröva dem tillsammans.</p>
      </details>
      ${dnaNotes?.kusiner46 ? `<details class="dna-private"><summary>Johan Peder och bröderna på Rekdal</summary>
        <p>Om den tredje brodern Johan Peder var far skulle Maj-Britts döttrar vara sysslingar med både Kjell Arne och Line. Mot Kjell Arne delar systrarna i snitt 82,5 cM. Mot Line delar de 38,1.</p>
        <p>Vi simulerade 10 000 familjer med de här släktleden och räknade sträckor från 6 cM. I en enda familj blev båda medelvärdena så låga eller lägre. Byter vi ut Line mot Asbjørg, med 37,6 cM hos Doris, får vi samma utfall. Prövningarna delar Kjell Arne och får därför inte räknas ihop.</p>
        <p>På Rekdal finns två andra tänkbara kusiner, Anders och Hans. Om någon av dem var far skulle deras systrars grenar ge närmare släkt än vi väntat oss. I två körningar med 10 000 familjer vardera blev träffarna med Lill och Silje aldrig så små samtidigt.</p>
        <p>För Audun och Maud gav 15 av 10 000 familjer högst 108,4 cM om Ole Joakim var far. Om hans bror Gjert eller Johan Olav var far blev det 1 094 av 10 000. För Doris saknas en säker mätning.</p>
        <p>Talen visar hur ovanliga låga värden är i varje antaget släktträd. De säger inte hur stor chans någon hade att vara far. Ett felaktigt släktled kan ändra hela jämförelsen.</p>
      </details>` : ''}
      <details><summary>Kvalsvik · en generation gör skillnad</summary>
        <p>Om Severin Johan var Maj-Britts far skulle även träffen genom hans dotter Petra Anni gälla halvkusiner. Båda värdena ligger långt under det vanliga spannet.</p>
        <p>I Andreas gren står det barnbarn i en gammal anteckning. Antavlan vid DNA-testet visar barnbarnsbarn. Med det extra ledet talar träffen emot just Ole Joakim som far. Om hans bror Gjert var fadern skulle släktskapet i stället vara sysslingar. Där ryms det uppmätta värdet. Gjert och Johan Olav har ändå bara en känd väg till Regines sida. Deras mor Anna Karoline har ingen påvisad nära koppling till Bernts föräldrar.</p>
      </details>
      ${dnaNotes ? `<details><summary>Stiansen · en kusin på Jørgines sida</summary>
        <p>${dnaNotes.winnie}</p>
        <p>${dnaNotes.broder}</p>
      </details>` : ''}
      <p class="dna-note">Det finns två skäl att granska en kusin närmare. Dels kan träffarna i hans egen familj vara ovanligt låga. Dels återstår att visa hur han skulle kunna förklara den andra sidans träffar.</p>
      ${dnaCitation('cousins')}
    </section>

    <section class="dna-copy">
      <div class="kicker">Ett senare fynd</div>
      <h2>Betty och Laura hade samma mor</h2>
      <p>Efter den första utredningen dök ännu en DNA-träff upp, den här gången i Betty Rørens gren. Hennes mor Ane Marie var också mor till Laura, vars dopbok nämner Bernt Baardsen. Hade systrarna också samma far?</p>
      ${dnaNotes?`<p class="dna-note">${dnaNotes.betty}</p><p>${dnaNotes.bettyTest}</p>`:''}
      <p>I Bettys båda dopböcker står Andreas Eliassen Røren som far. Samma namn står vid hennes konfirmation och vigsel. Den Bernt som var fadder hette Kristoffersen. Vi har inte hittat belägg för att Ane Marie och Bernt Baardsen fortsatte träffas.</p>
      <p>I vårt träd lade vi in Bernt som ett försök. I det andra släktträdet står Bernt som far till Laura och Andreas som far till Betty. En automatisk teori kan återanvända vår egen hypotes. Den synliga delen av teorin visar halvsyskon men saknar namn på den gemensamma anan.</p>
      <h3>En tredje gren i Skorgen</h3>
      <p>Laura och Betty hade samma mor. Därför väntar vi oss att deras ättlingar delar DNA. Det nya är att vi också hittat en väg genom familjen till Bernts halvsyster Ane Sevrine.</p>
      <p>I MyHeritages kromosomläsare delar vår familj, Bettys gren och den uppgivna grenen från Ane Sevrine två stycken DNA på samma kromosom. Alla i gruppen matchar varandra på samma avsnitt. Det kallas triangulering. När vi lägger till två släktingar från den tredje grenen återstår en stor del av det längre stycket.</p>
      ${dnaNotes?.bjorgSpar?.map(([title, text]) => `<details class="dna-private"><summary>${title}</summary><p>${text}</p></details>`).join('') || ''}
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
