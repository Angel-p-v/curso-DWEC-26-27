import type { Concert } from "../types/Concert";

export function EventHeader({ title, date, place }: Concert) {
  return (
    <header className="rounded-xl bg-purple-300 p-6 text-white">
      <h1 className="text-xl font-bold">{title}</h1>
      <p className="mt-1 text-sm text-slate-500">
        {date} · {place}
      </p>
    </header>
  );
}

export default EventHeader;
