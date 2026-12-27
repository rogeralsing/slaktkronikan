// Samma fjädrar vid packning och i webbläsaren. Koordinaterna i filen ger en
// läsbar första bild även på en telefon eller om läsaren föredrar mindre rörelse.
function grafFysik(nodes, links) {
  const local = nodes.length < 60;
  const springs = links.map(edge => {
    const a = edge.from, b = edge.to;
    const dna = edge.type==='dna', weak = edge.type==='akt' || edge.type==='kontakt';
    const degree = Math.max(a.degree,b.degree);
    const length = (dna ? 55 + Math.sqrt(degree)*14 : weak ? 97 : edge.type==='gift' ? 39 : 56);
    const strength = (weak || dna ? .008 : .11) / Math.sqrt(degree);
    return {a,b,length,strength};
  });
  const span = local ? 380 : 215;
  function step(distance=1, power=1) {
    // Mjuk repulsion och ett minimiavstånd. Kapa kraften gradvis vid räckviddens gräns.
    for (let i=0;i<nodes.length;i++) {
      const a=nodes[i];
      for (let j=i+1;j<nodes.length;j++) {
        const b=nodes[j], dx=a.x-b.x;
        if (dx>span || dx< -span) continue;
        const dy=a.y-b.y, d2=dx*dx+dy*dy;
        if (d2>=span*span) continue;
        const d=Math.sqrt(d2) || .01;
        const min=(local ? 65 : 28) + a.size + b.size;
        const force=(22*distance*(1/d-1/span)+Math.max(0,min-d)*.27)/d;
        a.vx+=dx*force; a.vy+=dy*force;
        b.vx-=dx*force; b.vy-=dy*force;
      }
    }
    for (const {a,b,length,strength} of springs) {
      const dx=a.x-b.x, dy=a.y-b.y;
      const force=strength*(1-length*distance/Math.max(.01,Math.hypot(dx,dy)));
      a.vx-=dx*force; a.vy-=dy*force;
      b.vx+=dx*force; b.vy+=dy*force;
    }
    for (const n of nodes) {
      if (n.fixed) { n.vx=n.vy=0; continue; }
      const drag=.77 / (1 + Math.max(0,n.degree-12)*.009);
      n.vx=(n.vx-n.x*.00032)*drag;
      n.vy=(n.vy-n.y*.00144)*drag;
      const scale=power*Math.min(1,18/Math.max(.01,Math.abs(n.vx),Math.abs(n.vy)));
      n.x+=n.vx*scale;
      n.y+=n.vy*scale;
    }
  }
  return step;
}

if (typeof module!=='undefined') module.exports=grafFysik;
