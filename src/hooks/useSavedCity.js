import { useEffect, useState } from "react";
import { DEFAULT_CITY_ID, findCity } from "../data/cities";

const STORAGE_KEY = "pray-time:city";

function readSavedCity() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return findCity(saved) ? saved : DEFAULT_CITY_ID;
  } catch {
    return DEFAULT_CITY_ID; // storage blocked (private mode, disabled cookies)
  }
}

/** The selected city id, remembered between visits. */
export function useSavedCity() {
  const [cityId, setCityId] = useState(readSavedCity);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, cityId);
    } catch {
      // Not being able to remember the city is fine.
    }
  }, [cityId]);

  return [cityId, setCityId];
}
