import { tr, getLang, num } from '../../i18n';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { LEVERS, START_PLAN, STRANDS, TOTAL, TYPICAL_PLAN, YEARS, estateAt, fmt, pathAt, totalOf } from './scenario';

const display = { fontFamily: 'Clash Grotesk, sans-serif' };
const GREEN = '#28A462';
const AMBER = '#F59E0B';
const YMAX = 15000;
const H = 320, TOP = 44, BOTTOM = 40;

const PlanTo2030: React.FC = () => {
  const [plan, setPlan] = useState<Record<string, number>>(START_PLAN);
  const years = useMemo(() => YEARS.map((_, t) => totalOf(estateAt(plan, t))), [plan]);
  const end = years[4], target = pathAt(4), gap = end - target, under = gap <= 0;
  const vsBase = (end / TOTAL - 1) * 100;
  const endEstate = useMemo(() => estateAt(plan, 4), [plan]);

  // chart is drawn in real pixels so lines and labels stay crisp at every width
  const boxRef = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(640);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(Math.max(280, e.contentRect.width)));
    if (boxRef.current) ro.observe(boxRef.current);
    return () => ro.disconnect();
  }, []);
  const { ref: viewRef, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const [hover, setHover] = useState<number | null>(null);

  const plotH = H - TOP - BOTTOM;
  const y = (v: number) => TOP + plotH * (1 - v / YMAX);
  const cw = W / YEARS.length, cx = (i: number) => cw * (i + 0.5);
  const bw = Math.min(44, cw * 0.36);
  const floor = y(0);
  const accent = under ? GREEN : AMBER;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-20">
      {/* levers */}
      <div>
        <div className="space-y-6">
          {LEVERS.map((l) => {
            const v = plan[l.id];
            const pct = ((v - l.min) / (l.max - l.min)) * 100;
            return (
              <div key={l.id}>
                <div className="flex items-baseline justify-between gap-4">
                  <label htmlFor={`lever-${l.id}`} className="text-[15px] font-medium text-[#1C1C1C]">{tr(l.name)}</label>
                  <span className="text-lg text-[#1C1C1C] tabular-nums whitespace-nowrap" style={{ ...display, fontWeight: 500 }}>
                    {l.unit === '%' ? `${v}%` : tr('{v} years', { v })}
                  </span>
                </div>
                <p className="text-[13px] text-[#95959D] mt-0.5">{tr(l.hint)}</p>
                <input
                  id={`lever-${l.id}`}
                  type="range"
                  className="plan-range mt-3"
                  min={l.min} max={l.max} step={l.step} value={v}
                  style={{ '--p': `${pct}%` } as React.CSSProperties}
                  onChange={(e) => setPlan({ ...plan, [l.id]: +e.target.value })}
                />
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-5 mt-9">
          <button
            type="button"
            onClick={() => setPlan(TYPICAL_PLAN)}
            className="rounded-full bg-[#1C1C1C] text-white text-sm font-semibold px-5 py-2.5 hover:bg-black transition-colors"
          >
            {tr('Try a typical plan')}
          </button>
          <button type="button" onClick={() => setPlan(START_PLAN)} className="text-sm font-medium text-[#676767] hover:text-[#1C1C1C] transition-colors">
            {tr('Start again')}
          </button>
        </div>
      </div>

      {/* outcome */}
      <div ref={viewRef}>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#95959D]">{tr('FY2030 under this plan')}</p>
        <p className="mt-2 text-5xl sm:text-6xl text-[#1C1C1C] tabular-nums" style={{ ...display, fontWeight: 500 }}>
          {fmt(end)} <span className="text-2xl sm:text-3xl text-[#95959D]">tCO2e</span>
        </p>
        <p className="mt-4 text-[17px] leading-relaxed text-[#595959] max-w-xl" aria-live="polite">
          {getLang() === 'de' ? (
            Math.abs(vsBase) < 0.05
              ? <>Noch ist nichts geändert, also sieht GJ2030 aus wie GJ2026 und liegt <span className="font-semibold" style={{ color: AMBER }}>{fmt(gap)} t über</span> dem SBTi-1,5-°C-Pfad. Bewegen Sie einen Hebel und beobachten Sie den letzten Balken.</>
              : <>Das sind {num(Math.abs(vsBase), 1)} % {vsBase < 0 ? 'weniger' : 'mehr'} als GJ2026 und <span className="font-semibold" style={{ color: accent }}>{fmt(Math.abs(gap))} t {under ? 'unter' : 'über'}</span> dem SBTi-1,5-°C-Pfad.{!under && ' Die günstigsten verbleibenden Tonnen liegen meist bei Lieferanten und im Austauschzyklus, nicht in der Cloud.'}</>
          ) : (
            Math.abs(vsBase) < 0.05
              ? <>Nothing has changed yet, so FY2030 looks like FY2026 and sits <span className="font-semibold" style={{ color: AMBER }}>{fmt(gap)} t over</span> the SBTi 1.5°C path. Move a lever and watch the last bar.</>
              : <>That is {num(Math.abs(vsBase), 1)}% {vsBase < 0 ? 'below' : 'above'} FY2026 and <span className="font-semibold" style={{ color: accent }}>{fmt(Math.abs(gap))} t {under ? 'under' : 'over'}</span> the SBTi 1.5°C path.{!under && ' The cheapest tonnes left are usually in vendors and the refresh cycle rather than cloud.'}</>
          )}
        </p>

        <div ref={boxRef} className="mt-10 relative select-none">
          <svg width={W} height={H} className="block overflow-visible" role="img" aria-label={`${tr('Emissions by year under this plan')}: ${years.map((v, i) => `${YEARS[i]} ${fmt(v)} t`).join(', ')}. ${tr('SBTi 1.5°C path')} FY2030: ${fmt(target)} t`}>
            <line x1={0} x2={W} y1={floor} y2={floor} stroke="#E4E4E4" />
            {years.map((v, i) => {
              const last = i === YEARS.length - 1;
              const top = y(v);
              const labelY = Math.min(top, y(pathAt(i))) - 14;
              const show = i === 0 || last || hover === i;
              return (
                <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                  <rect x={cx(i) - cw / 2} y={0} width={cw} height={H} fill="transparent" />
                  <motion.rect
                    x={cx(i) - bw / 2}
                    width={bw}
                    rx={bw / 2}
                    initial={{ y: floor, height: 0 }}
                    animate={inView ? { y: top, height: floor - top } : { y: floor, height: 0 }}
                    transition={{ type: 'spring', stiffness: 120, damping: 20, delay: inView ? i * 0.06 : 0 }}
                    fill={last ? accent : hover === i ? '#DCDCD8' : '#ECECEA'}
                    style={{ transition: 'fill .3s' }}
                  />
                  <text
                    x={cx(i)} y={labelY} textAnchor="middle"
                    style={{ ...display, fontWeight: 500, fontSize: last ? 18 : 13, opacity: show && inView ? 1 : 0, transition: 'opacity .25s' }}
                    fill={last ? '#1C1C1C' : '#95959D'}
                  >
                    {fmt(v)}
                  </text>
                  <text x={cx(i)} y={H - 12} textAnchor="middle" fontSize={12} fontWeight={last ? 600 : 500} fill={last ? '#1C1C1C' : '#95959D'}>
                    {getLang() === 'de' ? YEARS[i].replace('FY', 'GJ') : YEARS[i]}
                  </text>
                </g>
              );
            })}
            {/* the SBTi path */}
            <motion.polyline
              points={YEARS.map((_, i) => `${cx(i)},${y(pathAt(i))}`).join(' ')}
              fill="none" stroke="#1C1C1C" strokeWidth={1.5} strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: inView ? 1 : 0 }} transition={{ duration: 1.1, delay: 0.5, ease: [0.3, 0.7, 0.2, 1] }}
              style={{ pointerEvents: 'none' }}
            />
            {YEARS.map((_, i) => (
              <circle key={i} cx={cx(i)} cy={y(pathAt(i))} r={3.5} fill="#fff" stroke="#1C1C1C" strokeWidth={1.5}
                style={{ opacity: inView ? 1 : 0, transition: `opacity .3s ease ${0.6 + i * 0.15}s`, pointerEvents: 'none' }} />
            ))}
            <text x={(cx(1) + cx(2)) / 2} y={y(pathAt(1.5)) - 12} textAnchor="middle" fontSize={11.5} fill="#676767"
              style={{ opacity: inView ? 1 : 0, transition: 'opacity .4s ease 1.4s' }}>
              {tr('SBTi 1.5°C path')}
            </text>
          </svg>
        </div>

        <details className="mt-10 group">
          <summary className="cursor-pointer list-none text-sm font-medium text-[#1C1C1C] inline-flex items-center gap-2">
            <span className="inline-block transition-transform group-open:rotate-90" aria-hidden="true">›</span>
            {tr('See FY2030 by strand')}
          </summary>
          <ul className="mt-5 space-y-3">
            {STRANDS.map((s) => {
              const v = endEstate[s.id];
              return (
                <li key={s.id} className="grid grid-cols-[minmax(0,11rem)_1fr_4.5rem] items-center gap-4 text-[13px] text-[#595959]">
                  <span className="truncate">{tr(s.name)}</span>
                  <span className="relative h-1 rounded-full bg-[#EFEFED]">
                    <span className="absolute inset-y-0 left-0 rounded-full bg-[#1C1C1C] transition-[width] duration-300" style={{ width: `${(Math.min(v, 3600) / 3600) * 100}%` }} />
                    {Math.abs(v - s.base) > 0.5 && <span className="absolute -top-1 -bottom-1 w-px bg-[#95959D]" style={{ left: `${(s.base / 3600) * 100}%` }} />}
                  </span>
                  <span className="text-right tabular-nums text-[#1C1C1C]">{fmt(v)} t</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-xs text-[#95959D]">{tr('The grey tick marks where a strand was in FY2026.')}</p>
        </details>

        <p className="mt-8 text-xs leading-relaxed text-[#95959D] max-w-xl">
          {tr("The path follows the SBTi 1.5°C near-term rate of 4.2% a year of linear absolute reduction from FY2026. Levers take effect at different speeds: a PPA counts from the year it is signed, a longer refresh cycle rolls through the fleet, and vendor engagement starts slowly. The estate is illustrative.")}
        </p>
      </div>
    </div>
  );
};

export default PlanTo2030;
