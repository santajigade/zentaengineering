// Video spec for /renewable-energy/solar-inverter-types/. Facts from the article only.
// Three simplified layouts as in the article figure: string inverter, microinverters, central inverter.
// Red lines are DC, teal lines are AC (as in the article). Power flows from panels to inverter to AC out (left to right).
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const DC='#ff6b6b';
const pv=(x,y,w=110,h=70)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${NV}" stroke="${LB}" stroke-width="3"/>
 <path d="M${x+w/3} ${y}V${y+h} M${x+2*w/3} ${y}V${y+h} M${x} ${y+h/2}H${x+w}" stroke="${LB}" stroke-width="1.5" opacity=".7"/>`;
const line=(d,c,p='.8s',arrow=false)=>`<path d="${d}" stroke="${c}" stroke-width="6" fill="none"${arrow?' marker-end="url(#ah)"':''}/><path class="flow" d="${d}" stroke="#fff" stroke-width="3" fill="none" style="--p:${p}"/>`;
const box=(x,y,w,h,s,fs=26)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>${t(x+w/2,y+h/2+fs*0.35,s,fs)}`;
// row 1: string
let r1=''; [40,170,300,430].forEach(x=>r1+=pv(x,75));
const s1=line('M95 145 V165 H225 V145 M225 75 V60 H355 V75 M355 145 V165 H485 V145 M485 75 V55 H610 V110 H635',DC,'1s');
// row 2: micro
let r2=''; [40,170,300,430].forEach(x=>{r2+=pv(x,290)+line(`M${x+55} 360 V380`,DC,'.4s')+`<rect x="${x+20}" y="380" width="70" height="40" rx="6" fill="${TL}" stroke="${LB}" stroke-width="3"/>`+t(x+55,409,'~',28)+line(`M${x+55} 420 V455`,TL,'.4s');});
// row 3: central
let r3=''; [[40,545],[140,545],[240,545],[40,640],[140,640],[240,640]].forEach(([x,y])=>r3+=pv(x,y,85,55));
BLUE['solar-inverter-types'] = {
 pill:'RENEWABLE ENERGY', title:'How <em>Solar Inverter Types</em> Work',
 svg:`<g class="part" id="string">${t(40,52,'String inverter',26,'start','#F5B800')}${s1}${r1}
  ${box(640,70,160,90,'Inverter')}${line('M800 115 H955',TL,'.6s',true)}${t(890,100,'AC',26)}</g>
 <g class="part" id="micro">${t(40,272,'Microinverters',26,'start','#F5B800')}${r2}${line('M95 455 H955',TL,'.8s',true)}${t(890,440,'AC',26)}
  ${t(745,345,'One per panel',26)}</g>
 <g class="part" id="central">${t(40,527,'Central inverter',26,'start','#F5B800')}${r3}
  ${line('M325 572 H400',DC,'.6s')}${line('M325 667 H400',DC,'.6s')}
  ${box(400,545,160,150,'',26)}${t(480,612,'Combiner',24)}${t(480,642,'box',24)}
  ${line('M560 620 H630',DC,'.6s')}${box(630,560,180,120,'',26)}${t(720,612,'Central',26)}${t(720,646,'MW scale',24)}
  ${line('M810 620 H955',TL,'.6s',true)}${t(890,605,'AC',26)}</g>`,
 labels:[[470,240,'DC',420,168,'middle']],
 steps:[['A <b>string inverter</b> takes panels in series, a few hundred to 1000 V DC, and converts it to AC.',['string']],
        ['<b>Microinverters</b> of 300 to 800 W sit under each panel, so shading on one panel does not affect the others.',['micro']],
        ['A <b>central inverter</b>, several hundred kW to over 5 MW, is fed by many strings through <b>combiner boxes</b>.',['central']]],
 fact:['N_max = V_dc,max ÷ V_oc,cold','1000 V ÷ 52.8 V gives up to 18 panels per string.'],
 end:'What every inverter does, string, central, micro, optimiser and hybrid types compared, and string sizing.',
 caption:'String, central or microinverter? How the main solar inverter types turn DC from panels into AC for homes and the grid.',
 tags:['#SolarEnergy','#SolarInverter','#Microinverter','#RenewableEnergy','#ZentaEngineering']};
})();
