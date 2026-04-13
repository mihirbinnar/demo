const express = require('express');
const {
    getEvents,
    getEventById,
    createEvent,
    updateEvent,
    deleteEvent
} = require('../controllers/eventController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.route('/').get(getEvents).post(protect, admin, upload.single('image'), createEvent);
router.route('/:id').get(getEventById).put(protect, admin, upload.single('image'), updateEvent).delete(protect, admin, deleteEvent);

module.exports = router;
