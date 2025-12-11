import Movies from './components/Movies';
import MovieByTitle from './components/MovieByTitle';
import AddMovieForm from './components/AddMovieForm';
import './App.css';

function App() {
  return (
    <main>
      
     {/* <MovieByTitle title = "Gully Boy"/> */}
     <AddMovieForm />
     <Movies />
    </main>
  );
}

export default App;
