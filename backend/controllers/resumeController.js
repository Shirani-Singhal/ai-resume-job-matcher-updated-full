const Resume = require('../models/Resume');
const path = require('path');
const fs = require('fs');

// Upload resume
const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    // Check if user already has a resume
    const existingResume = await Resume.findOne({ user: req.user._id });
    
    if (existingResume) {
      // Delete old file
      fs.unlinkSync(existingResume.filePath);
      // Remove from database
      await Resume.findByIdAndDelete(existingResume._id);
    }

    const resume = new Resume({
      user: req.user._id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      fileSize: req.file.size,
      fileType: req.file.mimetype
    });

    const savedResume = await resume.save();
    res.json({
      message: 'Resume uploaded successfully',
      resume: savedResume
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's resume
const getMyResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.user._id });
    
    if (resume) {
      res.json(resume);
    } else {
      res.status(404).json({ message: 'Resume not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Download resume
const downloadResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    
    if (resume) {
      res.download(resume.filePath, resume.fileName);
    } else {
      res.status(404).json({ message: 'Resume not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete resume
const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.user._id });
    
    if (resume) {
      // Delete file
      fs.unlinkSync(resume.filePath);
      // Remove from database
      await Resume.findByIdAndDelete(resume._id);
      
      res.json({ message: 'Resume deleted successfully' });
    } else {
      res.status(404).json({ message: 'Resume not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  uploadResume,
  getMyResume,
  downloadResume,
  deleteResume
};