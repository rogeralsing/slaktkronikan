// Ett kort per avläsning i MyHeritage. Profilnumret gäller bara inom samma import.
function norskaPoster(underlag, kort = []) {
  const namn = text => text.normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
  const cm = text => Number(text.replace(',', '.'));
  const poster = underlag.map(({aliases, ...rad}) => ({
    ...rad, thru: !!rad.thru, theory: rad.theory || '',
    kits: rad.kits || (rad.d ? 'D' : '') + (rad.m ? 'M' : ''),
    country: '', observations: []
  }));

  // Ange enbart kontrollerade namnvarianter som aliases på respektive underlagsrad.
  const register = new Map();
  underlag.forEach((rad, i) => {
    if (rad.service !== 'MyHeritage') return;
    for (const text of [rad.name, ...(rad.aliases || [])]) {
      const nyckel = namn(text);
      if (!register.has(nyckel)) register.set(nyckel, new Set());
      register.get(nyckel).add(poster[i]);
    }
  });

  // Kortets fält är profilnummer, syster, namn, cM, land, antal teorier,
  // uppskattat släktskap, teoristatus och familjens etikett.
  const profiler = new Map();
  for (const observation of kort) {
    const profil = observation[0];
    if (!profiler.has(profil)) profiler.set(profil, new Map());
    profiler.get(profil).set(JSON.stringify(observation), observation);
  }

  // Kontrollera båda riktningarna innan någon akt får nya värden. Två olika
  // profilnummer kan ha samma namn och samma antal cM med en syster.
  const antal = new Map();
  const grupper = [];
  for (const unika of profiler.values()) {
    const obs = [...unika.values()];
    const namnformer = new Set(obs.map(o => namn(o[2])));
    const akter = new Set();
    for (const text of namnformer) {
      for (const rad of register.get(text) || []) akter.add(rad);
    }
    const passar = [...akter].filter(rad => {
      const tidigare = {D:rad.d, M:rad.m};
      const jamforbara = obs.filter(([,kod,,varde]) => tidigare[kod] && varde);
      if (jamforbara.length) return jamforbara.every(([,kod,,varde]) => cm(tidigare[kod]) === cm(varde));
      return !rad.d && !rad.m && obs.some(([,kod]) => rad.kits.includes(kod));
    });
    for (const rad of passar) antal.set(rad, (antal.get(rad) || 0) + 1);
    grupper.push({obs, passar, namntraff: akter.size > 0});
  }

  for (const {obs, passar, namntraff} of grupper) {
    // En gemensam arbetsakt kan uttryckligen beskriva flera separata testprofiler.
    const akt = passar.length===1 && (antal.get(passar[0])===1 || passar[0].multiple) ? passar[0] : null;
    const rad = akt ? (akt.multiple ? {...akt} : akt) : {
      id:'', name:obs[0][2], d:null, m:null, branch:'Okänd gren', linked:false,
      note:namntraff ? 'Namnet finns i underlaget, men profilen kan inte knytas säkert till en akt.' : '',
      source:'NORSKA-DNA.md', thru:false, theory:'', kits:'', service:'MyHeritage'
    };
    if (!akt || akt.multiple) poster.push(rad);
    rad.observations = obs;
    rad.country = [...new Set(obs.map(o => o[4]).filter(Boolean))].join(' / ');
    rad.group = [...new Set(obs.map(o => o[8]).filter(Boolean))].join(' / ');
    if (rad.group && !akt) rad.branch = rad.group==='Olden' ? 'Olden · okänd norsk gren' :
      rad.group==='Norge' ? 'Doris Norge-grupp' : 'Mauds grupp för Sverige och Norge';
    const andraNamn = [...new Set(obs.map(o => o[2]).filter(n => namn(n) !== namn(rad.name)))];
    if (andraNamn.length) rad.note += ' MyHeritage visar även ' + andraNamn.join(' och ') + '.';
    if (akt && !rad.d && !rad.m) rad.note += ' Namn och testperson stämmer. En äldre totalsumma saknas för jämförelse.';
    const teorier = [];
    const kits = new Set(rad.kits);
    for (const [kod, syster] of [['D','Doris'], ['M','Maud']]) {
      const rader = obs.filter(o => o[1] === kod);
      if (!rader.length) continue;
      kits.add(kod);
      const varden = rader.map(o => o[3]).filter(Boolean);
      if (new Set(varden.map(cm)).size > 1) rad.note += ' Korten visar olika cM-värden för ' + syster + '.';
      else rad[kod.toLowerCase()] ||= varden[0] || null;
      for (const o of rader) {
        const [, , , , , antalTeorier, relation, status] = o;
        if (!antalTeorier) continue;
        const text = antalTeorier === 1 ? '1 teori' : antalTeorier + ' teorier';
        teorier.push(syster+' · '+text+' · '+relation+(status ? ' ('+status+' i MyHeritage)' : ''));
      }
    }
    if (teorier.length) rad.theory = teorier.join('\n');
    rad.kits = [...kits].sort().join('');
    rad.note = rad.note.trim();
  }
  return poster.filter(rad => !rad.multiple || rad.observations.length || !antal.has(rad));
}
