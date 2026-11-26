export const LANGUAGES = [
  { code: "ar", label: "العربية", dir: "rtl", locale: "ar-MA" },
  { code: "fr", label: "Français", dir: "ltr", locale: "fr-MA" },
];

export const DEFAULT_LANGUAGE = "ar";

export const TRANSLATIONS = {
  ar: {
    documentTitle: "مواقيت الصلاة في المغرب | Pray Time",
    title: "مواقيت الصلاة",
    subtitle: "في مدن المغرب، مع العدّ التنازلي للصلاة القادمة",
    city: "المدينة",
    language: "اللغة",
    clockBefore: "الساعة",
    clockAfter: "بتوقيت المغرب",
    timeUntil: "متبقي حتى صلاة",
    today: "أوقات اليوم",
    next: "القادمة",
    error: "تعذّر تحميل مواقيت الصلاة. تحقّق من اتصالك بالإنترنت ثم أعد المحاولة.",
    retry: "إعادة المحاولة",
    source: "المصدر:",
  },
  fr: {
    documentTitle: "Horaires de prière au Maroc | Pray Time",
    title: "Horaires de prière",
    subtitle: "Villes du Maroc, avec compte à rebours",
    city: "Ville",
    language: "Langue",
    clockBefore: "Il est",
    clockAfter: "(heure du Maroc)",
    timeUntil: "Temps restant avant",
    today: "Horaires du jour",
    next: "Prochaine",
    error: "Impossible de charger les horaires de prière. Vérifiez votre connexion puis réessayez.",
    retry: "Réessayer",
    source: "Source :",
  },
};

export const findLanguage = (code) => LANGUAGES.find((language) => language.code === code);
