
import { useState } from "react";

function MovieForm({ initialData, onSubmit }) {
  const [form, setForm] = useState({
    titre: initialData?.titre || "",
    realisateur: initialData?.realisateur || "",
    genre: initialData?.genre || "",
    annee: initialData?.annee || "",
    duree: initialData?.duree || "",
    note: initialData?.note || "",
    affiche: initialData?.affiche || ""
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const currentYear = new Date().getFullYear();

    if (!form.titre.trim() || !form.realisateur.trim()) {
      setError("Le titre et le réalisateur sont obligatoires.");
      return;
    }

    if (!form.genre) {
      setError("Veuillez sélectionner un genre.");
      return;
    }

    if (
      !Number.isInteger(Number(form.annee)) ||
      Number(form.annee) < 1888 ||
      Number(form.annee) > currentYear
    ) {
      setError("Année invalide.");
      return;
    }

    if (!Number.isFinite(Number(form.duree)) ||
        Number(form.duree) <= 0) {
      setError("La durée doit être positive.");
      return;
    }

    if (
      form.note === "" ||
      !Number.isFinite(Number(form.note)) ||
      Number(form.note) < 0 ||
      Number(form.note) > 10
    ) {
      setError("La note doit être comprise entre 0 et 10.");
      return;
    }

    try {
      const url = new URL(form.affiche);
      if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error();
      }
    } catch {
      setError("Veuillez saisir une URL d'image valide.");
      return;
    }

    setError("");

    onSubmit({
      ...form,
      annee: Number(form.annee),
      duree: Number(form.duree),
      note: Number(form.note)
    });
  }

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <h2>Informations du film</h2>

      {error && <p className="error">{error}</p>}

      <label>Titre</label>
      <input
        name="titre"
        value={form.titre}
        onChange={handleChange}
        placeholder="Titre du film"
      />

      <label>Réalisateur</label>
      <input
        name="realisateur"
        value={form.realisateur}
        onChange={handleChange}
        placeholder="Nom du réalisateur"
      />

      <label>Genre</label>
      <select name="genre" value={form.genre} onChange={handleChange}>
        <option value="">Choisir un genre</option>
        <option>Action</option>
        <option>Comédie</option>
        <option>Drame</option>
        <option>Science-fiction</option>
        <option>Horreur</option>
        <option>Romance</option>
        <option>Animation</option>
        <option>Aventure</option>
      </select>

      <label>Année</label>
      <input
        type="number"
        name="annee"
        value={form.annee}
        onChange={handleChange}
      />

      <label>Durée (minutes)</label>
      <input
        type="number"
        name="duree"
        value={form.duree}
        onChange={handleChange}
      />

      <label>Note /10</label>
      <input
        type="number"
        step="0.1"
        name="note"
        value={form.note}
        onChange={handleChange}
      />

      <label>Affiche (URL)</label>
      <input
        name="affiche"
        value={form.affiche}
        onChange={handleChange}
        placeholder="https://..."
      />

      <button type="submit">Enregistrer le film</button>
    </form>
  );
}

export default MovieForm;
