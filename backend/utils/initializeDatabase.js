const Event = require('../models/Event');
const prebuiltEvents = require('../data/prebuiltEvents');

const checkAndSeedEvents = async () => {
    try {
        const count = await Event.countDocuments();

        if (count === 0) {
            console.log('Database is empty. Seeding prebuilt events...');
            await Event.insertMany(prebuiltEvents);
            console.log('Prebuilt events seeded successfully!');
        } else {
            console.log(`Events already exist (${count}). Synchronizing image URLs...`);

            // Update existing events and insert new ones
            for (const pEvent of prebuiltEvents) {
                await Event.updateOne(
                    { title: pEvent.title },
                    { $set: pEvent },
                    { upsert: true }
                );
            }
            console.log('Events synchronized and updated from prebuiltEvents.js');
        }
    } catch (error) {
        console.error('Error handling prebuilt events:', error);
    }
};

module.exports = checkAndSeedEvents;
