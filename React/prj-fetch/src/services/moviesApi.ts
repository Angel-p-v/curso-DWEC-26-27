// funciones que se traen la data de la api

import type { Movie, MoviesResponse } from "../type/movie";

export const API_URL = "http://192.168.50.119:1492";

// ahora 1 funciona que se traiga la data. Esa funcion es asincrona

// para hacer asincrona 1 funcion usamo async
export async function getMovies(): Promise<Movie[] | string> {
  try {
    const response = await fetch(`${API_URL}/api/movies`);
    if (!response.ok) throw new Error("Error");
    const data: MoviesResponse = await response.json();
    return data.results;
  } catch (error) {
    console.log(`Error al realizar la peticion ${error}`);
    return "Error";
  }
}
