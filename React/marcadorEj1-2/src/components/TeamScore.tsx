type TeamScoreProps = {
  name: string;
  points: number;
  onScore: (points: number) => void;
};

function TeamScore({ name, points, onScore }: TeamScoreProps) {
  return (
    <section className="text-center">
      <h2>{name}</h2>
      <p className="text-5xl">{points}</p>
      <div className="flex gap-2 rounded bg-indigo-400 ">
        <button type="button" onClick={() => onScore(1)}>
          +1
        </button>
        <button type="button" onClick={() => onScore(2)}>
          +2
        </button>
        <button type="button" onClick={() => onScore(3)}>
          +3
        </button>
      </div>
    </section>
  );
}

export default TeamScore;
