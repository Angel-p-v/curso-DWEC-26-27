interface LibraryHeaderProps {
  title: string;
  subtitle: string;
  overdueCount: number;
}

function LibraryHeader({ title, subtitle, overdueCount }: LibraryHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 rounded-2xl bg-teal-800 px-6 py-5 text-white shadow-sm">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-1 text-sm text-teal-100/90">{subtitle}</p>
      </div>

      <span className="shrink-0 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-red-700">
        {overdueCount} {overdueCount === 1 ? "vencido" : "vencidos"}
      </span>
    </header>
  );
}

export default LibraryHeader;
