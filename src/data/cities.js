// `id` is the city name sent to the Aladhan API; every id below has been checked
// to resolve to a location inside Morocco (`asfi`, `ouchda` and `sidi_rzin` did not).
export const DEFAULT_CITY_ID = "casablanca";

export const CITIES = [
  { id: "casablanca", ar: "الدار البيضاء", fr: "Casablanca" },
  { id: "agadir", ar: "أكادير", fr: "Agadir" },
  { id: "azemmour", ar: "آزمور", fr: "Azemmour" },
  { id: "azrou", ar: "أزرو", fr: "Azrou" },
  { id: "beni mellal", ar: "بني ملال", fr: "Béni Mellal" },
  { id: "beni_ansar", ar: "بني أنصار", fr: "Beni Ansar" },
  { id: "berkane", ar: "بركان", fr: "Berkane" },
  { id: "berrechid", ar: "برشيد", fr: "Berrechid" },
  { id: "boujdour", ar: "بوجدور", fr: "Boujdour" },
  { id: "bouskoura", ar: "بوسكورة", fr: "Bouskoura" },
  { id: "chefchaouen", ar: "شفشاون", fr: "Chefchaouen" },
  { id: "dakhla", ar: "الداخلة", fr: "Dakhla" },
  { id: "eljadida", ar: "الجديدة", fr: "El Jadida" },
  { id: "errachidia", ar: "الرشيدية", fr: "Errachidia" },
  { id: "essaouira", ar: "الصويرة", fr: "Essaouira" },
  { id: "fes", ar: "فاس", fr: "Fès" },
  { id: "figuig", ar: "فكيك", fr: "Figuig" },
  { id: "guelmim", ar: "كلميم", fr: "Guelmim" },
  { id: "guercif", ar: "جرسيف", fr: "Guercif" },
  { id: "ifrane", ar: "إفران", fr: "Ifrane" },
  { id: "kenitra", ar: "القنيطرة", fr: "Kénitra" },
  { id: "khemisset", ar: "الخميسات", fr: "Khémisset" },
  { id: "khenifra", ar: "خنيفرة", fr: "Khénifra" },
  { id: "khouribga", ar: "خريبكة", fr: "Khouribga" },
  { id: "laayoune", ar: "العيون", fr: "Laâyoune" },
  { id: "larache", ar: "العرائش", fr: "Larache" },
  { id: "marrakech", ar: "مراكش", fr: "Marrakech" },
  { id: "meknes", ar: "مكناس", fr: "Meknès" },
  { id: "mohammedia", ar: "المحمدية", fr: "Mohammédia" },
  { id: "nador", ar: "الناظور", fr: "Nador" },
  { id: "ouarzazate", ar: "ورزازات", fr: "Ouarzazate" },
  { id: "oujda", ar: "وجدة", fr: "Oujda" },
  { id: "rabat", ar: "الرباط", fr: "Rabat" },
  { id: "safi", ar: "آسفي", fr: "Safi" },
  { id: "salé", ar: "سلا", fr: "Salé" },
  { id: "settat", ar: "سطات", fr: "Settat" },
  { id: "sidi_bennour", ar: "سيدي بنور", fr: "Sidi Bennour" },
  { id: "sidi_ifni", ar: "سيدي إفني", fr: "Sidi Ifni" },
  { id: "sidi kacem", ar: "سيدي قاسم", fr: "Sidi Kacem" },
  { id: "tafraout", ar: "تافراوت", fr: "Tafraout" },
  { id: "tahla", ar: "تاهلة", fr: "Tahla" },
  { id: "taliouine", ar: "تالوين", fr: "Taliouine" },
  { id: "tanger", ar: "طنجة", fr: "Tanger" },
  { id: "taroudant", ar: "تارودانت", fr: "Taroudant" },
  { id: "taza", ar: "تازة", fr: "Taza" },
  { id: "temara", ar: "تمارة", fr: "Témara" },
  { id: "tetouan", ar: "تطوان", fr: "Tétouan" },
  { id: "tiznit", ar: "تزنيت", fr: "Tiznit" },
  { id: "zagora", ar: "زاكورة", fr: "Zagora" },
];

export const findCity = (id) => CITIES.find((city) => city.id === id);

/** Cities sorted alphabetically by their name in `lang` ("ar" or "fr"). */
export const sortedCities = (lang) =>
  [...CITIES].sort((a, b) => a[lang].localeCompare(b[lang], lang));
