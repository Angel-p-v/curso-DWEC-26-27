import "./App.css";
import LibraryHeader from "./components/LibraryHeader";
import LoanList from "./components/LoanList";
import StatsRow from "./components/StatsRow";
import type { Loan } from "./type/library";

const totalBooks = 120;
const loans: Loan[] = [
  {
    id: 1,
    title: "Marina",
    reader: "Ana R.",
    course: "2.º DAW",
    dueDate: "2/12",
    overdue: false,
  },
  {
    id: 2,
    title: "El Hobbit",
    reader: "Pablo M.",
    course: "1.º SMR",
    dueDate: "28/11",
    overdue: true,
  },
  {
    id: 3,
    title: "Nada",
    reader: "Irene S.",
    course: "2.º DAW",
    dueDate: "4/12",
    overdue: false,
  },
  {
    id: 4,
    title: "Momo",
    reader: "Luis T.",
    course: "1.º SMR",
    dueDate: "25/11",
    overdue: true,
  },
];

function App() {
  const overdueCount = loans.filter((loan) => loan.overdue).length;
  const borrowedCount = loans.length;
  const availableCount = totalBooks - borrowedCount;

  return (
    <main className="min-h-screen bg-slate-50/60 p-6">
      <div className="mx-auto max-w-4xl space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
        <LibraryHeader
          title="Biblioteca del IES"
          subtitle="Préstamos de esta semana"
          overdueCount={overdueCount}
        />

        <StatsRow
          totalBooks={totalBooks}
          borrowedCount={borrowedCount}
          availableCount={availableCount}
        />

        <LoanList loans={loans} />
      </div>
    </main>
  );
}

export default App;
