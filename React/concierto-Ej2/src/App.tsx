import "./App.css";
import EventHeader from "./components/EventHeader";
import TickerInfo from "./components/TicketInfo";
import type { Concert } from "./types/Concert";
import type { Ticket } from "./types/Ticket";

const concert: Concert = {
  title: "Noche de jazz en el Albaicín",
  date: "Sábado 12/12 · 21:30",
  place: "Peña La Platería",
};

const tickets: Ticket[] = [
  { id: 1, name: "General", price: 15, left: 40 },
  { id: 2, name: "Estudiante", price: 9.5, left: 12 },
  { id: 3, name: "Primera fila", price: 25, left: 0 },
];

function App() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <EventHeader
        title={concert.title}
        date={concert.date}
        place={concert.place}
      />
      <TickerInfo ticket={tickets} />
    </main>
  );
}

export default App;
