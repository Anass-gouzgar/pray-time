import { sortedCities } from "../data/cities";

const CitySelect = ({ value, onChange, lang, label }) => (
  <label className="flex items-center gap-3">
    <span className="text-lg text-slate-300">{label}</span>
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="min-w-44 rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 text-base text-white focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
    >
      {sortedCities(lang).map((city) => (
        <option key={city.id} value={city.id}>
          {city[lang]}
        </option>
      ))}
    </select>
  </label>
);

export default CitySelect;
