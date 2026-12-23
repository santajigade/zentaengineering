// Video spec for /civil-engineering/what-is-atterberg-limits/. Facts from the article only.
// Soil volume against water content: constant below SL, rising through semi-solid, plastic and liquid states.
// Drying moves the soil from right to left (flow drawn from the wet end towards the dry end).
BLUE['what-is-atterberg-limits'] = {
 pill:'CIVIL', title:'How the <em>Atterberg Limits</em> Work',
 svg:`<g class="part" id="states"><rect x="110" y="110" width="200" height="500" fill="${NV}" opacity=".55"/>
  <rect x="310" y="110" width="200" height="500" fill="${TL}" opacity=".18"/>
  <rect x="510" y="110" width="220" height="500" fill="${TL}" opacity=".38"/>
  <rect x="730" y="110" width="230" height="500" fill="${TL}" opacity=".6"/>
  <g font-family="Open Sans" font-weight="800" font-size="28" fill="#fff" text-anchor="middle">
  <text x="210" y="150">Solid</text><text x="410" y="150">Semi-solid</text><text x="620" y="150">Plastic</text><text x="845" y="150">Liquid</text></g></g>
 <g class="part" id="axes"><path d="M110 610 H965 M110 610 V60" fill="none" stroke="${LB}" stroke-width="5"/>
  <g font-family="Open Sans" font-weight="700" font-size="26" fill="#fff">
  <text x="540" y="700" text-anchor="middle">Water content w (%)</text>
  <text x="60" y="380" text-anchor="middle" transform="rotate(-90 60 380)">Soil volume</text></g></g>
 <g class="part" id="limits"><path d="M310 180 V610 M510 180 V610 M730 180 V610" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>
  <g font-family="Open Sans" font-weight="800" font-size="30" fill="#ffd34d" text-anchor="middle">
  <text x="310" y="650">SL</text><text x="510" y="650">PL</text><text x="730" y="650">LL</text></g></g>
 <g class="part" id="curve"><path d="M120 520 H310 L940 250" fill="none" stroke="#fff" stroke-width="7"/>
  <path class="flow" d="M940 250 L310 520 H120" fill="none" stroke="${LB}" stroke-width="3" style="--p:1.2s"/>
  <circle class="pulse" cx="310" cy="520" r="14" fill="#e5654f"/></g>
 <g class="part" id="pi"><path d="M510 560 H730" stroke="#e5654f" stroke-width="6"/><path d="M510 540 v40 M730 540 v40" stroke="#e5654f" stroke-width="6"/>
  <text x="620" y="540" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="28">PI</text></g>`,
 labels:[[210,440,'Volume fixed',220,515,'middle'],[880,420,'Drying',820,320,'middle']],
 steps:[['As clay dries it passes from <b>liquid</b> to <b>plastic</b> to <b>semi-solid</b> to <b>solid</b>.',['states','curve']],
        ['<b>LL</b>: groove closes at <b>25 blows</b>. <b>PL</b>: thread crumbles at <b>3.2 mm</b>.',['limits']],
        ['Below the <b>shrinkage limit</b> the volume stops falling. <b>PI = LL minus PL</b>.',['curve','pi']]],
 fact:['PI = 49 minus 25 = 24','The example clay is highly plastic (PI above 17).'],
 end:'A lab sheet worked into LL, PL, PI, liquidity index and the plasticity chart.',
 caption:'When does clay stop moulding and start flowing? The Atterberg limits put numbers on it.',
 tags:['#AtterbergLimits','#SoilMechanics','#Geotechnical','#CivilEngineering','#ZentaEngineering']};
