const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const taskRoutes = require('./routes/tasks');

const app = express();

const PORT = 3000;
const MONGO_URI = 'mongodb://localhost:27017/taskmanager';

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/tasks', taskRoutes);

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB (mongodb://localhost:27017/taskmanager)');
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });