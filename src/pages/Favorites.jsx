
import MovieCard from "../components/MovieCard";
import { useFavorites } from "../context/FavoriteContext";

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <main className="container">
      <h1>Mes films favoris ❤️</h1>

      <div className="movie-grid">
        {favorites.length > 0 ? (
          favorites.map(film => (
            <MovieCard key={film.id} film={film} />
          ))
        ) : (
          <p>Vous n'avez aucun film favori.</p>
        )}
      </div>
    </main>
  );
}

export default Favorites;
