const express = require('express');
const app = express();
const cors = require('cors');
const userRouter = require('./routes/user.route')
require('./config/db');


app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/api/users", userRouter);


app.get('/', (req, res) => {
    // sendFile uses a capital 'F'
    res.sendFile(__dirname + '/views/index.html');
});


// route not found messa ge
app.use((req, res) => {
    res.status(404).json({
        message: '404 message not found'
    })
});

// server error
app.use((err, req, res, next) => {
    res.status(500).json({
        message: 'Something broke'
    })
});

// export the app
module.exports = app;