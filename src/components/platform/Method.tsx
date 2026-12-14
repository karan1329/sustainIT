import { tr } from '../../i18n';
import React from 'react';
import { motion } from 'framer-motion';

const display = { fontFamily: 'Clash Grotesk, sans-serif' };

// The five data levels, best first. Ranges are 95% ranges on the resulting number.
const LEVELS = [
  { id: 'F1', name: 'Direct telemetry', from: 'Device power read live: RAPL, Apple powermetrics, Android BatteryStats or smart plugs.', range: '±5%' },
  { id: 'F2', name: 'Calibrated software model', from: 'Real usage from Intune, Jamf or CSV exports, with power modelled per device.', range: '±27%' },
  { id: 'F3', name: 'Test-bench profiles', from: 'ENERGY STAR or SPECpower values for the exact model, times assumed hours of use.', range: '±40%' },
  { id: 'F4', name: 'Category averages', from: 'Averages for the device type, or life-cycle ratios of use against manufacturing.', range: '±64%' },
  { id: 'F5', name: 'Spend-based estimate', from: 'Emissions inferred from what was spent. The last resort.', range: 'up to 9×' },
];

const STANDARDS = [
  'GHG Protocol, Corporate and Scope 3',
  'ISO 14064-1 inventory',
  'ISO 14040/44 and 14067 life-cycle studies',
  'ITU-T L.1310 and SPECpower energy tests',
  'BRSR Core, CSRD and ESRS, IFRS S2, CDP, GRI',
];

/** How a number is calculated: the data ladder and the standards behind it. */
const Method: React.FC = () => (
  <section className="max-w-7xl mx-auto px-6 lg:px-8 pb-24 sm:pb-32">
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-end"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#95959D]">{tr("How we calculate")}</p>
        <h2 className="mt-4 text-4xl sm:text-5xl leading-[1.08] text-[#1C1C1C]" style={{ ...display, fontWeight: 500 }}>
          {tr("Start with the data you have")}
        </h2>
      </div>
      <p className="text-[17px] leading-relaxed text-[#595959] max-w-xl">
        {tr("Every device, server and service is measured at the best level its data allows, and the level travels with the number, so you can see how far to trust it and what to collect next.")}
      </p>
    </motion.div>

    <ol className="mt-14">
      {LEVELS.map((l) => (
        <li key={l.id} className="grid grid-cols-[3rem_1fr_auto] md:grid-cols-[4rem_16rem_1fr_7rem] gap-x-4 gap-y-1 items-baseline border-t border-[#EDEDEB] py-5">
          <span className="text-lg text-[#28A462]" style={{ ...display, fontWeight: 500 }}>{l.id}</span>
          <span className="text-[15px] font-semibold text-[#1C1C1C]">{tr(l.name)}</span>
          <span className="order-4 md:order-none col-start-2 col-span-2 md:col-auto text-[14px] leading-relaxed text-[#676767]">{tr(l.from)}</span>
          <span className="text-xl sm:text-2xl text-right tabular-nums text-[#1C1C1C] whitespace-nowrap" style={{ ...display, fontWeight: 500 }}>{tr(l.range)}</span>
        </li>
      ))}
    </ol>

    <ul className="mt-12 flex flex-wrap gap-3">
      {STANDARDS.map((s) => (
        <li key={s} className="rounded-full bg-[#F4F4F3] px-4 py-2 text-[13px] font-medium text-[#3F3F46]">{tr(s)}</li>
      ))}
    </ul>
    <p className="mt-6 text-xs text-[#95959D] max-w-2xl">
      {tr("Birchlogic is an organisational member of Boavizta, whose open component model fills in where a manufacturer has not published a footprint.")}
    </p>
  </section>
);

export default Method;
