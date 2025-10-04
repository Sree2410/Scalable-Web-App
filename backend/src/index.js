require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const xss = require('xss-clean');
const { pool } = require('./config/db');
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const profileRoutes = require('./routes/profile');

const app = express();

app.use(helmet());
app.use(express.json());
app.use(xss());
app.use(morgan('dev'));
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));

const authLimiter = rateLimit({ windowMs: 15*60*1000, max: 50 });
app.use('/auth', authLimiter);

app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);
app.use('/profile', profileRoutes);

app.get('/', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// simple health check to verify DB connection at startup
(async () => {
  try {
    const r = await pool.query('SELECT 1');
    console.log('Postgres: connected');
  } catch (err) {
    console.error('Postgres connection error:', err.message);
  }
})();
