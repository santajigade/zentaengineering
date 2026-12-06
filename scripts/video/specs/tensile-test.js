// Video spec for /materials-engineering/tensile-test/. Facts from the article only.
// Left: universal testing machine. Fixed lower grip, moving crosshead with load cell and upper grip pulls the
// dogbone specimen upward; the gauge section stretches (scaleY from its fixed lower end), an extensometer is clipped on,
// a neck forms near the UTS and the specimen fractures. Right: the engineering stress-strain curve for mild steel
// (not to scale) draws itself in step with the elongation: elastic line, upper yield and plateau, strain hardening, UTS, necking, fracture.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const UP=-25, CV='M640 690 L668 380 L674 400 Q680 394 686 400 Q692 406 698 398 Q704 392 712 400 C760 320 800 262 850 262 C895 262 925 290 950 350';
BLUE['tensile-test'] = {
 pill:'MATERIALS', title:'How a <em>Tensile Test</em> Works',
 svg:`<style>
 .ttup{animation:ttup 6s linear infinite}@keyframes ttup{0%{transform:translateY(0)}85%,97%{transform:translateY(${UP}px)}100%{transform:translateY(0)}}
 .ttg{transform-box:fill-box;transform-origin:50% 100%;animation:ttg 6s linear infinite}@keyframes ttg{0%{transform:scaleY(1)}85%,97%{transform:scaleY(1.1)}100%{transform:scaleY(1)}}
 .tta{animation:tta 6s linear infinite}@keyframes tta{0%{transform:translateY(0)}85%,97%{transform:translateY(-17px)}100%{transform:translateY(0)}}
 .ttb{animation:ttb 6s linear infinite}@keyframes ttb{0%{transform:translateY(0)}85%,97%{transform:translateY(-8px)}100%{transform:translateY(0)}}
 .ttm{animation:ttm 6s linear infinite}@keyframes ttm{0%{transform:translateY(0)}85%,97%{transform:translateY(-12px)}100%{transform:translateY(0)}}
 .ttn{animation:ttn 6s linear infinite}@keyframes ttn{0%,68%{opacity:0}80%,97%{opacity:1}100%{opacity:0}}
 .ttk{animation:ttk 6s linear infinite}@keyframes ttk{0%,84%{opacity:0}86%,97%{opacity:1}100%{opacity:0}}
 .ttc{stroke-dasharray:1 1;animation:ttc 6s linear infinite}@keyframes ttc{0%{stroke-dashoffset:1}85%,97%{stroke-dashoffset:0}100%{stroke-dashoffset:1}}
 </style>
 <g class="part" id="frame"><g transform="translate(20 0)"><rect x="250" y="690" width="340" height="40" rx="6" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="270" y="40" width="24" height="650" fill="${NV}" stroke="${LB}" stroke-width="4"/><rect x="546" y="40" width="24" height="650" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="294" y="620" width="252" height="70" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M385 620 V560 H455 V620" fill="${NV}" stroke="${LB}" stroke-width="4"/></g></g>
 <g class="part" id="xhead"><g transform="translate(20 0)"><g class="ttup"><rect x="294" y="70" width="252" height="60" rx="6" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="380" y="130" width="80" height="42" fill="#F5B800" stroke="${LB}" stroke-width="3"/>
  <path d="M385 172 V240 H455 V172" fill="${NV}" stroke="${LB}" stroke-width="4"/></g></g></g>
 <g class="part" id="spec"><g transform="translate(20 0)"><g class="ttup"><rect x="395" y="185" width="50" height="85" fill="#fff"/><path d="M395 270 Q407 270 407 282 V286 H433 V282 Q433 270 445 270" fill="#fff"/></g>
  <g class="ttg"><rect x="407" y="282" width="26" height="238" fill="#fff"/>
   <path d="M405 385 L417 401 L405 417 Z M435 385 L423 401 L435 417 Z" fill="${NV}" class="ttn"/>
   <rect x="404" y="398" width="32" height="6" fill="${NV}" class="ttk"/></g>
  <path d="M407 518 V510 Q407 520 395 520 H445 Q433 520 433 510 V518Z" fill="#fff"/><rect x="395" y="520" width="50" height="80" fill="#fff"/>
  <path d="M385 560 V600 H455 V560" fill="none" stroke="${LB}" stroke-width="4"/></g></g>
 <g class="part" id="ext"><g transform="translate(20 0)"><g class="ttm"><rect x="322" y="345" width="50" height="110" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
  <g class="tta"><path d="M347 352 H405" stroke="${LB}" stroke-width="6"/></g><g class="ttb"><path d="M347 448 H405" stroke="${LB}" stroke-width="6"/></g></g></g>
 <g class="part" id="curve"><path d="M640 50 V690 H975" fill="none" stroke="${LB}" stroke-width="4"/>
  ${t(652,62,'Stress σ',24,'start')}${t(970,730,'Strain ε',24,'end')}
  <path d="${CV}" fill="none" stroke="${LB}" stroke-width="3" opacity=".35"/>
  <path d="${CV}" pathLength="1" class="ttc" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M940 340 l20 20 M960 340 l-20 20" stroke="#ff7a45" stroke-width="5"/></g>`,
 labels:[[30,110,'Load cell',400,150,'start'],[30,300,'Specimen',427,300,'start'],[30,560,'Extensometer',342,450,'start'],
         [760,520,'Yield',700,402,'middle'],[850,200,'UTS',850,262,'middle'],[970,450,'Fracture',950,362,'end']],
 steps:[['A <b>universal testing machine</b> pulls a standard specimen while a <b>load cell</b> records force.',['xhead','spec']],
        ['An <b>extensometer</b> measures elongation, and force over area gives the <b>stress-strain curve</b>.',['ext','curve']],
        ['After yield the metal <b>strain hardens</b> to the <b>UTS</b>, then a <b>neck</b> forms and it fractures.',['curve','spec']]],
 fact:['R<sub>m</sub> = F<sub>max</sub> ÷ S₀','Worked example: 38 500 N ÷ 78.54 mm² = 490 MPa.'],
 end:'The procedure, every region of the stress-strain curve, true stress and a fully worked steel test.',
 caption:'How a tensile test pulls a steel specimen to fracture and turns force and elongation into strength and ductility.',
 tags:['#TensileTest','#StressStrain','#MaterialsEngineering','#MechanicalTesting','#ZentaEngineering']};
})();
