import axiosInstance from './axios';
import type { Booking, BookingFormValues } from '../types/booking';

export const bookingApi = {
  // Returns all bookings
  getAllBookings: async (): Promise<Booking[]> => {
    const response = await axiosInstance.get<{ success: boolean; data: Booking[] }>('/bookings');
    return response.data.data;
  },

  // Creates a booking
  bookRoom: async (data: BookingFormValues): Promise<Booking> => {
    const response = await axiosInstance.post<{ success: boolean; data: Booking }>(
      '/bookings/book-room',
      data
    );
    return response.data.data;
  },
};
