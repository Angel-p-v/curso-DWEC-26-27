// listar o tener un listado de todas las peliculas

import { useState } from "react";
import type { Movie } from "../type/movie";

function MovieList() {
  const [movies, setMovies] = useState<Movie[]>([]);

  return <div></div>;
}

export default MovieList;
