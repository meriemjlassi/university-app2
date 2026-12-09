
const API_URL = "http://localhost:3000/movies";

// Récupérer tous les films
export async function getFilms() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Erreur lors du chargement des films");
  }

  return await response.json();
}

// Récupérer un film par son ID
export async function getFilmById(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Film introuvable");
  }

  return await response.json();
}

// Ajouter un film
export async function addFilm(film) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(film)
  });

  if (!response.ok) {
    throw new Error("Erreur lors de l'ajout");
  }

  return await response.json();
}

// Modifier un film
export async function updateFilm(id, film) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(film)
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la modification");
  }

  return await response.json();
}

// Supprimer un film
export async function deleteFilm(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Erreur lors de la suppression");
  }
}
