const express = require('express');
const router = express.Router();
const { createJob, getJobs, getJobById, getRecruiterJobs, updateJob, deleteJob } = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getJobs);
router.get('/:id', getJobById);
router.post('/', protect, authorize('recruiter'), createJob);
router.get('/recruiter/all', protect, authorize('recruiter'), getRecruiterJobs);
router.put('/:id', protect, authorize('recruiter'), updateJob);
router.delete('/:id', protect, authorize('recruiter'), deleteJob);

module.exports = router;
