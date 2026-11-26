// Time helpers that work in Morocco's time zone regardless of where the visitor is.

export const MOROCCO_TIME_ZONE = "Africa/Casablanca";

const SECONDS_PER_DAY = 24 * 60 * 60;

const pad = (value) => String(value).padStart(2, "0");

const formatters = new Map();
function cachedFormatter(locale, options) {
  const key = locale + JSON.stringify(options);
  if (!formatters.has(key)) formatters.set(key, new Intl.DateTimeFormat(locale, options));
  return formatters.get(key);
}

/** Wall-clock date and time of `date` as seen in `timeZone`. */
export function getZonedParts(date, timeZone = MOROCCO_TIME_ZONE) {
  const formatter = cachedFormatter("en-GB", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const parts = {};
  for (const { type, value } of formatter.formatToParts(date)) parts[type] = Number(value);
  return {
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour % 24,
    minute: parts.minute,
    second: parts.second,
  };
}

/** "DD-MM-YYYY", the date format the Aladhan API expects in its path. */
export const toApiDate = ({ day, month, year }) => `${pad(day)}-${pad(month)}-${year}`;

export const secondsSinceMidnight = ({ hour, minute, second }) =>
  hour * 3600 + minute * 60 + second;

/** Seconds since midnight for an API time such as "05:40" or "05:40 (+01)". */
export function timeToSeconds(time) {
  const [hours, minutes] = time.split(" ")[0].split(":").map(Number);
  return hours * 3600 + minutes * 60;
}

/**
 * The next prayer after `nowSeconds` and how many seconds remain until it.
 * After Isha the next prayer is tomorrow's Fajr, estimated from today's Fajr
 * (the two differ by about a minute); the times are refetched at midnight.
 */
export function getNextPrayer(timings, prayers, nowSeconds) {
  for (let index = 0; index < prayers.length; index++) {
    const at = timeToSeconds(timings[prayers[index].key]);
    if (at > nowSeconds) return { index, secondsLeft: at - nowSeconds };
  }
  const fajr = timeToSeconds(timings[prayers[0].key]);
  return { index: 0, secondsLeft: SECONDS_PER_DAY - nowSeconds + fajr };
}

/** "HH:MM:SS" for a number of seconds. */
export function formatDuration(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

/** "HH:MM" in 24-hour time. */
export const formatClock = ({ hour, minute }) => `${pad(hour)}:${pad(minute)}`;

/** Full date in `locale`, e.g. "الخميس، 26 نونبر 2026" (ar-MA) or "jeudi 26 novembre 2026" (fr-MA). */
export const formatDate = (date, locale, timeZone = MOROCCO_TIME_ZONE) =>
  cachedFormatter(locale, {
    timeZone,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
