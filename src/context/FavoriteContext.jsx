
import { createContext, useContext, useEffect, useState } from "react";

const FavoriteContext = createContext();

export function FavoriteProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites") || "[]");
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  function toggleFavorite(film) {
    setFavorites(previous => {
      const exists = previous.some(item => item.id === film.id);

      if (exists) {
        return previous.filter(item => item.id !== film.id);
      }

      return [...previous, film];
    });
  }

  function isFavorite(id) {
    return favorites.some(item => item.id === id);
  }

  return (
    <FavoriteContext.Provider
      value={{ favorites, toggleFavorite, isFavorite }}
    >
      {children}
    </FavoriteContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoriteContext);
}
