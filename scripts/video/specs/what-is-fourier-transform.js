// Video spec for /electronics-engineering/what-is-fourier-transform/. Facts from the article only.
// Top: 40 ms of the test record (10 V 50 Hz plus 2 V 150 Hz, fs 1000 Hz), white dots are samples every 2.5 ms shown.
// Middle: FFT block, data flows down. Bottom: one sided amplitude spectrum, 0 to 250 Hz, bars 10 V at 50 Hz and 2 V at 150 Hz.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const fx=f=>100+f/250*840; // spectrum x for frequency
BLUE['what-is-fourier-transform'] = {
 pill:'ELECTRONICS', title:'How the <em>Fourier Transform</em> Works',
 svg:`<g class="part" id="wave"><path d="M60 195H940" stroke="${LB}" stroke-width="3" opacity=".6"/>
  <path d="M60 195 L67 177 L75 159 L82 143 L89 129 L97 118 L104 109 L111 104 L119 100 L126 99 L133 100 L141 101 L148 103 L155 105 L163 107 L170 107 L177 107 L185 105 L192 103 L199 101 L207 100 L214 99 L221 100 L229 104 L236 109 L243 118 L251 129 L258 143 L265 159 L273 177 L280 195 L287 213 L295 231 L302 247 L309 261 L317 272 L324 281 L331 286 L339 290 L346 291 L353 290 L361 289 L368 287 L375 285 L383 283 L390 283 L397 283 L405 285 L412 287 L419 289 L427 290 L434 291 L441 290 L449 286 L456 281 L463 272 L471 261 L478 247 L485 231 L493 213 L500 195 L507 177 L515 159 L522 143 L529 129 L537 118 L544 109 L551 104 L559 100 L566 99 L573 100 L581 101 L588 103 L595 105 L603 107 L610 107 L617 107 L625 105 L632 103 L639 101 L647 100 L654 99 L661 100 L669 104 L676 109 L683 118 L691 129 L698 143 L705 159 L713 177 L720 195 L727 213 L735 231 L742 247 L749 261 L757 272 L764 281 L771 286 L779 290 L786 291 L793 290 L801 289 L808 287 L815 285 L823 283 L830 283 L837 283 L845 285 L852 287 L859 289 L867 290 L874 291 L881 290 L889 286 L896 281 L903 272 L911 261 L918 247 L925 231 L933 213 L940 195" fill="none" stroke="${TL}" stroke-width="7"/>
  <g><circle cx="60" cy="195" r="7" fill="#fff"/><circle cx="115" cy="102" r="7" fill="#fff"/><circle cx="170" cy="107" r="7" fill="#fff"/><circle cx="225" cy="102" r="7" fill="#fff"/><circle cx="280" cy="195" r="7" fill="#fff"/><circle cx="335" cy="288" r="7" fill="#fff"/><circle cx="390" cy="283" r="7" fill="#fff"/><circle cx="445" cy="288" r="7" fill="#fff"/><circle cx="500" cy="195" r="7" fill="#fff"/><circle cx="555" cy="102" r="7" fill="#fff"/><circle cx="610" cy="107" r="7" fill="#fff"/><circle cx="665" cy="102" r="7" fill="#fff"/><circle cx="720" cy="195" r="7" fill="#fff"/><circle cx="775" cy="288" r="7" fill="#fff"/><circle cx="830" cy="283" r="7" fill="#fff"/><circle cx="885" cy="288" r="7" fill="#fff"/><circle cx="940" cy="195" r="7" fill="#fff"/></g></g>
 <g class="part" id="fft"><path d="M500 300V345" stroke="${LB}" stroke-width="6"/><path class="flow" style="--p:.8s" d="M500 300V345" stroke="#fff" stroke-width="4" stroke-dasharray="8 10"/>
  <rect x="400" y="350" width="200" height="80" rx="14" fill="${NV}" stroke="${LB}" stroke-width="5"/>${t(500,402,'FFT',40)}
  <path d="M500 432V470" stroke="${LB}" stroke-width="6"/><path class="flow" style="--p:.8s" d="M500 432V470" stroke="#fff" stroke-width="4" stroke-dasharray="8 10"/>
  <path d="M486 462L500 482L514 462" fill="${LB}"/></g>
 <g class="part" id="axis"><path d="M100 700H950M100 700V495" stroke="${LB}" stroke-width="5"/>
  ${t(fx(0),736,'0',26)}${t(fx(50),736,'50',26)}${t(fx(150),736,'150',26)}${t(fx(250)-20,736,'250 Hz',26)}</g>
 <g class="part" id="b50"><rect x="${fx(50)-18}" y="510" width="36" height="190" fill="#F5B800"/>${t(fx(50)+30,560,'10 V',30,'start','#F5B800')}</g>
 <g class="part" id="b150"><rect x="${fx(150)-18}" y="662" width="36" height="38" fill="#F5B800"/>${t(fx(150),645,'2 V',30,'middle','#F5B800')}</g>`,
 labels:[[60,60,'Samples, fs 1000 Hz',200,100,'start'],[960,60,'40 ms of the record',800,268,'end'],[960,390,'Bins 1 Hz apart',602,390,'end'],[960,560,'Spectrum',760,690,'end']],
 steps:[['A sampled record mixes a <b>10 V, 50 Hz</b> sine and a <b>2 V, 150 Hz</b> sine.',['wave']],
        ['The <b>FFT</b> sorts the 1000 samples into frequency <b>bins</b> 1 Hz apart.',['fft','axis']],
        ['Each bar height is one sine amplitude: <b>10 V at 50 Hz</b> and <b>2 V at 150 Hz</b>.',['b50','b150']]],
 fact:['Δf = fs / N','1000 Hz over 1000 samples gives 1 Hz bins.'],
 end:'Bin spacing, scaling, spectral leakage, Hann and flat top windows, and a pump vibration example.',
 caption:'One record, two views: how the Fourier transform turns samples into a spectrum.',
 tags:['#FourierTransform','#FFT','#SignalProcessing','#ElectronicsEngineering','#ZentaEngineering']};
})();
