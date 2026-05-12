export type RoomName = 'blue' | 'yellow' | 'red';

export interface Booking {
  _id: string;
  roomID: string;
  startTime: string;
  endTime: string;
  userEmail: string;
  createdAt: string;
  updatedAt: string;
}

export interface BookingFormValues {
  roomID: string;
  startTime: string;
  endTime: string;
  userEmail: string;
}

export interface BookingsState {
  bookings: Booking[];
  loading: boolean;
  error: string | null;
  selectedRoom: string | 'all';
}
