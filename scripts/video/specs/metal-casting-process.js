// Video spec for /metal-casting-process/. Facts from the article only.
// Sand mould in section: ladle pours into basin, sprue, runner, gate, cavity with core, riser feeds shrinkage.
(()=>{
const MT='#F5B800', T=(x,y,s,a)=>`<text x="${x}" y="${y}" text-anchor="${a||'middle'}" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${s||26}">`;
BLUE['metal-casting-process'] = {
 pill:'MANUFACTURING', title:'How the <em>Metal Casting Process</em> Works',
 svg:`<g class="part" id="mould"><rect x="40" y="250" width="920" height="460" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M40 250 H960 V480 H40 Z" fill="${TL}" opacity=".35"/>
  <path d="M20 480 H980" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/>
  ${T(110,330,28,'start')}COPE</text>${T(110,640,28,'start')}DRAG</text></g>
 <g class="part" id="cavity"><path d="M195 250 L230 300 H270 L305 250 Z" fill="#fff" opacity=".9"/>
  <rect x="230" y="300" width="40" height="180" fill="#fff" opacity=".9"/>
  <rect x="230" y="480" width="200" height="34" fill="#fff" opacity=".9"/>
  <rect x="430" y="480" width="40" height="22" fill="#fff" opacity=".9"/>
  <rect x="470" y="380" width="310" height="200" fill="#fff" opacity=".9"/>
  <rect x="780" y="440" width="40" height="40" fill="#fff" opacity=".9"/>
  <rect x="820" y="290" width="100" height="190" fill="#fff" opacity=".9"/></g>
 <g class="part" id="metal"><g><rect x="470" y="380" width="310" height="200" fill="${MT}" opacity=".85"/></g>
  <g><rect x="820" y="290" width="100" height="190" fill="${MT}" opacity=".85"/></g></g>
 <g class="part" id="core"><rect x="565" y="450" width="120" height="60" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="ladle"><path d="M60 40 H260 L240 170 H80 Z" fill="${NV}" stroke="${LB}" stroke-width="5" transform="rotate(18 160 105)"/>
  <path d="M85 70 H240 L232 120 H92 Z" fill="${MT}" opacity=".85" transform="rotate(18 160 105)"/></g>
 <g class="part" id="pour"><path class="flow" d="M250 150 C255 190 252 220 250 260 V490 H450 V490 H500" fill="none" stroke="${MT}" stroke-width="12" style="--p:.8s"/>
  <path d="M480 470 L510 490 L480 510" fill="none" stroke="${MT}" stroke-width="6"/></g>
 <g class="part" id="solid">${[[625,395,625,425],[625,565,625,525],[485,480,525,480],[765,450,725,450]].map(([a,b,c,d])=>`<path class="flow" d="M${a} ${b} L${c} ${d}" stroke="#fff" stroke-width="6" marker-end="url(#ahw)" style="--p:1.2s"/>`).join('')}</g>
 <g class="part" id="riser"><path class="flow" d="M870 320 V460 H790" fill="none" stroke="#fff" stroke-width="7" marker-end="url(#ahw)" style="--p:1s"/></g>`,
 labels:[[300,50,'Ladle',200,90],[350,215,'Pouring basin',290,265],[30,445,'Sprue',230,420,'start'],[300,740,'Runner',330,514],[470,650,'Gate',450,502,'middle'],[640,650,'Cavity',560,580,'middle'],[640,355,'Core',625,450,'middle'],[970,215,'Riser',900,290,'end'],[980,545,'Parting line',945,480,'end']],
 steps:[['Sand is packed around a <b>pattern</b> in a flask of <b>cope</b> and <b>drag</b>, leaving a cavity shaped like the part.',['mould','cavity','core']],
        ['Molten metal is poured into the <b>basin</b>, down the <b>sprue</b>, along the <b>runner</b> and through the <b>gate</b>.',['ladle','pour','metal']],
        ['The metal freezes from the mould walls inward and shrinks. The <b>riser</b> freezes last and feeds it.',['solid','riser']]],
 fact:['t<sub>s</sub> = B (V ÷ A)<sup>n</sup>',"Chvorinov's rule, n usually 2: the riser needs a larger V ÷ A than the casting."],
 end:'Casting steps, expendable and permanent mould types, Chvorinov riser sizing and casting defects.',
 caption:'How does metal casting work? Pattern, mould, gating, pouring and solidification with a riser.',
 tags:['#MetalCasting','#SandCasting','#ManufacturingEngineering','#EngineeringStudents','#ZentaEngineering']};
})();
