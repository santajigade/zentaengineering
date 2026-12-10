// Video spec for /electronics-engineering/flip-flops-explained/. Facts from the article only.
// Left: positive edge triggered D flip-flop symbol (D, clock with dynamic indicator triangle, Q, Q').
// Right: timing diagram. Rising clock edges at x 440, 560, 680, 800, 920. Q copies D at each rising edge only:
// 440 D=0 Q=0; 560 D=1 Q=1; short low D pulse 600 to 640 between edges is ignored; 680 D=1 Q stays 1;
// 800 D=0 Q=0; 920 D=1 Q=1. Shaded window around the 800 edge on D shows setup and hold. A cursor sweeps time.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const wave=(y,pts)=>{let d=`M380 ${pts[0][1]?y:y+70}`;let lv=pts[0][1];for(const [x,v] of pts.slice(1)){d+=` H${x} V${v?y:y+70}`;lv=v;}return d+' H970';};
const E=[440,560,680,800,920];
let clk=[[380,0]];for(const e of E){clk.push([e,1],[e+60,0]);}
const D=[[380,0],[500,1],[600,0],[640,1],[740,0],[860,1]];
const Q=[[380,0],[568,1],[808,0],[928,1]];
BLUE['flip-flops-explained'] = {
 pill:'ELECTRONICS', title:'How a <em>D Flip-Flop</em> Works',
 svg:`<style>.cur{animation:cur 5s linear infinite}@keyframes cur{from{transform:translateX(0)}to{transform:translateX(580px)}}</style>
 <g class="part" id="ff"><rect x="60" y="170" width="220" height="420" rx="14" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M20 260H60M20 500H60M280 260H330M280 500H330" stroke="${LB}" stroke-width="5"/>
  <path d="M60 478L88 500L60 522" fill="none" stroke="#fff" stroke-width="4"/>
  ${t(78,270,'D',30,'start')}${t(100,510,'CLK',24,'start')}${t(262,270,'Q',30,'end')}${t(262,510,'Q′',30,'end')}${t(170,395,'D FF',30,'middle','#F5B800')}</g>
 <g class="part" id="edges">${E.map(e=>`<path d="M${e} 110V660" stroke="#cfe6f5" stroke-width="2" stroke-dasharray="6 8" opacity=".7"/>`).join('')}</g>
 <g class="part" id="clkw"><path d="${wave(130,clk)}" fill="none" stroke="#fff" stroke-width="5"/>${t(350,180,'CLK',24,'end')}
  ${E.map(e=>`<path d="M${e-9} 176L${e} 160L${e+9} 176" fill="none" stroke="#F5B800" stroke-width="4"/>`).join('')}</g>
 <g class="part" id="dw"><rect x="770" y="345" width="45" height="90" fill="#ff8a50" opacity=".35"/><path d="${wave(355,D)}" fill="none" stroke="${LB}" stroke-width="5"/>${t(350,405,'D',26,'end')}</g>
 <g class="part" id="qw"><path d="${wave(570,Q)}" fill="none" stroke="#F5B800" stroke-width="5"/>${t(350,620,'Q',26,'end')}</g>
 <g class="part" id="cur"><g class="cur"><path d="M390 110V660" stroke="#fff" stroke-width="3"/></g></g>`,
 labels:[[30,120,'D flip-flop',150,170,'start'],[970,72,'Rising edge',560,150,'end'],[540,300,'Ignored pulse',620,425,'middle'],[970,515,'Setup and hold',815,425,'end']],
 steps:[['A <b>flip-flop</b> stores one bit and samples its inputs only at the active <b>clock edge</b>.',['ff','clkw','edges']],
        ['At each <b>rising edge</b> Q takes the value of D; a short pulse on D between edges is <b>ignored</b>.',['dw','qw']],
        ['D must be stable for the <b>setup</b> and <b>hold</b> times around the edge, or Q can go <b>metastable</b>.',['dw','edges']]],
 fact:['Q<sub>n+1</sub> = D','Q holds the value of D from the last active edge.'],
 end:'SR, JK, D and T flip-flops, truth tables, characteristic equations, timing rules and a ripple counter example.',
 caption:'Edge triggered memory: how a D flip-flop copies its input only at the clock edge.',
 tags:['#FlipFlop','#DigitalElectronics','#SequentialLogic','#ElectronicsEngineering','#ZentaEngineering']};
})();
