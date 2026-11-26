const Prayer = ({ name, time, image, isNext, nextLabel }) => (
  <li
    aria-current={isNext ? "time" : undefined}
    className={`relative flex flex-col overflow-hidden rounded-xl border bg-slate-800 shadow-lg transition-colors ${
      isNext ? "border-cyan-400 ring-2 ring-cyan-400/50" : "border-slate-700"
    }`}
  >
    {/* Decorative: the prayer name is the card heading. */}
    <img src={image} alt="" width={400} height={240} className="h-28 w-full object-cover" />

    {isNext && (
      <span className="absolute start-2 top-2 rounded-full bg-cyan-400 px-3 py-0.5 text-sm font-bold text-slate-900">
        {nextLabel}
      </span>
    )}

    <div className="flex flex-1 flex-col gap-3 p-4">
      <h3 className="text-2xl font-bold text-white">{name}</h3>
      {time ? (
        <p dir="ltr" className="text-center text-4xl font-bold text-white">
          {time}
        </p>
      ) : (
        <span aria-hidden="true" className="mx-auto block h-10 w-24 animate-pulse rounded-md bg-slate-700" />
      )}
    </div>
  </li>
);

export default Prayer;
