const mongoose = require('mongoose');

const eventSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        default: 'General'
    },
    date: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    totalSeats: {
        type: Number,
        required: true
    },
    availableSeats: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        default: 'Active',
        enum: ['Active', 'Closed', 'Cancelled']
    },
    price: {
        type: Number,
        required: true,
        default: 0
    }
}, {
    timestamps: true,
    collection: 'events'
});

const Event = mongoose.model('Event', eventSchema);

module.exports = Event;
