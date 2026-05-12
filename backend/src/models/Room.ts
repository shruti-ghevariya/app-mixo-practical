import { Schema, model, Document } from 'mongoose';

export interface IRoom extends Document {
  roomId: string; // e.g., 'blue-room-1'
  name: 'blue' | 'yellow' | 'red';
}

const roomSchema = new Schema<IRoom>({
  roomId: { type: String, required: true, unique: true },
  name: { type: String, enum: ['blue', 'yellow', 'red'], required: true },
});

export const Room = model<IRoom>('Room', roomSchema);
