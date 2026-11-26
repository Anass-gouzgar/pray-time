# Pray Time — مواقيت الصلاة

Daily prayer times for 49 Moroccan cities, with a live countdown to the next prayer.

**Live demo:** https://praytime.vercel.app

<p>
  <img src="docs/screenshot-desktop.webp" alt="Pray Time on desktop: today's prayer times for Casablanca with a countdown to the next prayer" width="68%" />
  &nbsp;
  <img src="docs/screenshot-mobile.webp" alt="Pray Time on mobile" width="24%" />
</p>

## Features

- **Today's five prayers** for the selected city, with the next one highlighted.
- **Live countdown** to the next prayer, rolling over to tomorrow's Fajr after Isha.
- **Correct for every visitor:** times and countdown are computed in Morocco's time zone
  (`Africa/Casablanca`), so someone opening the page from abroad sees the same thing as someone in Rabat.
- **Moroccan calculation method** (Fajr 19°, Isha 17°, Maghrib 5 minutes after sunset).
- **Refreshes itself at midnight**, remembers the last city, and shows a retry option if the API can't be reached.
- **Arabic and French**, with a language switch (right-to-left for Arabic), responsive from phone to desktop.

## Tech stack

- [React 18](https://react.dev) + [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Aladhan Prayer Times API](https://aladhan.com/prayer-times-api)
- Native `fetch` and `Intl.DateTimeFormat` for requests and time zones (no date library)
- Deployed on [Vercel](https://vercel.com) with Vercel Web Analytics

## Getting started

Requires Node.js 18 or later.

```bash
git clone https://github.com/Anass-gouzgar/pray-time.git
cd pray-time
npm install
npm run dev
```

| Command           | What it does                     |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the dev server             |
| `npm run build`   | Build for production into `dist` |
| `npm run preview` | Serve the production build       |
| `npm run lint`    | Run ESLint                       |

## Project structure

```
src/
├── App.jsx                  # Page layout, header, city picker, footer
├── components/
│   ├── MainContent.jsx      # City summary, countdown, prayer cards
│   ├── Prayer.jsx           # One prayer card
│   └── CitySelect.jsx
├── hooks/
│   ├── usePrayerTimes.js    # Fetches the day's times; cancels stale requests
│   ├── useNow.js            # Ticks every second
│   └── useSavedCity.js      # Remembers the city in localStorage
├── lib/time.js              # Time-zone-aware helpers (next prayer, countdown, dates)
└── data/                    # City list and prayer definitions
```

## Credits

Prayer times from the [Aladhan API](https://aladhan.com). Built by [Anass Gouzgar](https://anassgouzgar.com).
