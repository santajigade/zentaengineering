// Video spec for /solar-panel-tilt-angle/. Facts from the article only.
// South facing module tilted 25 degrees; sun rays at 50 degrees elevation strike it at alpha + beta.
BLUE['solar-panel-tilt-angle'] = {
 pill:'RENEWABLE', title:'How <em>Solar Panel Tilt</em> Works',
 svg:`<g class="part" id="ground"><path d="M30 640 H970" stroke="${LB}" stroke-width="5"/>
  <text x="40" y="690" fill="#fff" font-family="Open Sans" font-weight="700" font-size="26">South</text>
  <text x="960" y="690" text-anchor="end" fill="#fff" font-family="Open Sans" font-weight="700" font-size="26">North</text></g>
 <g class="part" id="sun"><g class="pulse"><circle cx="190" cy="110" r="50" fill="#F5B800"/></g></g>
 <g class="part" id="rays"><path d="M244.5 298.2 L488.8 589.3 M353.2 247.5 L597.5 538.6 M462 196.7 L706.3 487.8 M57.1 410.2 L250 640" stroke="#F5B800" stroke-width="6"/>
  <path class="flow" d="M244.5 298.2 L488.8 589.3 M353.2 247.5 L597.5 538.6 M462 196.7 L706.3 487.8 M57.1 410.2 L250 640" stroke="#fff" stroke-width="3" style="--p:.9s"/>
  <path d="M180 640 A70 70 0 0 1 205 586.4" fill="none" stroke="#fff" stroke-width="4"/>
  <text x="150" y="606" text-anchor="middle" fill="#fff" font-family="Open Sans" font-weight="800" font-size="30">α</text></g>
 <g class="part" id="panel"><path d="M380 640 L815 437" stroke="${NV}" stroke-width="22" stroke-linecap="round"/>
  <path d="M380 640 L815 437" stroke="${TL}" stroke-width="14" stroke-linecap="round"/>
  <path d="M470 640 A90 90 0 0 0 461.6 602" fill="none" stroke="#fff" stroke-width="4"/>
  <text x="500" y="628" fill="#fff" font-family="Open Sans" font-weight="800" font-size="30">β</text></g>
 <g class="part" id="post"><path d="M815 450 V640" stroke="${LB}" stroke-width="8"/></g>
 <g class="part" id="apb"><path d="M443.5 610.4 A50 50 0 0 1 456.7 551" fill="none" stroke="#e5654f" stroke-width="6"/></g>`,
 labels:[[290,110,'Sun',242,110,'start'],[880,380,'PV module',800,445,'middle'],[400,560,"α + β",449,582,"end"]],
 steps:[['The <b>solar panel tilt angle β</b> is measured from the ground. The sun is at <b>elevation α</b>.',['panel','sun','ground']],
        ['Direct beam on the module is <b>S sin(α + β)</b>, highest when the beam hits it at <b>90°</b>.',['rays','apb']],
        ['A fixed tilt equal to <b>latitude</b>, facing the equator, catches the most direct beam over a year.',['panel','post']]],
 fact:['Tilt = latitude','At 28.6° N the yearly noon beam factor is 0.959, against 0.842 flat.'],
 end:'Flat, latitude, steeper or shallower tilt, west facing panels and a worked table for a 28.6° N site.',
 caption:'What is the best solar panel tilt angle? The sun geometry behind the latitude rule in 22 seconds.',
 tags:['#SolarPanel','#SolarPV','#RenewableEnergy','#EngineeringStudents','#ZentaEngineering']};
