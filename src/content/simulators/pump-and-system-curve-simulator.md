---
title: "Pump and System Curve Simulator: Find the Operating Point"
seoTitle: "Pump and System Curve Simulator Online: Free Operating Point Tool"
description: "Free pump and system curve simulator. Change valve opening, static head and pump speed and watch the operating point, flow, head and power change."
focusKeyword: "pump and system curve simulator"
pubDate: 2026-12-12
reviewedDate: 2026-12-12
discipline: mechanical-engineering
sim: pump
level: Intermediate
changes: ["Valve opening", "Static head", "Pump speed (VFD)"]
article: /mechanical-engineering/centrifugal-pump-working-principle/
featured: false
tags: [centrifugal-pump, system-curve, vfd, pump-efficiency]
intro:
  - "A centrifugal pump does not deliver a fixed flow. It runs where its own head curve crosses the system curve, the head the piping needs to push water up and through pipes, fittings and valves."
  - "Change the system and the operating point moves. Closing a valve or raising the delivery tank cuts flow, while changing pump speed with a VFD moves the whole pump curve. Each choice changes efficiency and power."
  - "Use the simulator below to move the valve, the tank height and the pump speed, and see flow, head, efficiency and shaft power at the new operating point."
faq:
  - q: "What is the pump operating point?"
    a: "It is where the pump curve crosses the system curve. At that flow the head the pump makes equals the head the piping needs, so the flow settles there. The white dot in the simulator marks it."
  - q: "Why does closing a valve reduce flow?"
    a: "A partly closed valve adds friction, so the system curve gets steeper. It now crosses the pump curve at a lower flow and a higher head. The pump works harder against the valve, which wastes energy."
  - q: "Why does a VFD save energy compared with throttling?"
    a: "Lowering the speed moves the whole pump curve down instead of burning head across a valve. In the simulator, 72 m³/h by throttling needs about 7.8 kW, while 75 m³/h at 90 % speed needs about 5.8 kW."
  - q: "What is the best efficiency point (BEP)?"
    a: "It is the flow at which the pump converts shaft power to hydraulic power most efficiently. Running close to BEP also reduces vibration, seal wear and recirculation. The orange BEP marker moves with speed."
references:
  - text: "I. J. Karassik, J. P. Messina, P. Cooper, C. C. Heald, Pump Handbook, 4th ed., McGraw-Hill"
  - text: "Hydraulic Institute, ANSI/HI 9.6.3 Rotodynamic Pumps: Guideline for Allowable Operating Region"
  - text: "US DOE, Improving Pumping System Performance: A Sourcebook for Industry, 2nd ed."
---

## What is a pump and system curve simulator?

A **pump and system curve simulator** plots the head a centrifugal pump can make against the head the piping needs, and shows where they meet. Change the valve, the static lift or the pump speed and the operating point moves at once, with flow, head, efficiency and shaft power worked out for you.

## How it works

The pump curve falls as flow rises: H = H0·N² − a·Q². The system curve rises from the static head: H = Hs + k·Q², where k grows as the valve closes. The flow settles where the two heads are equal.

Press ▶ to watch the valve open from 10 % to your setting and the operating point slide along the pump curve.

## Try this

1. Press **Throttled valve**. Flow drops to about 50 m³/h and efficiency falls below 65 %.
2. Press **High static head**. The system curve starts at 25 m, so less head is left for friction and flow drops.
3. Press **VFD at 80 %**. The pump curve drops, flow falls to about 62 m³/h and power almost halves.
4. Drag the upper tank higher until the flow stops. That is the shut-off head at this speed.
5. Turn on the challenge and meet the flow target with less than 6.5 kW.

## Formulas used

| Quantity | Formula |
| --- | --- |
| Pump curve | H = H0·N² − a·Q², with H0 = 40 m, a = 0.002 m/(m³/h)² |
| System curve | H = Hs + (kp + kv/v²)·Q², v = valve opening fraction |
| Operating flow | Q = √((H0·N² − Hs) ÷ (a + kp + kv/v²)) |
| Efficiency | η = 0.75·(2r − r²), r = Q ÷ (80·N) |
| Shaft power | P = ρ·g·Q·H ÷ η |
| Affinity laws | Q ∝ N, H ∝ N², P ∝ N³ |

## Worked example (the default settings)

Valve fully open, static head 10 m, full speed. System constant k = 0.002 + 0.0005 + 0.0015 = 0.004.

Q = √((40 − 10) ÷ 0.004) = 86.6 m³/h. H = 40 − 0.002 × 86.6² = 25.0 m. The flow ratio r = 86.6 ÷ 80 = 1.08, so η = 74.5 % and P = 1000 × 9.81 × (86.6 ÷ 3600) × 25.0 ÷ 0.745 = 7.92 kW.

| Case | Flow | Head | Efficiency | Power |
| --- | --- | --- | --- | --- |
| Default | 86.6 m³/h | 25.0 m | 74.5 % | 7.92 kW |
| Valve 40 % | 50.3 m³/h | 34.9 m | 64.6 % | 7.41 kW |
| Static head 25 m | 61.2 m³/h | 32.5 m | 70.9 % | 7.65 kW |
| Speed 80 % | 62.4 m³/h | 17.8 m | 75.0 % | 4.04 kW |

Throttling to 40 % cuts flow by 42 % but power by only 6 %. Slowing the pump to 80 % cuts flow by 28 % and power by 49 %.

## Practical tips

- Size the pump so the normal operating point sits between 70 % and 120 % of BEP flow.
- If a valve is always mostly closed, the pump is oversized. Trim the impeller or fit a VFD.
- Static head does not change with speed, so a VFD saves less on high lift systems. Try it with Hs at 25 m.
- Check NPSH available at the highest flow. See [pump cavitation and NPSH](/mechanical-engineering/pump-cavitation-and-npsh/).
