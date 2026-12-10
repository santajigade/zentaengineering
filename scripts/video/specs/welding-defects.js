// Video spec for /welding-defects/. Facts from the article only.
// Cross section of a single V butt weld between two plates: weld metal (teal) with cap reinforcement. Defects drawn
// where they form: centreline crack, gas pores, slag between passes, lack of fusion on the right bevel face,
// unfused root, undercut groove at the left toe.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
BLUE['welding-defects'] = {
 pill:'MATERIALS', title:'How <em>Welding Defects</em> Form',
 svg:`<g class="part" id="plates"><path d="M30 300 H330 L480 560 H30 Z" fill="${NV}" stroke="${LB}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M970 300 H670 L520 560 H970 Z" fill="${NV}" stroke="${LB}" stroke-width="5" stroke-linejoin="round"/>
  ${t(150,450,'Plate',28,'middle','#cfe6f5')}${t(850,450,'Plate',28,'middle','#cfe6f5')}</g>
 <g class="part" id="weld"><path d="M310 300 Q500 210 690 300 L520 560 H480 Z" fill="${TL}" stroke="${LB}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M390 420 Q500 400 610 420 M440 500 Q500 485 560 500" stroke="#0e3a5c" stroke-width="3" fill="none" stroke-dasharray="8 6"/></g>
 <g class="part" id="undercut"><path d="M285 300 Q300 330 318 300 Z" fill="#0b1e33" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="crack"><path class="pulse" d="M500 260 L488 290 L510 320 L492 350 L506 380" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/></g>
 <g class="part" id="pores"><g class="pulse"><circle cx="575" cy="340" r="11" fill="#0b1e33" stroke="#fff" stroke-width="3"/><circle cx="605" cy="365" r="8" fill="#0b1e33" stroke="#fff" stroke-width="3"/><circle cx="560" cy="380" r="7" fill="#0b1e33" stroke="#fff" stroke-width="3"/></g></g>
 <g class="part" id="slag"><ellipse cx="430" cy="440" rx="34" ry="12" fill="#5a4630" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="lof"><path d="M630 360 L582 440 L592 444 L640 362 Z" fill="#0b1e33" stroke="#fff" stroke-width="3"/></g>
 <g class="part" id="root"><path d="M482 528 H518 L520 560 H480 Z" fill="#0b1e33" stroke="#fff" stroke-width="3"/></g>`,
 labels:[[60,180,'Undercut',300,310,'start'],[500,120,'Crack',500,262,'middle'],[940,180,'Porosity',590,342,'end'],
         [150,650,'Slag inclusion',420,450,'start'],[960,650,'Lack of fusion',612,405,'end'],[500,730,'Incomplete penetration',500,556,'middle']],
 steps:[['<b>Cracks</b> are the most serious defect: their sharp tips concentrate stress and can grow under load.',['crack']],
        ['<b>Porosity</b> forms when gases come out of the pool as it solidifies; <b>slag</b> gets trapped between passes.',['pores','slag']],
        ['<b>Lack of fusion</b> and <b>incomplete penetration</b> are planar flaws; <b>undercut</b> is a notch at the toe.',['lof','root','undercut']]],
 fact:['IIW CE above about 0.40','Needs low hydrogen electrodes and a preheat set from EN 1011-2.'],
 end:'Defect groups, causes, checks and remedies, heat input and carbon equivalent, with a worked example.',
 caption:'Cracks, porosity, slag, lack of fusion and undercut: where welding defects form and why.',
 tags:['#Welding','#WeldingDefects','#NDT','#MaterialsEngineering','#ZentaEngineering']};
})();
