// Video spec for /safety-engineering/lopa-explained/. Facts from the article only.
// The article's worked example as a LOPA event path: BPCS pressure loop failure (0.1 per year) flows left to right
// through the enabling condition (0.5), alarm and operator (PFD 0.1), relief valve (PFD 0.01) and the new SIF
// (PFD 0.02). The frequency band gets thinner after each layer and reaches the target 1 × 10⁻⁶ per year.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const BX=[270,420,570,720]; // layer centres
const W=[64,48,30,16,8,5]; // band width per segment
const seg=i=>{const a=i==0?190:BX[i-1]+14,b=i<4?BX[i]-14:830;return `<path d="M${a} 400 H${b}" stroke="#ff7a6b" stroke-width="${W[i]}"/>`;};
const freq=['0.1','0.05','0.005','5×10⁻⁵'];
const lay=[['In batch','50% of year','P = 0.5','en'],['Alarm and','operator','PFD 0.1','alarm'],['Relief','valve','PFD 0.01','relief'],['New','SIF','PFD 0.02','sif']];
BLUE['lopa-explained'] = {
 pill:'SAFETY', title:'How <em>LOPA</em> Works',
 svg:`<g class="part" id="ie"><rect x="30" y="300" width="160" height="200" rx="14" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${t(110,360,'BPCS',28)}${t(110,392,'loop',28)}${t(110,424,'fails',28)}${t(110,470,'0.1 / yr',26,'middle','#F5B800')}</g>
 <g class="part" id="band">${[0,1,2,3,4].map(seg).join('')}
  <path class="flow" d="M190 400 H830" stroke="#fff" stroke-width="3" style="--p:.9s"/>
  ${freq.map((f,i)=>t(i==0?225:(BX[i-1]+75),i%2?470:345,f,24,'middle','#ffd9d4')).join('')}</g>
 ${lay.map(([a,b,p,id],i)=>`<g class="part" id="${id}"><rect x="${BX[i]-14}" y="210" width="28" height="380" rx="6" fill="${id=='sif'?'#F5B800':TL}" stroke="${LB}" stroke-width="4"/>
  ${t(BX[i],150,a,24)}${t(BX[i],180,b,24)}${t(BX[i],630,p,26,'middle','#F5B800')}</g>`).join('')}
 <g class="part" id="cons"><rect x="830" y="300" width="140" height="200" rx="14" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  ${t(900,355,'Reactor',26)}${t(900,387,'over',26)}${t(900,419,'pressure',26)}<g class="pulse">${t(900,470,'1×10⁻⁶',26,'middle','#F5B800')}</g></g>
 <g class="part" id="eq"><rect x="150" y="670" width="700" height="70" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${t(500,716,'f<tspan baseline-shift="sub" font-size="18">C</tspan> = f<tspan baseline-shift="sub" font-size="18">IE</tspan> × ΠP<tspan baseline-shift="sub" font-size="18">j</tspan> × ΠPFD<tspan baseline-shift="sub" font-size="18">i</tspan>',30)}</g>`,
 labels:[[30,70,'Initiating event',110,298,'start'],[970,70,'Consequence',900,298,'end']],
 steps:[['LOPA takes one scenario: here a failed <b>BPCS loop</b> starts reactor overpressure <b>0.1 times a year</b>.',['ie']],
        ['Each <b>independent protection layer</b> multiplies the frequency by its <b>PFD</b>, giving 5×10⁻⁵ per year.',['band','en','alarm','relief','eq']],
        ['The target is 1×10⁻⁶, so a new <b>SIF</b> with PFD 0.02 or lower is needed: <b>SIL 1</b>.',['sif','cons']]],
 fact:['SIF PFD ≤ 0.02: SIL 1','Target 1×10⁻⁶ ÷ 5×10⁻⁵ without the SIF = 0.02, so RRF 50 or more.'],
 end:'The LOPA equation, what makes a layer independent, typical PFD values, tolerable risk and a SIL example.',
 caption:'How does LOPA decide the SIL? Multiply the initiating event frequency by each protection layer PFD and compare with the target.',
 tags:['#LOPA','#ProcessSafety','#SafetyEngineering','#FunctionalSafety','#ZentaEngineering']};
})();
