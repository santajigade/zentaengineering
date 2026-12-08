// Video spec for /drag-force-on-aircraft/. Facts from the article only.
// Aircraft flying left: relative wind flows rearward past it, drag acts rearward parallel to the wind, thrust forward,
// tip vortex trails behind the wing. Graph: parasite drag 0.2679 v², induced drag 622600 / v², total minimum 817 N at 39 m/s.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const vx=v=>110+(v-20)*16.6, dy=D=>700-D*0.135;
const curve=f=>{let s='';for(let v=20;v<=70.01;v+=1){const D=Math.min(f(v),1800);s+=(s?'L':'M')+vx(v).toFixed(1)+' '+dy(D).toFixed(1)}return s};
const par=v=>0.2679*v*v, ind=v=>622600/(v*v);
const wind=y=>`<path class="flow" d="M40 ${y}H960" stroke="${LB}" stroke-width="4" style="--p:.7s" marker-end="url(#ah)"/>`;
BLUE['drag-force-on-aircraft'] = {
 pill:'AEROSPACE', title:'How <em>Drag Force</em> Acts on an Aircraft',
 svg:`<g class="part" id="wind">${wind(60)}${wind(380)}</g>
 <g class="part" id="vortex"><path d="M530 165H900" stroke="${LB}" stroke-width="2" stroke-dasharray="6 8"/>${[580,640,700,760,820,880].map((x,i)=>`<ellipse cx="${x}" cy="165" rx="12" ry="${14+i*3}" fill="none" stroke="#fff" stroke-width="3" opacity="${1-i*0.12}"/>`).join('')}</g>
 <g class="part" id="plane"><path d="M300 225Q300 190 350 182L620 172L760 150L790 152L770 240L620 250L350 262Q300 260 300 225Z" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <path d="M735 156L760 82H795L790 152Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M380 178Q440 158 530 164L520 178Z" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M440 170L470 250" stroke="${LB}" stroke-width="4"/>
  <path d="M390 205H470V228H390Z" fill="${LB}" opacity=".5"/>
  <path d="M420 262L410 300M520 256L525 300" stroke="${LB}" stroke-width="5"/><circle cx="410" cy="306" r="12" fill="${NV}" stroke="${LB}" stroke-width="3"/><circle cx="526" cy="306" r="12" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <g class="pulse"><path d="M292 160V290" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g><path d="M292 215L300 225L292 235Z" fill="#fff"/></g>
 <g class="part" id="thrust"><path d="M282 225H110" stroke="#fff" stroke-width="12" marker-end="url(#ahw)"/></g>
 <g class="part" id="drag"><path d="M780 210H950" stroke="#F5B800" stroke-width="12" marker-end="url(#ah)"/></g>
 <g class="part" id="axes"><path d="M110 430V700H960" stroke="${LB}" stroke-width="3" fill="none"/>
  ${txt(960,736,'Airspeed v',26,'#fff','end')}${txt(120,426,'Drag D',26,'#fff','start')}
  ${[20,40,60].map(v=>`<path d="M${vx(v)} 700v10" stroke="${LB}" stroke-width="3"/>${txt(vx(v),736,v,24)}`).join('')}</g>
 <g class="part" id="parasite"><path d="${curve(par)}" fill="none" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="induced"><path d="${curve(ind)}" fill="none" stroke="${TL}" stroke-width="6"/></g>
 <g class="part" id="total"><path d="${curve(v=>par(v)+ind(v))}" fill="none" stroke="#fff" stroke-width="5"/>
  <path class="flow" d="${curve(v=>par(v)+ind(v))}" fill="none" stroke="#F5B800" stroke-width="3" style="--p:1.4s"/>
  <path d="M${vx(39)} ${dy(817)}V700" stroke="#F5B800" stroke-width="3" stroke-dasharray="8 8"/><circle class="pulse" cx="${vx(39)}" cy="${dy(817)}" r="12" fill="#F5B800"/>
  ${txt(vx(39),683,'39 m/s',24,'#F5B800')}</g>
 <g class="part" id="eq"><rect x="520" y="440" width="300" height="56" rx="10" fill="${NV}" stroke="${LB}" stroke-width="3"/>${txt(670,478,'D = ½ ρ v² S C<tspan dy="6" font-size="20">D</tspan>',28)}</g>`,
 labels:[[180,130,'Thrust',190,218,'middle'],[880,290,'Drag',870,218,'middle'],[640,110,'Tip vortex',640,150,'middle'],[220,30,'Relative wind',220,56,'middle'],
  [960,600,'Parasite',vx(66),dy(par(66)),'end'],[790,652,'Induced',vx(64),dy(ind(64)),'end'],[500,560,'Total',vx(47),dy(par(47)+ind(47))-6,'middle']],
 steps:[['Drag acts <b>parallel to the relative wind</b>. In steady level flight, <b>thrust equals drag</b>.',['wind','plane','thrust','drag','eq']],
        ['<b>Parasite drag</b> grows with v². <b>Induced drag</b> from lift and tip vortices falls as speed rises.',['vortex','parasite','induced','axes']],
        ['Total drag is lowest where the two are <b>equal</b>: about <b>817 N at 39 m/s</b> for the light aircraft.',['total']]],
 fact:['(L/D)max = 13.2','1100 kg aircraft, 16.2 m² wing, AR 7.5, e 0.8, C<sub>D,0</sub> 0.027.'],
 end:'Drag equation, parasite, induced and wave drag, the drag polar and a light aircraft example.',
 caption:'Why does an aircraft have a best speed? Parasite drag rises with v², induced drag falls, total drag has a minimum.',
 tags:['#Aerodynamics','#AerospaceEngineering','#DragForce','#Aviation','#ZentaEngineering']};
})();
