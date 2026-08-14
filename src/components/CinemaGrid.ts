import { TicketStatus, SeatInfo } from "../models/ticket";

export function generateCinemaGridHtml(seats: SeatInfo[], selectedSeats: string[]): string {
  const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"];
  const cols = Array.from({ length: 10 }, (_, i) => i + 1);

  let gridHtml = `
    <div class="screen-indicator">
      <div class="screen-bar"></div>
      <small>PANTALLA</small>
    </div>
    <div class="seat-grid">
  `;

  rows.forEach((row) => {
    gridHtml += `<div class="seat-row"><span class="row-label">${row}</span>`;

    cols.forEach((col) => {
      const seatCode = `${row}-${col}`;
      const seatData = seats.find((s) => s.seatId === seatCode);
      const status = seatData ? seatData.status : TicketStatus.AVAILABLE;
      const isSelected = selectedSeats.includes(seatCode);

      const isClickable = status === TicketStatus.AVAILABLE;
      const seatClass = isSelected ? "selected" : status.toLowerCase();

      gridHtml += `
        <button
          type="button"
          class="seat-btn ${seatClass}"
          data-seat="${seatCode}"
          ${!isClickable && !isSelected ? "disabled" : ""}
          title="Asiento ${seatCode} (${status})"
        >
          ${col}
        </button>
      `;
    });

    gridHtml += `</div>`;
  });

  gridHtml += `</div>`;
  return gridHtml;
}