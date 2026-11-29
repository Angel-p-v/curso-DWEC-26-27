import type { Day } from "../type/Day";
import DayCard from "./DayCard";

interface DayListProps {
  days: Day[];
}

export function DayList({ days }: DayListProps) {
  return (
    <section className="grid grid-cols-2 sm:grid-cols-5 gap-3 p-5">
      {days.map((day) => (
        <DayCard key={day.id} day={day} />
      ))}
    </section>
  );
}
