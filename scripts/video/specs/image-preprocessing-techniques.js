// Video spec for /ai-data-engineering/image-preprocessing-techniques/. Facts from the article only.
// Pipeline: raw image 1920 x 1080 uint8, resize and crop to 224 x 224, augment (training only), scale to 0 to 1 and
// normalize with ImageNet mean and std, then a float32 tensor 3 x 224 x 224. Worked example pixel R 200, G 120, B 50
// gives about 1.307, 0.065 and -0.933.
(()=>{
const t=(x,y,s,fs=26,a='middle',c='#fff')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${fs}">${s}</text>`;
const box=(x,y,w,h,f=NV)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${LB}" stroke-width="5"/>`;
// simple scene: sky, sun, two hills; mirror=true flips it horizontally
const scene=(x,y,w,h,mirror=false)=>{
  const g=mirror?`transform="translate(${2*x+w} 0) scale(-1 1)"`:'';
  return `<g ${g}><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1d5f8a"/>
  <circle cx="${x+w*0.22}" cy="${y+h*0.3}" r="${h*0.12}" fill="#F5B800"/>
  <path d="M${x} ${y+h}L${x+w*0.35} ${y+h*0.45}L${x+w*0.6} ${y+h*0.8}L${x+w*0.78} ${y+h*0.55}L${x+w} ${y+h*0.85}V${y+h}Z" fill="${TL}"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${LB}" stroke-width="4"/></g>`;
};
BLUE['image-preprocessing-techniques'] = {
 pill:'AI AND DATA', title:'How <em>Image Preprocessing</em> Works',
 svg:`<g class="part" id="raw">${scene(30,110,300,169)}${t(180,322,'1920 x 1080',28)}${t(180,358,'uint8, 0 to 255',24,'middle',LB)}</g>
 <g class="part" id="resize">${scene(420,95,200,200)}<rect x="420" y="95" width="200" height="200" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 8"/>${t(520,340,'224 x 224',28)}</g>
 <g class="part" id="aug">${scene(740,95,200,200,true)}
  <g class="pulse"><path d="M765 135Q810 105 855 135" stroke="#fff" stroke-width="5" fill="none" marker-end="url(#ahw)"/></g>
  ${t(840,340,'Flip, rotate, jitter',24)}${t(840,372,'training only',24,'middle','#ff8a50')}</g>
 <g class="part" id="norm">${box(30,450,520,280)}
  ${t(290,500,'x_norm = (x/255 - mean) / std',28)}
  <path d="M60 525H520" stroke="${LB}" stroke-width="2" opacity=".6"/>
  ${t(70,575,'R 200',28,'start','#ff8080')}${t(300,575,'1.307',28,'end')}
  ${t(70,630,'G 120',28,'start','#7dff9a')}${t(300,630,'0.065',28,'end')}
  ${t(70,685,'B 50',28,'start','#8fc8ff')}${t(300,685,'-0.933',28,'end')}
  ${t(530,575,'mean 0.485',24,'end',LB)}${t(530,630,'mean 0.456',24,'end',LB)}${t(530,685,'mean 0.406',24,'end',LB)}</g>
 <g class="part" id="tensor">
  <rect x="770" y="470" width="180" height="180" rx="6" fill="#123f63" stroke="#8fc8ff" stroke-width="4"/>
  <rect x="740" y="500" width="180" height="180" rx="6" fill="#145a4f" stroke="#7dff9a" stroke-width="4"/>
  <rect x="710" y="530" width="180" height="180" rx="6" fill="#5a2330" stroke="#ff8080" stroke-width="4"/>
  ${t(800,612,'R',40)}${t(800,660,'3 x 224 x 224',24)}${t(800,694,'float32',24,'middle',LB)}</g>
 <g class="part" id="flows">
  <path class="flow" d="M335 195H408" stroke="#fff" stroke-width="6" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  <path class="flow" d="M625 195H728" stroke="#fff" stroke-width="6" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  <path class="flow" d="M840 390V415H290V438" stroke="#fff" stroke-width="6" fill="none" marker-end="url(#ahw)" style="--p:.8s"/>
  <path class="flow" d="M555 590H690" stroke="#fff" stroke-width="6" fill="none" marker-end="url(#ahw)" style="--p:.8s"/></g>`,
 labels:[[30,60,'Raw image',120,110,'start'],[520,60,'Resize',520,95,'middle'],[840,60,'Augment',840,95,'middle'],[970,750,'Tensor',890,710,'end']],
 steps:[['Every image is <b>resized and cropped</b> to one fixed size, commonly <b>224 x 224</b> for ImageNet models.',['raw','resize']],
        ['<b>Augmentation</b> such as flips, rotations and colour jitter is applied to <b>training images only</b>.',['aug']],
        ['Pixels are scaled to 0 to 1, <b>normalized</b> per channel and stacked as a <b>3 x 224 x 224</b> tensor.',['norm','tensor']]],
 fact:['R 200 becomes 1.307','(200/255 - 0.485) / 0.229 with the ImageNet mean and std.'],
 end:'Resizing and interpolation, BGR and RGB, grayscale, normalization, filtering, augmentation and a worked example.',
 caption:'How image preprocessing works: resize to 224 x 224, augment training images only, normalize each channel and build the tensor.',
 tags:['#ComputerVision','#ImagePreprocessing','#DeepLearning','#MachineLearning','#ZentaEngineering']};
})();
