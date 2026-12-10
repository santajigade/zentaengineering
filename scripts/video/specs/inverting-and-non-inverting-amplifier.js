// Video spec for /inverting-and-non-inverting-amplifier/. Facts from the article only.
// Top: inverting amplifier. Vin through Rin to the inverting input (virtual ground), Rf from output back to it,
// + input grounded. For a positive input, current Vin/Rin flows through Rin then Rf to the output, which goes negative.
// Bottom: non-inverting amplifier. Vin to the + input; Rf from output to the inverting input and Rg from it to ground,
// so for a positive output current flows from the output through Rf and Rg to ground. Waveforms: inverted vs in phase.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const zz=(x1,y,x2)=>{const n=6,d=(x2-x1)/n;let p=`M${x1} ${y}`;for(let i=0;i<n;i++)p+=` L${x1+d*(i+0.5)} ${y+(i%2?16:-16)}`;return p+` L${x2} ${y}`;};
const opa=(y0,topSign,botSign)=>`<path d="M380 ${y0} L380 ${y0+180} L560 ${y0+90} Z" fill="${NV}" stroke="${LB}" stroke-width="5" stroke-linejoin="round"/>
 ${txt(408,y0+54,topSign,38)}${txt(408,y0+152,botSign,38)}`;
const gnd=(x,y)=>`<path d="M${x-26} ${y}H${x+26} M${x-16} ${y+10}H${x+16} M${x-7} ${y+20}H${x+7}" stroke="${LB}" stroke-width="4"/>`;
const sine=(x0,yc,a,w,inv)=>{let p='';for(let i=0;i<=60;i++){const x=x0+w*i/60,y=yc-(inv?-1:1)*a*Math.sin(2*Math.PI*i/30);p+=(i?' L':'M')+x.toFixed(1)+' '+y.toFixed(1);}return p;};
BLUE['inverting-and-non-inverting-amplifier'] = {
 pill:'ELECTRONICS', title:'How <em>Inverting and Non-Inverting Amplifiers</em> Work',
 svg:`${txt(40,80,'INVERTING',28,'#cfe6f5','start')}${txt(40,425,'NON-INVERTING',28,'#cfe6f5','start')}
 <g class="part" id="opa1">${opa(110,'−','+')}<path d="M380 250H340V280" fill="none" stroke="${LB}" stroke-width="4"/>${gnd(340,282)}</g>
 <g class="part" id="inv"><circle cx="40" cy="150" r="8" fill="#fff"/><path d="${zz(110,150,260)}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
  <path d="M48 150H110 M260 150H380 M320 150V60H420 M560 60H640V200 M560 200H700" fill="none" stroke="${LB}" stroke-width="4"/>
  <path d="${zz(420,60,560)}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><circle cx="320" cy="150" r="8" fill="#F5B800"/><circle cx="700" cy="200" r="8" fill="#fff"/>
  ${txt(185,120,'Rin',26)}${txt(490,112,'Rf',26)}${txt(40,200,'Vin',26,'#fff','start')}
  <path class="flow" d="M48 150H320V60H640V200" fill="none" stroke="#F5B800" stroke-width="3" style="--p:.8s"/></g>
 <g class="part" id="w1"><path d="M730 200H970" stroke="${LB}" stroke-width="2" opacity=".6"/><path d="${sine(730,200,30,240,false)}" fill="none" stroke="#cfe6f5" stroke-width="4"/>
  <path d="${sine(730,200,80,240,true)}" fill="none" stroke="#F5B800" stroke-width="6"/>${txt(970,320,'Vout',26,'#F5B800','end')}${txt(730,320,'Vin',26,'#cfe6f5','start')}</g>
 <g class="part" id="opa2">${opa(445,'+','−')}</g>
 <g class="part" id="ninv"><circle cx="40" cy="490" r="8" fill="#fff"/><path d="M48 490H380" stroke="${LB}" stroke-width="4"/>
  <path d="M340 590H380 M340 590V690H420 M560 690H640V535 M560 535H700 M340 590H300 M160 590H130V620" fill="none" stroke="${LB}" stroke-width="4"/>
  <path d="${zz(160,590,300)}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="${zz(420,690,560)}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
  ${gnd(130,622)}<circle cx="340" cy="590" r="8" fill="#F5B800"/><circle cx="700" cy="535" r="8" fill="#fff"/>
  ${txt(230,555,'Rg',26)}${txt(490,738,'Rf',26)}${txt(40,535,'Vin',26,'#fff','start')}
  <path class="flow" d="M640 535V690H340V590H130V620" fill="none" stroke="#F5B800" stroke-width="3" style="--p:.8s"/></g>
 <g class="part" id="w2"><path d="M730 535H970" stroke="${LB}" stroke-width="2" opacity=".6"/><path d="${sine(730,535,30,240,false)}" fill="none" stroke="#cfe6f5" stroke-width="4"/>
  <path d="${sine(730,535,80,240,false)}" fill="none" stroke="#F5B800" stroke-width="6"/>${txt(970,655,'Vout',26,'#F5B800','end')}${txt(730,655,'Vin',26,'#cfe6f5','start')}</g>`,
 labels:[[40,290,'Virtual ground',316,158,'start'],[970,60,'Inverted',900,140,'end'],[970,400,'In phase',880,470,'end']],
 steps:[['With <b>negative feedback</b>, the op-amp holds both inputs at the same voltage and <b>no current</b> flows into them.',['opa1','opa2']],
        ['<b>Inverting</b>: Rin feeds a <b>virtual ground</b>, so the gain is −Rf / Rin and the output is inverted.',['inv','w1']],
        ['<b>Non-inverting</b>: Rf and Rg feed back part of the output, so the gain is <b>1 + Rf / Rg</b>, in phase.',['ninv','w2']]],
 fact:['A<sub>v</sub> = −R<sub>f</sub> / R<sub>in</sub>','Non-inverting gain is 1 + Rf / Rg, always 1 or more.'],
 end:'Golden rules, both gain equations, a side by side comparison, bandwidth, slew rate and resistor choice.',
 caption:'Two resistors set the gain: how inverting and non-inverting op-amp amplifiers work.',
 tags:['#OpAmp','#Electronics','#AnalogElectronics','#Amplifier','#ZentaEngineering']};
})();
