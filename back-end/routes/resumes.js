const express = require('express');
const { uploadResume, getResumes, analyzeResume } = require('../controllers/resumeController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const router = express.Router();

router.post('/upload', auth, upload.single('resume'), uploadResume);
router.get('/', auth, getResumes);
router.post('/analyze', auth, analyzeResume);

module.exports = router;