interface SumaryProps {
  max: number;
  min: number;
  rainyDays: number;
}

function Sumary({ max, min, rainyDays }: SumaryProps) {
  return (
    <section className="grid grid-cols-3 gap-2 px-6 py-5">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-slate-500">Máxima</span>
        <strong className="text-xl font-bold text-indigo-700">{max} °C</strong>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-slate-500">Mínima</span>
        <strong className="text-xl font-bold text-indigo-700">{min} °C</strong>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-slate-500">
          Días de lluvia
        </span>
        <strong className="text-xl font-bold text-indigo-700">
          {rainyDays}
        </strong>
      </div>
    </section>
  );
}

export default Sumary;
