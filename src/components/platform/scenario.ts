import { locale } from '../../i18n';
// Illustrative estate and scenario model, the same figures as The Thread demo.

export type StrandId = 'cloud' | 'dc' | 'network' | 'endpoints' | 'hardware' | 'vendors' | 'saas' | 'ai' | 'marketing';
export type Estate = Record<StrandId, number>;

export const STRANDS: { id: StrandId; name: string; base: number }[] = [
  { id: 'vendors', name: 'IT vendors and services', base: 3600 },
  { id: 'hardware', name: 'IT hardware purchases', base: 3100 },
  { id: 'cloud', name: 'Public cloud', base: 1900 },
  { id: 'dc', name: 'Data centres and colo', base: 1600 },
  { id: 'marketing', name: 'Marketing and ad tech', base: 1100 },
  { id: 'saas', name: 'SaaS and business apps', base: 700 },
  { id: 'endpoints', name: 'Endpoints and workplace', base: 400 },
  { id: 'network', name: 'Network and CDN', base: 300 },
  { id: 'ai', name: 'AI and LLM usage', base: 300 },
];
export const TOTAL = STRANDS.reduce((a, s) => a + s.base, 0); // 13,000 t

export type Lever = {
  id: string; name: string; hint: string; unit: '%' | 'years';
  min: number; max: number; step: number; base: number;
  /** share of the lever's full effect in force t years after FY2026 */
  ramp: (t: number) => number;
  apply: (e: Estate, v: number) => Partial<Estate>;
};

export const LEVERS: Lever[] = [
  { id: 'refresh', name: 'Laptop and server refresh cycle', hint: 'Longer cycles spread embodied carbon over more years', unit: 'years', min: 4, max: 6, step: 1, base: 4, ramp: (t) => t / 4, apply: (e, v) => ({ hardware: (e.hardware * 4) / v }) },
  { id: 'region', name: 'Cloud moved to low-carbon regions', hint: 'Share of workloads moved at renewal', unit: '%', min: 0, max: 60, step: 10, base: 0, ramp: (t) => t / 4, apply: (e, v) => ({ cloud: e.cloud * (1 - (0.7 * v) / 100) }) },
  { id: 'ppa', name: 'Renewable power for data centres', hint: 'PPA share, counted in market-based Scope 2', unit: '%', min: 0, max: 100, step: 10, base: 0, ramp: (t) => (t >= 1 ? 1 : 0), apply: (e, v) => ({ dc: e.dc * (1 - v / 100) }) },
  { id: 'vendor', name: 'Vendors with SBTi targets and real data', hint: 'Share of IT vendor spend engaged', unit: '%', min: 0, max: 80, step: 10, base: 0, ramp: (t) => { const x = t / 4; return x * x * (3 - 2 * x); }, apply: (e, v) => ({ vendors: e.vendors * (1 - (0.35 * v) / 100) }) },
  { id: 'aigrow', name: 'Growth in AI use', hint: 'This one works against you', unit: '%', min: 0, max: 400, step: 50, base: 0, ramp: (t) => t / 4, apply: (e, v) => ({ ai: e.ai * (1 + v / 100) }) },
  { id: 'route', name: 'Model routing to smaller models', hint: 'Share of tokens routed', unit: '%', min: 0, max: 80, step: 10, base: 0, ramp: (t) => Math.min(1, t), apply: (e, v) => ({ ai: e.ai * (1 - (0.9 * v) / 100) }) },
  { id: 'spo', name: 'Ad supply-path clean-up', hint: 'Share of resellers removed from the path', unit: '%', min: 0, max: 60, step: 10, base: 0, ramp: (t) => Math.min(1, t), apply: (e, v) => ({ marketing: e.marketing * (1 - (0.48 * v) / 100) }) },
];

export const TYPICAL_PLAN: Record<string, number> = { refresh: 5, region: 30, ppa: 70, vendor: 50, aigrow: 100, route: 40, spo: 30 };
export const START_PLAN: Record<string, number> = Object.fromEntries(LEVERS.map((l) => [l.id, l.base]));

export const YEARS = ['FY2026', 'FY2027', 'FY2028', 'FY2029', 'FY2030'];
/** SBTi 1.5°C near-term: 4.2% of the base year a year, linear */
export const pathAt = (t: number) => TOTAL * (1 - 0.042 * t);

export function estateAt(plan: Record<string, number>, t: number): Estate {
  let e = Object.fromEntries(STRANDS.map((s) => [s.id, s.base])) as Estate;
  for (const l of LEVERS) e = { ...e, ...l.apply(e, l.base + (plan[l.id] - l.base) * l.ramp(t)) };
  return e;
}
export const totalOf = (e: Estate) => Object.values(e).reduce((a, b) => a + b, 0);

// One workload: the cloud VM from the worked example
export const REGIONS = [
  { name: 'Frankfurt', code: 'eu-central-1', km: 0, intensity: 0.38, price: 1 },
  { name: 'Stockholm', code: 'eu-north-1', km: 1190, intensity: 0.03, price: 0.94 },
  { name: 'Paris', code: 'eu-west-3', km: 480, intensity: 0.06, price: 0.974 },
  { name: 'Ireland', code: 'eu-west-1', km: 1090, intensity: 0.3, price: 0.93 },
];
export const INSTANCES = [
  { name: 'm5.2xlarge', detail: '8 vCPU at 34% CPU today', kwh: 81.1, embodied: 6.1, monthly: 331.2, cpu: 34 },
  { name: 'm6i.xlarge', detail: '4 vCPU, about 68% CPU', kwh: 50.6, embodied: 3.05, monthly: 165.6, cpu: 68 },
  { name: 'm7g.xlarge', detail: 'Graviton, 4 vCPU, about 68% CPU', kwh: 40, embodied: 3.05, monthly: 140.3, cpu: 68 },
  { name: 'm7g.large', detail: 'Graviton, 2 vCPU, about 96% CPU', kwh: 22.5, embodied: 1.5, monthly: 70.2, cpu: 96 },
];
export const FLEET = 412;
export const CURRENT_KG = INSTANCES[0].kwh * REGIONS[0].intensity + INSTANCES[0].embodied;
export const CURRENT_USD = INSTANCES[0].monthly;

export function workloadCell(r: number, c: number) {
  const kg = INSTANCES[r].kwh * REGIONS[c].intensity + INSTANCES[r].embodied;
  const usd = INSTANCES[r].monthly * REGIONS[c].price;
  return { kg, usd, cut: CURRENT_KG - kg, dUsd: usd - CURRENT_USD, risky: INSTANCES[r].cpu > 90 };
}
export function largestSafeCut() {
  let best = { r: 0, c: 0, cut: 0 };
  INSTANCES.forEach((_, r) => REGIONS.forEach((_, c) => {
    const x = workloadCell(r, c);
    if (!x.risky && x.cut > best.cut) best = { r, c, cut: x.cut };
  }));
  return best;
}

export const fmt = (n: number) => Math.round(n).toLocaleString(locale());
