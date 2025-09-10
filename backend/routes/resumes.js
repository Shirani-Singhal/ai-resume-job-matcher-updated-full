const express = require('express');
const {
  uploadResume,
  getMyResume,
  downloadResume,
  deleteResume
} = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.route('/')
  .post(protect, upload, uploadResume)
  .get(protect, getMyResume)
  .delete(protect, deleteResume);

router.get('/:id/download', downloadResume);

module.exports = router;