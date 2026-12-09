
import { createContext, useContext, useEffect, useState } from "react";
import {
  getFilms,
  addFilm,
  updateFilm,
  deleteFilm
} from "../services/api.js";

const MovieContext = createContext();

export function MovieProvider({ children }) {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadFilms() {
    try {
      setLoading(true);
      const data = await getFilms();
      setFilms(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFilms();
  }, []);

  async function createFilm(film) {
    await addFilm(film);
    await loadFilms();
  }

  async function editFilm(id, film) {
    await updateFilm(id, film);
    await loadFilms();
  }

  async function removeFilm(id) {
    await deleteFilm(id);
    await loadFilms();
  }

  return (
    <MovieContext.Provider
      value={{
        films,
        loading,
        error,
        loadFilms,
        createFilm,
        editFilm,
        removeFilm
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}

export function useMovies() {
  return useContext(MovieContext);
}
