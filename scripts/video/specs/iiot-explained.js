// Video spec for /automation-robotics/iiot-explained/. Facts from the article only.
// ISA-95 levels 0 to 4 stacked on the left; level 1 sensor data goes sideways to an edge gateway,
// then up to cloud data management and analysis (MQTT or OPC UA PubSub). Data flows upward.
(()=>{
const T=(x,y,t,s=26,a='start',c='#fff',w=800)=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="${w}" font-size="${s}">${t}</text>`;
const lv=[[4,'Business, ERP','hours to days'],[3,'Operations, MES','minutes'],[2,'Control, PLC, DCS','seconds'],[1,'Sensors, valves','milliseconds'],[0,'Physical process','machines']];
const box=(i,[n,a,b])=>{const y=40+i*128;const hi=n===1;
 return `<rect x="40" y="${y}" width="440" height="104" rx="12" fill="${hi?TL:NV}" stroke="${LB}" stroke-width="4"/>`+
  T(62,y+44,`Level ${n}: ${a}`,28)+T(62,y+82,b,24,'start','#bfe6ff',700);};
BLUE['iiot-explained'] = {
 pill:'AUTOMATION', title:'How <em>IIoT</em> Works',
 svg:`<g class="part" id="levels">${lv.map((l,i)=>box(i,l)).join('')}</g>
 <g class="part" id="gateway"><rect x="600" y="424" width="340" height="104" rx="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  ${T(770,468,'Edge gateway',30,'middle')}${T(770,506,'receives and sends',24,'middle','#fff',700)}</g>
 <g class="part" id="cloud"><rect x="600" y="40" width="370" height="150" rx="18" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${T(785,100,'Data management',30,'middle')}${T(785,145,'and analysis',30,'middle')}</g>
 <g class="part" id="links">
  <path d="M480 476 H590" stroke="#fff" stroke-width="8" marker-end="url(#ahw)"/>
  <path class="flow" d="M480 476 H590" stroke="${LB}" stroke-width="4" style="--p:1s"/>
  <path d="M770 424 V200" stroke="#fff" stroke-width="8" marker-end="url(#ahw)"/>
  <path class="flow" d="M770 424 V200" stroke="${LB}" stroke-width="4" style="--p:1s"/>
  <circle class="pulse" cx="520" cy="476" r="12" fill="#F5B800"/></g>`,
 labels:[[750,320,'MQTT, OPC UA',770,330,'end'],[800,610,'IIoT path',775,535,'start']],
 steps:[['IIoT applies IoT to industry: <b>edge sensors</b>, a <b>gateway</b> and <b>data analysis</b>.',['levels','gateway','cloud']],
        ['ISA-95 stacks the plant in <b>levels 0 to 4</b>, from the machines up to the ERP.',['levels']],
        ['A <b>gateway</b> sends level 1 data by <b>MQTT or OPC UA</b> up to cloud analysis.',['gateway','links','cloud']]],
 fact:['1,036,800 messages a day','120 sensors every 10 s. One minute averages cut it to 172,800.'],
 end:'ISA-95 levels, edge, gateway and cloud, MQTT and OPC UA, a traffic sum and a checklist.',
 caption:'Where does IIoT data go after the sensor? ISA-95 levels, gateways, MQTT and OPC UA explained.',
 tags:['#IIoT','#Industry40','#MQTT','#Automation','#ZentaEngineering']};
})();
