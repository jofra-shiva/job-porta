const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resume: { type: String, required: true }, // Path to uploaded resume
  coverLetter: { type: String },
  status: { type: String, enum: ['applied', 'reviewing', 'interviewing', 'accepted', 'rejected'], default: 'applied' }
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);
