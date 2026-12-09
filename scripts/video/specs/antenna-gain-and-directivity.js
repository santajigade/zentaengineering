// Video spec for /antenna-gain-and-directivity/. Facts from the article only.
// Vertical half-wave dipole fed at the centre. E-plane pattern (field, teal) is the dipole function
// cos(pi/2 cos t)/sin t, with nulls along the axis and main lobes broadside. Dashed circle: isotropic antenna with the
// same power (field ratio 1/sqrt(1.64)). Half power lines at 0.707 field. Power flows outward broadside.
(()=>{
const cx=500, cy=390, R=340;
const f=t=>{const s=Math.sin(t);return Math.abs(s)<1e-6?0:Math.abs(Math.cos(Math.PI/2*Math.cos(t))/s);};
let d='';for(let i=0;i<=360;i++){const t=i*Math.PI/180,r=R*f(t);const x=cx+r*Math.sin(t),y=cy-r*Math.cos(t);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)+' ';}
// half power: field 0.707 at about 51 deg from the axis, i.e. 39 deg from broadside
let th=Math.PI/2;for(let t=Math.PI/2;t>0;t-=0.001){if(f(t)<0.7071){th=t;break;}}
const hp=90-th*180/Math.PI; // degrees above broadside
const arr=(a,r1,r2)=>{const[x1,y1]=P(cx,cy,r1,a),[x2,y2]=P(cx,cy,r2,a);return `<path class="flow" d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#fff" stroke-width="6" marker-end="url(#ahw)" style="--p:.7s"/>`;};
const [h1x,h1y]=P(cx,cy,380,180-hp),[h2x,h2y]=P(cx,cy,380,180+hp);
const riso=R/Math.sqrt(1.64);
BLUE['antenna-gain-and-directivity'] = {
 pill:'ELECTRONICS', title:'How <em>Antenna Gain and Directivity</em> Work',
 svg:`<g class="part" id="iso"><circle cx="${cx}" cy="${cy}" r="${riso.toFixed(1)}" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="14 10"/></g>
 <g class="part" id="pattern"><path d="${d}Z" fill="${TL}" fill-opacity=".55" stroke="${LB}" stroke-width="5"/></g>
 <g class="part" id="hpbw"><path d="M${cx} ${cy} L${h1x.toFixed(1)} ${h1y.toFixed(1)} M${cx} ${cy} L${h2x.toFixed(1)} ${h2y.toFixed(1)}" stroke="#F5B800" stroke-width="4" stroke-dasharray="10 8"/></g>
 <g class="part" id="dipole"><path d="M${cx} 205 V${cy-14} M${cx} ${cy+14} V575" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
  <circle class="pulse" cx="${cx}" cy="${cy}" r="11" fill="#F5B800"/></g>
 <g class="part" id="waves">${[-15,0,15].map(a=>arr(a,352,468)+arr(180+a,352,468)).join('')}</g>`,
 labels:[[40,70,'Half-wave dipole',492,215,'start'],[960,70,'Null on axis',506,150,'end'],[960,200,'Main lobe',780,280,'end'],
         [40,730,'Half power, 3 dB down',+h1x.toFixed(0),+h1y.toFixed(0),'start'],[960,730,'Isotropic, same power',+P(cx,cy,riso,45)[0].toFixed(0),+P(cx,cy,riso,45)[1].toFixed(0),'end']],
 steps:[['A <b>half-wave dipole</b> radiates most strongly broadside and not at all along its axis: a figure eight <b>radiation pattern</b>.',['dipole','pattern']],
        ['An <b>isotropic</b> antenna spreads the same power evenly. The dipole focuses it: <b>directivity about 1.64</b>, or 2.15 dBi.',['iso','pattern']],
        ['<b>Gain = efficiency × directivity</b>. The antenna is passive: it concentrates power in some directions, never adds it.',['waves','hpbw']]],
 fact:['G = η D','A half-wave dipole has 2.15 dBi of gain, and dBi = dBd + 2.15.'],
 end:'Radiation patterns, gain in dBi, matching, polarisation, antenna types, a dipole length example and the Friis link equation.',
 caption:'Does a high gain antenna amplify the signal? No. See how gain and directivity really work.',
 tags:['#Antenna','#RFEngineering','#ElectronicsEngineering','#Wireless','#ZentaEngineering']};
})();
