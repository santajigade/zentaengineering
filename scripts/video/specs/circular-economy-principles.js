// Video spec for /circular-economy-principles/. Facts from the article only.
// Linear chain Materials > Make > Use > End of use, with value retention loops back from end of use:
// repair keeps a product in use (small loop under Use), reuse returns to Use, remanufacture to Make,
// recycle to Materials; the small residual goes to energy recovery or landfill. Inner loops are shorter.
(()=>{
const txt=(x,y,t,s=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const box=(x,w,t1,t2,f=NV)=>`<rect x="${x}" y="470" width="${w}" height="100" rx="16" fill="${f}" stroke="${LB}" stroke-width="4"/>`+(t2?txt(x+w/2,512,t1)+txt(x+w/2,546,t2):txt(x+w/2,530,t1));
const arc=(d,col,p)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="7" marker-end="url(#ah)"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="3" style="--p:${p}"/>`;
BLUE['circular-economy-principles'] = {
 pill:'ENVIRONMENTAL', title:'How the <em>Circular Economy</em> Works',
 svg:`<g class="part" id="chain">${txt(40,660,'Inner loops',26,'start','#cfe6f5')}${txt(40,696,'keep more value',26,'start','#cfe6f5')}${box(30,170,'Materials')}${box(260,190,'Design and','manufacture',TL)}${box(510,170,'Use','',TL)}${box(740,230,'End of','first use')}
  <path d="M200 520 H252 M450 520 H502 M680 520 H732" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/>
  <path class="flow" d="M200 520 H248 M450 520 H498 M680 520 H728" stroke="#fff" stroke-width="3" style="--p:1s"/></g>
 <g class="part" id="repair">${arc('M650 572 Q595 710 540 582','#7fd3ff','1s')}</g>
 <g class="part" id="reuse">${arc('M800 468 Q720 252 640 460','#13a89e','1s')}</g>
 <g class="part" id="reman">${arc('M860 468 Q620 -8 380 460','#F5B800','1.2s')}</g>
 <g class="part" id="recycle">${arc('M930 468 Q520 -368 120 460','#ff7a6b','1.4s')}</g>
 <g class="part" id="landfill"><path d="M855 572 V640" stroke="${LB}" stroke-width="6" marker-end="url(#ah)"/>
  <path class="flow" d="M855 572 V634" stroke="#fff" stroke-width="3" style="--p:1.6s"/>
  <rect x="720" y="650" width="250" height="100" rx="16" fill="${NV}" stroke="#ff7a6b" stroke-width="4"/>${txt(845,692,'Energy recovery')}${txt(845,726,'or landfill')}</g>`,
 labels:[[595,735,'Repair',595,642,'middle'],[560,400,'Reuse',662,407,'middle'],[620,150,'Remanufacture',620,228,'middle'],[200,215,'Recycle',240,249,'end']],
 steps:[['A <b>linear</b> economy is take, make, waste. A <b>circular</b> one keeps products and materials in use in loops.',['chain']],
        ['Inner loops come first: <b>repair</b>, <b>reuse</b>, then <b>remanufacture</b>. Each keeps more embedded energy and labour.',['repair','reuse','reman']],
        ['<b>Recycling</b> recovers only the material value, so it is the last loop before energy recovery or landfill.',['recycle','landfill']]],
 fact:['Remanufactured pump: 75% circular','Reused 70 kg casing plus 40% recycled steel in 50 kg of new parts: 90 ÷ 120 kg.'],
 end:'The three principles, design strategies, business models, circularity metrics and a remanufactured pump example.',
 caption:'Repair, reuse, remanufacture, recycle: how circular economy loops keep products and materials at their highest value.',
 tags:['#CircularEconomy','#Sustainability','#Remanufacturing','#EnvironmentalEngineering','#ZentaEngineering']};
})();
