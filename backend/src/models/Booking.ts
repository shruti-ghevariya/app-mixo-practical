import mongoose, { Document, Schema } from 'mongoose';

export interface IBooking extends Document {
  roomID: string;
  startTime: Date;
  endTime: Date;
  userEmail: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    roomID: {
      type: String,
      required: true,
      trim: true,
    },
    startTime: {
      type: Date,
      required: true,
    },
    endTime: {
      type: Date,
      required: true,
    },
    userEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Index for overlap queries: find bookings in the same room that overlap in time
BookingSchema.index({ roomID: 1, startTime: 1, endTime: 1 });

const Booking = mongoose.model<IBooking>('Booking', BookingSchema);
export default Booking;
