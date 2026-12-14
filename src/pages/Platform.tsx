import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SourcesFanIn from '../components/platform/SourcesFanIn';
import PlanTo2030 from '../components/platform/PlanTo2030';
import WorkloadMatrix from '../components/platform/WorkloadMatrix';
import Thread from '../components/platform/thread/Thread';
import Method from '../components/platform/Method';
import { scrollToElement } from '../lib/smoothScroll';

const display = { fontFamily: 'Clash Grotesk, sans-serif' };
const rise = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] },
};

const TABS = [
  { id: 'estate', label: 'Whole estate to 2030' },
  { id: 'workload', label: 'One workload' },
] as const;

const Platform: React.FC = () => {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('estate');
  const plannerRef = useRef<HTMLElement>(null);
  const openPlanner = () => {
    setTab('estate');
    if (plannerRef.current) scrollToElement(plannerRef.current);
  };

  return (
    <div className="bg-white text-[#1C1C1C]">
      {/* where the numbers come from */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 sm:pt-28 pb-24 sm:pb-32">
        <motion.div {...rise} className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#95959D]">Where the numbers come from</p>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-[#1C1C1C]" style={{ ...display, fontWeight: 500 }}>
              We read the systems you already pay for.
            </h1>
          </div>
          <p className="text-[17px] leading-relaxed text-[#595959] max-w-xl">
            Every large company now has an IT carbon number, but the numbers aren't reconciled, they can't be defended and they rarely lead to action. More than 35 live connectors read your cloud bills, purchase orders, device telemetry, vendor invoices and AI usage directly, and CSV or API ingestion covers the rest, each on its own refresh schedule.
          </p>
        </motion.div>
        <div className="mt-16 sm:mt-20">
          <SourcesFanIn />
        </div>
      </section>

      <Method />

      {/* scenario planner */}
      <section ref={plannerRef} id="planner" className="bg-[#F7F7F8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 sm:py-32">
          <motion.div {...rise} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#95959D]">Scenario planner</p>
              <h2 className="mt-4 text-4xl sm:text-5xl leading-[1.08] text-[#1C1C1C]" style={{ ...display, fontWeight: 500 }}>
                See whether your plan gets you to 2030
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-[#595959]">
                The planner works from the same baseline the board signs off, strand by strand, so a scenario is the real number with your changes applied and nobody has to reconcile it later.
              </p>
            </div>
            <div role="tablist" aria-label="Planner view" className="inline-flex self-start lg:self-auto p-1 rounded-full bg-white border border-[#E4E4E4]">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${tab === t.id ? 'text-white' : 'text-[#676767] hover:text-[#1C1C1C]'}`}
                >
                  {tab === t.id && <motion.span layoutId="planner-tab" className="absolute inset-0 rounded-full bg-[#1C1C1C]" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="relative">{t.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          <div className="mt-14 sm:mt-16 rounded-[32px] bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {tab === 'estate' ? <PlanTo2030 /> : <WorkloadMatrix />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* the thread: how one number is built, end to end */}
      <section className="max-w-[1680px] mx-auto px-6 lg:px-10 pt-24 sm:pt-32">
        <motion.div {...rise} className="max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#95959D]">How the number is built</p>
            <h2 className="mt-4 text-4xl sm:text-5xl leading-[1.08] text-[#1C1C1C]" style={{ ...display, fontWeight: 500 }}>
              Every tonne of your IT carbon, traced from the row it came from to the board pack
            </h2>
          </div>
          <p className="text-[17px] leading-relaxed text-[#595959] max-w-xl">
            We compute the number once and run it through five assurance gates before anyone sees it. Then it goes to the people who have to act on it, so the CIO reads it as cost, the CSO as carbon, compliance as a disclosure and the board as all three together. Click a source, a gate or a seat, or follow one of the worked examples from start to finish.
          </p>
        </motion.div>
        <div className="mt-14 sm:mt-16">
          <Thread onOpenPlanner={openPlanner} />
        </div>
      </section>

      {/* close */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-24 sm:py-32">
        <motion.div {...rise} className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <h2 className="text-4xl sm:text-5xl leading-[1.08] max-w-2xl" style={{ ...display, fontWeight: 500 }}>
            See it with an estate that looks like yours
          </h2>
          <button
            type="button"
            onClick={() => window.open('https://www.birchlogic.com/contact', '_blank')}
            className="self-start md:self-auto rounded-full bg-[#28A462] hover:bg-[#228B54] text-white font-semibold px-7 py-3.5 transition-colors"
          >
            Book Demo
          </button>
        </motion.div>
      </section>
    </div>
  );
};

export default Platform;
