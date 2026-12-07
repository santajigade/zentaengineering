// Video spec for /civil-engineering/steel-sections-types/. Facts from the article only.
// Cross sections (not to scale): I-beam with a vertical load on the major axis (flanges resist bending, web shear),
// H column and hollow sections with both axes dashed (balanced stiffness), channel with its shear centre outside
// the web, equal angle and tee. The load arrow pulses down onto the I-beam.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const st=`fill="${TL}" stroke="${LB}" stroke-width="5" stroke-linejoin="round"`;
const ax=(d)=>`<path d="${d}" stroke="#fff" stroke-width="3" stroke-dasharray="12 9" opacity=".8"/>`;
// I-beam: x 80-220, y 100-340
const I=`M80 100H220V126H159V314H220V340H80V314H141V126H80Z`;
// H: x 300-560, y 100-340
const H=`M300 100H560V128H439V312H560V340H300V312H421V128H300Z`;
// channel: web left x 120-146, flanges to the right to 270, y 440-670
const C=`M120 440H270V466H146V644H270V670H120Z`;
// equal angle x 380-600, y 440-660
const A=`M380 440H406V634H600V660H380Z`;
// tee x 690-940, y 440-660
const T=`M690 440H940V468H828V660H802V468H690Z`;
BLUE['steel-sections-types'] = {
 pill:'CIVIL', title:'How <em>Steel Sections</em> Work in Structures',
 svg:`<g class="part" id="ibeam"><path d="${I}" ${st}/>${ax('M50 220H250')}
  <g class="pulse"><path d="M150 18V78" stroke="#ff7a45" stroke-width="9"/><path d="M134 70L150 94L166 70Z" fill="#ff7a45"/></g>
  ${t(178,70,'Load',24,'start','#ffb48f')}</g>
 <g class="part" id="hcol"><path d="${H}" ${st}/>${ax('M285 220H575')}${ax('M430 80V360')}</g>
 <g class="part" id="hollow"><rect x="620" y="140" width="150" height="150" ${st}/><rect x="642" y="162" width="106" height="106" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <circle cx="880" cy="215" r="82" ${st}/><circle cx="880" cy="215" r="60" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${ax('M605 215H965')}${ax('M695 120V310')}${ax('M880 120V310')}</g>
 <g class="part" id="channel"><path d="${C}" ${st}/><circle cx="72" cy="555" r="11" fill="#F5B800"/>${t(72,520,'SC',24,'middle','#F5B800')}</g>
 <g class="part" id="angle"><path d="${A}" ${st}/></g>
 <g class="part" id="tee"><path d="${T}" ${st}/></g>`,
 labels:[[150,395,'I-beam',150,342,'middle'],[430,395,'H column',430,342,'middle'],[784,395,'Hollow',784,250,'middle'],
         [195,730,'Channel',195,672,'middle'],[490,730,'Angle',470,662,'middle'],[815,730,'Tee',815,662,'middle']],
 steps:[['In an <b>I-section</b> the flanges resist most of the <b>bending moment</b> and the web resists shear.',['ibeam']],
        ['<b>H-sections</b> and <b>hollow sections</b> have balanced stiffness about both axes, so they resist buckling as columns.',['hcol','hollow']],
        ['<b>Channels</b> suit purlins and side rails, <b>angles</b> suit trusses and bracing, <b>tees</b> suit chords.',['channel','angle','tee']]],
 fact:['σ = M / Z','100 kN·m on a 506 cm³ welded I-section gives about 198 MPa.'],
 end:'I, H, channel, angle, tee and hollow sections, hot rolled vs cold formed, section properties and a worked I-section example.',
 caption:'I-beam, H column, channel, angle, tee or hollow section? Where each steel shape works hardest.',
 tags:['#SteelStructures','#CivilEngineering','#StructuralDesign','#IBeam','#ZentaEngineering']};
})();
