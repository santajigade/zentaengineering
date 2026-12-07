// Video spec for /chemical-engineering/pinch-analysis/. Facts from the article only.
// Composite curves drawn to scale from the worked example (dTmin 10 K): hot composite (0,30)(120,60)(660,150)(720,180),
// cold composite (120,20)(300,80)(740,135)(765,140) in (kW, °C). Pinch at H = 300 kW, hot 90 °C, cold 80 °C.
// Hot composite flows from high to low temperature (being cooled), cold composite from low to high (being heated).
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const X=h=>(110+h*820/765).toFixed(1), Y=T=>(660-(T-20)*3.625).toFixed(1);
const pts=a=>a.map(([h,T])=>`${X(h)} ${Y(T)}`).join(' L');
const hot='M'+pts([[720,180],[660,150],[120,60],[0,30]]), cold='M'+pts([[120,20],[300,80],[740,135],[765,140]]);
const HC='#ff8a7a';
const bar=(h1,h2,y)=>`<path d="M${X(h1)} ${y} H${X(h2)} M${X(h1)} ${y-12} V${y+12} M${X(h2)} ${y-12} V${y+12}" stroke="#fff" stroke-width="4"/>`;
BLUE['pinch-analysis'] = {
 pill:'CHEMICAL', title:'How <em>Pinch Analysis</em> Works',
 svg:`<g class="part" id="axes"><path d="M90 680 H965 M90 680 V30" stroke="${LB}" stroke-width="5"/>${t(110,50,'T (°C)',28,'start')}${t(960,665,'H (kW)',28,'end')}</g>
 <g class="part" id="hot"><path d="${hot}" stroke="${HC}" stroke-width="9" fill="none" stroke-linejoin="round"/><path class="flow" d="${hot}" stroke="#fff" stroke-width="3" fill="none" style="--p:1s"/></g>
 <g class="part" id="cold"><path d="${cold}" stroke="${LB}" stroke-width="9" fill="none" stroke-linejoin="round"/><path class="flow" d="${cold}" stroke="#fff" stroke-width="3" fill="none" style="--p:1s"/></g>
 <g class="part" id="pinch"><circle class="pulse" cx="${X(300)}" cy="424" r="36" fill="none" stroke="#F5B800" stroke-width="5" stroke-dasharray="10 7"/></g>
 <g class="part" id="recov">${bar(120,720,712)}${t(X(420),748,'Heat recovered',26)}</g>
 <g class="part" id="util">${bar(720,765,32)}${t(860,40,'QH,min 45 kW',26,'end','#ff8a7a')}${bar(0,120,712)}${t(X(60),748,'QC,min 120 kW',26,'start',LB)}</g>`,
 labels:[[500,600,'Pinch, ΔTmin = 10 K',X(300),450,'start'],[320,250,'Hot composite',500,368,'middle'],[960,520,'Cold composite',800,287,'end']],
 steps:[['<b>Hot streams</b> must be cooled and <b>cold streams</b> heated. Each set adds into one <b>composite curve</b>.',['hot','cold','axes']],
        ['The cold curve slides until it is <b>ΔTmin</b> below the hot curve. That closest point is the <b>pinch</b>.',['cold','pinch']],
        ['The overlap is the <b>heat recovered</b>. The ends are the minimum <b>hot and cold utility</b>.',['recov','util']]],
 fact:['QH,min 45 kW, QC,min 120 kW','Four stream example, ΔTmin = 10 K, pinch at 90 °C hot and 80 °C cold.'],
 end:'Composite curves, the problem table method on a four stream example and the three golden rules of pinch design.',
 caption:'What is pinch analysis? Composite curves show how much heat streams can swap and the minimum steam and cooling a plant needs.',
 tags:['#ChemicalEngineering','#PinchAnalysis','#HeatIntegration','#EnergyEfficiency','#ZentaEngineering']};
})();
