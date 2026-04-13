const express = require('express');
const {
    enrollEvent,
    getMyBookings,
    getRequests,
    updateBookingStatus
} = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').post(protect, enrollEvent);
router.route('/my-bookings').get(protect, getMyBookings);
router.route('/requests').get(protect, admin, getRequests);
router.route('/:id/status').put(protect, admin, updateBookingStatus);

module.exports = router;
