import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import registrationRoutes from './routes/registrationRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Default route
app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'Welcome to Event Management System API',
    endpoints: {
      auth: {
        login: 'POST /auth/login'
      },
      student: {
        register: 'POST /registrations',
        unregister: 'DELETE /registrations/:registrationId'
      },
      admin: {
        listRegistrations: 'GET /registrations',
        searchByDate: 'GET /registrations/search'
      }
    }
  });
});

// Routes
app.use('/auth', authRoutes);
app.use('/registrations', registrationRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: 'error',
    message: 'Something went wrong!'
  });
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }); 