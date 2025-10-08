const Resume = require('../models/Resume');
const Job = require('../models/Job');
const aiMatcher = require('../services/aiMatcher');
const atsScorer = require('../services/atsScorer');
const PDFDocument = require('pdfkit');

exports.getJobRecommendations = async (req, res) => {
  try {
    const { resumeId } = req.params;
    
    const resume = await Resume.findById(resumeId);
    const jobs = await Job.find();

    if (!resume) {
      return res.status(404).json({ message: 'Resume not found' });
    }

    const recommendations = await aiMatcher.generateJobRecommendations(resume.parsedData, jobs);
    
    res.json(recommendations);
  } catch (error) {
    console.error('Recommendation error:', error);
    res.status(500).json({ message: 'Recommendation failed', error: error.message });
  }
};

exports.generateATSReport = async (req, res) => {
  try {
    const { resumeId, jobId } = req.params;
    
    const resume = await Resume.findById(resumeId);
    const job = await Job.findById(jobId);

    if (!resume || !job) {
      return res.status(404).json({ message: 'Resume or job not found' });
    }

    // Find the analysis result
    const analysis = resume.analysisResults.find(a => 
      a.jobId && a.jobId.toString() === jobId
    );

    if (!analysis) {
      return res.status(404).json({ message: 'Analysis not found for this job' });
    }

    // Create PDF document
    const doc = new PDFDocument();
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=ats-report-${resumeId}.pdf`);
    
    doc.pipe(res);

    // Add content to PDF
    doc.fontSize(20).text('ATS Analysis Report', { align: 'center' });
    doc.moveDown();
    
    doc.fontSize(16).text(`Candidate: ${resume.parsedData.name || 'Not specified'}`);
    doc.text(`Job: ${job.title} at ${job.company}`);
    doc.moveDown();

    doc.fontSize(14).text(`ATS Score: ${analysis.score}/100`);
    doc.moveDown();
    
    if (analysis.missingKeywords && analysis.missingKeywords.length > 0) {
      doc.text('Missing Keywords:');
      analysis.missingKeywords.forEach(keyword => {
        doc.text(`- ${keyword}`);
      });
      doc.moveDown();
    }
    
    if (analysis.suggestions && analysis.suggestions.length > 0) {
      doc.text('Suggestions for Improvement:');
      analysis.suggestions.forEach(suggestion => {
        doc.text(`- ${suggestion}`);
      });
    }

    doc.end();
  } catch (error) {
    console.error('Report generation error:', error);
    res.status(500).json({ message: 'Report generation failed', error: error.message });
  }
};

exports.compareResumes = async (req, res) => {
  try {
    const { jobId, resumeIds } = req.body;
    
    if (!jobId || !resumeIds || !Array.isArray(resumeIds)) {
      return res.status(400).json({ message: 'Invalid request data' });
    }

    const job = await Job.findById(jobId);
    const resumes = await Resume.find({ _id: { $in: resumeIds } });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const comparison = await Promise.all(
      resumes.map(async (resume) => {
        try {
          const resumeText = JSON.stringify(resume.parsedData);
          const analysis = atsScorer.calculateScore(resumeText, job.description, job.requirements);
          
          return {
            resumeId: resume._id,
            candidateName: resume.parsedData.name || 'Unknown',
            score: analysis.score,
            matchingKeywords: analysis.matchingKeywords.length,
            missingKeywords: analysis.missingKeywords
          };
        } catch (error) {
          console.error(`Error analyzing resume ${resume._id}:`, error);
          return {
            resumeId: resume._id,
            candidateName: resume.parsedData.name || 'Unknown',
            score: 0,
            matchingKeywords: 0,
            missingKeywords: ['Analysis failed']
          };
        }
      })
    );

    const sortedComparison = comparison.sort((a, b) => b.score - a.score);
    res.json(sortedComparison);
  } catch (error) {
    console.error('Comparison error:', error);
    res.status(500).json({ message: 'Comparison failed', error: error.message });
  }
};