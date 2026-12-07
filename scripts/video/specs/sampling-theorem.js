// Video spec for /electronics-engineering/sampling-theorem/. Facts from the article only.
// Top: signal chain left to right (analog input, anti-aliasing low-pass filter, ADC at fs, digital data).
// Bottom: the article's example, a 700 Hz cosine sampled at 1000 Hz over 0 to 10 ms. The 11 samples lie exactly on a 300 Hz cosine (alias).
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const wave=f=>'M'+Array.from({length:601},(_,i)=>(60+i*1.5).toFixed(1)+' '+(500-180*Math.cos(2*Math.PI*f*i*1.5/900*0.01)).toFixed(1)).join(' L');
const dots=Array.from({length:11},(_,k)=>`<circle class="pulse" cx="${60+90*k}" cy="${(500-180*Math.cos(2*Math.PI*0.7*k)).toFixed(1)}" r="13" fill="#fff" stroke="${NV}" stroke-width="3"/>`).join('');
const box=(x,w,fill,a,b)=>`<rect x="${x}" y="40" width="${w}" height="110" rx="10" fill="${fill}" stroke="${LB}" stroke-width="5"/>${t(x+w/2,87,a,26)}${t(x+w/2,123,b,26)}`;
BLUE['sampling-theorem'] = {
 pill:'ELECTRONICS', title:'How the <em>Sampling Theorem</em> Works',
 svg:`<g class="part" id="chain">${box(30,170,NV,'Analog','input')}${box(735,235,NV,'Digital','data')}
  <path d="M200 95 H250 M480 95 H530 M685 95 H735" stroke="${LB}" stroke-width="5"/>
  <path class="flow" d="M200 95 H250 M480 95 H530 M685 95 H735" stroke="#fff" stroke-width="3" style="--p:.6s"/></g>
 <g class="part" id="filter">${box(250,230,TL,'Anti-aliasing','low-pass filter')}</g>
 <g class="part" id="adc">${box(530,155,'#c98f00','ADC','at fs')}</g>
 <g class="part" id="axes"><path d="M60 500 H960 M60 300 V700" stroke="${LB}" stroke-width="3"/>${t(510,745,'Time, 0 to 10 ms (one sample every 1 ms)',24)}</g>
 <g class="part" id="w700"><path d="${wave(700)}" stroke="${TL}" stroke-width="5" fill="none"/></g>
 <g class="part" id="w300"><path d="${wave(300)}" stroke="#ef4444" stroke-width="5" fill="none" stroke-dasharray="16 10"/></g>
 <g class="part" id="dots">${dots}</g>
`,
 labels:[[60,240,'700 Hz input',189,322,'start'],[500,240,'300 Hz alias',360,322,'middle'],[960,240,'Samples at 1000 Hz',960,320,'end']],
 steps:[['Sample faster than <b>2 × fmax</b> and a band-limited signal can be rebuilt exactly from its samples.',['chain','adc']],
        ['Sample too slowly and you get <b>aliasing</b>: a 700 Hz input sampled at 1000 Hz looks like 300 Hz.',['w700','dots','w300']],
        ['An analog <b>anti-aliasing filter</b> before the ADC removes content above fs / 2, since aliases cannot be removed later.',['filter']]],
 fact:['f<sub>s</sub> &gt; 2 × f<sub>max</sub>','The Nyquist frequency fs / 2 is the highest frequency without ambiguity.'],
 end:'The Nyquist-Shannon theorem, aliasing, alias frequency maths, anti-aliasing filters and a 50 Hz example.',
 caption:'Why must you sample faster than twice the highest frequency? Sample too slowly and a 700 Hz signal shows up as a false 300 Hz.',
 tags:['#SamplingTheorem','#Nyquist','#Aliasing','#SignalProcessing','#ZentaEngineering']};
})();
