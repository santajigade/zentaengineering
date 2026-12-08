// Video spec for /mechanical-properties-of-materials/. Facts from the article only.
// Tensile specimen pulled by a force F and the engineering stress-strain curve read from it.
(()=>{
const T=(x,y,s,a,r)=>`<text x="${x}" y="${y}" text-anchor="${a||'middle'}" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${s||26}"${r?` transform="rotate(${r} ${x} ${y})"`:''}>`;
const C='M470 680 L530 340 C570 260 650 205 740 200 C820 198 880 250 920 320';
BLUE['mechanical-properties-of-materials'] = {
 pill:'MATERIALS', title:'How <em>Mechanical Properties</em> of Materials Work',
 svg:`<g class="part" id="spec"><rect x="140" y="80" width="170" height="110" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="140" y="570" width="170" height="110" rx="8" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M155 190 H295 C295 250 262 250 262 290 V340 C262 365 246 368 246 380 C246 392 262 395 262 420 V470 C262 510 295 510 295 570 H155 C155 510 188 510 188 470 V420 C188 395 204 392 204 380 C204 368 188 365 188 340 V290 C188 250 155 250 155 190 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M175 300 H275 M175 460 H275" stroke="#fff" stroke-width="3"/>
  <path d="M120 300 V460 M110 300 H130 M110 460 H130" stroke="#fff" stroke-width="3"/>${T(95,392,30,'end')}L₀</text></g>
 <g class="part" id="force"><path class="flow" d="M225 75 V30" stroke="#fff" stroke-width="8" marker-end="url(#ahw)" style="--p:.8s"/>
  <path class="flow" d="M225 685 V735" stroke="#fff" stroke-width="8" marker-end="url(#ahw)" style="--p:.8s"/>
  ${T(330,55,30,'start')}F</text>${T(330,735,30,'start')}F</text></g>
 <g class="part" id="axes"><path d="M470 690 V50" stroke="${LB}" stroke-width="4" marker-end="url(#ah)"/><path d="M460 680 H980" stroke="${LB}" stroke-width="4" marker-end="url(#ah)"/>
  ${T(435,370,26,'middle',-90)}Stress σ</text>${T(960,720,26,'end')}Strain ε</text></g>
 <g class="part" id="tough"><path d="${C} V680 Z" fill="${TL}" opacity=".45"/><path d="M470 680 L530 340 V680 Z" fill="${TL}" opacity=".9"/></g>
 <g class="part" id="offset"><path d="M486 680 L548 330" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/></g>
 <g class="part" id="curve"><path d="${C}" fill="none" stroke="${LB}" stroke-width="6"/>
  <path class="flow" d="${C}" fill="none" stroke="#F5B800" stroke-width="6" style="--p:1s"/></g>
 <g class="part" id="pts"><circle cx="541" cy="315" r="11" fill="#fff"/><circle cx="740" cy="200" r="11" fill="#fff"/><path d="M908 308 L932 332 M932 308 L908 332" stroke="#fff" stroke-width="6"/></g>`,
 labels:[[560,140,'Yield',541,315,'middle'],[740,110,'UTS',740,200,'middle'],[975,410,'Fracture',920,320,'end'],[640,770,'0.2% offset',505,600,'middle'],[700,520,'Toughness',700,590,'middle'],[330,250,'Neck',248,380,'start']],
 steps:[['A <b>tensile test</b> pulls a specimen to fracture: stress σ = F ÷ A₀ and strain ε = ΔL ÷ L₀.',['spec','force']],
        ['The straight part gives stiffness, σ = Eε. The <b>0.2 percent offset</b> line marks the <b>yield strength</b>.',['offset','curve']],
        ['The peak is the <b>UTS</b>, then the specimen necks. The area under the curve is the <b>toughness</b>.',['tough','pts']]],
 fact:['Yield 253 MPa, UTS 399 MPa','A 12.5 mm low carbon steel test bar, with 25 percent elongation.'],
 end:'Stiffness, yield, UTS, ductility, toughness, hardness, fatigue, creep and a worked tensile test.',
 caption:'Mechanical properties of materials read from one tensile test: stiffness, yield, UTS and toughness.',
 tags:['#MaterialsEngineering','#TensileTest','#StressStrain','#EngineeringStudents','#ZentaEngineering']};
})();
