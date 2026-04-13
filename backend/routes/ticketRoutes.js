const express = require('express');
const router = express.Router();
const { getTicketByBookingId } = require('../controllers/ticketController');
const { protect } = require('../middleware/authMiddleware');

router.get('/booking/:bookingId', protect, getTicketByBookingId);

module.exports = router;
