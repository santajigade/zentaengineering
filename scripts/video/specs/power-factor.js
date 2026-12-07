// Video spec for /electrical-engineering/power-factor/. Facts from the article only.
// Top left: voltage and current waves, current lagging by phi = acos(0.75) = 41.4 deg (inductive load).
// Bottom left: power triangle to scale for the worked example: P 500 kW, Q1 441 kvar (PF 0.75), Q2 164.5 kvar (PF 0.95), Qc 277 kvar.
// Right: single line: supply feeds a motor; a shunt capacitor bank supplies the leading kvar to the motor locally.
(()=>{
const txt=(x,y,t,s=28,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const wave=(x0,x1,cy,A,ph)=>{let d='';for(let x=x0;x<=x1;x+=4){const t=(x-x0)/(x1-x0)*4*Math.PI;d+=(d?' L':'M')+x+' '+(cy-A*Math.sin(t-ph)).toFixed(1);}return d;};
const ph=Math.acos(0.75);
const OX=60,OY=690,K=0.8; // 0.8 px per kW or kvar
const PX=OX+500*K, Q1=OY-441*K, Q2=OY-164.5*K;
BLUE['power-factor'] = {
 pill:'ELECTRICAL', title:'How <em>Power Factor</em> Works',
 svg:`<g class="part" id="waves"><path d="M40 160 H500" stroke="${LB}" stroke-width="2" opacity=".6"/>
  <path d="${wave(40,500,160,95,0)}" fill="none" stroke="#fff" stroke-width="5"/>
  <path d="${wave(40,500,160,65,ph)}" fill="none" stroke="#F5B800" stroke-width="5"/>
  ${txt(60,60,'V',30,'#fff','start')}${txt(110,60,'I',30,'#F5B800','start')}</g>
 <g class="part" id="ptri"><path d="M${OX} ${OY} H${PX}" stroke="${LB}" stroke-width="8"/>
  <path d="M${PX} ${OY} V${Q2}" stroke="${LB}" stroke-width="8"/>
  <path d="M${OX} ${OY} L${PX} ${Q1}" stroke="#fff" stroke-width="6" opacity=".55" stroke-dasharray="14 10"/>
  <path d="M${OX} ${OY} L${PX} ${Q2}" stroke="#fff" stroke-width="7"/>
  <path d="M${OX+90} ${OY} A90 90 0 0 0 ${(OX+90*Math.cos(ph)).toFixed(1)} ${(OY-90*Math.sin(ph)).toFixed(1)}" fill="none" stroke="#F5B800" stroke-width="4"/>
  ${txt(66,622,'φ1',28,'#F5B800','start')}
  ${txt(140,470,'S1: PF 0.75',26,'#fff','start')}${txt(250,668,'S2: PF 0.95',26,'#fff','start')}
  ${txt((OX+PX)/2,OY+36,'P = 500 kW',26)}</g>
 <g class="part" id="qc"><path d="M${PX} ${Q1} V${Q2}" stroke="${TL}" stroke-width="10"/>
  <path class="flow" d="M${PX} ${Q1} V${Q2-6}" stroke="#fff" stroke-width="3" style="--p:1s"/>
  ${txt(PX+14,Q1+40,'Qc 277 kvar',26,'#fff','start')}</g>
 <g class="part" id="supply"><circle cx="760" cy="80" r="42" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M735 80 c8 -22 17 -22 25 0 s17 22 25 0" fill="none" stroke="#fff" stroke-width="4"/>
  <path d="M760 122 V250 M620 250 H930" stroke="${LB}" stroke-width="8"/>
  <path class="flow" d="M760 125 V250 H660 V440" fill="none" stroke="#fff" stroke-width="3" style="--p:1s"/>
  ${txt(780,195,'928 A → 732 A',26,'#fff','start')}</g>
 <g class="part" id="motor"><path d="M660 250 V440" stroke="${LB}" stroke-width="8"/>
  <circle cx="660" cy="500" r="60" fill="${TL}" stroke="${LB}" stroke-width="5"/>${txt(660,514,'M',40)}
  <path d="M660 560 V690 M630 690 H690" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="cap"><path d="M880 250 V430 M880 470 V690 M850 690 H910" stroke="${LB}" stroke-width="8" fill="none"/>
  <path d="M835 430 H925 M835 470 H925" stroke="#fff" stroke-width="10"/>
  <path d="M880 425 V280 H700 V440" fill="none" stroke="${TL}" stroke-width="6"/>
  <path class="flow" d="M880 425 V280 H700 V440" fill="none" stroke="#F5B800" stroke-width="3" style="--p:.8s"/>
  ${txt(790,320,'kvar',26,'#F5B800')}</g>`,
 labels:[[300,292,'Current lags voltage',300,232,'middle'],[560,600,'Q',PX+6,620,'start'],
         [880,560,'Capacitor bank',880,475,'middle'],[560,740,'Motor load',640,560,'start']],
 steps:[['<b>Power factor</b> is real power over apparent power: PF = P ÷ S = <b>cos φ</b>, the angle between V and I.',['waves','ptri']],
        ['<b>Induction motors</b> draw lagging magnetising current, so a low PF means more current for the same work.',['motor','supply','waves']],
        ['<b>Capacitors</b> supply leading kvar: 277 kvar lifts 500 kW from 0.75 to 0.95 and cuts 928 A to 732 A.',['cap','qc','supply']]],
 fact:['Qc = P (tan φ1 − tan φ2)','Capacitor rating to raise the power factor from cos φ1 to cos φ2.'],
 end:'Real, reactive and apparent power, causes and effects of low power factor, capacitor sizing and practical cautions.',
 caption:'Why a low power factor costs money, and how a capacitor bank corrects it. Power factor explained with a worked example.',
 tags:['#PowerFactor','#ElectricalEngineering','#ReactivePower','#EngineeringStudents','#ZentaEngineering']};
})();
