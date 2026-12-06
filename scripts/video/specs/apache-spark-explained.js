// Video spec for /apache-spark-explained/. Facts from the article only.
// Driver asks the cluster manager for executors, the manager launches them, the driver sends tasks,
// each executor core runs one task on one partition read from storage, status and results flow back to the driver.
(()=>{
const txt=(x,y,t,s=24,c='#fff')=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-family="Open Sans" font-weight="800" font-size="${s}">${t}</text>`;
const fl=(d,p='1s')=>`<path d="${d}" fill="none" stroke="${LB}" stroke-width="10" opacity=".45"/><path class="flow" d="${d}" fill="none" stroke="#fff" stroke-width="4" marker-end="url(#ahw)" style="--p:${p}"/>`;
const exec=(y,n0)=>`<rect x="620" y="${y}" width="310" height="170" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>
 ${[0,1,2,3].map(i=>`<rect class="pulse" x="${640+i*72}" y="${y+60}" width="56" height="56" rx="8" fill="${TL}" stroke="#fff" stroke-width="3"/>${txt(668+i*72,y+97,'T'+(n0+i),20)}`).join('')}`;
BLUE['apache-spark-explained'] = {
 pill:'AI AND DATA', title:'How <em>Apache Spark</em> Works',
 svg:`<g class="part" id="driver"><rect x="40" y="260" width="220" height="300" rx="14" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  ${txt(150,310,'DRIVER',28)}
  <circle cx="100" cy="400" r="18" fill="${TL}" stroke="#fff" stroke-width="3"/><circle cx="200" cy="370" r="18" fill="${TL}" stroke="#fff" stroke-width="3"/><circle cx="200" cy="470" r="18" fill="${TL}" stroke="#fff" stroke-width="3"/>
  <path d="M117 393 L176 376 M117 408 L176 461 M200 389 V444" stroke="#fff" stroke-width="4" fill="none" marker-end="url(#ahw)"/></g>
 <g class="part" id="mgr"><rect x="380" y="70" width="240" height="110" rx="14" fill="${TL}" stroke="${LB}" stroke-width="4"/>${txt(500,135,'MANAGER',28)}</g>
 <g class="part" id="toMgr">${fl('M150 252 V125 H368')}</g>
 <g class="part" id="toExec">${fl('M628 125 H975 V525 H942','1.2s')}${fl('M775 125 V218','.8s')}</g>
 <g class="part" id="ex1">${exec(230,1)}</g>
 <g class="part" id="ex2">${exec(440,5)}</g>
 <g class="part" id="tasks">${fl('M268 300 H608','.9s')}${fl('M268 500 H608','.9s')}</g>
 <g class="part" id="results"><path d="M612 350 H272 M612 540 H272" fill="none" stroke="${LB}" stroke-width="10" opacity=".45"/>
  <path class="flow" d="M612 350 H276" fill="none" stroke="#F5B800" stroke-width="4" marker-end="url(#ah)" style="--p:1s"/>
  <path class="flow" d="M612 540 H276" fill="none" stroke="#F5B800" stroke-width="4" marker-end="url(#ah)" style="--p:1s"/></g>
 <g class="part" id="storage"><path d="M685 665 V715 A90 16 0 0 0 865 715 V665" fill="${NV}" stroke="${LB}" stroke-width="4"/>
  <ellipse cx="775" cy="665" rx="90" ry="16" fill="${NV}" stroke="${LB}" stroke-width="4"/></g>
 <g class="part" id="feed">${fl('M775 646 V618','.7s')}</g>`,
 labels:[[500,50,'Cluster manager',500,68,'middle'],
         [680,210,'Executors',680,229,'middle'],[440,285,'Tasks',440,298,'middle'],[310,395,'Status, results',330,354,'start'],
         [600,705,'HDFS or S3',684,690,'end']],
 steps:[['The <b>driver</b> turns your code into a <b>DAG</b> and asks the <b>cluster manager</b> for executors.',['driver','toMgr','mgr','toExec']],
        ['The driver sends <b>tasks</b>. Each executor core runs <b>one task on one partition</b> read from storage.',['tasks','ex1','ex2','storage','feed']],
        ['A <b>shuffle</b> ends a stage. Status and <b>results</b> flow back to the driver.',['results']]],
 fact:['80 tasks, 4 waves','A 10 GB file in 128 MB partitions on 5 executors with 4 cores each.'],
 end:'Jobs, stages and tasks, RDD, DataFrame and SQL, caching and a worked partition example.',
 caption:'How does Apache Spark process a 10 GB file? Driver, executors, partitions and tasks in one picture.',
 tags:['#ApacheSpark','#BigData','#DataEngineering','#PySpark','#ZentaEngineering']};
})();
