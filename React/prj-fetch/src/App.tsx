import { useEffect, useState } from "react";
import { RingLoader } from "react-spinners";
import type { Movie } from "./type/movie";
import { getMovies } from "./services/moviesApi";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // estado que guarde el id que seleccione
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load(): Promise<void> {
      try {
        const data = await getMovies(controller.signal);
        setMovies(data);
      } catch (error) {
        if (!controller.signal.aborted)
          return setError(
            error instanceof Error ? error.message : "Error desconocido",
          );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    // antes de salir del efecto. Limpiamos la respuesta del abort
    return () => controller.abort();
  }, []);

  const selectedMovie = movies.find((movie) => movie.id === selectedId);

  function handleDelete(id: number): void {
    setMovies((moviesPrevius) => moviesPrevius.filter((m) => m.id !== id));
  }

  return (
    <div>
      <main>
        <h1>CartelerAa</h1>
        {error && <p role="alert">{error}</p>}
        {loading && (
          <RingLoader color="#f43f5e" size={72} speedMultiplier={0.8} />
        )}
        {!loading &&
          !error &&
          (selectedId === null ? (
            <MovieList
              movies={movies}
              onSelect={setSelectedId}
              onDelete={handleDelete}
            />
          ) : (
            <MovieDetails id={1084242} onClose={() => setSelectedId(null)} />
          ))}
      </main>
    </div>
  );
}

export default App;
