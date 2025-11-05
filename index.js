const app = require('./app');
const config = require('./config/config');
const connectDB = require('./config/db');

const PORT = config.app.port;

// Connect to DB first, then start the server.
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`server running at http://localhost:${PORT}`);
    });
}).catch((err) => {
    // connectDB already logs and exits on failure, but keep a fallback here
    console.error('Failed to start server due to DB error', err);
    process.exit(1);
});