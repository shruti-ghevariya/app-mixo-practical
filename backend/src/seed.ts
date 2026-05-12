import { Room } from './models/Room';
import { connect } from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const rooms = [
  { roomId: 'blue-room-1', name: 'blue' },
  { roomId: 'yellow-room-1', name: 'yellow' },
  { roomId: 'red-room-1', name: 'red' },
] as const;

/**
 * Ensure the three meeting rooms exist in the database.
 * This function is idempotent – it creates missing rooms and removes any extra rooms.
 */
export const seedRooms = async (): Promise<void> => {
  // Ensure connection (in case called before server start)
  if (process.env.MONGODB_URI) {
    await connect(process.env.MONGODB_URI);
  }

  // Delete any rooms that are not part of the seed set (optional safety)
  await Room.deleteMany({ roomId: { $nin: rooms.map((r) => r.roomId) } });

  // Upsert each required room
  for (const r of rooms) {
    await Room.updateOne({ roomId: r.roomId }, { $set: r }, { upsert: true });
  }

  console.log('Seeded meeting rooms');
};
