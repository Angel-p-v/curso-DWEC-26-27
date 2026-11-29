interface StatsRowProps {
  totalBooks: number;
  borrowedCount: number;
  availableCount: number;
}

function StatsRow({
  totalBooks,
  borrowedCount,
  availableCount,
}: StatsRowProps) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-100/90 px-4 py-5">
        <span className="text-sm font-medium text-slate-600">Libros</span>
        <strong className="mt-1 text-3xl font-bold text-teal-800">
          {totalBooks}
        </strong>
      </div>

      <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-100/90 px-4 py-5">
        <span className="text-sm font-medium text-slate-600">Prestados</span>
        <strong className="mt-1 text-3xl font-bold text-teal-800">
          {borrowedCount}
        </strong>
      </div>

      <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-100/90 px-4 py-5">
        <span className="text-sm font-medium text-slate-600">Disponibles</span>
        <strong className="mt-1 text-3xl font-bold text-teal-800">
          {availableCount}
        </strong>
      </div>
    </section>
  );
}

export default StatsRow;
