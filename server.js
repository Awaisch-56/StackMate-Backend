// index.js
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import cookieParser from 'cookie-parser';
import connectDB from './config/mongodb.js';
import authRouter from './routes/authRoutes.js';
import authUserRoutes from './routes/authUserRoutes.js';
import crudUserRoutes from './routes/crudUserRoutes.js';

const app = express();
const port = process.env.PORT || 5000;

// Connect to DB
connectDB();

// Middlewares
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
app.use(express.json());
app.use(cookieParser());

// Routes
app.get('/', (req, res) => res.send('Hello from Server'));
app.use('/api/auth', authRouter);
app.use('/api/authUser', authUserRoutes);
app.use('/api/crudUser', crudUserRoutes);

// Server
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
