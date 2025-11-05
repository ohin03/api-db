const mongoose = require('mongoose');
const config = require('./config');

const dbURL = config.db.url;

/**
 * Connect to MongoDB and return the mongoose connection promise.
 * Exported so callers can wait for DB before starting the server.
 */
const connectDB = async () => {
    try {
        await mongoose.connect(dbURL, {
            // useNewUrlParser/useUnifiedTopology are not required in mongoose v6+, kept minimal
        });
        console.log('MongoDB atlas connected');
    } catch (error) {
        console.error('MongoDB connection error:', error.message || error);
        process.exit(1);
    }
};

module.exports = connectDB;