import type { Loan } from "../type/library";
import LoanCard from "./LoanCard";

interface LoanListProps {
  loans: Loan[];
}

function LoanList({ loans }: LoanListProps) {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {loans.map((loan) => (
        <LoanCard key={loan.id} loan={loan} />
      ))}
    </section>
  );
}

export default LoanList;
