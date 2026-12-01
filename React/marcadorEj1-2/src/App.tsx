import { useState } from "react";
import "./App.css";
import TeamScore from "./components/TeamScore";

function App() {
  const [home, setHome] = useState(0);
  const [away, setAway] = useState(0);

  let statusText = "Empate";

  if (home > away) {
    statusText = "Gana Granada";
  } else if (away > home) {
    statusText = "Gana Malaga";
  }

  return (
    <div>
      <h1 className="bg-amber-500 text-orange-600">{statusText}</h1>
      <div className="flex gap-3">
        <TeamScore
          name="Granada"
          points={home}
          onScore={(pts) => setHome((p) => p + pts)}
        />

        <TeamScore
          name="Malaga"
          points={away}
          onScore={(pts) => setAway((p) => p + pts)}
        />
      </div>
    </div>
  );
}

export default App;
