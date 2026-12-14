import { tr } from '../../i18n';
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import logoDark from '../../assets/sustainit-logo-dark.svg';
import { LOGO, LOGO_HEIGHT, SOURCE_ROWS } from './sources';

// Rows end at slightly different points, so the lines leave from a ragged edge
const ROW_OFFSET = [70, 30, 90, 10, 0, 40, 20, 60, 100];
const FADE = [1, 0.8, 0.62, 0.46, 0.34, 0.26, 0.2];
const GHOSTS = [150, 230, 120];

type Line = { d: string; x: number; y: number };

const SourcesFanIn: React.FC = () => {
  const bodyRef = useRef<HTMLDivElement>(null);
  const destRef = useRef<HTMLImageElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [lines, setLines] = useState<{ rows: Line[]; trunk: string; arrow: string } | null>(null);
  const { ref: viewRef, inView } = useInView({ triggerOnce: true, threshold: 0.25 });

  const layout = useCallback(() => {
    const body = bodyRef.current, dest = destRef.current;
    if (!body || !dest || window.innerWidth < 900) { setLines(null); return; }
    const B = body.getBoundingClientRect(), D = dest.getBoundingClientRect();
    const dx = D.left - B.left - 16, dy = D.top - B.top + D.height / 2;
    const cx = dx - Math.min(110, dx * 0.16);
    const rows = rowRefs.current.flatMap((row) => {
      const lead = row?.lastElementChild?.getBoundingClientRect();
      if (!lead) return [];
      const x = lead.right - B.left + 8, y = lead.top - B.top + lead.height / 2;
      return [{ x, y, d: `M${x},${y} L${x + 18},${y} C${x + 18 + (cx - x) * 0.5},${y} ${cx - (cx - x) * 0.32},${dy} ${cx},${dy}` }];
    });
    setLines({ rows, trunk: `M${cx},${dy} L${dx - 8},${dy}`, arrow: `M${dx - 10},${dy - 5} L${dx},${dy} L${dx - 10},${dy + 5} Z` });
  }, []);

  useLayoutEffect(layout, [layout]);
  useEffect(() => {
    const ro = new ResizeObserver(() => layout());
    if (bodyRef.current) ro.observe(bodyRef.current);
    document.fonts?.ready.then(layout);
    return () => ro.disconnect();
  }, [layout]);

  return (
    <div ref={viewRef}>
      <div ref={bodyRef} className="relative grid grid-cols-1 min-[900px]:grid-cols-[minmax(0,1fr)_clamp(170px,19vw,300px)_auto] items-center">
        <div
          className="grid grid-cols-[minmax(0,1fr)] gap-3 overflow-hidden min-w-0"
          style={{ maskImage: 'linear-gradient(90deg,transparent 0,#000 28%)', WebkitMaskImage: 'linear-gradient(90deg,transparent 0,#000 28%)' }}
        >
          {SOURCE_ROWS.map((row, i) => (
            <div
              key={row.strand}
              ref={(el) => { rowRefs.current[i] = el; }}
              className="flex justify-end gap-3 min-w-0 whitespace-nowrap"
              style={{ marginRight: ROW_OFFSET[i] }}
              aria-label={`${tr(row.strand)}: ${row.pills.map((p) => tr(p[1])).join(', ')}`}
              role="group"
            >
              {GHOSTS.map((w) => (
                <span key={w} aria-hidden="true" className="flex-none h-[42px] rounded-full bg-[#F4F4F3]" style={{ width: w }} />
              ))}
              {[...row.pills].reverse().map(([key, label, logoOnly], j, arr) => {
                const lead = j === arr.length - 1;
                const src = key ? LOGO[key] : undefined;
                return (
                  <span
                    key={label}
                    className={`flex-none inline-flex items-center gap-2 h-[42px] px-[18px] rounded-full text-[12px] font-semibold uppercase tracking-[0.07em] text-[#1C1C1C] ${lead ? 'bg-white border border-[#E4E4E4]' : 'bg-[#F4F4F3]'}`}
                    style={{ opacity: FADE[arr.length - 1 - j] ?? 0.2 }}
                  >
                    {src && <img src={src} alt="" className="block w-auto" style={{ height: LOGO_HEIGHT[key!] ?? 16 }} />}
                    {logoOnly && src ? <span className="sr-only">{label}</span> : tr(label)}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <div aria-hidden="true" />
        <div className="pt-8 min-[900px]:pt-0 min-[900px]:pl-2">
          <img ref={destRef} src={logoDark} alt="SustainIT" className="block h-10 lg:h-11 w-auto" />
        </div>

        {lines && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" aria-hidden="true">
            {lines.rows.map((l, i) => (
              <g key={i}>
                <path
                  d={l.d}
                  pathLength={1}
                  fill="none"
                  stroke="#CFCFCB"
                  strokeWidth={1.2}
                  strokeDasharray={1}
                  strokeDashoffset={inView ? 0 : 1}
                  style={{ transition: `stroke-dashoffset 1.2s cubic-bezier(.3,.7,.2,1) ${0.1 + i * 0.07}s` }}
                />
                <path
                  d={l.d}
                  fill="none"
                  stroke="#28A462"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  className="fan-flow"
                  style={{ opacity: inView ? 1 : 0, transition: 'opacity .6s ease 1.4s', animationDelay: `${-(i * 0.37) % 2.2}s` }}
                />
                <circle cx={l.x} cy={l.y} r={3} fill="#A3A3A0" />
              </g>
            ))}
            <path d={lines.trunk} fill="none" stroke="#CFCFCB" strokeWidth={1.2} style={{ opacity: inView ? 1 : 0, transition: 'opacity .5s ease 1s' }} />
            <path d={lines.arrow} fill="#A3A3A0" style={{ opacity: inView ? 1 : 0, transition: 'opacity .5s ease 1.1s' }} />
          </svg>
        )}
      </div>
    </div>
  );
};

export default SourcesFanIn;
