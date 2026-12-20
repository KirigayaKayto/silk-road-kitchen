import { Customer } from './customer';
import { PreOrder } from './pre-order';

// Booking from the class diagram in docs/uml/.

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type Booking = {
  id: string;
  confirmationNumber: string;
  customer: Customer; // made by exactly one customer
  tableNumber: number; // reserves exactly one table
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:MM"
  guests: number;
  status: BookingStatus;
  preOrder: PreOrder | null; // 0..1 pre-order
};
