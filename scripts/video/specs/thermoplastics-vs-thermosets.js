// Video spec for /materials-engineering/thermoplastics-vs-thermosets/. Facts from the article only.
// Left: separate thermoplastic chains that slide past each other (heat softens them). Right: chains locked by
// cross-links. Bottom: continuous use temperature limits, with the 130 °C switch housing line from the example.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const chain=(x0,x1,y,ph=0)=>{let d=`M${x0} ${y}`;for(let x=x0+30;x<=x1;x+=30)d+=` Q${x-15} ${y+((x/30+ph)%2?-18:18)} ${x} ${y}`;return d;};
const X=T=>300+T*2.5;
const bar=(y,name,lo,hi,more)=>`${t(286,y+30,name,26,'end')}<rect x="${X(0)}" y="${y}" width="${X(lo)-X(0)}" height="40" fill="${NV}" stroke="${LB}" stroke-width="3"/><rect x="${X(lo)}" y="${y}" width="${X(hi)-X(lo)}" height="40" fill="${TL}" stroke="${LB}" stroke-width="3"/>${more?`<path d="M${X(hi)+4} ${y+20} H${X(hi)+44}" stroke="${TL}" stroke-width="8" marker-end="url(#ah)"/>`:''}`;
const tp=[140,205,270,335].map((y,i)=>`<path class="tps${i%2}" d="${chain(70,440,y,i)}" stroke="#fff" stroke-width="7" fill="none"/>`).join('');
const ys=[140,205,270,335];
const ts=ys.map((y,i)=>`<path d="${chain(560,930,y,0)}" stroke="#fff" stroke-width="7" fill="none"/>`).join('');
const links=[];for(let r=0;r<3;r++)for(let x=600+(r%2)*60;x<=900;x+=120)links.push(`<path d="M${x} ${ys[r]} V${ys[r+1]}" stroke="#F5B800" stroke-width="7"/><circle cx="${x}" cy="${ys[r]}" r="7" fill="#F5B800"/><circle cx="${x}" cy="${ys[r+1]}" r="7" fill="#F5B800"/>`);
BLUE['thermoplastics-vs-thermosets'] = {
 pill:'MATERIALS', title:'How <em>Thermoplastics vs Thermosets</em> Work',
 svg:`<style>.tps0{animation:tpsl 2.4s ease-in-out infinite}.tps1{animation:tpsl 2.4s ease-in-out infinite reverse}@keyframes tpsl{0%,100%{transform:translateX(-14px)}50%{transform:translateX(14px)}}</style>
 <g class="part" id="tp"><rect x="30" y="95" width="440" height="290" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>${tp}${t(250,432,'Heat: softens and melts',26)}</g>
 <g class="part" id="ts"><rect x="530" y="95" width="440" height="290" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>${ts}${links.join('')}${t(750,432,'Heat: does not melt',26)}</g>
 <g class="part" id="chart">${bar(488,'Commodity TP',60,100)}${bar(540,'Engineering TP',100,150)}${bar(592,'PEEK',240,250)}${bar(644,'Thermosets',150,200,1)}
  <path d="M${X(0)} 700 H${X(260)}" stroke="${LB}" stroke-width="4"/>${[0,100,200].map(T=>`<path d="M${X(T)} 700 v10" stroke="${LB}" stroke-width="4"/>${t(X(T),738,T+' °C',24,'middle','#7fd3ff')}`).join('')}
  <path d="M${X(130)} 474 V700" stroke="#F5B800" stroke-width="5" stroke-dasharray="12 8"/>${t(X(130)+10,738,'130 °C',24,'start','#F5B800')}</g>`,
 labels:[[40,70,'Separate chains',160,140,'start'],[960,70,'Cross-links',840,172,'end']],
 steps:[['<b>Thermoplastics</b> are separate chains: heat lets them slide, so they soften, melt and can be recycled.',['tp']],
        ['<b>Thermosets</b> cure into a cross-linked 3D network that does not melt; it chars or decomposes instead.',['ts']],
        ['Many thermosets hold properties at <b>150 to 200 °C</b>, so a 130 °C switch housing uses <b>phenolic</b>.',['chart']]],
 fact:['PEEK: around 250 °C','Commodity thermoplastics are limited to roughly 60 to 100 °C, engineering ones to about 100 to 150 °C.'],
 end:'Structure, processing, properties, recycling, common examples and choosing a material for a 130 °C switch housing.',
 caption:'Thermoplastics vs thermosets: separate chains that melt and recycle, or a cross-linked network that holds its shape when hot.',
 tags:['#Polymers','#Thermoplastics','#Thermosets','#MaterialsEngineering','#ZentaEngineering']};
})();
