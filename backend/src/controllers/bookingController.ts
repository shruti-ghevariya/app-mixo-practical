import { Request, Response, NextFunction } from 'express';
import Booking from '../models/Booking';
import { bookRoomSchema, BookRoomInput } from '../schemas/bookingSchema';

// GET /api/bookings
export const getBookings = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const bookings = await Booking.find().sort({ startTime: 1 }).lean();
    res.status(200).json({ 
      success: true, 
      data: bookings 
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/book-room
export const bookRoom = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { roomID, startTime, endTime, userEmail } = req.body as BookRoomInput;
    
    const start = new Date(startTime);
    const end = new Date(endTime);

    // Overlap Logic:
    // (ExistingStart < NewEnd) AND (ExistingEnd > NewStart)
    const conflict = await Booking.findOne({
      roomID,
      $or: [
        { startTime: { $lt: end }, endTime: { $gt: start } },
      ],
    });

    if (conflict) {
      // Prompt requirement: error msg example: room is vailable from 10:00 to 11:00
      // We will provide a descriptive error message.
      const existingStart = conflict.startTime.toISOString().substring(11, 16);
      const existingEnd = conflict.endTime.toISOString().substring(11, 16);
      
      res.status(409).json({
        success: false,
        message: `Overlapping booking detected. Room is already booked from ${existingStart} to ${existingEnd}`,
      });
      return;
    }

    const booking = await Booking.create({ 
      roomID, 
      startTime: start, 
      endTime: end, 
      userEmail 
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: booking,
    });
  } catch (error) {
    next(error);
  }
};
