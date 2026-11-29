import type { Loan } from "../type/library";

interface LoanCardProps {
  loan: Loan;
}

function LoanCard({ loan }: LoanCardProps) {
  return (
    <article className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
      <div>
        <h2 className="text-lg font-bold text-slate-900">{loan.title}</h2>
        <p className="mt-1 text-sm text-slate-500">
          {loan.reader} · {loan.course}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="text-sm text-slate-500">vuelve el {loan.dueDate}</span>
        <span
          className={`rounded-full px-4 py-1 text-xs font-bold ${
            loan.overdue
              ? "bg-red-100/80 text-red-700"
              : "bg-emerald-100/80 text-emerald-700"
          }`}
        >
          {loan.overdue ? "Vencido" : "En plazo"}
        </span>
      </div>
    </article>
  );
}

export default LoanCard;
