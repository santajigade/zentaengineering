// Video spec for /concrete-mix-design/. Facts from the article only (IS 10262:2019 M25 example).
// f'ck = 25 + 1.65 x 4.0 = 31.6 MPa; w/c 0.45 (limit 0.50); water 197 kg; cement 438 kg; air 0.01 m3;
// Vc 0.139, Vw 0.197, Vagg 0.654 m3; CA fraction 0.63; CA 1129 kg, FA 641 kg. Bar heights to scale of 1 m3.
(()=>{
const txt=(x,y,t,s=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const H=660,T=70;let y=T;
const seg=(f,fill,l1,l2)=>{const h=f*H,s=`<rect x="40" y="${y.toFixed(1)}" width="300" height="${h.toFixed(1)}" fill="${fill}" stroke="${LB}" stroke-width="3"/>`+(l1?txt(190,y+h/2-4,l1,26)+txt(190,y+h/2+28,l2,24):'');y+=h;return s;};
const air=seg(0.01,'#fff'),water=seg(0.197,'#1d5f8a','Water','0.197 m³'),cem=seg(0.139,'#5b7b96','Cement','0.139 m³'),
 fa=seg(0.654*0.37,TL,'Sand','641 kg'),ca=seg(0.654*0.63,'#0f7d75','Stone','1129 kg');
let stones='';for(const [sx,sy,r] of [[80,500,16],[300,520,14],[110,690,18],[290,700,15],[70,600,12],[310,610,13]])stones+=`<circle cx="${sx}" cy="${sy}" r="${r}" fill="none" stroke="${LB}" stroke-width="3"/>`;
const steps=[['1','Target strength','31.6 MPa'],['2','w/c ratio','0.45'],['3','Water','197 kg/m³'],['4','Cement','438 kg/m³'],['5','Aggregates','by volume'],['6','Trial mix','test cubes']];
let boxes='',arrows='';
steps.forEach(([n,a,b],i)=>{const by=40+i*117;
 boxes+=`<g class="part" id="s${n}"><rect x="420" y="${by}" width="550" height="95" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <circle cx="470" cy="${by+47}" r="30" fill="${TL}"/>${txt(470,by+57,n,28)}${txt(520,by+58,a,28,'start')}${txt(950,by+58,b,28,'end','#F5B800')}</g>`;
 if(i<5)arrows+=`<path class="flow" d="M695 ${by+97} V${by+115}" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:0.8s"/>`;});
BLUE['concrete-mix-design'] = {
 pill:'CIVIL', title:'How <em>Concrete Mix Design</em> Works',
 svg:`<g class="part" id="vol">${air}${water}${cem}${fa}${ca}${stones}</g>${boxes}<g class="part" id="arr">${arrows}</g>`,
 labels:[[190,45,'1 m³ of concrete',190,72,'middle']],
 steps:[['Design for a <b>target mean strength</b> above fck: for M25, 25 + 1.65 × 4.0 = <b>31.6 MPa</b>.',['s1']],
        ['Take <b>w/c 0.45</b> (below the 0.50 limit), water <b>197 kg</b>, so cement is 197 ÷ 0.45 = <b>438 kg</b>.',['s2','s3','s4']],
        ['Aggregates fill the rest of <b>1 m³</b> by <b>absolute volume</b>, then a <b>trial mix</b> confirms it.',['s5','s6','vol']]],
 fact:["f'ck = fck + 1.65 s",'M25 trial mix per m³: cement 438, water 197, sand 641, stone 1129 kg.'],
 end:'Inputs, the six IS 10262 steps, a full M25 trial mix, IS 10262 vs ACI 211.1 and common mistakes.',
 caption:'From "M25, 100 mm slump" to batch weights: how concrete mix design works, step by step.',
 tags:['#ConcreteMixDesign','#CivilEngineering','#Concrete','#IS10262','#ZentaEngineering']};
})();
