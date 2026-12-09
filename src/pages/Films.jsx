
import { useState } from "react";
import { Link } from "react-router-dom";
import { useMovies } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";

function Films() {
  const { films, loading, error } = useMovies();

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");

  const filteredFilms = films.filter(film => {
    const titleMatch = film.titre
      .toLowerCase()
      .includes(search.toLowerCase());

    const genreMatch = genre === "" || film.genre === genre;

    return titleMatch && genreMatch;
  });

  if (loading) return <p>Chargement des films...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <main className="container">
      <h1>Notre catalogue de films</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Rechercher un film..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={genre}
          onChange={e => setGenre(e.target.value)}
        >
          <option value="">Tous les genres</option>
          {[...new Set(films.map(f => f.genre))].map(g => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>

        <Link to="/films/ajouter" className="main-btn">
          + Ajouter un film
        </Link>
      </div>

      <div className="movie-grid">
        {filteredFilms.length > 0 ? (
          filteredFilms.map(film => (
            <MovieCard key={film.id} film={film} />
          ))
        ) : (
          <p>Aucun film trouvé.</p>
        )}
      </div>
    </main>
  );
}

export default Films;
