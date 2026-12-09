
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MovieForm from "../components/MovieForm";
import { getFilmById } from "../services/api";
import { useMovies } from "../context/MovieContext";

function EditFilm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { editFilm } = useMovies();

  const [film, setFilm] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getFilmById(id)
      .then(setFilm)
      .catch(() => setError("Film introuvable"));
  }, [id]);

  async function handleUpdate(updatedFilm) {
    try {
      await editFilm(id, updatedFilm);
      navigate(`/films/${id}`);
    } catch {
      setError("Erreur lors de la modification");
    }
  }

  if (error) return <p>{error}</p>;
  if (!film) return <p>Chargement...</p>;

  return (
    <main className="container">
      <h1>Modifier le film</h1>
      <MovieForm
        initialData={film}
        onSubmit={handleUpdate}
      />
    </main>
  );
}

export default EditFilm;
