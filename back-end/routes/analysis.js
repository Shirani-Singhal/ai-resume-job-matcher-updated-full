const express = require('express');
const { getJobRecommendations, generateATSReport, compareResumes } = require('../controllers/analysisController');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/recommendations/:resumeId', auth, getJobRecommendations);
router.get('/report/:resumeId/:jobId', auth, generateATSReport);
router.post('/compare', auth, compareResumes);

module.exports = router;