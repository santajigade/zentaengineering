// Video spec for /engineering-materials-classification/. Facts from the article only.
// Tree: engineering materials split into the four main classes, each card with a sketch of its structure:
// metal ions in a moving sea of free electrons, an ionic lattice (big and small ions), long polymer chains,
// and fibres in a matrix. Advanced materials sit below as further groups.
(()=>{
const txt=(x,y,t,s=26,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const W=220, X=[30,267,504,741], Y=175, Hc=400;
const card=(id,i,name,subs,icon)=>{const x=X[i],m=x+W/2;return `<g class="part" id="${id}"><rect x="${x}" y="${Y}" width="${W}" height="${Hc}" rx="16" fill="${NV}" stroke="${LB}" stroke-width="4"/>
 <g transform="translate(${m} ${Y+120})">${icon}</g>${txt(m,Y+275,name,30)}${subs.map((s,k)=>txt(m,Y+322+k*36,s,24,'#cfe6f5')).join('')}</g>`;};
// icons around (0,0), about -95..95 by -90..90
const metal=`${[-60,0,60].map(x=>[-55,5,65].map(y=>`<circle cx="${x}" cy="${y}" r="22" fill="${TL}" stroke="${LB}" stroke-width="3"/>${`<path d="M${x-9} ${y} H${x+9} M${x} ${y-9} V${y+9}" stroke="#fff" stroke-width="4"/>`}`).join('')).join('')}
 <path class="flow" d="M-92 -85 H92 V-25 H-92 V35 H92 V95" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" style="--p:.9s;stroke-dasharray:2 28"/>`;
const ceramic=`<path d="M-70 -70 H70 M-70 0 H70 M-70 70 H70 M-70 -70 V70 M0 -70 V70 M70 -70 V70" stroke="${LB}" stroke-width="4"/>
 ${[-70,0,70].map((x,i)=>[-70,0,70].map((y,j)=>(i+j)%2?`<circle cx="${x}" cy="${y}" r="14" fill="#fff"/>`:`<circle cx="${x}" cy="${y}" r="26" fill="${TL}" stroke="${LB}" stroke-width="3"/>`).join('')).join('')}`;
const chain=(y,ph)=>{let d='';for(let i=0;i<=8;i++){const x=-90+i*22.5,yy=y+((i+ph)%2?14:-14);d+=(i?'L':'M')+x+' '+yy+' ';}return `<path d="${d}" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>`;};
const polymer=`<g class="pulse">${chain(-60,0)}${chain(0,1)}${chain(60,0)}</g>`;
const comp=`<rect x="-95" y="-80" width="190" height="160" rx="8" fill="${TL}" stroke="${LB}" stroke-width="4"/>
 ${[-55,-20,15,50].map(y=>`<rect x="-88" y="${y-6}" width="176" height="12" rx="6" fill="#fff"/>`).join('')}`;
BLUE['engineering-materials-classification'] = {
 pill:'MATERIALS', title:'How <em>Engineering Materials</em> Are Classified',
 svg:`<g class="part" id="root"><rect x="270" y="30" width="460" height="72" rx="16" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(500,77,'Engineering materials',32)}
  ${X.map(x=>`<path class="flow" d="M500 102 V138 H${x+W/2} V${Y-4}" fill="none" stroke="${LB}" stroke-width="4" style="--p:1s"/>`).join('')}</g>
 ${card('met',0,'Metals',['Ferrous','Non-ferrous'],metal)}
 ${card('cer',1,'Ceramics',['Technical','Glasses'],ceramic)}
 ${card('pol',2,'Polymers',['Thermoplastics','Thermosets'],polymer)}
 ${card('com',3,'Composites',['Matrix plus','reinforcement'],comp)}
 <g class="part" id="adv"><rect x="30" y="605" width="931" height="120" rx="16" fill="none" stroke="${LB}" stroke-width="4" stroke-dasharray="14 10"/>
  ${txt(495,655,'Advanced materials',28)}${txt(495,698,'Semiconductors, biomaterials, smart, nanomaterials',24,'#cfe6f5')}</g>`,
 labels:[],
 steps:[['<b>Engineering materials</b> fall into four main groups: <b>metals, ceramics, polymers and composites</b>.',['root','met','cer','pol','com']],
        ['A sea of free electrons makes metals <b>ductile and conductive</b>. Directional bonds make ceramics <b>hard but brittle</b>.',['met','cer']],
        ['Polymers are <b>light with low stiffness</b>. Composites join a <b>matrix</b> and a <b>reinforcement</b> for properties neither has alone.',['pol','com']]],
 fact:['E<sub>c</sub> = V<sub>f</sub>E<sub>f</sub> + (1 − V<sub>f</sub>)E<sub>m</sub>','60% carbon fibre in epoxy is about 3.3 times stiffer per unit weight than steel.'],
 end:'Atomic bonding, each material family with typical properties, a comparison table, a CFRP example and selection steps.',
 caption:'Metals, ceramics, polymers or composites? How engineering materials are classified and why they behave differently.',
 tags:['#MaterialsEngineering','#EngineeringMaterials','#Composites','#EngineeringStudents','#ZentaEngineering']};
})();
