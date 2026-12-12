// Simulator components by key (frontmatter `sim:` in src/content/simulators/*.md).
import PidSim from './PidSim.astro';
export const SIMS: Record<string, any> = { pid: PidSim };
