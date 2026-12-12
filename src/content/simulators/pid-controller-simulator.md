---
title: "PID Controller Simulator: Tune Kp, Ki and Kd Online"
seoTitle: "PID Controller Simulator Online: Tune Kp, Ki, Kd Free"
description: "Free online PID controller simulator. Change Kp, Ki and Kd, add dead time or a load disturbance and watch overshoot, rise time and settling time change live."
focusKeyword: "pid controller simulator"
pubDate: 2026-12-12
reviewedDate: 2026-12-12
discipline: instrumentation-control
sim: pid
level: Intermediate
changes: ["Kp, Ki, Kd", "Setpoint", "Dead time", "Disturbance"]
article: /automation-robotics/pid-controller/
featured: true
tags: [pid, control-loop, tuning, process-control]
intro:
  - "A PID controller keeps a process variable such as level, flow, pressure or temperature at its setpoint. It measures the error and moves a valve or heater using three actions: proportional, integral and derivative."
  - "Getting the three gains right is called tuning. Too little gain makes the loop slow and leaves an offset. Too much makes it overshoot and oscillate, and dead time makes everything harder."
  - "The simulator below shows a level loop on a tank. Change Kp, Ki and Kd, step the setpoint and watch overshoot, rise time and settling time change as the loop responds."
faq:
  - q: "What does each PID term do in this simulator?"
    a: "Kp reacts to the present error and speeds up the response. Ki adds up past error and removes the steady-state offset. Kd reacts to how fast the process variable is changing and damps overshoot. Try the P only preset to see the offset that Ki removes."
  - q: "Why does P only control leave an offset?"
    a: "With proportional action alone the controller output is Kp times the error, so some error must remain to hold the output the process needs. With the default process the P only preset settles about 14.7 % below the setpoint."
  - q: "What process does the simulator model?"
    a: "A first-order plus dead time process, the usual model for flow, level, temperature and pressure loops: gain K, time constant tau and dead time theta. You can change all three under Process."
  - q: "Why does the controller output stop at 0 and 100 %?"
    a: "A real valve or heater cannot go beyond fully closed or fully open. The simulator clips the output and stops integrating while it is clipped (anti-windup), as industrial controllers do."
references:
  - text: "K. J. Åström and T. Hägglund, PID Controllers: Theory, Design, and Tuning, 2nd ed., ISA"
  - text: "D. E. Seborg, T. F. Edgar, D. A. Mellichamp, F. J. Doyle, Process Dynamics and Control, 4th ed., Wiley"
  - text: "ISA-5.1 and ISA-TR75 series background on process control loops"
---

## What is a PID controller simulator?

A **PID controller simulator** lets you change the proportional, integral and derivative gains of a control loop and see the response at once. It shows the setpoint, the process variable and the controller output over 60 seconds after a setpoint step, with the overshoot, rise time, settling time and steady-state error worked out for you.

## How the loop works

The controller compares the setpoint with the measured process variable. The error drives three actions that are added together:

- **Proportional:** output proportional to the present error.
- **Integral:** output grows while any error remains, so the loop ends exactly on setpoint.
- **Derivative:** opposes fast changes in the measurement, which damps overshoot.

The process is a first-order lag with dead time, like a heated tank or a flow loop. Dead time is the delay before the process starts to respond, and it is what makes loops hard to tune.

## Try this

1. Press **P only**. The loop settles below the setpoint. That gap is the proportional offset.
2. Press **PI**. The offset disappears, but the response takes longer to settle.
3. Press **PID (default)**. Derivative action trims the overshoot to about 6.5 %.
4. Press **Aggressive**. The loop is faster, but watch the output slam against 100 %.
5. Open **Process** and raise the dead time to 4 s. The same tuning now oscillates.
6. Tick **Load disturbance** and see how fast each tuning recovers.

## Formulas used

| Quantity | Formula |
| --- | --- |
| Controller output | u = Kp·e + Ki·∫e dt − Kd·dPV/dt, limited to 0 to 100 % |
| Error | e = SP − PV |
| Process (first order plus dead time) | τ·dPV/dt = K·u(t − θ) − PV |
| P only offset | e_ss = SP ÷ (1 + K·Kp) |

The derivative acts on the measurement, not the error, so a setpoint step does not cause a derivative kick.

## Worked example (the default settings)

Process gain K = 2, time constant τ = 8 s, dead time θ = 1 s. The setpoint steps from 0 to 50 % at t = 2 s.

| Tuning | Overshoot | Rise time | Settling time (2 %) | Steady-state error |
| --- | --- | --- | --- | --- |
| PID: Kp 1.2, Ki 0.2, Kd 0.5 | 6.5 % | 4.4 s | 20.8 s | 0 |
| Aggressive: Kp 3, Ki 0.6, Kd 0.5 | 1.4 % | 1.9 s | 8.5 s | 0 |
| P only: Kp 1.2 | 0 | not reached | does not settle | 14.7 % |

For P only, the offset formula gives 50 ÷ (1 + 2 × 1.2) = 14.7 %, which matches the simulator. The aggressive tuning looks best here, but it drives the output to its limit; with more dead time or noise it is the first to become unstable.

## Practical tuning tips

- Start with Ki and Kd at zero, raise Kp until the response is quick with modest overshoot, then add Ki to remove the offset.
- Add Kd only if the loop overshoots and the measurement is not noisy.
- More dead time means lower gains. A loop with θ close to τ needs gentle tuning.
- Check the controller output, not only the process variable. An output that hits 0 or 100 % often means the tuning is too aggressive.
