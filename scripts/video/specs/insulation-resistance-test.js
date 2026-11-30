// Video spec for /electrical-engineering/insulation-resistance-test/. Facts from the article only.
// Tester applies DC between conductor (line lead) and earth (earth lead to the cable sheath). The indicated resistance
// rises with time as charging and absorption currents decay. Graph: 1 min 800 MOhm, 10 min 2400 MOhm, PI = 3.0.
// Curve drawn as IR = 800 x t^0.477 (passes both example points; illustrative shape only, time axis linear 0 to 10 min).
(()=>{
const t=(x,y,s,fs=22,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const OX=600,OY=500,KX=34,KY=340/2400;
const pt=m=>[OX+m*KX, OY-800*Math.pow(m,Math.log10(3))*KY];
const curve='M'+Array.from({length:41},(_,i)=>pt(i/4).map(v=>v.toFixed(1)).join(' ')).join(' L');
const [x1,y1]=pt(1),[x10,y10]=pt(10);
BLUE['insulation-resistance-test'] = {
 pill:'ELECTRICAL', title:'How an <em>Insulation Resistance Test</em> Works',
 svg:`<style>.irc{stroke-dasharray:1;stroke-dashoffset:1;animation:irc 6s linear infinite}@keyframes irc{0%{stroke-dashoffset:1}80%,100%{stroke-dashoffset:0}}</style>
 <g class="part" id="tester"><rect x="60" y="90" width="290" height="170" rx="16" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <rect x="85" y="110" width="240" height="80" rx="8" fill="#0b2545" stroke="${LB}" stroke-width="3"/>${t(300,165,'MΩ',30,'end','#F5B800')}${t(110,165,'500 V DC',24,'start','#cfe6f5')}
  <circle cx="130" cy="230" r="14" fill="#fff"/><circle cx="280" cy="230" r="14" fill="#fff"/>${t(160,238,'E',24,'start')}${t(250,238,'L',24,'end')}</g>
 <g class="part" id="leads"><path d="M130 244 V432" stroke="#2e9e5b" stroke-width="6" fill="none"/><path d="M280 244 V330 H540 V475 H522" stroke="#cf3f3a" stroke-width="6" fill="none"/>
  <path d="M130 520 V560 M108 560 H152 M116 572 H144 M124 584 H136" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="cable"><rect x="60" y="432" width="400" height="88" rx="10" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <rect x="60" y="452" width="420" height="48" fill="${TL}" stroke="${LB}" stroke-width="3"/><rect x="60" y="467" width="460" height="18" fill="#fff"/></g>
 <g class="part" id="graph"><path d="M${OX} 140 V${OY} H${OX+10*KX+20}" stroke="${LB}" stroke-width="4" fill="none"/>
  ${t(OX-12,150,'IR',22,'end','#cfe6f5')}${t(OX+10*KX,OY+36,'10 min',20,'middle','#cfe6f5')}${t(x1,OY+36,'1 min',20,'middle','#cfe6f5')}${t(OX+170,OY+70,'time',22,'middle','#cfe6f5')}
  <path d="M${x1} ${OY} V${y1} M${x10} ${OY} V${y10}" stroke="${LB}" stroke-width="2" stroke-dasharray="6 6" opacity=".7"/>
  <path class="irc" pathLength="1" d="${curve}" stroke="#fff" stroke-width="6" fill="none"/>
  <circle cx="${x1}" cy="${y1}" r="8" fill="#F5B800"/><circle cx="${x10}" cy="${y10}" r="8" fill="#F5B800"/></g>`,
 labels:[[370,70,'Insulation tester',340,96,'start'],[420,305,'Line lead',400,330,'start'],[280,640,'Cable insulation',260,505,'start'],
         [720,450,'1 min: 800 MΩ',x1+6,y1,'start'],[940,110,'10 min: 2400 MΩ',x10,y10-10,'end']],
 steps:[['The tester applies a <b>DC voltage</b>, here 500 V, between conductor and earth and measures the tiny current.',['tester','leads','cable']],
        ['Charging and absorption currents die away, so the <b>reading rises</b> towards the leakage limit.',['graph']],
        ['<b>PI = IR 10 min ÷ IR 1 min</b> = 2400 ÷ 800 = 3.0, above the IEEE 43 minimum of 2.0.',['graph']]],
 fact:['PI = 2400 ÷ 800 = 3.0','415 V motor winding tested at 500 V DC. Above the IEEE 43 minimum of 2.0, so dry, clean insulation.'],
 end:'Test voltages, PI and DAR, IEEE 43 minimum values, temperature effects, safe procedure and cable testing.',
 caption:'Why does a megger reading keep climbing? Charging and absorption currents fade, and the polarization index tells you if insulation is healthy.',
 tags:['#InsulationResistance','#MeggerTest','#PolarizationIndex','#ElectricalEngineering','#ZentaEngineering']};
})();
