// Video spec for /hmi-design-best-practices/. Facts from the article only.
// A high performance HMI screen: Level 1 to 4 navigation tabs, muted grey background with low contrast grey
// equipment laid out left to right in the flow direction, analog indicators showing each value against its
// normal range and alarm limits, a trend with a fixed scale, and bright red used only for the one alarm.
(()=>{
const txt=(x,y,t,s=24,a='middle',c='#1f2a33')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const EQ='#5f6b75', EF='#b8c1c8';
const tab=(i)=>{const x=75+i*150;return `<rect x="${x}" y="125" width="138" height="48" rx="8" fill="${i==1?'#5f6b75':'#c3cbd1'}" stroke="${EQ}" stroke-width="2"/>${txt(x+69,158,'Level '+(i+1),24,'middle',i==1?'#fff':'#1f2a33')}`;};
const ind=(x,name,v)=>`<rect x="${x}" y="215" width="44" height="260" fill="#d5dbe0" stroke="${EQ}" stroke-width="3"/>
 <rect x="${x}" y="290" width="44" height="110" fill="#7c8a95"/>
 <path d="M${x-6} 255 H${x+50} M${x-6} 440 H${x+50}" stroke="#1f2a33" stroke-width="4"/>
 <path d="M${x-26} ${v-14} L${x-4} ${v} L${x-26} ${v+14} Z" fill="#1f2a33"/>${txt(x+22,510,name,24)}`;
BLUE['hmi-design-best-practices'] = {
 pill:'AUTOMATION', title:'How Good <em>HMI Design</em> Works',
 svg:`<g class="part" id="monitor"><rect x="30" y="95" width="940" height="560" rx="22" fill="${NV}" stroke="${LB}" stroke-width="5"/>
  <path d="M450 655 H550 L565 705 H435 Z" fill="${TL}" stroke="${LB}" stroke-width="4"/><rect x="370" y="703" width="260" height="22" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="screen"><rect x="55" y="115" width="890" height="520" rx="8" fill="#9aa5ae"/></g>
 <g class="part" id="nav">${[0,1,2,3].map(tab).join('')}</g>
 <g class="part" id="process"><rect x="85" y="215" width="100" height="260" rx="40" fill="${EF}" stroke="${EQ}" stroke-width="4"/>
  <path d="M185 445 H300 M360 445 H430" stroke="${EQ}" stroke-width="10"/><circle cx="330" cy="445" r="30" fill="${EF}" stroke="${EQ}" stroke-width="4"/>
  <path d="M415 430 L440 445 L415 460 Z" fill="${EQ}"/>${txt(135,355,'Unit',24)}</g>
 <g class="part" id="ind">${ind(515,'Level',345)}${ind(625,'Temp',235)}</g>
 <g class="part" id="trend"><rect x="725" y="215" width="200" height="260" fill="#c3cbd1" stroke="${EQ}" stroke-width="3"/>
  <path d="M725 255 H925" stroke="#1f2a33" stroke-width="3" stroke-dasharray="10 8"/>
  <path d="M735 440 L765 432 L795 425 L825 410 L855 385 L885 330 L915 245" fill="none" stroke="#1f2a33" stroke-width="5" stroke-linejoin="round"/>${txt(825,510,'Trend',24)}</g>
 <g class="part" id="alarm"><path class="pulse" d="M680 235 L700 215 L720 235 L700 255 Z" fill="#e0301e" stroke="#fff" stroke-width="3"/>
  <rect x="75" y="545" width="850" height="68" rx="8" fill="#c3cbd1" stroke="${EQ}" stroke-width="2"/>
  <path class="pulse" d="M115 579 L137 557 L159 579 L137 601 Z" fill="#e0301e" stroke="#fff" stroke-width="3"/>${txt(185,589,'Alarm list: 1 high priority alarm',26,'start')}</g>`,
 labels:[[30,55,'Display levels 1 to 4',140,128,'start'],[770,55,'Value vs normal range',647,213,'middle'],
         [30,740,'Red only for alarms',137,606,'start']],
 steps:[['ISA-101 sorts screens into <b>4 levels</b>: area overview, unit control, unit detail, and support and diagnostic.',['nav']],
        ['A <b>grey background</b> keeps bright colour for <b>alarms only</b>. Values show against normal ranges and trends.',['screen','ind','trend']],
        ['An <b>alarm flood</b> is 10 or more alarms in 10 minutes for one operator. About 6 an hour is acceptable.',['alarm']]],
 fact:['Flood: 10 or more alarms in 10 min','Typical priority target: about 80% low, 15% medium and 5% high.'],
 end:'The ISA-101 lifecycle, display hierarchy, colour and layout rules, alarm rate benchmarks and an upgrade path.',
 caption:'Grey screens, colour only for alarms, values in context: the core of high performance HMI design.',
 tags:['#HMI','#SCADA','#ISA101','#AlarmManagement','#ZentaEngineering']};
})();
