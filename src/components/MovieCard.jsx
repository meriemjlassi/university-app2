
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoriteContext";

function MovieCard({ film }) {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <div className="movie-card">
      <img src={film.affiche} alt={film.titre} />

      <div className="movie-info">
        <h3>{film.titre}</h3>

        <p>{film.genre}</p>
        <p>{film.annee}</p>
        <p>⭐ {film.note}/10</p>

        <button
          className="favorite-btn"
          onClick={() => toggleFavorite(film)}
        >
          {isFavorite(film.id) ? "❤️" : "🤍"}
        </button>

        <Link to={`/films/${film.id}`} className="details-btn">
          Voir les détails
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;
