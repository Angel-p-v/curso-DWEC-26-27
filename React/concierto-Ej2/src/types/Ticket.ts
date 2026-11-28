export interface Ticket {
  readonly id: number;
  name: string;
  price: number;
  left: number;
}

export interface TicketProps {
  ticket: Ticket[];
}
