import fajr from "../assets/fajr.webp";
import dhuhr from "../assets/dhuhr.webp";
import asr from "../assets/asr.webp";
import maghrib from "../assets/maghrib.webp";
import isha from "../assets/isha.webp";

// `key` matches the field names in the Aladhan API `timings` object.
// Maghrib uses the API's `Maghrib` value, which in Morocco is 5 minutes after `Sunset`.
export const PRAYERS = [
  { key: "Fajr", ar: "الفجر", fr: "Fajr", image: fajr },
  { key: "Dhuhr", ar: "الظهر", fr: "Dohr", image: dhuhr },
  { key: "Asr", ar: "العصر", fr: "Asr", image: asr },
  { key: "Maghrib", ar: "المغرب", fr: "Maghrib", image: maghrib },
  { key: "Isha", ar: "العشاء", fr: "Icha", image: isha },
];
