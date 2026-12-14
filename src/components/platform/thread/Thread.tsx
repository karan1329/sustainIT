import { tr } from '../../../i18n';
import React, { useEffect, useRef } from 'react';
import { LOGO, LOGO_AR } from '../sources';
import { mountThread } from './threadCore';
import './thread.css';

const LOGOS = Object.fromEntries(Object.entries(LOGO).map(([k, uri]) => [k, { uri, ar: LOGO_AR[k] ?? 1 }]));

/** The interactive thread diagram from the standalone demo, in the site's light theme. */
const Thread: React.FC<{ onOpenPlanner?: () => void }> = ({ onOpenPlanner }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(onOpenPlanner);
  openRef.current = onOpenPlanner;

  useEffect(() => {
    if (!rootRef.current) return;
    return mountThread(rootRef.current, LOGOS, () => openRef.current?.());
  }, []);

  return (
    <div ref={rootRef} className="thread-root">
      <div className="controls" role="toolbar" aria-label={tr('Thread controls')}>
        <div className="cgroup">
          <span className="clabel">{tr('VIEW AS')}</span>
          <button type="button" className="chip on" data-seat="all">{tr('All')}</button>
          <button type="button" className="chip" data-seat="board"><span className="dot" style={{ background: 'var(--brd)' }} />{tr('Board')}</button>
          <button type="button" className="chip" data-seat="cio"><span className="dot" style={{ background: 'var(--cio)' }} />CIO</button>
          <button type="button" className="chip" data-seat="cso"><span className="dot" style={{ background: 'var(--cso)' }} />CSO</button>
          <button type="button" className="chip" data-seat="cmp"><span className="dot" style={{ background: 'var(--cmp)' }} />{tr('Compliance')}</button>
        </div>
        <div className="sep" />
        <div className="cgroup">
          <span className="clabel">{tr('FOLLOW A NUMBER')}</span>
          <button type="button" className="chip trace" data-trace="cloud">{tr('▶ One cloud VM')}</button>
          <button type="button" className="chip trace" data-trace="laptop">{tr('▶ 1,200 laptops')}</button>
          <button type="button" className="chip trace" data-trace="ads">{tr('▶ Q3 ad campaign')}</button>
          <button type="button" className="chip trace" data-trace="ai">{tr('▶ LLM usage')}</button>
        </div>
      </div>

      <div className="stage overflow-x-auto">
        <svg id="th-v" viewBox="0 0 1650 820" role="img" aria-labelledby="th-vt th-vd" className="min-w-[1100px]">
          <title id="th-vt">{tr('SustainIT thread: collect, compute, assure, decide')}</title>
          <desc id="th-vd">{tr("Nine data collections on the left converge into a horizontal compute spine with five stages, pass through five assurance gates, then split into four coloured outputs: board pack, CIO recommendations, CSO scenarios and compliance disclosure.")}</desc>
        </svg>
      </div>

      <section id="th-panel" aria-live="polite" />

      <div className="foot">
        {tr("The estate and the worked examples are illustrative. The methods, standards and data sources are real and the figures agree with each other, but none of them is customer data. Confidence classes: A metered activity with specific factors; B known activity with product or average factors; C modelled activity or hybrid spend; D spend-based or provider-undisclosed estimates.")}
      </div>
    </div>
  );
};

export default Thread;
