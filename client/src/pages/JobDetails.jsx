import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { MapPin, Building2, Briefcase, DollarSign, Calendar, ArrowLeft, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [resume, setResume] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/jobs/${id}`);
        setJob(data);
      } catch (error) {
        console.error('Error fetching job:', error);
      }
      setLoading(false);
    };
    fetchJob();
  }, [id]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    if (!resume) return setError('Please select a resume file');

    setApplying(true);
    setError('');
    const formData = new FormData();
    formData.append('jobId', id);
    formData.append('resume', resume);

    try {
      await axios.post('http://localhost:5000/api/applications/apply', formData, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${user.token}`
        }
      });
      setApplied(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to apply. Try again.');
    }
    setApplying(false);
  };

  if (loading) return <div className="max-w-7xl mx-auto p-12 text-center">Loading job details...</div>;
  if (!job) return <div className="max-w-7xl mx-auto p-12 text-center text-red-500">Job not found</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-500 hover:text-primary-600 font-medium mb-8 transition-colors"
      >
        <ArrowLeft size={20} /> Back to Listings
      </button>

      <div className="space-y-8">
        {/* Header Card */}
        <div className="card p-8 md:p-12 relative overflow-hidden border-t-4 border-t-primary-600">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-primary-50 text-primary-600 rounded-lg text-sm font-bold tracking-wide">
                  {job.jobType.toUpperCase()}
                </span>
                <span className="text-slate-400 font-medium text-sm">
                  Posted {new Date(job.createdAt).toLocaleDateString()}
                </span>
              </div>
              <h1 className="text-4xl font-extrabold text-slate-900 leading-tight">{job.title}</h1>
              <div className="flex flex-wrap items-center gap-6 text-slate-600 font-medium">
                <div className="flex items-center gap-2">
                  <Building2 size={20} className="text-slate-400" />
                  {job.company}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={20} className="text-slate-400" />
                  {job.location}
                </div>
                <div className="flex items-center gap-2 text-slate-900">
                  <DollarSign size={20} className="text-emerald-500" />
                  {job.salary || 'Competitive'}
                </div>
              </div>
            </div>
            
            {!applied && user?.role !== 'recruiter' && (
              <a href="#apply-form" className="btn btn-primary px-10 py-4 text-lg font-bold w-full md:w-auto text-center">
                Apply Now
              </a>
            )}
            
            {applied && (
              <div className="flex items-center gap-2 text-emerald-600 font-bold bg-emerald-50 px-6 py-4 rounded-2xl border border-emerald-100">
                <CheckCircle2 size={24} /> Application Submitted
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-12">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">Description</h2>
              <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">
                {job.description}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900">Requirements</h2>
              <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">
                {job.requirements}
              </p>
            </section>
          </div>

          <div className="space-y-8">
            <div className="card p-6 bg-slate-50 border-none">
              <h3 className="font-bold text-slate-900 mb-4">Job Summary</h3>
              <div className="space-y-4">
                {[
                  { label: 'Role', value: job.title, icon: Briefcase },
                  { label: 'Location', value: job.location, icon: MapPin },
                  { label: 'Salary', value: job.salary || 'Negotiable', icon: DollarSign },
                  { label: 'Type', value: job.jobType, icon: Calendar },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <item.icon size={18} className="text-slate-400 mt-1" />
                    <div>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{item.label}</p>
                      <p className="text-sm font-semibold text-slate-700">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Apply Form */}
        {!applied && user?.role !== 'recruiter' && (
          <section id="apply-form" className="card p-8 md:p-12 mt-12 bg-white">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Ready to apply?</h2>
            <form onSubmit={handleApply} className="max-w-xl mx-auto space-y-6">
              {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-3 font-medium text-sm">
                  <AlertCircle size={20} /> {error}
                </div>
              )}
              
              <div className="space-y-4">
                <label className="block text-sm font-bold text-slate-700">Upload Resume (PDF or Doc)</label>
                <div className="relative group">
                  <input 
                    type="file" 
                    required 
                    accept=".pdf,.doc,.docx"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    onChange={(e) => setResume(e.target.files[0])}
                  />
                  <div className="border-2 border-dashed border-slate-200 group-hover:border-primary-500 rounded-2xl p-10 text-center transition-all bg-slate-50 group-hover:bg-primary-50/30">
                    <Upload className="mx-auto text-slate-300 group-hover:text-primary-500 mb-4 transition-colors" size={40} />
                    <p className="text-slate-500 group-hover:text-primary-700 font-medium">
                      {resume ? resume.name : 'Click or drag and drop to upload'}
                    </p>
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={applying}
                className="btn btn-primary w-full py-4 text-xl font-bold"
              >
                {applying ? 'Sending Application...' : 'Submit Application'}
              </button>
              <p className="text-center text-sm text-slate-400">
                By applying, you agree to our terms of service and privacy policy.
              </p>
            </form>
          </section>
        )}
      </div>
    </div>
  );
};

export default JobDetails;
