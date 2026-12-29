---
title: "Digital Electronics Interview Questions and Answers"
description: "Digital electronics interview questions with answers: De Morgan, adders, multiplexers, flip-flops, setup and hold time, metastability and counters, with MCQs."
pubDate: 2026-12-29
reviewedDate: 2026-12-29
discipline: electronics-engineering
subcategory: digital-electronics
focusKeyword: "digital electronics interview questions"
difficulty: intermediate
experience: [fresher, 1-3]
roles: [Electronics engineer, Graduate engineer trainee, Embedded systems engineer, FPGA design engineer, Test engineer]
tags: [digital-electronics, interview-questions, logic-gates, flip-flops, combinational-logic, sequential-logic]
faq:
  - q: "Which digital electronics topics come up most in interviews?"
    a: "Expect Boolean algebra and De Morgan's laws, adders, multiplexers and decoders, the difference between latches and flip-flops, the SR, D, JK and T flip-flops, setup and hold time, metastability and counters. Interviewers often follow a definition with a short timing or truth table check."
  - q: "Do I need to remember logic family voltage levels?"
    a: "Know the classic TTL numbers: a 5 V supply, inputs from 2 to 5 V read as HIGH and inputs from 0 to 0.8 V read as LOW, with anything in between undefined. Also know that a 74xx chip has ground on pin 7 and +5 V on pin 14."
references:
  - text: "K. Hanson, Physics 623 lecture notes, Digital Electronics Part II: Sequential Logic, University of Wisconsin-Madison, 2023"
    url: "https://www.physics.wisc.edu/courses/home/spring2023/623/lecture_notes/digital/digital-02.html"
  - text: "SparkFun Electronics, Digital Logic tutorial, Sequential Logic"
    url: "https://learn.sparkfun.com/tutorials/digital-logic/sequential-logic"
  - text: "DesIRE Consortium, Digital Electronics, Erasmus+ course material, 2016"
    url: "https://ec.europa.eu/programmes/erasmus-plus/project-result-content/120e4810-0d29-4397-9ad4-b4091c2e3d19/Digital%20Electronics.pdf"
  - text: "University of Colorado Boulder, PHYS 3330 Lab 9, Digital Electronics"
    url: "https://physicscourses.colorado.edu/phys3330/phys3330_sp16/Labs/PHYS3330_lab9_sp16.pdf"
  - text: "Tutorialspoint, Digital Electronics: De Morgan's Theorem"
    url: "https://www.tutorialspoint.com/digital-electronics/digital-electronics-demorgans-theorem.htm"
  - text: "M. Mudawar, COE 233 Logic Design, Combinational Circuits lecture slides, KFUPM"
    url: "https://faculty.kfupm.edu.sa/coe/mudawar/coe233/lectures/04-CombinationalCircuits.pdf"
  - text: "University of British Columbia, EECE 256 Digital Logic Design, Chapter 4, 2010"
    url: "https://courses.ece.ubc.ca/256/lectures/2010/Digital%20Logic%20Design-ch4%202010.pdf"
  - text: "S. A. Edwards, CSEE 3827 Fundamentals of Computer Systems, Combinational Logic, Columbia University, 2012"
    url: "https://www.cs.columbia.edu/~sedwards/classes/2012/3827-spring/combinational.pdf"
  - text: "M. Redekopp, EE 101 Lecture 13, Adders and Arithmetic, University of Southern California"
    url: "https://ee.usc.edu/~redekopp/ee101/slides/EE101Lecture13.pdf"
questions:
  - q: "What is the difference between combinational and sequential logic?"
    type: descriptive
    difficulty: beginner
    a: "In combinational logic the output depends only on the present inputs, after a short gate delay. Sequential logic remembers the history of its inputs, so the output also depends on stored state. A synchronous sequential circuit samples and passes on its outputs only at set times, marked by a clock. Adders and multiplexers are combinational; flip-flops, counters and shift registers are sequential."
    related: /electronics-engineering/flip-flops-explained/
  - q: "How many rows does the truth table of a 4 input function have?"
    type: descriptive
    difficulty: beginner
    a: "Sixteen. A function of n binary inputs has 2^n input combinations, so its truth table has 2^n rows. Boolean algebra, which George Boole set out in 1854, uses three basic operators, AND, OR and NOT, and every function takes only the values 0 or 1. Every extra input doubles the table, which is why designers move to Boolean expressions for wider functions."
    related: /electronics-engineering/logic-gates/
  - q: "State De Morgan's theorems."
    type: descriptive
    difficulty: beginner
    a: "First law: the complement of a sum equals the product of the complements, (A + B)′ = A′·B′. Second law: the complement of a product equals the sum of the complements, (AB)′ = A′ + B′. Both extend to any number of variables. You can prove each by writing all four input rows of a truth table and checking that the two sides match in every row."
    related: /electronics-engineering/logic-gates/
  - q: "By De Morgan's theorem, a NAND gate is equivalent to"
    type: mcq
    options: ["An AND gate with inverted output only", "An OR gate with inverted (bubbled) inputs", "A NOR gate", "An XOR gate"]
    correct: 1
    a: "An OR gate with bubbles on its inputs, because (AB)′ = A′ + B′. In the same way a NOR gate equals an AND gate with bubbled inputs, from (A + B)′ = A′·B′. This swap of AND and OR is the duality idea behind the laws, and it lets you redraw a gate in either form."
    related: /electronics-engineering/logic-gates/
  - q: "Write the outputs of a half adder."
    type: descriptive
    difficulty: beginner
    a: "A half adder adds two bits a and b. Sum = a ⊕ b and carry = a·b. The truth table is short: 0 + 0 gives sum 0 and carry 0, 0 + 1 or 1 + 0 gives sum 1 and carry 0, and 1 + 1 gives sum 0 and carry 1. It is called half because it has no input for a carry from the previous bit."
    related: /electronics-engineering/logic-gates/
  - q: "How does a full adder differ from a half adder, and how can you build one?"
    type: descriptive
    difficulty: intermediate
    a: "A full adder adds three bits, a, b and a carry in c. Sum = a ⊕ b ⊕ c, which is 1 when an odd number of inputs are 1. Carry out = ab + ac + bc, which is 1 when two or three inputs are 1. You can build it from two half adders and an OR gate: the second half adder adds c to a ⊕ b, and the OR merges the two carries."
    related: /electronics-engineering/logic-gates/
  - q: "Why is a ripple carry adder slow for wide words?"
    type: descriptive
    difficulty: intermediate
    a: "In a ripple carry adder the carry out of each full adder is the carry in of the next, so the top bit cannot settle until the carry has passed through every stage. The worst case delay grows in proportion to the number of bits n; counted in gate levels, an n bit ripple adder has a depth of 2n. The late carry also causes temporary glitches on the sum bits."
  - q: "Each full adder in a 4 bit ripple carry adder has a carry delay of 4 ns and a sum delay of 5 ns. What is the worst case time for the result?"
    type: scenario
    difficulty: intermediate
    a: "The worst path is a carry that ripples through the first three stages and then sets the top sum bit. Carry into bit 1 is ready at 4 ns, into bit 2 at 8 ns and into bit 3 at 12 ns. The top sum then needs 5 ns more, so the result is valid after 4 + 4 + 4 + 5 = 17 ns. Doubling the width roughly doubles this figure."
  - q: "How does a carry lookahead adder speed up addition?"
    type: descriptive
    difficulty: advanced
    a: "It works out each carry directly from generate and propagate terms instead of waiting for the ripple. For bit i, generate G = AiBi means the bit makes a carry by itself, and propagate P = Ai + Bi means it passes an incoming carry on. Then Ci+1 = Gi + Pi·Ci, which expands to C1 = G0 + P0C0 and C2 = G1 + G0P1 + P0P1C0, all in a fixed number of gate levels."
  - q: "A multiplexer with 3 select lines has how many data inputs?"
    type: mcq
    options: ["3", "6", "8", "9"]
    correct: 2
    a: "Eight. A multiplexer normally has 2^n data inputs, n select lines and one output, so 3 select lines choose one of 2^3 = 8 inputs. The select code steers the chosen input to the output. Six is the common trap of multiplying by two instead of raising two to the power n. A 4 to 1 multiplexer needs 2 select lines."
  - q: "Write the output expression of a 4 to 1 multiplexer."
    type: descriptive
    difficulty: intermediate
    a: "With select lines S1 and S0 and data inputs d0 to d3, Y = d0·S1′S0′ + d1·S1′S0 + d2·S1S0′ + d3·S1S0. Each product term is a minterm of the select lines ANDed with one data input, so a multiplexer is really a decoder followed by an OR gate. The 2 to 1 case is simply Y = d0·S′ + d1·S."
  - q: "What does an n to 2^n decoder do, and how can it implement a full adder?"
    type: descriptive
    difficulty: intermediate
    a: "It takes an n bit binary code and drives exactly one of its 2^n outputs to 1, so each output is one minterm of the inputs. Any function written as a sum of minterms needs only an OR gate on the right outputs. A full adder uses a 3 to 8 decoder: sum ORs minterms 1, 2, 4 and 7, and carry out ORs minterms 3, 5, 6 and 7."
  - q: "What is the difference between an encoder and a priority encoder?"
    type: descriptive
    difficulty: intermediate
    a: "An encoder is the inverse of a decoder: 2^n inputs give an n bit output code. For an 8 to 3 encoder, X = D4 + D5 + D6 + D7, Y = D2 + D3 + D6 + D7 and Z = D1 + D3 + D5 + D7. If two inputs are active together the code is wrong. A priority encoder fixes this by giving the code of the highest priority active input."
  - q: "How is a demultiplexer related to a decoder?"
    type: mcq
    options: ["It is an encoder in reverse", "It is a decoder with an enable input", "It is a multiplexer with more select lines", "It has no relation to a decoder"]
    correct: 1
    a: "A demultiplexer is a decoder with an enable input, and it must have that enable. The data signal drives the enable while the select code picks which output it reaches. Every other output stays at 0. A multiplexer does the opposite job, choosing one of many inputs."
  - q: "Two positive numbers are added in signed binary and the result looks negative. What happened?"
    type: scenario
    difficulty: intermediate
    a: "Signed overflow. It occurs when two positives give a negative result, or two negatives give a positive one. A quick hardware test is that the carry into the most significant bit differs from the carry out of it. For unsigned numbers the test is different: overflow means a final carry out of 1. The adder hardware is the same; only the interpretation changes."
  - q: "What is the difference between a latch and a flip-flop?"
    type: descriptive
    difficulty: beginner
    a: "Both store one bit. A latch is not clocked, so its output can follow the inputs whenever they change. A flip-flop is edge triggered: it copies its input to the output only at a clock edge, usually the rising edge, and holds it until the next one. Because synchronous designs depend on sampling at known instants, flip-flops are generally the more useful of the two."
    related: /electronics-engineering/flip-flops-explained/
  - q: "In an SR latch built from two cross-coupled NOR gates, which input combination is not allowed?"
    type: mcq
    options: ["S = 0, R = 0", "S = 1, R = 0", "S = 0, R = 1", "S = 1, R = 1"]
    correct: 3
    a: "S = 1, R = 1. With NOR gates the inputs are active high: S = 1 sets Q to 1, R = 1 resets it to 0, and S = R = 0 holds the last state. Driving both high is forbidden. A latch made from two NAND gates has the opposite sense, so there S = R = 1 holds and S = R = 0 is the forbidden input."
    related: /electronics-engineering/flip-flops-explained/
  - q: "Explain the behaviour of the D, JK and T flip-flops."
    type: descriptive
    difficulty: beginner
    a: "A D flip-flop copies D to Q at the edge: Qn+1 = D. A JK flip-flop holds with J = K = 0, resets with J = 0 and K = 1, sets with J = 1 and K = 0, and toggles with J = K = 1. A T flip-flop toggles when T = 1 and holds when T = 0. If a table shows T = 1 giving Qn, it is a typo for the complement."
    related: /electronics-engineering/flip-flops-explained/
  - q: "Do all flip-flops change on the rising edge of the clock?"
    type: descriptive
    difficulty: intermediate
    a: "No, it depends on the part. Many D flip-flops act on the rising edge, and some add an internal inverter to work on the falling edge. A master-slave flip-flop is triggered on the negative edge, and the TTL 74107 JK flip-flop changes at the falling edge too. Its direct clear input overrides the clock and data inputs. Always check the datasheet symbol before drawing timing."
    related: /electronics-engineering/flip-flops-explained/
  - q: "Define setup time, hold time and propagation delay."
    type: descriptive
    difficulty: intermediate
    a: "Setup time is the minimum time a signal must arrive at the input before the active clock edge. Hold time is the minimum time it must stay stable after that edge. Propagation delay is the longest time after the clock edge before the new value appears at the output. Breaking setup or hold can leave the flip-flop in an undefined state."
    related: /electronics-engineering/flip-flops-explained/
  - q: "A flip-flop has a clock to output delay of 10 ns and the next flip-flop needs 5 ns of setup time. Ignoring the logic between them, what is the highest safe clock frequency?"
    type: scenario
    difficulty: intermediate
    a: "Data leaving the first flip-flop must reach the second and meet its setup time before the next edge. So the clock period must be at least 10 + 5 = 15 ns, which gives a maximum of 1 / 15 ns, about 66.7 MHz. Any gates in the path add their delay. If the maximum delay is exceeded the fix is simple: reduce the clock speed."
  - q: "What is metastability and how do you guard against it?"
    type: descriptive
    difficulty: advanced
    a: "When setup or hold time is violated, a flip-flop output can sit between states or oscillate rapidly between 0 and 1, often far faster than the clock. A common cause is a signal crossing from one clock domain to another. The usual fix is a synchronizer of two cascaded D flip-flops on the new clock, which costs one extra cycle of delay but gives the first stage time to settle."
    related: /electronics-engineering/flip-flops-explained/
  - q: "Why does a too-fast path fail differently from a too-slow path?"
    type: scenario
    difficulty: advanced
    a: "Each path has a minimum and a maximum delay. If the maximum delay is too long, data misses the next setup window, and slowing the clock cures it. If the minimum delay is too short, new data races through and breaks the hold time at the same edge, and no clock speed fixes it. The design fails irreparably. Maximum delay also tends to grow as the silicon warms up."
  - q: "A T flip-flop has T held at 1 and a 4 MHz clock. What frequency appears at Q?"
    type: mcq
    options: ["8 MHz", "4 MHz", "2 MHz", "1 MHz"]
    correct: 2
    a: "2 MHz. With T held high the output toggles on every active edge, so it completes one full cycle for every two clock cycles and divides the clock by two. Chaining T flip-flops halves the frequency again at each stage, which is the simplest way to make slower clocks from a fast one. Four stages would give 250 kHz."
    related: /electronics-engineering/flip-flops-explained/
  - q: "How does a 4 bit ripple counter work, and what is its weakness?"
    type: descriptive
    difficulty: intermediate
    a: "Each D flip-flop has its inverted output fed back to D, so it toggles, and its Q clocks the next stage. The frequency halves at every output, so four stages divide by 16, in general by 2^N for N flip-flops. Because each stage waits for the one before, the outputs pass through several wrong states at a clock edge before settling. Decode them carefully."
  - q: "A 4 stage shift register is clocked continuously. When does a bit at the input appear at the last output?"
    type: scenario
    difficulty: beginner
    a: "After 4 clock cycles. Each flip-flop passes its value to the next one at every edge, so the bit moves one stage per clock and the last output shows it four edges later. This fixed delay makes shift registers a simple way to delay a signal by a known number of clocks. In FPGAs they are also used to hold one-hot state variables."
  - q: "A 555 astable has RA = 1 kΩ, RB = 10 kΩ and C = 0.1 µF. Find the frequency and duty cycle."
    type: scenario
    difficulty: intermediate
    a: "Output high time T2 = (RA + RB)C ln 2 = 11,000 × 0.1 µF × 0.693 = 0.762 ms. Low time T1 = RB C ln 2 = 0.693 ms. Period T = 1.456 ms, so f is about 687 Hz and the duty cycle is 0.762 / 1.456, about 52 percent. Both resistors respect the usual limits of 1 kΩ minimum and 3.3 MΩ maximum."
  - q: "A TTL input is left unconnected on the bench. What logic level does it take?"
    type: scenario
    difficulty: beginner
    a: "It tends to float up toward 5 V and read as HIGH, but you should never rely on that. TTL reads 2 to 5 V as HIGH and 0 to 0.8 V as LOW, and a floating pin can drift into the undefined band and pick up noise. Tie unused inputs to a defined level. Also keep the supply at 5 V; the chips burn out at around 6 V."
  - q: "How do a PAL, a CPLD and an FPGA differ?"
    type: descriptive
    difficulty: advanced
    a: "All are programmable logic devices with no fixed function at manufacture. A PAL has a programmable AND plane feeding a fixed OR plane and equals a few hundred gates. A CPLD joins many such blocks and keeps its configuration in non-volatile memory. An FPGA uses small logic blocks, often a look-up table and a flip-flop, typically configured from SRAM, and spans tens of thousands to millions of gates."
    related: /electronics-engineering/fpga-vs-asic/
---

Digital electronics interviews move quickly from definitions to timing. You explain a gate level idea, then back it with a truth table, a Boolean expression or a short delay calculation, so the scenario answers show the arithmetic.

## How to prepare

- Gates, truth tables and De Morgan's laws: see [logic gates](/electronics-engineering/logic-gates/).
- SR, JK, D and T behaviour, setup and hold time: see [flip-flops explained](/electronics-engineering/flip-flops-explained/).
- How a gate is built in silicon: see the [CMOS inverter](/electronics-engineering/cmos-inverter/).
- Programmable logic beyond the PAL and CPLD: see [FPGA vs ASIC](/electronics-engineering/fpga-vs-asic/) and [microcontroller vs microprocessor](/electronics-engineering/microcontroller-vs-microprocessor/).

Work through the combinational questions first (De Morgan, adders, multiplexers and decoders), then the sequential ones (latches, flip-flops, timing, metastability and counters).
