
import { useNavigate } from "react-router-dom";
import MovieForm from "../components/MovieForm";
import { useMovies } from "../context/MovieContext";

function AddFilm() {
  const { createFilm } = useMovies();
  const navigate = useNavigate();

  async function handleAdd(film) {
    try {
      await createFilm(film);
      navigate("/films");
    } catch {
      alert("Erreur lors de l'ajout du film");
    }
  }

  return (
    <main className="container">
      <h1>Ajouter un nouveau film</h1>
      <MovieForm onSubmit={handleAdd} />
    </main>
  );
}

export default AddFilm;

