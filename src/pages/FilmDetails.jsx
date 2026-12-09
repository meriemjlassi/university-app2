
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getFilmById } from "../services/api";
import { useMovies } from "../context/MovieContext";
import { useFavorites } from "../context/FavoriteContext";

function FilmDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { removeFilm } = useMovies();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [film, setFilm] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getFilmById(id)
      .then(setFilm)
      .catch(() => setError("Film introuvable"));
  }, [id]);

  async function handleDelete() {
    if (window.confirm("Voulez-vous supprimer ce film ?")) {
      try {
        await removeFilm(id);
        navigate("/films");
      } catch {
        setError("Impossible de supprimer le film.");
      }
    }
  }

  if (error) return <h2>{error}</h2>;
  if (!film) return <p>Chargement...</p>;

  return (
    <main className="details">
      <img src={film.affiche} alt={film.titre} />

      <div>
        <h1>{film.titre}</h1>
        <p>Réalisateur : {film.realisateur}</p>
        <p>Genre : {film.genre}</p>
        <p>Année : {film.annee}</p>
        <p>Durée : {film.duree} minutes</p>
        <p>Note : ⭐ {film.note}/10</p>

        <button onClick={() => toggleFavorite(film)}>
          {isFavorite(film.id) ? "❤️ Retirer des favoris" : "🤍 Ajouter aux favoris"}
        </button>

        <Link to={`/films/modifier/${film.id}`}>
          Modifier
        </Link>

        <button onClick={handleDelete}>
          Supprimer
        </button>
      </div>
    </main>
  );
}

export default FilmDetails;
