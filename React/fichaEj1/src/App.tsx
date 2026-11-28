import "./App.css";
import MemberCard from "./components/MemberCard";
import type { Member } from "./types/Member";

const lucia: Member = {
  name: "Lucia Garcia",
  level: 3,
  court: 4,
  matches: 42,
  since: 2021,
  paid: true,
};

function App() {
  return (
    <div>
      <MemberCard member={lucia} />
    </div>
  );
}

export default App;
