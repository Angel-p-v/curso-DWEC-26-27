import './App.css';
import Header from './components/Header';
import MovieList from './components/moviList';
import { movies } from './data/movies';

// la x es pq en react usamos JSX que no es lo mismo q javascript
/*
  * 1. solo puede haber un padre
  * 2. class se escribe como className
  * 3. las llaves meten una expresion de typescprit dentro del jsx
  * 4. todas las etiquetas se cierran
  * 5. los componentes siempre van en mayusculas
  * 6. todos los atributos de los componentes van en camelCase; onCLick
  *
*/

function App() {
  return (
    <div className='min-h-screen bg-slate-50'>
      <Header title='Cartelera de peliculas DAW' subtitle='Pelis de la semana' />
      <main className='min-h-screen bg-slate-50'>
        <MovieList movies={movies} />
      </main>
    </div>
  );
}

export default App;
