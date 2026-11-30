// Video spec for /mechanical-engineering/modes-of-heat-transfer/. Facts from the article only.
// Furnace wall example: firebrick 0.2 m thick, k = 1.2 W/m.K, inner face 800 C, outer face 100 C, room air 30 C.
// Conduction left to right through the wall (hot to cold); warm air rises along the hot outer face (natural convection);
// radiation leaves the outer face as waves. q = 42 kW for 10 m2, h = 60 W/m2K if convection alone.
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const wave=y=>'M452 '+y+' '+Array.from({length:22},(_,i)=>`q11 ${i%2?14:-14} 22 0`).join(' ');
let bricks='';for(let r=0;r<10;r++){const y=130+r*50;bricks+=`<path d="M280 ${y} H440" stroke="${LB}" stroke-width="2" opacity=".6"/>`+(r%2?`<path d="M360 ${y} V${y+50}" stroke="${LB}" stroke-width="2" opacity=".6"/>`:`<path d="M320 ${y} V${y+50} M400 ${y} V${y+50}" stroke="${LB}" stroke-width="2" opacity=".6"/>`);}
BLUE['modes-of-heat-transfer'] = {
 pill:'MECHANICAL', title:'How <em>Heat Transfer</em> Works',
 svg:`<g class="part" id="hot"><rect x="40" y="130" width="240" height="500" fill="#cf3f3a" opacity=".35"/>${t(160,370,'Furnace',28)}${t(160,100,'800 °C',28,'middle','#ffb3a8')}</g>
 <g class="part" id="wall"><rect x="280" y="130" width="160" height="500" fill="${TL}" stroke="${LB}" stroke-width="5"/>${bricks}
  <path d="M280 660 H440" stroke="${LB}" stroke-width="3" marker-start="url(#ah)" marker-end="url(#ah)"/>${t(360,700,'L = 0.2 m',24,'middle','#cfe6f5')}${t(450,100,'100 °C',28,'middle','#ffd9a8')}</g>
 <g class="part" id="cond">${[250,380,510].map(y=>`<path class="flow" d="M250 ${y} H468" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:1s"/>`).join('')}</g>
 <g class="part" id="conv">${t(870,100,'Air 30 °C',28,'middle','#cfe6f5')}${[505,560].map(x=>`<path class="flow" d="M${x} 620 C${x} 480 ${x+30} 330 ${x+10} 150" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:.9s"/>`).join('')}</g>
 <g class="part" id="rad">${[200,330,460,590].map(y=>`<path class="flow" d="${wave(y)}" stroke="#F5B800" stroke-width="4" fill="none" style="--p:.7s"/>`).join('')}</g>`,
 labels:[[60,590,'Conduction',300,512,'start'],[640,700,'Convection',570,560,'start'],[960,280,'Radiation',900,330,'end']],
 steps:[['<b>Conduction</b> carries heat through the wall from hot to cold: <b>q = k A ΔT ÷ L</b>.',['wall','cond']],
        ['<b>Convection</b> carries it from the surface into the moving air: <b>q = h A (Ts − T∞)</b>.',['conv']],
        ['<b>Radiation</b> leaves as infrared waves and needs no medium: q = εσA(Ts⁴ − Tsur⁴).',['rad']]],
 fact:['Wall loses q = 42 kW','Firebrick 0.2 m thick, k = 1.2 W/m·K, 10 m², faces at 800 and 100 °C.'],
 end:'Fourier, Newton and Stefan-Boltzmann laws, thermal resistance, a furnace wall example and a comparison table.',
 caption:'Every hot object loses heat three ways at once: conduction, convection and radiation. Here they are on one furnace wall.',
 tags:['#HeatTransfer','#Conduction','#Convection','#MechanicalEngineering','#ZentaEngineering']};
})();
