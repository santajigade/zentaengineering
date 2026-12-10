// Video spec for /environmental-engineering/cems-overview/. Facts from the article only.
// Extractive CEMS: flue gas rises in the stack; a heated probe draws a sample through a heated line to sample
// conditioning (cooler and filter), then gas analysers, then the DAHS, which sends data to the regulator.
// A cross-stack dust monitor and an ultrasonic flow monitor on the stack also signal the DAHS.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const pipe=(d,sp,m='url(#ahw)')=>`<path d="${d}" stroke="${LB}" stroke-width="12" fill="none" stroke-linejoin="round"/><path class="flow" d="${d}" stroke="#fff" stroke-width="5" fill="none" style="--p:${sp}s" marker-end="${m}"/>`;
const sig=(d)=>`<path class="flow" d="${d}" stroke="#F5B800" stroke-width="4" fill="none" style="stroke-dasharray:10 10;--p:1.2s" marker-end="url(#ah)"/>`;
const box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${NV}" stroke="${LB}" stroke-width="5"/>`;
BLUE['cems-overview'] = {
 pill:'ENVIRONMENTAL', title:'How a <em>CEMS</em> Works',
 svg:`<g class="part" id="stack"><path d="M70 730 V40 M190 730 V40" stroke="${LB}" stroke-width="8"/>
   <rect x="74" y="40" width="112" height="690" fill="${TL}" opacity=".25"/>
   ${[100,130,160].map((x,k)=>`<path class="flow" d="M${x} 720 V60" stroke="#fff" stroke-width="5" stroke-linecap="round" style="stroke-dasharray:6 30;--p:${1.3+k*.2}s"/>`).join('')}
   <path d="M130 70 V28" stroke="#fff" stroke-width="5" marker-end="url(#ahw)"/></g>
 <g class="part" id="dust"><rect x="34" y="180" width="36" height="44" rx="4" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="190" y="180" width="36" height="44" rx="4" fill="${NV}" stroke="${LB}" stroke-width="4"/>
   <path class="pulse" d="M70 202 H190" stroke="#F5B800" stroke-width="5" stroke-dasharray="12 8"/>${sig('M226 202 H885 V322')}</g>
 <g class="part" id="flowmon"><rect x="34" y="500" width="36" height="44" rx="4" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="190" y="580" width="36" height="44" rx="4" fill="${NV}" stroke="${LB}" stroke-width="4"/>
   <path class="pulse" d="M70 522 L190 602" stroke="#F5B800" stroke-width="5" stroke-dasharray="12 8"/>${sig('M226 602 H830 V438')}</g>
 <g class="part" id="probe"><path d="M100 380 H190" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
   <path d="M190 380 H286" stroke="#F5B800" stroke-width="14" fill="none"/><path class="flow" d="M190 380 H284" stroke="#fff" stroke-width="5" fill="none" style="--p:1s" marker-end="url(#ahw)"/></g>
 <g class="part" id="cond">${box(290,330,170,100)}${txt(375,372,'COOLER')}${txt(375,404,'+ FILTER')}${pipe('M460 380 H530',1)}</g>
 <g class="part" id="analysers">${box(534,330,226,100)}${txt(647,372,'ANALYSERS')}${txt(647,404,'SO₂ NOx CO O₂',24,'middle','#F5B800')}${sig('M760 380 H792')}</g>
 <g class="part" id="dahs">${box(800,330,170,104)}${txt(885,394,'DAHS',32)}</g>
 <g class="part" id="reg">${box(800,580,170,100)}${txt(885,640,'REGULATOR')}${sig('M885 438 V574')}</g>`,
 labels:[[270,140,'Dust monitor',220,196,'start'],[380,290,'Sample conditioning',375,326,'middle'],[240,470,'Heated line',240,386,'start'],
         [650,510,'Gas analysers',647,434,'middle'],[270,680,'Flow monitor',220,610,'start'],[40,760,'',130,730,'start']].filter(l=>l[2]),
 steps:[['A <b>heated probe</b> draws flue gas from the stack, and the sample is <b>cooled and filtered</b> before analysis.',['probe','cond']],
        ['<b>Gas analysers</b> measure SO₂, NOx, CO and O₂, while stack monitors measure <b>dust</b> and <b>flow</b>.',['analysers','dust','flowmon']],
        ['The <b>DAHS</b> corrects readings to <b>reference oxygen</b>, averages them and sends data to the <b>regulator</b>.',['dahs','reg']]],
 fact:['520 → 601 mg/Nm³ at 6% O₂','SO₂ measured at 8% O₂ is just above a 600 mg/Nm³ limit.'],
 end:'Extractive and in-situ systems, analysers, oxygen correction, EN 14181 QA and a compliance example.',
 caption:'How do plants prove they meet emission limits? Inside a continuous emissions monitoring system, from probe to regulator.',
 tags:['#CEMS','#EmissionsMonitoring','#AirQuality','#EnvironmentalEngineering','#ZentaEngineering']};
})();
