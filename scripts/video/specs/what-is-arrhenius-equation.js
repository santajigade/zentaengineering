// Video spec for /chemical-engineering/what-is-arrhenius-equation/. Facts from the article only.
// Schematic energy profile: reactants climb the activation barrier Ea, pass the top, and fall to products. Moving dashes show the direction of reaction.
(()=>{
const T=(x,y,s,fs=28,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const curve='M110 520 H300 C390 520 420 170 500 170 C580 170 620 580 700 580 H950';
BLUE['what-is-arrhenius-equation'] = {
 pill:'CHEMICAL', title:'How the <em>Arrhenius Equation</em> Works',
 svg:`<g class="part" id="axes"><path d="M70 720V40M70 720H970" stroke="${LB}" stroke-width="5" marker-end="url(#ah)"/>
  ${T(40,380,'Energy',30,'middle','#fff').replace('<text','<text transform="rotate(-90 40 380)"')}${T(520,755,'Reaction progress',30)}</g>
 <g class="part" id="path"><path d="${curve}" stroke="${TL}" stroke-width="14" fill="none"/><path class="flow" style="--p:1.2s" d="${curve}" stroke="#fff" stroke-width="5" fill="none"/></g>
 <g class="part" id="barrier"><path d="M230 170H500" stroke="${LB}" stroke-width="3" stroke-dasharray="8 8"/>
  <path d="M250 510V185" stroke="#f5b800" stroke-width="6" marker-end="url(#ah)"/>${T(270,360,'E<tspan font-size="24" dy="8">a</tspan>',44,'start','#f5b800')}
  <circle class="pulse" cx="500" cy="170" r="16" fill="#f5b800"/></g>
 <g class="part" id="plot"><rect x="690" y="90" width="260" height="220" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M720 120V285H930" stroke="#fff" stroke-width="3" fill="none"/><path d="M735 140L915 270" stroke="${TL}" stroke-width="6"/>
  <circle cx="750" cy="151" r="9" fill="#ff7a59"/><circle cx="800" cy="187" r="9" fill="#ff7a59"/><circle cx="850" cy="223" r="9" fill="#ff7a59"/><circle cx="900" cy="259" r="9" fill="#ff7a59"/>
  ${T(830,134,'ln k',24,'start')}${T(870,305,'1/T',24,'start')}</g>`,
 labels:[[100,610,'Reactants',180,520,'start'],[500,90,'Top of the barrier',500,155,'middle'],[640,660,'Products',800,580,'middle']],
 steps:[['Molecules must get over an <b>activation barrier E<sub>a</sub></b> before they react.',['path','barrier']],
        ['Raise T and the <b>fraction of collisions</b> with enough energy grows quickly.',['barrier']],
        ['Plot <b>ln k against 1/T</b>: a straight line with slope minus E<sub>a</sub>/R.',['plot']]],
 fact:['k = A e<sup>-Ea/RT</sup>','HI decomposition data: Ea = 185 kJ/mol.'],
 end:'A real five point Arrhenius plot, and how much faster a reaction runs at 10 degrees hotter.',
 caption:'Why does a few degrees make a reaction so much faster? The Arrhenius equation explained.',
 tags:['#ChemicalEngineering','#Arrhenius','#ActivationEnergy','#ReactionKinetics','#ZentaEngineering']};
})();
