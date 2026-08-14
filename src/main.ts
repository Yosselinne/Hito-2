import { Movie, TicketStatus, SeatInfo } from "./models/ticket";
import { generateMovieCardHtml } from "./components/MovieCard";
import { generateCinemaGridHtml } from "./components/CinemaGrid";

// 1. Datos Mock de Películas
const MOVIES: Movie[] = [
  { id: "M1", title: "Spiderman: Un Nuevo Día", genre: "Acción", price: 6000, duration: "2h 15m" },
  { id: "M2", title: "La Odisea", genre: "Aventura", price: 6000, duration: "2h 40m" },
  { id: "M3", title: "Paw Patrol: La Película", genre: "Animación", price: 4000, duration: "1h 30m" },
  { id: "M4", title: "Moana 2", genre: "Fantasía", price: 5000, duration: "1h 45m" }
];

// Generar sala de A-1 a M-10
const ALL_SEATS: SeatInfo[] = [];
const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"];
rows.forEach((row) => {
  for (let col = 1; col <= 10; col++) {
    const seatId = `${row}-${col}`;
    const isOccupied = (row === "B" && col === 4) || (row === "E" && col === 5) || (row === "M" && col === 10);
    ALL_SEATS.push({
      seatId,
      status: isOccupied ? TicketStatus.RESERVED : TicketStatus.AVAILABLE
    });
  }
});

// Variables de Estado
let selectedMovie: Movie | null = null;
let selectedSeats: string[] = [];

// 1. CARGA ASÍNCRONA DE PELÍCULAS (Pilar 3)
async function loadMovies(): Promise<void> {
  const container = document.getElementById("contenedor-peliculas");
  if (!container) return;

  container.innerHTML = "<p class='loading'>Cargando cartelera de películas...</p>";

  try {
    await new Promise((resolve) => setTimeout(resolve, 400));
    container.innerHTML = "";

    MOVIES.forEach((movie) => {
      const isSelected = selectedMovie?.id === movie.id;
      container.innerHTML += generateMovieCardHtml(movie, isSelected);
    });

    attachMovieSelectionListeners();
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Error al cargar cartelera";
    container.innerHTML = `<div class="alerta-error"><p>${message}</p></div>`;
  }
}

// 2. SELECCIÓN DE PELÍCULA
function attachMovieSelectionListeners(): void {
  const movieButtons = document.querySelectorAll(".btn-select-movie");
  const movieInput = document.getElementById("txt-pelicula") as HTMLInputElement | null;
  const instruction = document.getElementById("sala-instruccion");

  movieButtons.forEach((btn) => {
    btn.addEventListener("click", (event: Event) => {
      const target = event.currentTarget as HTMLButtonElement | null;
      if (!target || !movieInput) return;

      const movieId = target.getAttribute("data-id");
      const foundMovie = MOVIES.find((m) => m.id === movieId);

      if (foundMovie) {
        selectedMovie = foundMovie;
        movieInput.value = `${foundMovie.title} ($${foundMovie.price.toLocaleString("es-CL")})`;

        if (instruction) {
          instruction.style.display = "none";
        }

        // Limpiar asientos previos al cambiar de película
        selectedSeats = [];
        const seatInput = document.getElementById("txt-asiento") as HTMLInputElement | null;
        if (seatInput) seatInput.value = "";

        loadMovies();
        renderRoom();
        updateTotalPrice();
      }
    });
  });
}

// 3. RENDERIZAR MAPA DE SALA
function renderRoom(): void {
  const container = document.getElementById("contenedor-sala");
  if (!container) return;

  if (!selectedMovie) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = generateCinemaGridHtml(ALL_SEATS, selectedSeats);
  attachSeatGridListeners();
}

// 4. SELECCIÓN DE ASIENTOS CON LÍMITE
function attachSeatGridListeners(): void {
  const seatButtons = document.querySelectorAll(".seat-btn:not(:disabled)");
  const seatInput = document.getElementById("txt-asiento") as HTMLInputElement | null;
  const quantityInput = document.getElementById("txt-cantidad") as HTMLInputElement | null;
  const errorBlock = document.getElementById("bloque-error");

  if (!seatInput || !quantityInput) return;

  seatButtons.forEach((btn) => {
    btn.addEventListener("click", (event: Event) => {
      const target = event.currentTarget as HTMLButtonElement | null;
      if (!target) return;

      const seat = target.getAttribute("data-seat");
      if (!seat) return;

      const maxSeats = parseInt(quantityInput.value, 10) || 1;

      if (selectedSeats.includes(seat)) {
        selectedSeats = selectedSeats.filter((s) => s !== seat);
      } else {
        if (selectedSeats.length >= maxSeats) {
          if (errorBlock) {
            errorBlock.textContent = `Solo puedes seleccionar hasta ${maxSeats} asiento(s).`;
          }
          return;
        }
        selectedSeats.push(seat);
      }

      if (errorBlock) errorBlock.textContent = "";

      seatInput.value = selectedSeats.join(", ");
      renderRoom();
      updateTotalPrice();
    });
  });
}

// 5. CÁLCULO DEL TOTAL A PAGAR
function updateTotalPrice(): void {
  const totalLabel = document.getElementById("lbl-total");
  const quantityInput = document.getElementById("txt-cantidad") as HTMLInputElement | null;
  if (!totalLabel || !quantityInput) return;

  if (!selectedMovie) {
    totalLabel.textContent = "$0";
    return;
  }

  const quantity = parseInt(quantityInput.value, 10) || 0;
  const total = selectedMovie.price * quantity;
  totalLabel.textContent = `$${total.toLocaleString("es-CL")}`;
}

// 6. CONTROL Y VALIDACIÓN DEL FORMULARIO (Pilar 2)
function setupBookingForm(): void {
  const bookingForm = document.getElementById("form-reserva") as HTMLFormElement | null;
  const quantityInput = document.getElementById("txt-cantidad") as HTMLInputElement | null;
  const seatInput = document.getElementById("txt-asiento") as HTMLInputElement | null;
  const movieInput = document.getElementById("txt-pelicula") as HTMLInputElement | null;

  if (!bookingForm || !quantityInput || !seatInput || !movieInput) return;

  // Actualizar cálculo si cambia la cantidad
  quantityInput.addEventListener("input", () => {
    selectedSeats = [];
    seatInput.value = "";
    renderRoom();
    updateTotalPrice();
  });

  bookingForm.addEventListener("submit", (event: Event) => {
    event.preventDefault();

    const nameInput = document.getElementById("txt-nombre") as HTMLInputElement | null;
    const errorBlock = document.getElementById("bloque-error");
    const successBlock = document.getElementById("bloque-exito");

    if (!nameInput || !errorBlock || !successBlock) return;

    errorBlock.textContent = "";
    successBlock.textContent = "";

    if (!selectedMovie) {
      errorBlock.textContent = "Error: Por favor selecciona una película de la cartelera.";
      return;
    }

    const nameValue = nameInput.value.trim();
    const quantityValue = parseInt(quantityInput.value, 10);

    if (nameValue.length < 3) {
      errorBlock.textContent = "Error: El nombre debe tener al menos 3 caracteres.";
      return;
    }

    if (selectedSeats.length !== quantityValue) {
      errorBlock.textContent = `Error: Has indicado ${quantityValue} entrada(s), pero seleccionaste ${selectedSeats.length} asiento(s) en el mapa.`;
      return;
    }

    // Marcar asientos ocupados
    selectedSeats.forEach((seatId) => {
      const s = ALL_SEATS.find((item) => item.seatId === seatId);
      if (s) s.status = TicketStatus.RESERVED;
    });

    const totalPaid = selectedMovie.price * quantityValue;
    successBlock.innerHTML = `
      <strong>¡Reserva Exitosa!</strong><br>
      • Película: ${selectedMovie.title}<br>
      • Cliente: ${nameValue}<br>
      • Asientos: [${selectedSeats.join(", ")}]<br>
      • Total a Pagar: $${totalPaid.toLocaleString("es-CL")}
    `;

    // Limpieza de formulario
    selectedSeats = [];
    selectedMovie = null;
    bookingForm.reset();
    renderRoom();
    loadMovies();
    updateTotalPrice();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadMovies();
  setupBookingForm();
});