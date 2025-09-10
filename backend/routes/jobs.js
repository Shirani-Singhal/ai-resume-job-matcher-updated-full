const express = require('express');
const {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  applyToJob,
  getMyJobs,
  updateApplicationStatus
} = require('../controllers/jobController');
const { protect, employer } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getJobs)
  .post(protect, employer, createJob);

router.route('/my-jobs')
  .get(protect, employer, getMyJobs);

router.route('/:id')
  .get(getJobById)
  .put(protect, employer, updateJob)
  .delete(protect, employer, deleteJob);

router.post('/:id/apply', protect, applyToJob);
router.put('/application/status', protect, employer, updateApplicationStatus);

module.exports = router;