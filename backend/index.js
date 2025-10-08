const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const jobRoutes = require('./routes/jobs');
const resumeRoutes = require('./routes/resumes');

const app = express();
const port = process.env.PORT || 5000;

// 🌐 Middleware
app.use(cors());
app.use(bodyParser.json()); // Optional if you're not using express.json()
app.use(express.json());    // Recommended for modern JSON parsing

// 📦 Routes
app.use('/api/jobs', jobRoutes);
app.use('/api/resumes', resumeRoutes);

// 🏠 Root Route
app.get('/', (req, res) => {
  res.send({ message: 'Welcome to the AI Resume Job Matcher API!' });
});

// 🔗 MongoDB Connection
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/resume-job-db';

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('MongoDB connected');
    app.listen(port, () => {
      console.log(`🚀 Server is running on port: ${port}`);
    });
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
  });