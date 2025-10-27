const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const path = require('path');

// Load environment variables (explicit path so running from different CWD still works)
dotenv.config({ path: path.join(__dirname, '.env') });

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/users', require('./routes/user.routes'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the backend API' });
});

// Multer / upload error handler
app.use((err, req, res, next) => {
  if (err && err.name === 'MulterError') {
    // Multer-specific errors (e.g., LIMIT_FILE_SIZE)
    const status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
    console.error('Multer error:', err);
    return res.status(status).json({ message: err.message, code: err.code });
  }
  // Pass to default error handler
  next(err);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});