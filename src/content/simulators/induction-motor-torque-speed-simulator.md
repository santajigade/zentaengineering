---
title: "Induction Motor Torque and Speed Simulator: DOL Start"
seoTitle: "Induction Motor Torque Speed Curve Simulator Online: Free"
description: "Free induction motor torque and speed simulator. Change supply voltage, load torque, load type and inertia and watch a direct on line start and slip."
focusKeyword: "induction motor torque speed curve simulator"
pubDate: 2026-12-12
reviewedDate: 2026-12-12
discipline: electrical-engineering
sim: motor
level: Intermediate
changes: ["Supply voltage", "Load torque", "Load type", "Inertia"]
article: /electrical-engineering/induction-motor-working-principle/
featured: false
tags: [induction-motor, torque-speed-curve, slip, motor-starting]
intro:
  - "An induction motor's torque changes with speed. It starts with high torque, dips to a pull-up value, peaks at breakdown torque and then falls steeply near synchronous speed, where it runs with a small slip."
  - "Whether a motor starts its load depends on the gap between motor torque and load torque at every speed. Supply voltage matters a lot, because torque falls with the square of voltage."
  - "The simulator below runs a direct on line start of a 7.5 kW motor. Change voltage, load and inertia and watch the speed, slip and start time."
faq:
  - q: "Why does motor torque fall so much when voltage drops?"
    a: "Induction motor torque is proportional to the square of the supply voltage. At 80 % voltage the motor gives only 64 % of its normal torque at every speed. It runs with more slip, and below about 78 % it can no longer accelerate rated load past the pull-up dip."
  - q: "What is slip in an induction motor?"
    a: "Slip is how far the rotor lags the rotating field: s = (Ns − N) ÷ Ns. This 4 pole, 50 Hz motor has a synchronous speed of 1500 rpm and runs at 1450 rpm at rated load, so rated slip is 3.33 %."
  - q: "Why does a fan load start faster than a conveyor?"
    a: "Fan torque rises with the square of speed, so it is almost zero at standstill and the motor has a large surplus torque to accelerate. A conveyor needs full torque from zero speed."
  - q: "What does inertia change?"
    a: "Only the start time. A heavier rotating mass takes longer to accelerate, but the final speed is set by where the motor and load curves cross. Long starts heat the rotor, which is why heavy flywheel loads need a check of the motor's allowed start time."
references:
  - text: "A. E. Fitzgerald, C. Kingsley, S. D. Umans, Electric Machinery, 6th ed., McGraw-Hill"
  - text: "IEC 60034-1 Rotating electrical machines: Rating and performance"
  - text: "IEC 60034-12 Starting performance of single-speed three-phase cage induction motors"
---

## What is an induction motor torque and speed simulator?

An **induction motor torque and speed simulator** draws the motor's torque against speed with the load's torque on the same graph. Press ▶ and the motor starts direct on line: the rotor accelerates until motor torque equals load torque, and you see the starting torque, final speed, slip and start time.

## How it works

The motor is a 7.5 kW, 4 pole, 50 Hz cage motor rated at 1450 rpm (rated torque 49.4 N·m). It gives 2 times rated torque at standstill, dips to 1.65 times (the pull-up torque) at about 600 rpm and peaks at 2.5 times (the breakdown torque) near 1250 rpm.

At each instant the shaft obeys J·dω/dt = Tmotor − Tload. The difference between the two curves is the torque that accelerates the drive. Where they cross, acceleration stops and the motor runs steadily.

## Try this

1. Press **Rated load**. The motor reaches 1450 rpm in about 0.7 s.
2. Press **Fan load**. The start is quicker because the fan needs little torque at low speed.
3. Press **Weak supply 75 %**. Torque falls to 56 % and the motor gets stuck at about 230 rpm, where the curve dips below the load line.
4. Press **Heavy flywheel**. Same final speed, but the start takes about 3.5 s instead of 0.7 s.
5. Drag the orange load line up above the starting torque. The motor cannot start.

## Formulas used

| Quantity | Formula |
| --- | --- |
| Synchronous speed | Ns = 120·f ÷ p = 1500 rpm |
| Slip | s = (Ns − N) ÷ Ns |
| Rated torque | Tr = P ÷ ω = 7500 ÷ (2π × 1450 ÷ 60) = 49.4 N·m |
| Kloss formula (basic) | T = 2·Tmax ÷ (s/sm + sm/s) |
| Torque curve used here | T = (V/Vr)²·(2·Tk ÷ (s/sk + sk/s) + b·s²), sk = 0.158, Tk = 121.9 N·m, b = 61.3 N·m |
| Acceleration | J·dω/dt = Tmotor − Tload |

## Worked example (the default settings)

Full voltage, constant rated load of 49.4 N·m, J = 0.2 kg·m². Starting torque is 2 × 49.4 = 98.8 N·m, so the motor starts with 49.4 N·m to spare.

The rotor reaches 98 % of final speed in about 0.71 s and settles at 1450 rpm, a slip of 3.33 %.

| Supply voltage | Starting torque | Final speed | Slip | Start time |
| --- | --- | --- | --- | --- |
| 100 % | 98.8 N·m | 1450 rpm | 3.3 % | 0.71 s |
| 90 % | 80.0 N·m | 1437 rpm | 4.2 % | 1.2 s |
| 85 % | 71.4 N·m | 1428 rpm | 4.8 % | 1.9 s |
| 80 % | 63.2 N·m | 1416 rpm | 5.6 % | 4.3 s |
| 75 % | 55.6 N·m | stuck near 230 rpm | 85 % | never |

The curve has its lowest point, the pull-up torque of 81.7 N·m, at about 600 rpm. Torque scales with V², so rated load can only pass that dip if (V ÷ 100)² × 81.7 ≥ 49.4, which gives about 78 % voltage. Below that the motor starts to turn but crawls at low speed, drawing close to starting current, and trips or burns out.

## Practical tips

- Check voltage drop during starting on long cable runs. A 10 % dip costs 19 % of torque at every speed, including the pull-up dip.
- Star delta starting gives one third of the DOL torque. Use it only for loads that start light, like fans and pumps.
- For high inertia loads, compare the start time with the motor's locked rotor time limit.
- Slip rises roughly in step with load, so a motor running at 1480 rpm is lightly loaded.
