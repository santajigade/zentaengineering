// Video spec for /automation-robotics/plc-vs-dcs/. Facts from the article only.
// Left: PLC system (sensors, local I/O, PLC CPU scan cycle, motors and valves, separate HMI with mapped tags).
// Right: DCS (operator, engineer and historian stations on a redundant A + B network with one database,
// controllers in primary + standby pairs, I/O, field devices). Worked example: DCS 4.35 against PLC 3.00.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,f=NV,s=LB)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${f}" stroke="${s}" stroke-width="4"/>`;
BLUE['plc-vs-dcs'] = {
 pill:'AUTOMATION', title:'How <em>PLC vs DCS</em> Compare',
 svg:`<path d="M500 40V600" stroke="${LB}" stroke-width="3" stroke-dasharray="10 8" opacity=".6"/>
 <g class="part" id="plc">
  ${box(140,90,240,70,'#0b2545')}${t(260,136,'HMI or SCADA',26)}
  ${box(140,230,240,110,TL)}${t(225,278,'PLC CPU',28)}${t(225,314,'scan cycle',24)}
  <g class="spin-cw" style="--p:2.4s"><circle cx="335" cy="285" r="26" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="120 44"/><path d="M361 278l0 16l-12 -9z" fill="#fff"/></g>
  ${box(140,380,240,60,'#3d3510','#F5B800')}${t(260,420,'Local I/O',26)}
  ${box(40,520,190,70)}${t(135,564,'Sensors',26)}
  ${box(290,520,190,70)}${t(385,564,'Motors',26)}
  <path d="M260 160V230" stroke="${LB}" stroke-width="5" stroke-dasharray="8 6"/>${t(275,205,'tags mapped',24,'start',LB)}
  <path d="M260 340V380" stroke="${LB}" stroke-width="5"/>
  <path class="flow" d="M135 520V480H210V448" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  <path class="flow" d="M310 448V480H385V512" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="dcs">
  ${box(530,60,130,64,'#0b2545')}${t(595,102,'Operator',24)}
  ${box(680,60,130,64,'#0b2545')}${t(745,102,'Engineer',24)}
  ${box(830,60,140,64,'#0b2545')}${t(900,102,'Historian',24)}
  <path d="M595 124V160M745 124V160M900 124V160" stroke="${LB}" stroke-width="4"/>
  <path d="M520 160H970M520 176H970" stroke="#F5B800" stroke-width="6"/>${t(745,214,'Network A + B, one database',24,'middle','#F5B800')}
  <path d="M560 176V250M940 176V250" stroke="${LB}" stroke-width="4"/>
  ${box(540,250,200,120,TL)}${t(640,290,'Controller',26)}${t(640,324,'primary +',24)}${t(640,354,'standby',24)}
  ${box(760,250,200,120,TL)}${t(860,290,'Controller',26)}${t(860,324,'primary +',24)}${t(860,354,'standby',24)}
  <path d="M640 370V395M860 370V395" stroke="${LB}" stroke-width="4"/>
  ${box(540,395,200,60,'#3d3510','#F5B800')}${t(640,435,'I/O',26)}
  ${box(760,395,200,60,'#3d3510','#F5B800')}${t(860,435,'I/O',26)}
  ${box(540,520,420,70)}${t(750,564,'Transmitters and valves',26)}
  <path class="flow" d="M640 520V463" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  <path class="flow" d="M860 463V512" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)" style="--p:.8s"/></g>
 <g class="part" id="score">
  ${t(40,665,'PLC',30,'start')}<rect x="130" y="638" width="216" height="38" rx="6" fill="${LB}"/>${t(360,668,'3.00',30,'start')}
  ${t(530,665,'DCS',30,'start')}<rect x="620" y="638" width="261" height="38" rx="6" fill="#F5B800"/>${t(895,668,'4.35',30,'start','#F5B800')}
  ${t(500,725,'Weighted score out of 5, solvent recovery unit',24,'middle',LB)}</g>`,
 labels:[[40,40,'PLC system',140,95,'start'],[970,40,'DCS',900,60,'end']],
 steps:[['A <b>PLC</b> reads its inputs, runs the program and writes outputs in a repeating <b>scan cycle</b>.',['plc']],
        ['A <b>DCS</b> links controllers in <b>redundant pairs</b> to operator stations through <b>one plant database</b>.',['dcs']],
        ['In the weighted matrix example the <b>DCS scores 4.35</b> against <b>3.00 for the PLC</b>.',['score']]],
 fact:['DCS 4.35 vs PLC 3.00','Weighted scores for the solvent recovery unit example.'],
 end:'History, architecture, a comparison table, redundancy, ISA-95 levels and a weighted selection example.',
 caption:'PLC vs DCS: a fast scan cycle controller for machines against an integrated, redundant plant system with one database.',
 tags:['#PLC','#DCS','#IndustrialAutomation','#ProcessControl','#ZentaEngineering']};
})();
