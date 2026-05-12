/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { bookingApi } from '../../api/bookingApi';
import type { BookingFormValues, BookingsState } from '../../types/booking';

const initialState: BookingsState = {
  bookings: [],
  loading: false,
  error: null,
  selectedRoom: 'all',
};

export const fetchAllBookings = createAsyncThunk(
  'bookings/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await bookingApi.getAllBookings();
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || 'Failed to fetch bookings';
      return rejectWithValue(message);
    }
  }
);

export const createBooking = createAsyncThunk(
  'bookings/create',
  async (data: BookingFormValues, { rejectWithValue }) => {
    try {
      return await bookingApi.bookRoom(data);
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || 'Failed to create booking';
      return rejectWithValue(message);
    }
  }
);

const bookingsSlice = createSlice({
  name: 'bookings',
  initialState,
  reducers: {
    setSelectedRoom(state, action: PayloadAction<string>) {
      state.selectedRoom = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllBookings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(fetchAllBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createBooking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings.push(action.payload);
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSelectedRoom, clearError } = bookingsSlice.actions;
export default bookingsSlice.reducer;
