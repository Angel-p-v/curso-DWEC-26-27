interface CityHeaderProps {
  city: string;
  week: string;
}

function CityHeader({ city, week }: CityHeaderProps) {
  return (
    <header className="px-6 py-5">
      <h2 className="text-xl font-bold text-slate-900">
        {city} · {week}
      </h2>
    </header>
  );
}

export default CityHeader;
