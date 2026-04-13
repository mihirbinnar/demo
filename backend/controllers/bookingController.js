const Booking = require('../models/Booking');
const Event = require('../models/Event');
const Ticket = require('../models/Ticket');
const crypto = require('crypto');

const enrollEvent = async (req, res) => {
    const { eventId, quantity = 1 } = req.body;

    try {
        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }


        if (event.availableSeats < quantity) {
            return res.status(400).json({ message: `Only ${event.availableSeats} seats available` });
        }

        const booking = new Booking({
            user: req.user._id,
            event: eventId,
            status: 'pending',
            quantity,
            totalPrice: event.price * quantity
        });

        const createdBooking = await booking.save();
        res.status(201).json(createdBooking);
    } catch (error) {
       
        res.status(500).json({ message: error.message });
    }
};


const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).populate('event');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getRequests = async (req, res) => {
    try {
        const bookings = await Booking.find({}).populate('user', 'username email').populate('event', 'title date price');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateBookingStatus = async (req, res) => {
    const { status } = req.body; 

    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        if (booking.status === status) {
            return res.status(400).json({ message: `Booking is already ${status}` });
        }

        const event = await Event.findById(booking.event);

        if (!event) {
            return res.status(404).json({ message: 'Event associated with booking not found' });
        }

   
        if (status === 'accepted') {
            if (event.availableSeats >= booking.quantity) {
                if (booking.status !== 'accepted') {
                    event.availableSeats -= booking.quantity;
                    await event.save();

                   
                    const ticketId = `TKT-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
                    const ticket = new Ticket({
                        booking: booking._id,
                        user: booking.user,
                        event: booking.event,
                        ticketId
                    });
                    await ticket.save();
                }
            } else {
                return res.status(400).json({ message: 'Not enough seats available to accept request' });
            }
        }
       
        else if (status === 'rejected' && booking.status === 'accepted') {
            event.availableSeats += booking.quantity;
            await event.save();

           
            await Ticket.findOneAndDelete({ booking: booking._id });
        }

        booking.status = status;
        await booking.save();

        res.json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { enrollEvent, getMyBookings, getRequests, updateBookingStatus };
