// German version of the Ikigai diagram (the English one is an outlined SVG, so its words cannot be swapped).
const CIRCLES = [
  { cx: 450, cy: 310 }, { cx: 310, cy: 450 }, { cx: 590, cy: 450 }, { cx: 450, cy: 590 },
];

function Lines({ x, y, lines, size = 17, color = '#E5E7EB', weight = 400 }: { x: number; y: number; lines: string[]; size?: number; color?: string; weight?: number }) {
  return (
    <text x={x} y={y} textAnchor="middle" fill={color} fontSize={size} fontWeight={weight}>
      {lines.map((l, i) => <tspan key={l} x={x} dy={i ? size * 1.35 : 0}>{l}</tspan>)}
    </text>
  );
}

export default function IkigaiDe() {
  return (
    <svg viewBox="40 40 820 820" role="img" aria-label="Ikigai-Diagramm von Birchlogic: Cybersicherheit und Nachhaltigkeit" className="w-full max-w-[56rem] h-auto" style={{ fontFamily: 'Manrope, sans-serif' }}>
      {CIRCLES.map((c) => <circle key={`${c.cx}-${c.cy}`} cx={c.cx} cy={c.cy} r={214} fill="#282828" fillOpacity={0.04} stroke="#28A462" />)}
      <Lines x={450} y={76} lines={['Was wir lieben']} size={20} weight={600} />
      <Lines x={450} y={842} lines={['Wofür man uns bezahlt']} size={20} weight={600} />
      <text transform="translate(76 450) rotate(-90)" textAnchor="middle" fill="#E5E7EB" fontSize={20} fontWeight={600}>Worin wir gut sind</text>
      <text transform="translate(824 450) rotate(90)" textAnchor="middle" fill="#E5E7EB" fontSize={20} fontWeight={600}>Was die Welt braucht</text>
      <Lines x={450} y={180} lines={['Organisationen & Planet', 'schützen. Aus Daten', 'Handeln machen.']} />
      <Lines x={190} y={440} lines={['Tiefes GRC,', 'GreenOps,', 'KI-Sicherheit']} />
      <Lines x={712} y={440} lines={['Vertrauenswürdiger,', 'klimapositiver', 'Fortschritt']} />
      <Lines x={450} y={700} lines={['Cyberrisiken & IT-Emissionen', 'senken. Secure by Design.', 'SustainIT, Beratung.']} />
      <Lines x={332} y={335} lines={['Leidenschaft']} color="#9CA3AF" />
      <Lines x={568} y={335} lines={['Mission']} color="#9CA3AF" />
      <Lines x={332} y={572} lines={['Berufung']} color="#9CA3AF" />
      <Lines x={568} y={572} lines={['Beruf']} color="#9CA3AF" />
      <Lines x={450} y={455} lines={['Ikigai-Linse']} size={18} color="#28A462" weight={600} />
    </svg>
  );
}
