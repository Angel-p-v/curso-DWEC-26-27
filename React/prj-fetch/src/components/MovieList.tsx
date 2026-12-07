// listar o tener un listado de todas las peliculas

import { useEffect, useState } from "react";
import type { Movie } from "../type/movie";
import { getMovies } from "../services/moviesApi";

function MovieList() {
  const [movies, setMovies] = useState<Movie[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getMovies();
        if (Array.isArray(data)) setMovies(data);
      } catch {
        throw new Error("Error al recibir las pelis");
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h2>Listado de Películas</h2>
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>
            <h3>{movie.title}</h3>
            <p>{movie.overview}</p>
            <p>Fecha de estreno: {movie.release_date}</p>
            <p>Voto: {movie.vote_average}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MovieList;
