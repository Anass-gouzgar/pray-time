import Prayer from "./Prayer";
import { findCity } from "../data/cities";
import { PRAYERS } from "../data/prayers";
import { useNow } from "../hooks/useNow";
import { usePrayerTimes } from "../hooks/usePrayerTimes";
import {
  formatDate,
  formatClock,
  formatDuration,
  getNextPrayer,
  getZonedParts,
  secondsSinceMidnight,
  toApiDate,
} from "../lib/time";

const MainContent = ({ cityId, lang, locale, t }) => {
  const now = useNow();
  const moroccoNow = getZonedParts(now);
  const { status, timings, retry } = usePrayerTimes(cityId, toApiDate(moroccoNow));

  const next = timings ? getNextPrayer(timings, PRAYERS, secondsSinceMidnight(moroccoNow)) : null;

  return (
    <div className="flex flex-col gap-8">
      <section
        aria-labelledby="city-name"
        className="overflow-hidden rounded-2xl bg-slate-100 text-slate-900 shadow-xl"
      >
        <div className="h-1.5 bg-blue-700" />
        <div className="grid gap-6 p-6 sm:grid-cols-2 sm:items-center sm:p-8">
          <div className="space-y-1">
            <h2 id="city-name" className="text-4xl font-bold sm:text-5xl">
              {findCity(cityId)[lang]}
            </h2>
            <p className="text-lg text-slate-600">{formatDate(now, locale)}</p>
            <p className="text-lg text-slate-600">
              {t.clockBefore}{" "}
              <span dir="ltr" className="font-sans font-semibold tabular-nums text-slate-900">
                {formatClock(moroccoNow)}
              </span>{" "}
              {t.clockAfter}
            </p>
          </div>

          <div className="flex flex-col sm:items-end">
            <p className="text-xl">
              {t.timeUntil}{" "}
              <span className="text-2xl font-bold text-cyan-600">
                {next ? PRAYERS[next.index][lang] : "…"}
              </span>
            </p>
            <p
              role="timer"
              dir="ltr"
              aria-busy={!next}
              className="font-sans text-5xl font-bold tabular-nums tracking-tight sm:text-6xl"
            >
              {next ? formatDuration(next.secondsLeft) : "--:--:--"}
            </p>
          </div>
        </div>
      </section>

      {status === "error" && (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-xl border border-red-400/40 bg-red-950/60 p-4 text-red-100 sm:flex-row sm:items-center sm:justify-between"
        >
          <p>{t.error}</p>
          <button
            type="button"
            onClick={retry}
            className="rounded-lg bg-red-100 px-4 py-2 font-bold text-red-950 hover:bg-white focus:outline-none focus:ring-2 focus:ring-red-300"
          >
            {t.retry}
          </button>
        </div>
      )}

      <section aria-labelledby="today-heading" className="flex flex-col gap-4">
        <h2 id="today-heading" className="text-2xl font-bold">
          {t.today}
        </h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" aria-busy={status === "loading"}>
          {PRAYERS.map((prayer, index) => (
            <Prayer
              key={prayer.key}
              name={prayer[lang]}
              image={prayer.image}
              time={timings?.[prayer.key]}
              isNext={next?.index === index}
              nextLabel={t.next}
            />
          ))}
        </ul>
      </section>
    </div>
  );
};

export default MainContent;
