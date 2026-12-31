// Video spec for /mechanical-engineering/what-is-euler-buckling/. Facts from the article only.
// Left: pinned, pinned column under axial load P bowing in a half sine as it buckles. Right: fixed free, fixed fixed and fixed pinned mode shapes with K values.
(()=>{
const F='font-family="Open Sans" font-weight="800"';
BLUE['what-is-euler-buckling'] = {
 pill:'MECHANICAL', title:'How a <em>Column Buckles</em>',
 svg:`<style>.bow{transform-box:view-box;animation:bow 2.4s ease-in-out infinite alternate}#bowA{transform-origin:250px 0}#bowB{transform-origin:520px 0}#bowC{transform-origin:720px 0}#bowD{transform-origin:925px 0}@keyframes bow{from{transform:scaleX(0.08)}to{transform:scaleX(1)}}</style>
 <g class="part" id="col"><path d="M250 680 V120" stroke="#5f7d99" stroke-width="5" stroke-dasharray="14 12" fill="none"/>
  <g id="bowA" class="bow"><path d="M250.0 680.0 L259.9 661.3 L269.8 642.7 L279.4 624.0 L288.6 605.3 L297.5 586.7 L305.8 568.0 L313.6 549.3 L320.6 530.7 L326.9 512.0 L332.3 493.3 L336.8 474.7 L340.4 456.0 L342.9 437.3 L344.5 418.7 L345.0 400.0 L344.5 381.3 L342.9 362.7 L340.4 344.0 L336.8 325.3 L332.3 306.7 L326.9 288.0 L320.6 269.3 L313.6 250.7 L305.8 232.0 L297.5 213.3 L288.6 194.7 L279.4 176.0 L269.8 157.3 L259.9 138.7 L250.0 120.0" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/></g>
  <circle cx="250" cy="120" r="12" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <path d="M250 680 L218 730 H282 Z" fill="${TL}" stroke="${LB}" stroke-width="5"/>
  <path d="M195 98 V140 M305 98 V140" stroke="${LB}" stroke-width="6"/></g>
 <g class="part" id="load"><path d="M250 20 V88" stroke="#ffd54a" stroke-width="10" marker-end="url(#ah)"/></g>
 <g class="part" id="mini">
  <path d="M520 600 V190 M720 600 V190 M925 600 V190" stroke="#5f7d99" stroke-width="4" stroke-dasharray="12 10" fill="none"/>
  <g id="bowB" class="bow"><path d="M520.0 600.0 L520.1 586.3 L520.2 572.7 L520.6 559.0 L521.0 545.3 L521.5 531.7 L522.2 518.0 L523.0 504.3 L523.9 490.7 L524.9 477.0 L526.0 463.3 L527.3 449.7 L528.6 436.0 L530.0 422.3 L531.6 408.7 L533.2 395.0 L534.9 381.3 L536.7 367.7 L538.5 354.0 L540.5 340.3 L542.5 326.7 L544.6 313.0 L546.7 299.3 L548.9 285.7 L551.1 272.0 L553.4 258.3 L555.6 244.7 L558.0 231.0 L560.3 217.3 L562.6 203.7 L565.0 190.0" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/></g>
  <g id="bowC" class="bow"><path d="M720.0 600.0 L720.5 586.3 L721.9 572.7 L724.3 559.0 L727.4 545.3 L731.2 531.7 L735.5 518.0 L740.1 504.3 L744.9 490.7 L749.5 477.0 L753.8 463.3 L757.6 449.7 L760.7 436.0 L763.1 422.3 L764.5 408.7 L765.0 395.0 L764.5 381.3 L763.1 367.7 L760.7 354.0 L757.6 340.3 L753.8 326.7 L749.5 313.0 L744.9 299.3 L740.1 285.7 L735.5 272.0 L731.2 258.3 L727.4 244.7 L724.3 231.0 L721.9 217.3 L720.5 203.7 L720.0 190.0" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/></g>
  <g id="bowD" class="bow"><path d="M925.0 600.0 L925.4 586.3 L926.4 572.7 L928.1 559.0 L930.4 545.3 L933.1 531.7 L936.3 518.0 L939.8 504.3 L943.6 490.7 L947.4 477.0 L951.3 463.3 L955.0 449.7 L958.5 436.0 L961.7 422.3 L964.5 408.7 L966.8 395.0 L968.5 381.3 L969.6 367.7 L970.0 354.0 L969.7 340.3 L968.6 326.7 L966.8 313.0 L964.3 299.3 L961.1 285.7 L957.2 272.0 L952.8 258.3 L947.9 244.7 L942.5 231.0 L936.9 217.3 L931.0 203.7 L925.0 190.0" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/></g>
  <rect x="480" y="600" width="80" height="22" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="680" y="600" width="80" height="22" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="680" y="168" width="80" height="22" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <rect x="885" y="600" width="80" height="22" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <circle cx="925" cy="190" r="10" fill="${TL}" stroke="${LB}" stroke-width="4"/>
  <text x="520" y="672" fill="#fff" ${F} font-size="34" text-anchor="middle">K = 2</text>
  <text x="720" y="672" fill="#fff" ${F} font-size="34" text-anchor="middle">K = 0.5</text>
  <text x="925" y="672" fill="#fff" ${F} font-size="34" text-anchor="middle">K = 0.7</text>
  <text x="520" y="712" fill="${LB}" ${F} font-size="26" text-anchor="middle">flagpole</text>
  <text x="720" y="712" fill="${LB}" ${F} font-size="26" text-anchor="middle">fixed ends</text>
  <text x="925" y="712" fill="${LB}" ${F} font-size="26" text-anchor="middle">fixed, pin</text></g>`,
 labels:[[60,60,'Load P',240,60,'start'],[30,420,'Buckled',340,400,'start'],[30,560,'Pinned',225,705,'start']],
 steps:[['Push a slender <b>column</b> along its axis. At the <b>critical load</b> it bows sideways instead of crushing.',['col','load']],
        ['The ends set the <b>effective length KL</b>: K = 1 pinned, 2 flagpole, 0.5 fixed, 0.7 fixed and pinned.',['mini']],
        ['A 2 m pinned <b>48 x 5 mm</b> steel tube buckles at <b>82.0 kN</b>. Cut to 1 m, use Johnson, not Euler.',['col']]],
 fact:['P<sub>cr</sub> = π²EI / (KL)²','Yield strength does not appear: only E, I and KL.'],
 end:'Four end conditions, a sized steel strut, and the slenderness line where Euler stops.',
 caption:'Long columns do not crush. They buckle sideways, and Euler tells you at what load.',
 tags:['#EulerBuckling','#Columns','#StrengthOfMaterials','#MechanicalEngineering','#ZentaEngineering']};
})();
