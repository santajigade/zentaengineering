// Video spec for /mining-engineering/mining-explosives-types/. Facts from the article only.
// Left: bottom primed blasthole in a bench: stemming on top, column charge, primer (cast booster with detonator) at the bottom.
// The shock tube signal runs down to the detonator, then the detonation front runs up the column to the stemming.
// Right: VOD ranges from the article table (ANFO 2500 to 4500, emulsion 4500 to 6000, cast booster above 7000 m/s).
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const hx=440, hw=64; // hole left edge and width
let rock='';
[[60,250,200,330],[120,470,300,560],[40,620,190,700],[560,300,600,420],[570,560,600,640]].forEach(([a,b,c,d])=>rock+=`<path d="M${a} ${b} L${c} ${d}" stroke="${LB}" stroke-width="2.5" opacity=".45"/>`);
let stem='';
for(let i=0;i<14;i++){const x=hx+10+(i%3)*20+(i%2)*4,y=148+Math.floor(i/3)*24;stem+=`<circle cx="${x}" cy="${y}" r="${7+(i%3)}" fill="#9fb3c8" stroke="${NV}" stroke-width="2"/>`;}
let prill='';
for(let y=272;y<590;y+=22)for(let k=0;k<3;k++)prill+=`<circle cx="${hx+14+k*18+((y/22)%2)*6}" cy="${y}" r="4" fill="#fff" opacity=".55"/>`;
const vy=v=>680-v*0.06; // VOD scale
const bar=(x,lo,hi,name,col,open,ny=712)=>`<rect x="${x}" y="${vy(hi)}" width="62" height="${vy(lo)-vy(hi)}" rx="8" fill="${col}" stroke="${LB}" stroke-width="3"/>`+
 (open?`<path d="M${x+31} ${vy(hi)+4} V${vy(hi)-34}" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/>`:'')+t(x+31,ny,name,24);
BLUE['mining-explosives-types'] = {
 pill:'MINING', title:'How <em>Mining Explosives</em> Work',
 svg:`<style>.detf{animation:detf 2.4s linear infinite}@keyframes detf{0%{transform:translateY(0);opacity:0}8%{opacity:1}90%{opacity:1}100%{transform:translateY(-330px);opacity:0}}</style>
 <defs><clipPath id="mxcol"><rect x="${hx}" y="252" width="${hw}" height="352"/></clipPath></defs>
 <g class="part" id="bench"><path d="M30 130 H615 V730 H30 Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>${rock}${t(150,110,'Bench top',24)}
  <rect x="${hx}" y="130" width="${hw}" height="584" fill="#071a30" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="stem">${stem}<path d="M${hx} 250 H${hx+hw}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="col"><rect x="${hx+2}" y="252" width="${hw-4}" height="352" fill="${TL}"/>${prill}
  <g clip-path="url(#mxcol)"><rect class="detf" x="${hx+2}" y="586" width="${hw-4}" height="18" fill="#F5B800"/></g></g>
 <g class="part" id="primer"><rect x="${hx+6}" y="610" width="${hw-12}" height="86" rx="8" fill="#fff" stroke="${LB}" stroke-width="3"/>
  <rect x="${hx+24}" y="634" width="16" height="40" rx="4" fill="#e0661c" class="pulse"/></g>
 <g class="part" id="tube"><rect x="560" y="96" width="50" height="26" rx="5" fill="${TL}" stroke="${LB}" stroke-width="3"/>
  <path d="M560 109 H${hx+32} V636" fill="none" stroke="#e0661c" stroke-width="6"/>
  <path class="flow" d="M560 109 H${hx+32} V636" fill="none" stroke="#fff" stroke-width="3" style="--p:.7s"/></g>
 <g class="part" id="front"><path class="flow" d="M400 590 V280" fill="none" stroke="#F5B800" stroke-width="6" marker-end="url(#ah)" style="--p:.8s"/></g>
 <g class="part" id="vod"><rect x="640" y="130" width="335" height="600" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>${t(807,176,'VOD, m/s',28,'middle','#F5B800')}
  ${[2000,4000,6000].map(v=>`<path d="M720 ${vy(v)} H960" stroke="${LB}" stroke-width="2" opacity=".4" stroke-dasharray="6 6"/>`+t(712,vy(v)+8,v,24,'end',LB)).join('')}
  ${bar(720,2500,4500,'ANFO',TL)}${bar(795,4500,6000,'Emul.','#fff',0,676)}${bar(870,7000,7600,'Booster','#F5B800',1)}</g>`,
 labels:[[50,205,'Stemming',448,190,'start'],[50,420,'Column charge',444,420,'start'],[50,660,'Primer',446,652,'start'],[620,70,'Shock tube',585,96,'end']],
 steps:[['A <b>primer</b>, a cast booster with a detonator, sits at the bottom. The <b>shock tube</b> carries the signal down.',['primer','tube']],
        ['The booster, above 7000 m/s, starts the <b>ANFO or emulsion</b> column. Detonation runs up to the <b>stemming</b>.',['col','front','stem']],
        ['<b>Emulsion</b> runs at 4500 to 6000 m/s with excellent water resistance. <b>ANFO</b> has none: dry holes only.',['vod']]],
 fact:['P<sub>D</sub> ≈ ρ<sub>e</sub> D² ÷ 4','ANFO at 820 kg/m³ and 3500 m/s gives about 2.5 GPa; emulsion at 1150 kg/m³ and 5000 m/s about 7.2 GPa.'],
 end:'ANFO, emulsions, watergels, heavy ANFO, initiation systems, fume class and a charge mass and powder factor example.',
 caption:'ANFO, emulsion and boosters: how a bottom primed blasthole fires and how VOD and water resistance pick the product.',
 tags:['#MiningEngineering','#Blasting','#Explosives','#DrillingAndBlasting','#ZentaEngineering']};
})();
