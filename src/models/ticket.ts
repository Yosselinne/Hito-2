export enum TicketStatus {
  AVAILABLE = "AVAILABLE",
  RESERVED = "RESERVED",
  SOLD_OUT = "SOLD_OUT"
}

export interface Movie {
  id: string;
  title: string;
  genre: string;
  price: number;
  duration: string;
}

export interface SeatInfo {
  seatId: string;
  status: TicketStatus;
}