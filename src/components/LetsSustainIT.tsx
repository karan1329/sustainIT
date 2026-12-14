import { useNavigate } from 'react-router-dom';
import arrow from '../assets/arrow-right.png';

/** The sign-off line, set as large as a headline. "IT." takes the green it has in the logo. */
export default function LetsSustainIT({ className = '' }: { className?: string }) {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      onClick={() => navigate('/contact')}
      className={`group inline-flex items-center gap-[0.25em] text-[#1C1C1C] text-[clamp(2.5rem,9vw,7.5rem)] leading-none whitespace-nowrap ${className}`}
      style={{ fontFamily: 'Clash Grotesk, sans-serif', fontWeight: 600 }}
    >
      <span>
        <span style={{ fontWeight: 500 }}>Let’s </span>Sustain<span className="text-[#28A462]">IT.</span>
      </span>
      <img src={arrow} alt="" aria-hidden="true" className="w-[0.55em] h-[0.55em] transition-transform duration-300 group-hover:translate-x-[0.12em]" />
    </button>
  );
}
