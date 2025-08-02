import express from 'express';
import {
    getAllEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    getEventById,
} from '../controllers/eventController.js';
import { protect, isAdmin } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', getAllEvents);
router.get('/:id', getEventById); 
router.post('/', protect, isAdmin, createEvent);
router.put('/:id', protect, isAdmin, updateEvent);
router.delete('/:id', protect, isAdmin, deleteEvent);

export default router;
