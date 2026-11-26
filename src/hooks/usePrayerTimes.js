import { useCallback, useEffect, useState } from "react";

const API_URL = "https://api.aladhan.com/v1/timingsByCity";
const MOROCCO_METHOD = 21; // Fajr 19°, Isha 17°, Maghrib = sunset + 5 min

/**
 * Fetches the day's prayer times for a Moroccan city.
 * Refetches when the city or the date (DD-MM-YYYY) changes; a newer request
 * cancels an older one so a slow response can never overwrite a newer city.
 */
export function usePrayerTimes(cityId, apiDate) {
  const [state, setState] = useState({ status: "loading", timings: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ city: cityId, country: "MA", method: MOROCCO_METHOD });
    setState({ status: "loading", timings: null });

    fetch(`${API_URL}/${apiDate}?${params}`, { signal: controller.signal })
      .then(async (response) => {
        const body = await response.json().catch(() => null);
        if (!response.ok || body?.code !== 200) {
          throw new Error(typeof body?.data === "string" ? body.data : `HTTP ${response.status}`);
        }
        setState({ status: "success", timings: body.data.timings });
      })
      .catch((error) => {
        if (error.name === "AbortError") return;
        console.error("Failed to fetch prayer times:", error);
        setState({ status: "error", timings: null });
      });

    return () => controller.abort();
  }, [cityId, apiDate, attempt]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  return { ...state, retry };
}
