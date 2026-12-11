import { useEffect, useState } from "react";
import { API_URL, getMovie } from "../services/moviesApi";
import type { Movie } from "../type/movie";

type MovieDetailsProps = {
  id: number;
  onClose: () => void;
};

function MovieDetails({ id, onClose }: MovieDetailsProps) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    getMovie(id, controller.signal)
      .then((data) => setMovie(data))
      .catch((error) => {
        if (!controller.signal.aborted)
          setError(
            error instanceof Error ? error.message : "Error desconocido",
          );
      });
    return () => controller.abort();
  }, [id]);

  return (
    <aside>
      <button type="button" onClick={onClose}>
        Volver
      </button>
      {error && <p>{error}</p>}
      {!error && movie && (
        <div>
          <img
            src={`${API_URL}${movie.poster_path}`}
            alt={`Pelicula: ${movie.title}`}
          />
          <div>
            <h2>{movie.title}</h2>
            <p>
              Estreno: {movie.release_date} Nota:{" "}
              {movie.vote_average.toFixed(1)}
            </p>
            <p>{movie.overview}</p>
          </div>
        </div>
      )}
    </aside>
  );
}

export default MovieDetails;
