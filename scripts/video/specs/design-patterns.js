// Video spec for /computer-science/design-patterns/. Facts from the article only.
// Observer pattern: observers attach to the TemperatureSensor subject; when its reading changes,
// the subject calls update() on every attached observer (arrows run subject to observer).
(()=>{
const t=(x,y,s,fs=24,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${LB}" stroke-width="5"/>`;
const call=(d)=>`<path d="${d}" stroke="${LB}" stroke-width="8" fill="none"/><path class="flow" d="${d}" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>`;
const obs=[[70,'Display','show reading'],[320,'Logger','store reading'],[570,'HighTempAlarm','alarm if over 80 °C']];
BLUE['design-patterns'] = {
 pill:'COMPUTER SCIENCE', title:'How <em>Design Patterns</em> Work',
 svg:`<g class="part" id="subject">${box(40,270,320,200)}${t(200,330,'Temperature',30)}${t(200,368,'Sensor',30)}${t(200,410,'attach(), detach()',22)}${t(200,442,'list of observers',22)}
  <circle class="pulse" cx="330" cy="300" r="12" fill="#F5B800"/></g>
 <g class="part" id="observers">${obs.map(([y,n,d])=>box(630,y,330,120,TL)+t(795,y+52,n,28)+t(795,y+90,d+'',21)).join('')}</g>
 <g class="part" id="calls">${call('M360 320 L622 140')}${call('M360 370 H622')}${call('M360 420 L622 620')}</g>`,
 labels:[[200,560,'Subject',200,472,'middle'],[490,700,'update() calls',490,520,'middle'],[795,40,'Observers',795,68,'middle']],
 steps:[['A design pattern is a named, reusable fix. In <b>Observer</b>, one <b>subject</b> has many dependents.',['subject']],
        ['Each <b>observer</b> attaches to the subject and implements one <b>update()</b> method.',['observers','subject']],
        ['When the reading changes, the subject calls <b>update()</b> on every attached observer.',['subject','calls','observers']]],
 fact:['23 patterns, 3 groups','5 creational, 7 structural and 11 behavioral patterns in the 1994 GoF book.'],
 end:'The 23 GoF patterns, the four elements of a pattern, an Observer refactoring in Python and interview questions.',
 caption:'What are design patterns? Named, reusable fixes for problems every developer meets, with the Observer pattern as the example.',
 tags:['#DesignPatterns','#SoftwareDesign','#Programming','#ComputerScience','#ZentaEngineering']};
})();
