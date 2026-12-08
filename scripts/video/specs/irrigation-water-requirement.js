// Video spec for /irrigation-water-requirement/. Facts from the article only.
// Field water balance: sun drives ETo, crop transpires ETc upward; rain falls, part runs off and part percolates
// below the root zone, the rest is effective rainfall; the pump and sprinkler apply the gross requirement.
(()=>{
const txt=(x,y,t,s=26,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const SOIL='#8a6d3b', X=[420,540,660];
const plant=x=>`<path d="M${x} 520V300" stroke="${TL}" stroke-width="7"/>
 <path d="M${x} 470Q${x-45} 455 ${x-55} 425Q${x-12} 430 ${x} 458M${x} 430Q${x+48} 410 ${x+55} 380Q${x+12} 386 ${x} 418M${x} 385Q${x-42} 365 ${x-48} 338Q${x-10} 344 ${x} 372M${x} 345Q${x+36} 325 ${x+40} 300Q${x+8} 306 ${x} 334" fill="${TL}" stroke="${TL}" stroke-width="3"/>
 <path d="M${x} 522V630M${x} 545L${x-34} 610M${x} 560L${x+32} 620M${x} 585L${x-20} 640" stroke="#e8d2a8" stroke-width="3" fill="none"/>`;
BLUE['irrigation-water-requirement'] = {
 pill:'AGRICULTURAL', title:'How <em>Irrigation Water Requirement</em> Is Found',
 svg:`<g class="part" id="soil"><rect x="30" y="520" width="940" height="210" fill="${SOIL}" opacity=".3"/><path d="M30 520H970" stroke="${LB}" stroke-width="3"/>
  <path d="M30 655H970" stroke="${LB}" stroke-width="3" stroke-dasharray="14 10"/></g>
 <g class="part" id="sun"><circle cx="110" cy="110" r="50" fill="#F5B800" stroke="#fff" stroke-width="3"/>
  <g class="pulse">${[0,45,90,135,180,225,270,315].map(a=>{const [x1,y1]=P(110,110,62,a),[x2,y2]=P(110,110,82,a);return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#F5B800" stroke-width="5"/>`}).join('')}</g>
  ${txt(110,119,'ETo',28,'#0e3a5c')}</g>
 <g class="part" id="crop">${X.map(plant).join('')}</g>
 <g class="part" id="et">${X.map(x=>`<path d="M${x} 290C${x-20} 260 ${x+20} 230 ${x} 200C${x-20} 175 ${x+10} 150 ${x} 130" fill="none" stroke="${LB}" stroke-width="9" opacity=".4"/><path class="flow" d="M${x} 290C${x-20} 260 ${x+20} 230 ${x} 200C${x-20} 175 ${x+10} 150 ${x} 130" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:1.1s"/>`).join('')}
  <rect x="390" y="44" width="300" height="56" rx="10" fill="${NV}" stroke="${LB}" stroke-width="3"/>${txt(540,82,'ETc = Kc × ETo',28)}</g>
 <g class="part" id="rain"><path d="M800 170Q762 170 764 140Q768 110 802 114Q812 76 856 78Q892 74 904 106Q944 102 948 136Q948 170 912 170Z" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  ${[790,830,870,910].map(x=>`<path class="flow" d="M${x} 185L${x-14} 505" stroke="${LB}" stroke-width="4" style="--p:.6s"/>`).join('')}</g>
 <g class="part" id="runoff"><path d="M850 510H952" stroke="${LB}" stroke-width="10" opacity=".4"/><path class="flow" d="M850 510H952" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="perc"><path d="M820 600V712" stroke="${LB}" stroke-width="10" opacity=".4"/><path class="flow" d="M820 600V712" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="pump"><path d="M50 470H100M160 470H250V300" stroke="${LB}" stroke-width="12" fill="none" stroke-linejoin="round"/>
  <circle cx="130" cy="470" r="32" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <g class="spin-cw" style="--p:.8s"><circle cx="130" cy="470" r="24" fill="none"/>${[0,60,120,180,240,300].map(a=>{const [x1,y1]=P(130,470,6,a),[x2,y2]=P(130,470,23,a-35);return `<path d="M${x1} ${y1}Q${P(130,470,15,a-5).join(' ')} ${x2} ${y2}" stroke="#fff" stroke-width="4" fill="none"/>`}).join('')}</g>
  <circle cx="130" cy="470" r="6" fill="#fff"/><rect x="232" y="282" width="36" height="22" rx="5" fill="${TL}" stroke="${LB}" stroke-width="3"/></g>
 <g class="part" id="spray"><path class="flow" d="M162 470H250V310" stroke="#fff" stroke-width="4" fill="none" style="--p:.7s"/>
  ${[[350,505],[385,440],[330,380]].map(([x,y])=>`<path class="flow" d="M262 288Q${(262+x)/2+20} ${Math.min(y,300)-110} ${x} ${y}" stroke="${LB}" stroke-width="4" fill="none" stroke-dasharray="6 10" style="--p:.6s"/>`).join('')}</g>`,
 labels:[[200,60,'Sun',150,80,'start'],[880,40,'Rain P',860,80,'middle'],[965,465,'Runoff',920,505,'end'],[800,705,'Deep loss',812,690,'end'],
  [100,620,'Root zone',300,600,'start'],[90,400,'Pump',115,440,'middle'],[230,220,'Sprinkler',250,282,'middle'],[700,240,'Crop ET',560,250,'start']],
 steps:[['Weather sets <b>ETo</b>. The crop uses <b>ETc = Kc × ETo</b>, with Kc mid of <b>1.20</b> for grain maize.',['sun','crop','et']],
        ['Rain that runs off or percolates is lost. <b>Net requirement IRn = ETc - Pe</b>, the effective rainfall.',['rain','runoff','perc']],
        ['Divide by <b>efficiency</b>: IRg = IRn ÷ Ea, 75% for sprinklers. <b>1 mm on 1 ha is 10 m³</b>.',['pump','spray']]],
 fact:['IRn 190 mm, IRg 253 mm','Peak month maize on 10 ha: about 25 300 m³, or 42 m³/h at 20 h a day.'],
 end:'Reference ET, crop coefficient, effective rainfall, efficiency and a worked pump flow example.',
 caption:'How much water does a crop need? ETc = Kc × ETo, minus effective rainfall, divided by efficiency.',
 tags:['#Irrigation','#AgriculturalEngineering','#FAO56','#Evapotranspiration','#ZentaEngineering']};
})();
