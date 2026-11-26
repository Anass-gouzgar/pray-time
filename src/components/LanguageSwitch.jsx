import { LANGUAGES } from "../i18n";

const LanguageSwitch = ({ value, onChange, label }) => (
  <div role="group" aria-label={label} className="flex rounded-lg border border-slate-600 bg-slate-800 p-1">
    {LANGUAGES.map((language) => (
      <button
        key={language.code}
        type="button"
        lang={language.code}
        aria-pressed={value === language.code}
        onClick={() => onChange(language.code)}
        className={`rounded-md px-3 py-1.5 text-sm font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400/60 ${
          value === language.code ? "bg-cyan-400 text-slate-900" : "text-slate-300 hover:text-white"
        } ${language.code === "ar" ? "font-ar text-base" : "font-sans"}`}
      >
        {language.label}
      </button>
    ))}
  </div>
);

export default LanguageSwitch;
