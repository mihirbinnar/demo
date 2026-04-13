const Ticket = require('../models/Ticket');


const getTicketByBookingId = async (req, res) => {
    try {
        const ticket = await Ticket.findOne({ booking: req.params.bookingId })
            .populate('user', 'username email')
            .populate('event', 'title date location image price')
            .populate('booking', 'quantity');

        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }


        if (ticket.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(401).json({ message: 'Not authorized to view this ticket' });
        }

        res.json(ticket);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getTicketByBookingId };
