import { API_URL } from "../services/moviesApi";
import type { Movie } from "../type/movie";

type MovieCardProps = {
  movie: Movie;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};

function MovieCard({ movie, onSelect, onDelete }: MovieCardProps) {
  return (
    <li>
      <button type="button" onClick={() => onSelect(movie.id)}>
        <img
          src={`${API_URL}${movie.poster_path}`}
          alt={movie.title}
          width={300}
          height={450}
        />
        <div>
          <h3>{movie.title}</h3>
          <p>
            {movie.release_date.slice(0, 4)} --- {movie.vote_average.toFixed(2)}
          </p>
          <button
            type="button"
            onClick={() => onDelete(movie.id)}
            aria-label={`Eliminar ${movie.title}`}
          >
            Eliminar
          </button>
        </div>
      </button>
    </li>
  );
}

export default MovieCard;
