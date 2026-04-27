const express = require('express');
const router = express.Router();
const { applyToJob, getJobApplications, getApplicantApplications, updateApplicationStatus, uploadResume } = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/auth');

router.post('/apply', protect, authorize('applicant'), uploadResume, applyToJob);
router.get('/my', protect, authorize('applicant'), getApplicantApplications);
router.get('/job/:jobId', protect, authorize('recruiter'), getJobApplications);
router.put('/:id/status', protect, authorize('recruiter'), updateApplicationStatus);

module.exports = router;
