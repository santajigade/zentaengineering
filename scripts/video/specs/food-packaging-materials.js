// Video spec for /agricultural-engineering/food-packaging-materials/. Facts from the article only.
// Three packs side by side: tinplate can (blocks light, oxygen, water vapour), clear glass jar (blocks oxygen and water vapour, light passes),
// LDPE film pouch (oxygen and light pass, water vapour mostly stopped). Arrows run from outside into the pack.
(()=>{
const Y={l:250,o:360,w:470}, C={l:'#F5B800',o:'#5aa9ff',w:'#13a89e'};
const panel=(ox,id,name,box,pass)=>{
  const wall=ox+150;
  const arrows=['l','o','w'].map(k=>{
    const end=pass.includes(k)?ox+238:wall-14;
    return `<path d="M${ox+12} ${Y[k]} H${end}" stroke="${C[k]}" stroke-width="9" fill="none" marker-end="url(#ah)"/>
    <path class="flow" d="M${ox+12} ${Y[k]} H${end-6}" stroke="#fff" stroke-width="3" fill="none" style="--p:1.2s"/>
    ${pass.includes(k)?'':`<path d="M${wall-6} ${Y[k]-28} V${Y[k]+28}" stroke="#e5654f" stroke-width="7"/>`}`;}).join('');
  return `<g class="part" id="${id}"><rect x="${ox}" y="70" width="300" height="540" rx="18" fill="${NV}" opacity=".55"/>
  <text x="${ox+150}" y="122" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="28">${name}</text>
  ${box(wall)}${arrows}</g>`;};
BLUE['food-packaging-materials'] = {
 pill:'AGRICULTURAL', title:'How <em>Food Packaging</em> Works',
 svg:panel(30,'can','Tinplate can',w=>`<rect x="${w}" y="170" width="120" height="390" rx="8" fill="${TL}" opacity=".35" stroke="#fff" stroke-width="12"/>`,[])
  +panel(350,'glass','Glass jar',w=>`<rect x="${w}" y="170" width="120" height="390" rx="26" fill="${TL}" opacity=".2" stroke="${LB}" stroke-width="12"/>`,['l'])
  +panel(670,'film','LDPE pouch',w=>`<rect x="${w}" y="170" width="120" height="390" rx="40" fill="${TL}" opacity=".12" stroke="${LB}" stroke-width="3"/>`,['l','o'])
  +`<g class="part" id="legend">${[['Light','l',60],['Oxygen','o',360],['Water vapour','w',640]].map(([t,k,x])=>`<rect x="${x}" y="676" width="50" height="16" fill="${C[k]}"/><text x="${x+64}" y="694" fill="#fff" font-family="Open Sans" font-weight="700" font-size="28">${t}</text>`).join('')}</g>`,
 labels:[],
 steps:[['A food pack must keep out <b>light, oxygen and moisture</b>, three of the 16 jobs FAO lists.',['can','glass','film','legend']],
        ['Metal is an <b>excellent barrier to light, gas and moisture</b>. Nonporous glass still lets light in.',['can','glass']],
        ['LDPE film lets through <b>7000 to 8500 cc of oxygen</b> per m² per day; HDPE about a third.',['film']]],
 fact:['10 mg per dm²','EU overall migration limit for plastics in contact with food.'],
 end:'Material by material figures, MAP gas mixes for meat, a migration limit example and a selection checklist.',
 caption:'Why does a can keep food longer than a plastic pouch? Food packaging materials compared on real data.',
 tags:['#FoodPackaging','#FoodEngineering','#FoodSafety','#EngineeringStudents','#ZentaEngineering']};
})();
