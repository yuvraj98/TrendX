const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Route Imports
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const insightsRoutes = require('./routes/insightsRoutes');
const trendsRoutes = require('./routes/trendsRoutes');

const app = express();

// Security & Middleware
app.use(helmet());
app.use(cors({
    origin: 'http://localhost:5173', // Frontend URL
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/insights', insightsRoutes);
app.use('/api/trends', trendsRoutes);

// Health Check
app.get('/', (req, res) => {
    res.send('InstaTrendX API is running...');
});

// Error Handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
