# Zenta simulator standard (owner approved 12 Dec 2026)

Every simulator in /simulators/ must have, like the PID controller simulator (src/components/sims/PidSim.astro):
1. An animated drawing of the real equipment (tank, pump, beam, motor) driven by the simulation, next to a live graph.
2. Direct manipulation: at least one quantity can be dragged on the drawing or graph (for example the setpoint marker).
3. Time controls: restart, play or pause, step, speed (0.5x to 20x) and a clock.
4. Presets that show typical cases, plus a Challenge mode with a goal, locked presets and a pass or fail result.
5. Live engineering readouts, and a worked example on the page whose numbers the simulator reproduces exactly (check with Playwright before publishing).
6. Full screen button, works on mobile, honours reduced motion, no external libraries.
7. Page content in src/content/simulators/<slug>.md: short answer, how it works, "Try this" steps, formulas table, worked example, tips, FAQ, references, and a link to the full article (and a link back from that article).
No electronics simulators on Zenta: those belong to zentacircuits.com.
