// Läs bara personnamn, levnadsår och familjeband ur den lokala exporten.
function lasGedcom(text) {
  const personer = new Map(), grupper = new Map();
  const fel = 'Filen behöver vara en GEDCOM-export i UTF-8 med personer och familjer.';
  let post, fält, familj, header = false;
  for (const rad of text.trim().split(/\r\n?|\n/)) {
    const träff = rad.match(/^(\d+)\s+(?:(@\S+@)\s+)?(\w+)(?:\s+(.*))?$/);
    if (!träff) continue;
    const [, nivå, ref, tagg, värde = ''] = träff;
    if (nivå === '0') {
      if (tagg === 'HEAD') header = true;
      post = null;
      if (!ref) continue;
      if (tagg === 'INDI') {
        if (personer.has(ref)) throw new Error(fel);
        post = {id: 'g' + (personer.size + 1), band: new Map()};
        personer.set(ref, post);
      }
      if (tagg === 'FAM') {
        if (grupper.has(ref)) throw new Error(fel);
        post = {barn: new Set()};
        grupper.set(ref, post);
      }
      continue;
    }
    if (!post) continue;
    if (nivå === '1') {
      fält = tagg;
      familj = null;
      if (post.barn) {
        if (tagg === 'CHIL') post.barn.add(värde);
        if (tagg === 'HUSB' || tagg === 'WIFE') post[tagg] = värde;
      } else {
        if (tagg === 'NAME' && !post.namn) post.namn = värde;
        if (tagg === 'FAMC') {
          familj = värde;
          if (!post.band.has(familj)) post.band.set(familj, '');
        }
      }
    }
    if (nivå === '2' && post.id) {
      if (fält === 'NAME' && (tagg === 'GIVN' || tagg === 'SURN')) post[tagg] ??= värde;
      if (tagg === 'DATE' && (fält === 'BIRT' || fält === 'DEAT')) {
        post[fält] = värde.match(/\b\d{3,4}\b/)?.[0];
      }
      if (fält === 'FAMC' && tagg === 'PEDI' && !post.band.get(familj)) {
        post.band.set(familj, värde.toLowerCase());
      }
      if (fält === 'ADOP' && tagg === 'FAMC') {
        familj = värde;
        post.band.set(familj, 'adopted');
      }
    }
    if (nivå === '3' && fält === 'ADOP' && familj && tagg === 'ADOP') {
      post.band.set(familj, värde === 'HUSB' || värde === 'WIFE' ? värde : 'adopted');
    }
  }
  if (!header || !personer.size) throw new Error(fel);

  const extra = {}, familjer = [];
  for (const [ref, person] of personer) {
    const namn = (person.namn || [person.GIVN, person.SURN].join(' '))
      .replaceAll('/', ' ').replace(/\s+/g, ' ').trim();
    const år = person.BIRT || person.DEAT ? `${person.BIRT || ''}–${person.DEAT || ''}` : '';
    extra[person.id] = [namn || 'Okänt namn', år];
    // FAMC kan ange bandet även när motsvarande CHIL saknas.
    for (const grupp of person.band.keys()) grupper.get(grupp)?.barn.add(ref);
  }
  for (const [ref, grupp] of grupper) {
    const far = personer.get(grupp.HUSB)?.id, mor = personer.get(grupp.WIFE)?.id;
    if (!far && !mor) continue;
    const barn = [];
    for (const barnRef of grupp.barn) {
      const person = personer.get(barnRef);
      if (!person || person.id === far || person.id === mor) continue;
      const band = person.band.get(ref);
      if (band === 'HUSB' || band === 'WIFE') {
        const adoptiv = band === 'HUSB' ? far : mor;
        const notis = adoptiv ? 'Adopterad av ' + extra[adoptiv][0] : 'Adoption enligt GEDCOM';
        barn.push([person.id, 'adopterad', notis]);
      } else if (band === 'adopted') {
        barn.push([person.id, 'adopterad']);
      } else if (band && band !== 'birth') {
        barn.push([person.id, 'osäker', band === 'foster' ? 'Fosterbarn' : 'Släktskap enligt GEDCOM']);
      } else {
        barn.push([person.id]);
      }
    }
    if (barn.length) familjer.push([far || mor, far ? mor || null : null, barn]);
  }
  if (!familjer.length) throw new Error(fel);
  return {familjer, extra};
}
