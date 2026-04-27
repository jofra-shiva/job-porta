const Application = require('../models/Application');
const Job = require('../models/Job');
const multer = require('multer');
const path = require('path');

// Multer Config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

exports.uploadResume = upload.single('resume');

exports.applyToJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    if (!req.file) return res.status(400).json({ message: 'Please upload a resume' });

    const alreadyApplied = await Application.findOne({ job: jobId, applicant: req.user._id });
    if (alreadyApplied) return res.status(400).json({ message: 'Already applied for this job' });

    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      resume: req.file.path,
      coverLetter
    });

    await Job.findByIdAndUpdate(jobId, { $inc: { applicationsCount: 1 } });
    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getJobApplications = async (req, res) => {
  try {
    const applications = await Application.find({ job: req.params.jobId }).populate('applicant', 'name email profile').sort('-createdAt');
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getApplicantApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id }).populate('job', 'title company companyName location').sort('-createdAt');
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
