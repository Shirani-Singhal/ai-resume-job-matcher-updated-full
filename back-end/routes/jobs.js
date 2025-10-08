const express = require('express');
const { createJob, getJobs, getJob, applyToJob } = require('../controllers/jobController');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, createJob);
router.get('/', getJobs);
router.get('/:id', getJob);
router.post('/:id/apply', auth, applyToJob);

module.exports = router;