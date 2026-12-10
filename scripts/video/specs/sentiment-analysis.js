// Video spec for /ai-data-engineering/sentiment-analysis/. Facts from the article only.
// The article's pipeline, top to bottom: raw review text, tokens, features (counts, TF-IDF or vectors),
// classifier (lexicon, machine learning or transformer), label positive, neutral or negative. The example review is the article's own.
(()=>{
const T=(x,y,t,s=26,f='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${f}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const arr=(d,p='.9s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="7" opacity=".5"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
const toks=[['Battery',150],['lasts',120],['all',90],['day',100],['love',110],['it',80]];
let x=60;const chips=toks.map(([t,w])=>{const s=`<rect x="${x}" y="180" width="${w}" height="56" rx="10" fill="${TL}" stroke="${LB}" stroke-width="3"/>${T(x+w/2,217,t,26)}`;x+=w+20;return s;}).join('');
const bars=[0.6,0.2,0.9,0.4,0.7,0.3,0.8,0.5,0.25,0.65,0.45,0.85].map((h,i)=>`<rect x="${90+i*46}" y="${380-h*80}" width="32" height="${h*80}" rx="4" fill="${i%3?LB:'#fff'}" opacity="${i%3?.7:1}"/>`).join('');
BLUE['sentiment-analysis'] = {
 pill:'AI AND DATA', title:'How <em>Sentiment Analysis</em> Works',
 svg:`<g class="part" id="text"><rect x="60" y="40" width="880" height="80" rx="12" fill="${NV}" stroke="${LB}" stroke-width="4"/>${T(500,92,'"Battery lasts all day, love it"',34)}</g>
 <g class="part" id="tokens">${arr('M380 124 V172')}${chips}</g>
 <g class="part" id="features">${arr('M380 240 V282')}<rect x="70" y="290" width="580" height="100" rx="12" fill="${NV}" stroke="${LB}" stroke-width="3"/>${bars}</g>
 <g class="part" id="model">${arr('M380 394 V442')}<rect x="70" y="450" width="580" height="270" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${T(360,494,'CLASSIFIER',26,LB)}
  <rect x="100" y="515" width="520" height="56" rx="10" fill="${TL}" opacity=".85"/>${T(360,552,'Lexicon and rules',26)}
  <rect x="100" y="581" width="520" height="56" rx="10" fill="${TL}" opacity=".85"/>${T(360,618,'Machine learning (NB, SVM)',26)}
  <rect x="100" y="647" width="520" height="56" rx="10" fill="${TL}" opacity=".85"/>${T(360,684,'Fine tuned transformer',26)}</g>
 <g class="part" id="output">${arr('M654 585 H712')}
  <rect x="720" y="470" width="230" height="72" rx="12" fill="${TL}" stroke="#fff" stroke-width="5"/>${T(835,516,'Positive',30)}
  <g class="pulse"><rect x="720" y="470" width="230" height="72" rx="12" fill="none" stroke="#F5B800" stroke-width="4"/></g>
  <rect x="720" y="556" width="230" height="72" rx="12" fill="${NV}" stroke="${LB}" stroke-width="3"/>${T(835,602,'Neutral',30,LB)}
  <rect x="720" y="642" width="230" height="72" rx="12" fill="${NV}" stroke="${LB}" stroke-width="3"/>${T(835,688,'Negative',30,LB)}</g>`,
 labels:[[884,220,'Tokens',872,208,'start'],[668,352,'TF-IDF or vectors',654,340,'start'],[835,440,'Label',835,468,'middle']],
 steps:[['<b>Sentiment analysis</b> reads text and labels its opinion as <b>positive</b>, <b>neutral</b> or <b>negative</b>.',['text','output']],
        ['The text is split into <b>tokens</b>, then turned into numbers: counts, <b>TF-IDF</b> or embedding vectors.',['tokens','features']],
        ['A <b>lexicon</b>, a <b>machine learning</b> classifier or a fine tuned <b>transformer</b> picks the label.',['model','output']]],
 fact:['F1 = 2PR ÷ (P + R)','On 200 test reviews: P 0.80, R 0.89 and F1 0.84.'],
 end:'The pipeline, lexicon, machine learning and transformer methods, aspect level analysis, F1 scoring and uses.',
 caption:'How does a computer tell if a review is positive or negative? Sentiment analysis explained.',
 tags:['#SentimentAnalysis','#NLP','#MachineLearning','#AI','#ZentaEngineering']};
})();
