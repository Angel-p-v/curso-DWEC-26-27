// funciones que se traen la data de la api

import type { Movie, MoviesResponse } from "../type/movie";

export const API_URL = "http://192.168.50.119:1492";

// ahora 1 funciona que se traiga la data. Esa funcion es asincrona

// para hacer asincrona 1 funcion usamo async
export async function getMovies(
  signal: AbortSignal,
): Promise<Movie[]> {
  const response = await fetch(`${API_URL}/api/movies`, { signal });
  if (!response.ok) throw new Error(`Error ${response.status}: no se han podido cargar las películas`);
  const data: MoviesResponse = await response.json();
  return data.results;
}

export async function getMovie(
  id: number,
  signal: AbortSignal,
): Promise<Movie> {
  const response = await fetch(`${API_URL}/api/movies/${id}`, {
    signal,
  });
  if (!response.ok)
    throw new Error(`Error ${response.status} : pelicula no encontrada`);
  const movie: Movie = await response.json();
  return movie;
}
