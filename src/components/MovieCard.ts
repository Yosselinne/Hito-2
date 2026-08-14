import { Movie } from "../models/ticket";

export function generateMovieCardHtml(movie: Movie, isSelected: boolean): string {
  const selectedClass = isSelected ? "selected-movie" : "";

  return `
    <div class="movie-card ${selectedClass}" data-id="${movie.id}">
      <h3>${movie.title}</h3>
      <p class="movie-meta"><strong>Género:</strong> ${movie.genre} | <strong>Duración:</strong> ${movie.duration}</p>
      <p class="movie-price"><strong>Precio:</strong> $${movie.price.toLocaleString("es-CL")}</p>
      <button type="button" class="btn-select-movie" data-id="${movie.id}">
        ${isSelected ? "✓ Seleccionada" : "Seleccionar Película"}
      </button>
    </div>
  `;
}