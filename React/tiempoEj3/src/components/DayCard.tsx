import type { Day } from "../type/Day";

interface DayCardProps {
  day: Day;
}

function DayCard({ day }: DayCardProps) {
  return (
    <article className="flex flex-col items-center justify-between gap-2 rounded-xl px-3 py-4 text-center">
      <p>
        <strong>{day.name}</strong>
      </p>
      <p>
        {day.max}° / {day.min}°
      </p>
      <span className={day.rain ? "text-blue-700" : "text-orange-700"}>
        {day.rain ? "Lluvia" : "Sol"}
      </span>
    </article>
  );
}

export default DayCard;
