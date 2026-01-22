require('dotenv').config();
const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const errorHandler = require('./middlewares/error.middleware');

// Connect DB
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/medicines', require('./routes/medicine.routes'));
app.use('/api/reminders', require('./routes/reminder.routes'));
app.use('/api/emergency', require('./routes/emergency.routes'));
app.use('/api/notifications', require('./routes/notification.routes'));

// Error handler
app.use(errorHandler);

// Start jobs
require('./jobs/reminder.job');
require('./jobs/emergency.job');

module.exports = app;
