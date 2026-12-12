// Simulator categories shown on /simulators/. Electronics simulators live on zentacircuits.com (owner decision, 12 Dec 2026).
export const SIM_CATEGORIES: { slug: string; name: string; blurb: string; planned: string[] }[] = [
  { slug: 'instrumentation-control', name: 'Instrumentation and Control', blurb: 'Control loops, measurement and process dynamics', planned: ['PID controller', 'Orifice flow and square root', 'Level control', 'Control valve characteristics'] },
  { slug: 'mechanical-engineering', name: 'Mechanical', blurb: 'Pumps, fluids, heat transfer and machines', planned: ['Pump and system curve', 'Bernoulli flow', 'Heat exchanger', 'Gear train'] },
  { slug: 'electrical-engineering', name: 'Electrical', blurb: 'Machines, power systems and protection', planned: ['Transformer loading', 'Induction motor torque and speed', 'Power factor correction', 'Three phase phasors'] },
  { slug: 'civil-engineering', name: 'Civil', blurb: 'Structures, soils and hydraulics', planned: ['Beam bending', 'Truss forces', 'Open channel flow', 'Soil consolidation'] },
  { slug: 'chemical-engineering', name: 'Chemical', blurb: 'Reactors, separation and process design', planned: ['CSTR vs PFR', 'Distillation McCabe Thiele', 'Heat of reaction', 'Batch reactor'] },
  { slug: 'renewable-energy', name: 'Energy', blurb: 'Solar, wind and storage', planned: ['Solar panel I-V curve', 'Wind turbine power curve', 'Battery charging'] },
];
export const CIRCUITS_URL = 'https://www.zentacircuits.com';
