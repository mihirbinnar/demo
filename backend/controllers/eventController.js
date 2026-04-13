const Event = require('../models/Event');


const getEvents = async (req, res) => {
    try {
        const events = await Event.find({});
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createEvent = async (req, res) => {
    const { title, description, category, date, location, totalSeats, price } = req.body;
    let image = '';

    if (req.file) {
        image = req.file.path.replace('\\', '/');
    }

    try {
        const event = new Event({
            title,
            description,
            category: category || 'General',
            date,
            location,
            totalSeats,
            availableSeats: totalSeats,
            image,
            price: price || 0
        });

        const createdEvent = await event.save();
        res.status(201).json(createdEvent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (event) {
            event.title = req.body.title || event.title;
            event.description = req.body.description || event.description;
            event.category = req.body.category || event.category;
            event.date = req.body.date || event.date;
            event.location = req.body.location || event.location;
            event.price = req.body.price !== undefined ? req.body.price : event.price;


            if (req.body.totalSeats) {
                const diff = req.body.totalSeats - event.totalSeats;
                event.totalSeats = req.body.totalSeats;
                event.availableSeats = event.availableSeats + diff;
            }

            if (req.file) {
                event.image = req.file.path.replace('\\', '/');
            }

            const updatedEvent = await event.save();
            res.json(updatedEvent);
        } else {
            res.status(404).json({ message: 'Event not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (event) {
            await event.deleteOne();
            res.json({ message: 'Event removed' });
        } else {
            res.status(404).json({ message: 'Event not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (event) {
            res.json(event);
        } else {
            res.status(404).json({ message: 'Event not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getEvents, getEventById, createEvent, updateEvent, deleteEvent };
