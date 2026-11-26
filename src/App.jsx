import CitySelect from "./components/CitySelect";
import LanguageSwitch from "./components/LanguageSwitch";
import MainContent from "./components/MainContent";
import { useLanguage } from "./hooks/useLanguage";
import { useSavedCity } from "./hooks/useSavedCity";

function App() {
  const [cityId, setCityId] = useSavedCity();
  const { lang, language, t, setLang } = useLanguage();

  return (
    <div className={`min-h-screen bg-slate-900 text-slate-100 ${lang === "ar" ? "font-ar" : "font-sans"}`}>
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-4 py-8 sm:py-12">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <img src="/salat.png" alt="" width={56} height={56} className="h-14 w-14" />
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">{t.title}</h1>
              <p className="text-slate-400">{t.subtitle}</p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <CitySelect value={cityId} onChange={setCityId} lang={lang} label={t.city} />
            <LanguageSwitch value={lang} onChange={setLang} label={t.language} />
          </div>
        </header>

        <main className="flex-1">
          <MainContent cityId={cityId} lang={lang} locale={language.locale} t={t} />
        </main>

        <footer className="border-t border-slate-800 pt-6 text-base text-slate-400">
          <p>
            {t.source}{" "}
            <a href="https://aladhan.com/prayer-times-api" className="underline hover:text-slate-200">
              Aladhan API
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
