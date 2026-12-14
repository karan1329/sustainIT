import { tr, getLang, num } from '../../i18n';
import React, { useState } from 'react';
import { CURRENT_KG, CURRENT_USD, FLEET, INSTANCES, REGIONS, fmt, largestSafeCut, workloadCell } from './scenario';

const display = { fontFamily: 'Clash Grotesk, sans-serif' };
const best = largestSafeCut();

const WorkloadMatrix: React.FC = () => {
  const [sel, setSel] = useState({ r: best.r, c: best.c });
  const x = workloadCell(sel.r, sel.c);
  const where = [sel.r ? INSTANCES[sel.r].name : '', sel.c ? REGIONS[sel.c].name : ''].filter(Boolean).join(' in ');
  const tYear = (x.cut * 12 * FLEET) / 1000, usdYear = -x.dUsd * 12 * FLEET;

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#95959D]">{tr('One workload')}</p>
          <p className="mt-2 text-2xl text-[#1C1C1C]" style={{ ...display, fontWeight: 500 }}>{tr('billing-api on m5.2xlarge in Frankfurt')}</p>
          <p className="mt-1 text-sm text-[#676767]">{tr('{kg} kg CO2e and ${usd} a month today', { kg: num(CURRENT_KG, 1), usd: fmt(CURRENT_USD) })}</p>
        </div>
        <div className="md:text-right">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#95959D]">{tr('Largest safe cut')}</p>
          <p className="mt-2 text-4xl text-[#28A462] tabular-nums" style={{ ...display, fontWeight: 500 }}>
            {num(best.cut, 1)} <span className="text-xl text-[#95959D]">{tr('kg CO2e a month')}</span>
          </p>
        </div>
      </div>

      <div className="mt-10 overflow-x-auto -mx-4 px-4">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr>
              <th className="w-[22%]" />
              {REGIONS.map((g, c) => (
                <th key={g.code} scope="col" className="pb-4 pr-3 align-bottom font-normal">
                  <span className="block text-sm font-semibold text-[#1C1C1C]">{c ? tr(g.name) : tr('{region}, today', { region: tr(g.name) })}</span>
                  <span className="block text-xs text-[#95959D] mt-0.5">{c ? tr('{km} km away', { km: fmt(g.km) }) : tr('current region')}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {INSTANCES.map((ins, r) => (
              <tr key={ins.name} className="border-t border-[#EDEDEB]">
                <th scope="row" className="py-3 pr-4 align-top font-normal">
                  <span className="block text-sm font-semibold text-[#1C1C1C]">{ins.name}</span>
                  <span className="block text-xs text-[#95959D] mt-0.5">{tr(ins.detail)}</span>
                </th>
                {REGIONS.map((g, c) => {
                  const cell = workloadCell(r, c);
                  const on = sel.r === r && sel.c === c;
                  const isBest = best.r === r && best.c === c;
                  const today = !r && !c;
                  return (
                    <td key={g.code} className="py-2 pr-2 align-top">
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => setSel({ r, c })}
                        className={`w-full text-left rounded-2xl px-3.5 py-3 transition-colors border ${on ? 'border-[#1C1C1C] bg-white' : 'border-transparent hover:bg-[#F5F5F4]'}`}
                      >
                        {today ? (
                          <>
                            <span className="block text-lg text-[#95959D] tabular-nums" style={{ ...display, fontWeight: 500 }}>{tr('Today')}</span>
                            <span className="block text-xs text-[#95959D] mt-0.5">{tr('no change')}</span>
                          </>
                        ) : (
                          <>
                            <span className={`block text-lg tabular-nums ${isBest ? 'text-[#28A462]' : cell.risky ? 'text-[#B5B5BB]' : 'text-[#1C1C1C]'}`} style={{ ...display, fontWeight: 500 }}>
                              −{num(cell.cut, 1)} kg
                            </span>
                            <span className="block text-xs text-[#676767] mt-0.5 tabular-nums">
                              {cell.dUsd < 0 ? tr('saves ${usd} a month', { usd: fmt(-cell.dUsd) }) : tr('costs ${usd} more a month', { usd: fmt(cell.dUsd) })}
                            </span>
                            {cell.risky && <span className="block text-xs text-[#B45309] mt-1">{tr('CPU too high at peak')}</span>}
                          </>
                        )}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-8 text-[17px] leading-relaxed text-[#595959] max-w-3xl" aria-live="polite">
        {!sel.r && !sel.c ? (
          <>{tr('This is where it runs today. Pick another cell to see what a move would mean across the fleet.')}</>
        ) : getLang() === 'de' ? (
          <>
            Es gibt {FLEET} Instanzen wie diese. Alle auf {[sel.r ? INSTANCES[sel.r].name : '', sel.c ? tr(REGIONS[sel.c].name) : ''].filter(Boolean).join(' in ')} umzustellen würde rund{' '}
            <span className="font-semibold text-[#1C1C1C]">{fmt(tYear)} t CO₂e im Jahr</span> vermeiden und{' '}
            {usdYear >= 0 ? <><span className="font-semibold text-[#1C1C1C]">{fmt(usdYear / 1000)}.000 $ im Jahr</span> sparen</> : <><span className="font-semibold text-[#1C1C1C]">{fmt(-usdYear / 1000)}.000 $ im Jahr</span> mehr kosten</>}.
            {x.risky
              ? ` Bei rund ${INSTANCES[sel.r].cpu} % CPU wäre diese Größe in Spitzen überlastet. Wir würden sie nicht empfehlen, auch wenn die CO₂-Zahl am besten aussieht.`
              : sel.c ? ` ${tr(REGIONS[sel.c].name)} liegt ${fmt(REGIONS[sel.c].km)} km von Frankfurt entfernt. Prüfen Sie vor dem Umzug Latenz und Datenresidenz.` : ''}
          </>
        ) : (
          <>
            There are {FLEET} instances like this one. Moving all of them to {where} would cut about{' '}
            <span className="font-semibold text-[#1C1C1C]">{fmt(tYear)} tCO2e a year</span> and{' '}
            {usdYear >= 0 ? <>save <span className="font-semibold text-[#1C1C1C]">${fmt(usdYear / 1000)}k a year</span></> : <>cost <span className="font-semibold text-[#1C1C1C]">${fmt(-usdYear / 1000)}k a year</span> more</>}.
            {x.risky
              ? ` At about ${INSTANCES[sel.r].cpu}% CPU this size would struggle at peak, so we would not recommend it even though its carbon number looks best.`
              : sel.c ? ` ${REGIONS[sel.c].name} is ${fmt(REGIONS[sel.c].km)} km from Frankfurt, so check latency and data residency before you move anything.` : ''}
          </>
        )}
      </p>
      <p className="mt-4 text-xs text-[#95959D]">{tr("Figures are kg CO2e a month against today. Grid intensity is location-based and hourly-weighted, PUE is 1.15 everywhere and prices are on-demand. Illustrative.")}</p>
    </div>
  );
};

export default WorkloadMatrix;
