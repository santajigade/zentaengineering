---
title: "Maintenance Engineer Interview Questions and Answers"
description: "Maintenance engineer interview questions with answers: maintenance types, OEE, the P-F curve, MTBF and MTTR, Weibull, FMEA, RCA, MCQs and plant scenarios."
pubDate: 2027-01-01
reviewedDate: 2027-01-01
discipline: manufacturing-engineering
subcategory: maintenance-engineering
focusKeyword: "maintenance engineer interview questions"
difficulty: intermediate
experience: [fresher, 1-3, 3-7]
roles: [Maintenance engineer, Reliability engineer, Plant engineer, Mechanical engineer, Graduate engineer trainee]
tags: [maintenance-engineer-interview-questions, oee, p-f-curve, mtbf, mttr, tpm, interview-questions]
faq:
  - q: "Which topics come up most in a maintenance engineer interview?"
    a: "Expect the maintenance strategies and when each one fits, OEE and its three factors, MTBF, MTTR and availability, the P-F curve and condition monitoring tools, TPM, and how you would run a root cause analysis on a repeat failure. Experienced candidates also get Weibull and FMEA questions and a breakdown scenario to talk through."
  - q: "How do I answer an OEE calculation quickly under pressure?"
    a: "Write the three ratios first: run time over planned production time, ideal cycle time times total count over run time, and good count over total count. Keep every time in the same unit, minutes or seconds. Multiply the three and then check the answer with good count times ideal cycle time over planned production time, which must give the same OEE."
  - q: "Is 85 percent OEE a target every plant should use?"
    a: "No. OEE.com says there is no single ideal OEE score or industry standard, and the 85 percent figure comes from Nakajima's work with discrete manufacturers. It also notes that most plants run closer to 60 percent. A better target is a stretch goal you can reach within three or four months, tracked factor by factor."
references:
  - text: "Vorne Industries, Calculating OEE, OEE.com"
    url: "https://www.oee.com/calculating-oee/"
  - text: "Vorne Industries, World-Class OEE, OEE.com"
    url: "https://www.oee.com/world-class-oee/"
  - text: "Fluke, How To Use The P-F Curve To Stay Ahead of Equipment Failure"
    url: "https://www.fluke.com/en/learn/blog/predictive-maintenance/p-f-curve-stay-ahead-of-equipment-failure"
  - text: "T. Knauer, Identify failures before they happen: the potential functional curve, Balluff, 2026"
    url: "https://www.balluff.com/en-ca/blog/identify-failures-before-they-happen-the-potential-functional-curve"
  - text: "EN 13306:2017, Maintenance: Maintenance terminology"
  - text: "S. Nakajima, Introduction to TPM: Total Productive Maintenance, Productivity Press, 1988"
  - text: "P. D. T. O'Connor and A. Kleyner, Practical Reliability Engineering, 5th ed., Wiley"
  - text: "R. B. Abernethy, The New Weibull Handbook, 5th ed., 2006"
  - text: "IEC 60812:2018, Failure modes and effects analysis (FMEA and FMECA)"
  - text: "IEC 62740:2015, Root cause analysis (RCA)"
questions:
  - q: "What are the main types of maintenance, and what triggers each one?"
    type: descriptive
    difficulty: beginner
    a: "Breakdown maintenance is triggered by the failure itself. Preventive maintenance is triggered by time or usage, such as hours, cycles or kilometres. Predictive, or condition based, maintenance is triggered by a measured change in condition, such as vibration or oil debris. Proactive maintenance goes after root causes like misalignment or contamination so the failure does not start at all."
    related: /manufacturing-engineering/types-of-maintenance/
  - q: "When is running equipment to failure the right decision?"
    type: descriptive
    difficulty: beginner
    a: "When the item is cheap and not critical, the failure has no safety impact, a standby unit covers it, or the failure is random and gives no warning. Light bulbs and small fans are typical. You still use the part to the end of its life and spend nothing on planning or monitoring."
    related: /manufacturing-engineering/types-of-maintenance/
  - q: "Preventive maintenance sounds safe. What are its weaknesses?"
    type: descriptive
    difficulty: intermediate
    a: "Parts are often changed while still good, so you pay for life you throw away. Intrusive work can introduce new faults, for example a badly fitted seal after an overhaul. And a fixed interval does nothing for random failures, which have no age pattern to schedule against. It works best for wear that is predictable, such as belts, filters and lubricants."
    related: /manufacturing-engineering/types-of-maintenance/
  - q: "What is reliability centred maintenance in one minute?"
    type: descriptive
    difficulty: intermediate
    a: "RCM is a structured process, described in SAE JA1011, that looks at each asset's functions, its failure modes and the consequences of each failure, often through an FMEA. For every failure mode it then picks the most effective task: condition monitoring, scheduled restoration or replacement, failure finding, a redesign, or simply running to failure."
    related: /manufacturing-engineering/types-of-maintenance/
  - q: "Explain the P-F curve and the P-F interval."
    type: descriptive
    difficulty: intermediate
    a: "The P-F curve plots an asset's resistance to failure against time. Point P, the potential failure, is the earliest point at which a developing problem can be detected. Point F, the functional failure, is when the asset can no longer do its intended job. The time between them is the P-F interval, the window you have to plan and carry out the repair."
    related: /manufacturing-engineering/types-of-maintenance/
  - q: "In what order do warning signs usually appear on a rotating machine as it heads to failure?"
    type: descriptive
    difficulty: intermediate
    a: "Balluff describes the usual order as ultrasonic signals, vibration and oil analysis first, then a temperature rise and audible noise, and finally loose parts and severe damage. That is why ultrasound, vibration and oil analysis buy the longest warning. If the first sign you notice is heat or noise, most of the P-F interval has already gone."
    related: /manufacturing-engineering/types-of-maintenance/
  - q: "Can any maintenance task raise the inherent reliability of a machine?"
    type: descriptive
    difficulty: advanced
    a: "Fluke's answer is no. Inherent reliability is set by design, installation, commissioning and the supply chain, on the left of the P-F curve. Every action taken within the curve, whether predictive, preventive or reactive, is corrective in nature. Maintenance can protect the reliability that was built in, but to raise it you have to change the design or how the asset was installed."
    related: /manufacturing-engineering/types-of-maintenance/
  - q: "Define MTBF, MTTR and inherent availability."
    type: descriptive
    difficulty: beginner
    a: "MTBF is total operating time divided by the number of failures of a repairable item. MTTR is total repair downtime divided by the number of repairs, and it can include diagnosis and waiting for parts, so state what you counted. Inherent availability is MTBF divided by MTBF plus MTTR. Failure rate, for a constant rate, is one over MTBF."
    related: /safety-engineering/mtbf-mttr-availability/
  - q: "Why is MTBF not the life of a machine?"
    type: descriptive
    difficulty: intermediate
    a: "With a constant failure rate, reliability follows R equals e to the power of minus t over MTBF. At t equal to MTBF that gives e to the minus 1, about 0.37, so only 37 percent of units are still running when they reach their MTBF. MTBF describes the random failure rate in the useful life, not how long one unit lasts."
    related: /safety-engineering/mtbf-mttr-availability/
  - q: "What is the difference between MTBF and MTTF?"
    type: descriptive
    difficulty: beginner
    a: "MTBF applies to repairable items that are restored to service and fail again. MTTF applies to non-repairable items, which are replaced after their first failure, like a lamp or a small bearing. Both are averages taken from records, so both need a clear, agreed definition of what counts as a failure before you compare numbers."
    related: /safety-engineering/mtbf-mttr-availability/
  - q: "Describe the bathtub curve and what each region means for maintenance."
    type: descriptive
    difficulty: intermediate
    a: "It plots failure rate against age. The early region has a high but falling rate from defects and installation errors. The flat floor has random failures at a roughly constant rate, where MTBF makes sense. The wear-out region rises as fatigue, corrosion and wear take over. Only that last region is where scheduled replacement before failure pays off."
    related: /safety-engineering/what-is-bathtub-curve/
  - q: "What do the Weibull shape parameter values below 1, equal to 1 and above 1 tell you?"
    type: descriptive
    difficulty: advanced
    a: "Beta below 1 means a falling failure rate, infant mortality from poor assembly or maintenance errors, where scheduled replacement makes things worse. Beta equal to 1 means random failures at a constant rate, so age based replacement gives no benefit. Beta above 1 means wear-out from fatigue, wear or corrosion, the only case where planned replacement before failure helps."
    related: /safety-engineering/weibull-analysis/
  - q: "What is overall equipment effectiveness and how is it calculated?"
    type: descriptive
    difficulty: beginner
    a: "OEE is availability times performance times quality. Availability is run time over planned production time. Performance is ideal cycle time times total count over run time, which captures slow cycles and small stops. Quality is good count over total count. The simple form, good count times ideal cycle time over planned production time, gives the same answer."
    related: /manufacturing-engineering/tpm-pillars/
  - q: "Why should you report the three OEE factors and not just the OEE figure?"
    type: descriptive
    difficulty: intermediate
    a: "Because one number can hide a problem. OEE.com shows two weeks where OEE rose from 85.1 to 85.7 percent, yet quality fell from 99.5 to 95.0 percent while availability improved. A manager reading only OEE would miss the extra scrap. Tracking availability, performance and quality separately tells you which loss to attack."
    related: /manufacturing-engineering/tpm-pillars/
  - q: "Name the eight TPM pillars and the foundation they stand on."
    type: descriptive
    difficulty: intermediate
    a: "The eight pillars are autonomous maintenance, planned maintenance, focused improvement, quality maintenance, early equipment management, training and education, office TPM, and safety, health and environment. They all stand on 5S, because a dirty, cluttered machine hides leaks and cracks. JIPM first set down seven pillars, and office TPM was added later."
    related: /manufacturing-engineering/tpm-pillars/
  - q: "What is autonomous maintenance, and why do maintenance engineers support it?"
    type: descriptive
    difficulty: beginner
    a: "Autonomous maintenance, or jishu hozen, means operators clean, inspect, lubricate and tighten their own equipment every day. Operators are with the machine all shift, so they spot small problems such as a leak or a loose bolt long before a breakdown. That frees the maintenance team for planned work and improvement instead of firefighting."
    related: /manufacturing-engineering/tpm-pillars/
  - q: "What is an FMEA and how is the risk priority number found?"
    type: descriptive
    difficulty: intermediate
    a: "FMEA is a structured, bottom-up method for finding how a product or process could fail, the effects and the causes. The team rates severity, occurrence and detection, each usually from 1 to 10, and multiplies them to get the RPN, from 1 to 1000. The 2019 AIAG-VDA handbook ranks risks with an Action Priority table that weights severity most."
    related: /safety-engineering/fmea-explained/
  - q: "Walk me through how you would run a root cause analysis on a repeat failure."
    type: descriptive
    difficulty: intermediate
    a: "Define the problem precisely without blame, then contain it. Collect evidence early: failed parts, records, alarm logs and interviews. List possible causes with a fishbone, then test each against the evidence using the 5 Whys or a fault tree. Choose strong actions such as design or procedure changes over reminders, then check the failure has really stopped."
    related: /safety-engineering/root-cause-analysis-methods/
  - q: "OEE.com's example shift has planned production time 420 min, run time 373 min, ideal cycle time 1.0 s, 19,271 parts made and 18,848 good. OEE is about"
    type: mcq
    difficulty: intermediate
    options: ["88.8 percent", "86.1 percent", "74.8 percent", "97.8 percent"]
    correct: 2
    a: "Availability is 373 over 420, 0.888. Performance is 19,271 s of ideal time, 321.2 min, over 373 min, 0.861. Quality is 18,848 over 19,271, 0.978. Multiplied, OEE is 0.748, about 74.8 percent. The other options are the three factors on their own, a common slip of stopping after one ratio."
    related: /manufacturing-engineering/tpm-pillars/
  - q: "If availability, performance and quality are each 90 percent, OEE is"
    type: mcq
    difficulty: beginner
    options: ["90 percent", "81 percent", "73 percent", "270 percent"]
    correct: 2
    a: "OEE multiplies the factors: 0.9 times 0.9 times 0.9 is 0.729, so about 73 percent. OEE.com uses exactly this case to show how quickly losses stack up. Three factors that each look healthy still leave more than a quarter of the planned time unproductive."
    related: /manufacturing-engineering/tpm-pillars/
  - q: "The component targets usually quoted behind a world-class OEE of 85 percent are"
    type: mcq
    difficulty: intermediate
    options: ["A 85, P 85, Q 85 percent", "A 90, P 95, Q 99 percent", "A 95, P 90, Q 90 percent", "A 99, P 99, Q 85 percent"]
    correct: 1
    a: "OEE.com gives 90 percent availability, 95 percent performance and 99 percent quality, which multiply to about 84.6 percent, rounded to 85. The figures trace back to Seiichi Nakajima, who introduced TPM, OEE and the six big losses at the Japan Institute of Plant Maintenance. They were set for discrete manufacturing, not process plants."
    related: /manufacturing-engineering/tpm-pillars/
  - q: "A pump has MTBF 2000 h with a constant failure rate. The chance it runs 500 h without failure is about"
    type: mcq
    difficulty: intermediate
    options: ["25 percent", "37 percent", "75 percent", "78 percent"]
    correct: 3
    a: "R equals e to the power of minus t over MTBF, so e to the minus 500 over 2000 is e to the minus 0.25, which is 0.779, about 78 percent. The 75 percent option wrongly subtracts 500 over 2000 from 1. The 37 percent option is the survival at t equal to MTBF, not at 500 h."
    related: /safety-engineering/mtbf-mttr-availability/
  - q: "In a two parameter Weibull distribution, the share of units failed at t equal to eta is"
    type: mcq
    difficulty: intermediate
    options: ["50 percent", "63.2 percent", "36.8 percent", "It depends on beta"]
    correct: 1
    a: "Put t equal to eta into F of t equals 1 minus e to the power of minus t over eta, raised to beta. The bracket becomes 1 whatever beta is, so F is 1 minus e to the minus 1, or 0.632. Eta is therefore called the characteristic life. It equals the mean life only when beta is 1."
    related: /safety-engineering/weibull-analysis/
  - q: "A conveyor drive fails about 15 times a year with MTBF 400 h and MTTR 10 h. Your manager asks whether to chase MTBF or MTTR first. How do you answer?"
    type: scenario
    difficulty: intermediate
    a: "Availability now is 400 over 410, 97.6 percent, with about 150 hours of repair downtime over 6000 running hours. Halving MTTR to 5 h through kitted spares, clear procedures and quicker diagnosis raises it to 98.8 percent without changing how often it fails. Reducing MTTR is often the fastest way to raise availability, while RCA on the failures works on MTBF in parallel."
    related: /safety-engineering/mtbf-mttr-availability/
  - q: "A motor bearing has failed three times in six months and each time the team simply fitted a new bearing. What do you do?"
    type: scenario
    difficulty: intermediate
    a: "Stop treating the symptom and run an RCA. Keep the failed bearings and check alignment, lubrication records and vibration history. In a typical chain, the bearing overheated from misalignment, the motor was never realigned after a replacement, and the procedure had no alignment step. The fix is procedure control, laser alignment tools and training, not another bearing."
    related: /safety-engineering/root-cause-analysis-methods/
  - q: "A critical compressor with no standby fails suddenly twice a year. The plant only does time based overhauls. What strategy would you propose?"
    type: scenario
    difficulty: advanced
    a: "An asset with no redundancy is top tier, and Fluke says such assets need a full reliability centred maintenance strategy. Map its failure modes with an FMEA, then add condition monitoring such as vibration, oil analysis and thermography to catch the potential failure early and widen the P-F interval. Keep time based tasks only for wear with a predictable life."
    related: /manufacturing-engineering/types-of-maintenance/
  - q: "Someone proposes replacing all control cards every two years because they 'fail randomly'. Do you agree?"
    type: scenario
    difficulty: advanced
    a: "No. Random failures mean a constant failure rate, beta about 1 on a Weibull plot, so a new card is no less likely to fail than an old one. Scheduled replacement would spend money and add installation risk for no gain. Fit the failure data first; only if beta is clearly above 1, showing wear-out, does age based replacement make sense."
    related: /safety-engineering/weibull-analysis/
  - q: "After a planned overhaul, a gearbox line starts failing more often in the first weeks. What could be happening?"
    type: scenario
    difficulty: advanced
    a: "That pattern is infant mortality, a falling failure rate with beta below 1, and Abernethy links it to bad assembly and maintenance errors after an overhaul. Check fits, alignment, torque values and lubrication against the procedure, and review who did the work. Every unnecessary intrusive overhaul restarts that early hazard, so question whether the overhaul interval is needed at all."
    related: /safety-engineering/weibull-analysis/
---

Most plants judge a maintenance engineer on two things: how long their machines stay running and how fast a failure is put right. Interview panels test both. They start with the strategies and the numbers, then hand you a breakdown and watch how you think.

This set has 28 questions. The descriptive ones cover the maintenance strategies, the P-F curve, reliability numbers, OEE, TPM, FMEA and root cause analysis. The MCQs are short calculations of the kind asked in written tests, with the wrong options explained. The scenarios are real plant decisions: what to fix first, when to stop replacing parts and how to pick a strategy for a critical machine.

A few habits help in the room:

- Say which definition you are using before you give a number, especially for MTTR and OEE.
- Check a calculated OEE two ways, with the three factors and with good count times ideal cycle time.
- Tie every strategy to the failure pattern it suits, not to what the plant did last year.

Each answer links to the full article if you want the formulas and worked examples behind it.
