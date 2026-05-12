import { Document } from 'mongoose';

export type RoomName = 'blue' | 'yellow' | 'red';

export interface IBooking {
  room: RoomName;
  bookedBy: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
}

export interface IBookingDocument extends IBooking, Document {}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  totalCount: number;
  totalPages: number;
}
