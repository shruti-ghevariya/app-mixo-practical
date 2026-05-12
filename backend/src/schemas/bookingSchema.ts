import { z } from 'zod';

export const bookRoomSchema = z.object({
  roomID: z.string({ required_error: 'roomID is required' }),
  startTime: z.string().datetime({ message: 'Invalid ISO start time' }),
  endTime: z.string().datetime({ message: 'Invalid ISO end time' }),
  userEmail: z.string().email('Invalid email address'),
}).refine(
  (data) => new Date(data.startTime) < new Date(data.endTime),
  {
    message: 'End time must be after start time',
    path: ['endTime'],
  }
);

export type BookRoomInput = z.infer<typeof bookRoomSchema>;
