const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Event = require('./models/Event');
const path = require('path');

dotenv.config();

const sampleEvents = [

    {
        title: "Tech Conference 2025",
        description: "Join leading tech experts for a day of innovation and networking.",
        date: new Date("2026-05-15"),
        location: "San Francisco, CA",
        category: "Technology",
        totalSeats: 500,
        availableSeats: 450,
        image: ""
    },
    {
        title: "AI Summit",
        description: "Exploring the future of Artificial Intelligence and Machine Learning.",
        date: new Date("2026-06-20"),
        location: "Boston, MA",
        category: "Technology",
        totalSeats: 300,
        availableSeats: 120,
        image: ""
    },
    {
        title: "Blockchain Expo",
        description: "Everything about Web3, Crypto, and Blockchain technology.",
        date: new Date("2026-08-10"),
        location: "Miami, FL",
        category: "Technology",
        totalSeats: 200,
        availableSeats: 190,
        image: ""
    },
    {
        title: "Cybersecurity Workshop",
        description: "Hands-on workshop on network security and ethical hacking.",
        date: new Date("2026-09-05"),
        location: "Seattle, WA",
        category: "Technology",
        totalSeats: 50,
        availableSeats: 10,
        image: ""
    },


    {
        title: "Summer Music Festival",
        description: "A weekend of live music, food, and fun under the sun.",
        date: new Date("2026-07-20"),
        location: "Austin, TX",
        category: "Music",
        totalSeats: 2000,
        availableSeats: 200,
        image: ""
    },
    {
        title: "Jazz Night Live",
        description: "Smooth jazz performances by top artists in an intimate setting.",
        date: new Date("2026-04-12"),
        location: "New Orleans, LA",
        category: "Music",
        totalSeats: 150,
        availableSeats: 50,
        image: ""
    },
    {
        title: "Electronic Beats",
        description: "The biggest EDM party of the year with world-class DJs.",
        date: new Date("2026-08-30"),
        location: "Las Vegas, NV",
        category: "Music",
        totalSeats: 5000,
        availableSeats: 4500,
        image: ""
    },
    {
        title: "Symphony Orchestra",
        description: "A classical evening Beethoven and Mozart masterpieces.",
        date: new Date("2026-11-15"),
        location: "New York, NY",
        category: "Music",
        totalSeats: 800,
        availableSeats: 700,
        image: ""
    },


    {
        title: "Startup Pitch Night",
        description: "Watch promising startups pitch their ideas to investors.",
        date: new Date("2026-04-05"),
        location: "Silicon Valley, CA",
        category: "Business",
        totalSeats: 100,
        availableSeats: 100,
        image: ""
    },
    {
        title: "Leadership Summit",
        description: "Unlock your potential with insights from top business leaders.",
        date: new Date("2026-05-25"),
        location: "Chicago, IL",
        category: "Business",
        totalSeats: 400,
        availableSeats: 350,
        image: ""
    },
    {
        title: "Marketing 101",
        description: "Master the basics of digital marketing and brand building.",
        date: new Date("2026-07-10"),
        location: "Los Angeles, CA",
        category: "Business",
        totalSeats: 60,
        availableSeats: 20,
        image: ""
    },


    {
        title: "Digital Art Workshop",
        description: "Learn digital painting techniques from industry professionals.",
        date: new Date("2026-03-10"),
        location: "Portland, OR",
        category: "Workshops",
        totalSeats: 30,
        availableSeats: 5,
        image: ""
    },
    {
        title: "Yoga & Wellness Retreat",
        description: "Relax and rejuvenate with a day of yoga and meditation.",
        date: new Date("2026-06-12"),
        location: "Sedona, AZ",
        category: "Workshops",
        totalSeats: 50,
        availableSeats: 50,
        image: ""
    },
    {
        title: "Cooking Masterclass",
        description: "Learn to cook Italian cuisine with a celebrity chef.",
        date: new Date("2026-09-20"),
        location: "San Francisco, CA",
        category: "Workshops",
        totalSeats: 20,
        availableSeats: 2,
        image: ""
    }
];

const prebuiltEvents = require('./data/prebuiltEvents');

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/event_management');
        console.log('MongoDB Connected');


        await Event.deleteMany({});
        console.log('Cleared existing events');

        await Event.insertMany(prebuiltEvents);
        console.log('Events Seeded Successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDB();
