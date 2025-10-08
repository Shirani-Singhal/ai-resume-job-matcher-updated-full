const Resume = require('../models/Resume');
const resumeParser = require('../services/resumeParser');
const atsScorer = require('../services/atsScorer');
const fs = require('fs');

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    let parsedData;
    if (req.file.mimetype === 'application/pdf') {
      const buffer = fs.readFileSync(req.file.path);
      parsedData = await resumeParser.parsePDF(buffer);
    } else if (req.file.mimetype.includes('word')) {
      const buffer = fs.readFileSync(req.file.path);
      parsedData = await resumeParser.parseDOCX(buffer);
    }

    const resume = new Resume({
      user: req.user._id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      parsedData
    });

    await resume.save();
    res.status(201).json(resume);
  } catch (error) {
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
};

exports.getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id });
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.analyzeResume = async (req, res) => {
  try {
    const { resumeId, jobId } = req.body;
    
    const resume = await Resume.findById(resumeId);
    const Job = require('../models/Job');
    const job = await Job.findById(jobId);

    if (!resume || !job) {
      return res.status(404).json({ message: 'Resume or job not found' });
    }

    const resumeText = JSON.stringify(resume.parsedData);
    const analysis = atsScorer.calculateScore(resumeText, job.description, job.requirements);
    const suggestions = atsScorer.generateSuggestions(analysis.missingKeywords, analysis.score);

    // Save analysis results
    resume.analysisResults.push({
      jobId,
      score: analysis.score,
      missingKeywords: analysis.missingKeywords,
      suggestions,
      analyzedAt: new Date()
    });

    await resume.save();

    res.json({
      score: analysis.score,
      matchingKeywords: analysis.matchingKeywords,
      missingKeywords: analysis.missingKeywords,
      suggestions,
      resume: resume.parsedData
    });
  } catch (error) {
    res.status(500).json({ message: 'Analysis failed', error: error.message });
  }
};