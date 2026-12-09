// Video spec for /3d-printing-technologies/. Facts from the article only.
// Three panels. FDM: filament from a spool into a heated nozzle, bead laid on the build plate.
// SLA (bottom up): UV laser below a resin vat cures the layer, platform lifts the part up out of the vat.
// SLS: CO2 laser scans a heated nylon powder bed, roller spreads a new layer, bed lowers.
(()=>{
const txt=(x,y,t,s=26,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${f}" stroke="${LB}" stroke-width="4"/>`;
const layers=(x,y,w,n,h=22)=>Array.from({length:n},(_,i)=>`<rect x="${x}" y="${y-(i+1)*h}" width="${w}" height="${h}" fill="#fff" stroke="${NV}" stroke-width="2"/>`).join('');
BLUE['3d-printing-technologies'] = {
 pill:'MANUFACTURING', title:'How <em>3D Printing Technologies</em> Work',
 svg:`<g class="part" id="frames"><path d="M340 40V730M660 40V730" stroke="${LB}" stroke-width="2" stroke-dasharray="8 10"/>
  ${txt(185,60,'FDM',34,'#F5B800')}${txt(500,60,'SLA',34,'#F5B800')}${txt(815,60,'SLS',34,'#F5B800')}</g>
 <g class="part" id="fdm"><g class="spin-cw" style="--p:4s">${ring(95,170,62,20,TL)}<path d="M95 112V228M37 170H153" stroke="${LB}" stroke-width="3"/></g>
  <path class="flow" d="M150 150Q215 120 215 300" fill="none" stroke="#fff" stroke-width="6" style="--p:.8s"/>
  ${box(180,300,90,110,TL)}<path d="M195 345H255M195 365H255" stroke="#ff8a3d" stroke-width="5"/>
  <path d="M205 410H245L230 445H220Z" fill="#9fb3c8" stroke="${LB}" stroke-width="3"/>
  <path d="M225 448V500" stroke="#F5B800" stroke-width="8"/>
  ${layers(100,600,190,4)}<path d="M225 505H105" stroke="#F5B800" stroke-width="7"/>
  ${box(60,600,270,26,'#06243a')}
  ${txt(195,680,'0.1 to 0.3 mm',26)}${txt(195,716,'per layer',26)}</g>
 <g class="part" id="sla"><path d="M500 100V258" stroke="${LB}" stroke-width="8"/><path class="flow" d="M430 240V130" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.8s"/>
  ${box(410,258,180,24,'#06243a')}
  <path d="M380 330V480H620V330" fill="none" stroke="${LB}" stroke-width="5"/><rect x="384" y="350" width="232" height="126" fill="${TL}" opacity=".75"/>
  <rect x="450" y="282" width="100" height="72" fill="#fff" stroke="${NV}" stroke-width="2"/>
  <path d="M380 480H620" stroke="#fff" stroke-width="6"/>
  ${box(490,600,100,60,'#5b2b84')}<path class="flow" d="M540 600L520 356" stroke="#c77dff" stroke-width="6" style="--p:.5s"/>
  ${txt(500,716,'0.025 to 0.1 mm',26)}</g>
 <g class="part" id="sls">${box(760,90,110,60,TL)}<path class="flow" d="M815 150L780 434" stroke="#ff4d4d" stroke-width="6" style="--p:.5s"/>
  <path d="M680 430H950" stroke="${LB}" stroke-width="3"/><path d="M700 430V640H930V430" fill="none" stroke="${LB}" stroke-width="5"/>
  <rect x="704" y="432" width="222" height="200" fill="#c8b98f" opacity=".85"/>
  <path d="M740 432h80v60h-40v60h-40z" fill="#fff" stroke="${NV}" stroke-width="2"/>
  <g class="spin-ccw" style="--p:1.2s"><circle cx="890" cy="408" r="20" fill="#9fb3c8" stroke="${LB}" stroke-width="3"/><path d="M890 392V424M874 408H906" stroke="${NV}" stroke-width="3"/></g>
  <rect x="704" y="640" width="222" height="20" fill="${NV}" stroke="${LB}" stroke-width="3"/>
  <path class="flow" d="M960 560V650" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:1s"/></g>`,
 labels:[[40,300,'Filament',140,200,'start'],[50,440,'Nozzle',212,430,'start'],[650,240,'Resin',600,420,'end'],[365,560,'UV laser',495,620,'start'],[960,250,'Laser',800,250,'end'],[950,712,'Powder',880,600,'end']],
 steps:[['<b>FDM</b>: a heated nozzle, typically <b>0.4 mm</b>, melts filament and lays each layer on the plate.',['fdm']],
        ['<b>SLA</b>: a UV laser cures liquid <b>resin</b> layer by layer, then the platform lifts the part.',['sla']],
        ['<b>SLS</b>: a laser fuses <b>nylon powder</b>. Loose powder supports the part, so no supports are needed.',['sls']]],
 fact:['t ≈ V ÷ Q','FDM bracket: 39 000 mm³ at 4.8 mm³/s takes about 2.3 h.'],
 end:'FDM, SLA and SLS compared, metal printing, design tips and a print time example.',
 caption:'FDM, SLA or SLS? See how each 3D printing technology builds a part layer by layer.',
 tags:['#3DPrinting','#AdditiveManufacturing','#FDM','#ManufacturingEngineering','#ZentaEngineering']};
})();
