import { setLang, useLang, Lang } from '../i18n';

const OPTIONS: { id: Lang; label: string; name: string }[] = [
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'de', label: 'DE', name: 'Deutsch' },
];

export default function LanguageSwitch({ light }: { light: boolean }) {
  const lang = useLang();
  return (
    <div role="group" aria-label="Language / Sprache" className={`inline-flex p-0.5 rounded-full border ${light ? 'border-[#E4E4E4]' : 'border-white/20'}`}>
      {OPTIONS.map((o) => (
        <button
          key={o.id}
          type="button"
          lang={o.id}
          aria-label={o.name}
          aria-pressed={lang === o.id}
          onClick={() => setLang(o.id)}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
            lang === o.id
              ? light ? 'bg-[#1C1C1C] text-white' : 'bg-white text-[#1C1C1C]'
              : light ? 'text-[#676767] hover:text-[#1C1C1C]' : 'text-gray-300 hover:text-white'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
