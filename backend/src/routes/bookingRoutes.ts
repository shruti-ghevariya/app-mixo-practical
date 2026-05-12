import { Router } from 'express';
import { getBookings, bookRoom } from '../controllers/bookingController';
import { validateRequest } from '../middleware/validateRequest';
import { bookRoomSchema } from '../schemas/bookingSchema';

const router = Router();

router.get('/', getBookings);

router.post('/book-room', validateRequest(bookRoomSchema), bookRoom);

export default router;
