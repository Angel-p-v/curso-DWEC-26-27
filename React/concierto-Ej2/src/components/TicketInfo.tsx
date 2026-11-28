import type { TicketProps } from "../types/Ticket";
import { PriceTag } from "./PriceTag";

export function TickerInfo({ ticket }: TicketProps) {
  return (
    <section className="mt-4 flex flex-col gap-3">
      {ticket.map((ticket) => (
        <div
          key={ticket.id}
          className="flex items-center justify-between rounded-xl bg-slate-100 px-4 py-3"
        >
          <span className="font-semibold text-slate-900">{ticket.name}</span>

          <div className="flex items-center gap-6">
            {ticket.left === 0 ? (
              <span className="text-sm font-medium text-red-600">Agotadas</span>
            ) : (
              <span className="text-sm text-slate-600">
                Quedan {ticket.left}
              </span>
            )}

            <PriceTag amount={ticket.price} />
          </div>
        </div>
      ))}
    </section>
  );
}

export default TickerInfo;
