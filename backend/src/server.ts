import app from './app';
import connectDB from './config/db';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async (): Promise<void> => {
  await connectDB();
  // Seed meeting rooms
  const { seedRooms } = await import('./seed');
  await seedRooms();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📋 Bookings API: http://localhost:${PORT}/api/bookings`);
  });
};

startServer();
