// Video spec for /convolutional-neural-networks/. Facts from the article only.
// Top: a 3 x 3 kernel slides over a 5 x 5 input with stride 1 (row by row, 9 positions) and fills the matching
// cell of the 3 x 3 feature map. Bottom: the usual layer order, flowing left to right to the softmax output.
(()=>{
const txt=(x,y,t,s=26)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const C=70, GX=40, GY=40, FX=690, FY=110;
const shade=[3,6,8,6,3, 5,9,7,4,2, 7,5,2,6,8, 4,2,6,9,5, 2,4,7,5,3];
const grid=(x0,y0,n,fill)=>{let s='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)s+=`<rect x="${x0+c*C}" y="${y0+r*C}" width="${C}" height="${C}" fill="${fill(r,c)}" stroke="${LB}" stroke-width="3"/>`;return s;};
let kf='';for(let k=0;k<9;k++){kf+=`${(k*100/9).toFixed(2)}%{transform:translate(${(k%3)*C}px,${Math.floor(k/3)*C}px)}`;}
const box=(x,t1,t2,f)=>`<rect x="${x}" y="540" width="170" height="120" rx="12" fill="${f}" stroke="${LB}" stroke-width="4"/>`+(t2?txt(x+85,592,t1)+txt(x+85,628,t2):txt(x+85,610,t1));
const BX=[35,225,415,605,795];
BLUE['convolutional-neural-networks'] = {
 pill:'AI AND DATA', title:'How <em>Convolutional Neural Networks</em> Work',
 svg:`<style>@keyframes kslide{${kf}100%{transform:translate(0,0)}}.kmove{animation:kslide 6.3s step-end infinite}</style>
 <g class="part" id="inp">${grid(GX,GY,5,(r,c)=>`rgba(127,211,255,${0.08+shade[r*5+c]*0.05})`)}</g>
 <g class="part" id="kern"><g class="kmove"><rect x="${GX}" y="${GY}" width="${3*C}" height="${3*C}" fill="rgba(245,184,0,.22)" stroke="#F5B800" stroke-width="8"/></g></g>
 <g class="part" id="conv"><path class="flow" d="M400 215 H670" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.9s"/>${txt(535,262,'stride 1',24)}</g>
 <g class="part" id="fmap">${grid(FX,FY,3,()=>NV)}<g class="kmove"><rect x="${FX}" y="${FY}" width="${C}" height="${C}" fill="${TL}" stroke="#F5B800" stroke-width="6"/></g></g>
 <g class="part" id="pipe">${box(BX[0],'Input',0,NV)}${box(BX[1],'Conv','+ ReLU',TL)}${box(BX[2],'Max','pooling',TL)}${box(BX[3],'Dense',0,NV)}${box(BX[4],'Softmax',0,NV)}
  ${[0,1,2,3].map(i=>`<path class="flow" d="M${BX[i]+172} 600 H${BX[i+1]-4}" stroke="#fff" stroke-width="5" marker-end="url(#ahw)" style="--p:.8s"/>`).join('')}</g>`,
 labels:[[40,440,'Input 5 × 5',80,390,'start'],[412,180,'Kernel 3 × 3',215,215,'start'],[795,80,'Feature map',795,110,'middle'],[800,722,'Class probabilities',880,664,'end']],
 steps:[['A <b>kernel</b>, a small grid of weights, slides over the image. Each position gives one <b>feature map</b> value.',['kern','fmap']],
        ['Weights times pixels are summed with a bias. With stride 1, a 3 × 3 kernel on 5 × 5 gives a <b>3 × 3</b> map.',['inp','conv','fmap']],
        ['<b>ReLU</b> and <b>max pooling</b> follow, then <b>dense layers</b> and <b>softmax</b> give class probabilities.',['pipe']]],
 fact:['(3 × 3 × 3 + 1) × 64 = 1792','64 kernels on a 224 × 224 × 3 image need 1792 parameters; a dense layer of 64 would need about 9.6 million weights.'],
 end:'Convolution, stride, padding, pooling, output size and parameter formulas, a worked first layer and landmark networks.',
 caption:'How does a CNN see an image? Watch a 3 × 3 kernel slide over the input and build a feature map.',
 tags:['#CNN','#DeepLearning','#ComputerVision','#MachineLearning','#ZentaEngineering']};
})();
