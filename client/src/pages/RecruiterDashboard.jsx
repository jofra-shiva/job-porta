import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Users, Briefcase, Trash2, Edit3, X, Loader2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const RecruiterDashboard = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState({
    title: '', company: '', location: '', jobType: 'Full-time', salary: '', description: '', requirements: ''
  });

  const fetchMyJobs = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/jobs/recruiter/all', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setJobs(data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingJob) {
        await axios.put(`http://localhost:5000/api/jobs/${editingJob._id}`, formData, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
      } else {
        await axios.post('http://localhost:5000/api/jobs', formData, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
      }
      setShowModal(false);
      setEditingJob(null);
      setFormData({ title: '', company: '', location: '', jobType: 'Full-time', salary: '', description: '', requirements: '' });
      fetchMyJobs();
    } catch (error) {
      alert('Error saving job');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await axios.delete(`http://localhost:5000/api/jobs/${id}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        fetchMyJobs();
      } catch (error) {
        alert('Error deleting job');
      }
    }
  };

  const openEdit = (job) => {
    setEditingJob(job);
    setFormData({
      title: job.title,
      company: job.company,
      location: job.location,
      jobType: job.jobType,
      salary: job.salary,
      description: job.description,
      requirements: job.requirements
    });
    setShowModal(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div className="space-y-1">
          <h1 className="text-4xl font-extrabold text-slate-900">Recruiter Dashboard</h1>
          <p className="text-slate-500 font-medium">Manage your job vacancies and track applicants</p>
        </div>
        <button 
          onClick={() => { setEditingJob(null); setShowModal(true); }} 
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus size={20} /> Post New Vacancy
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary-600" size={40} /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map((job) => (
            <motion.div layout key={job._id} className="card flex flex-col group">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center">
                  <Briefcase size={24} />
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(job)} className="p-2 text-slate-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all">
                    <Edit3 size={18} />
                  </button>
                  <button onClick={() => handleDelete(job._id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                  <p className="text-slate-500 font-medium text-sm">{job.location} • {job.jobType}</p>
                </div>
                
                <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
                  <Link 
                    to={`/applicants/${job._id}`}
                    className="flex items-center gap-2 text-primary-600 font-bold hover:text-primary-700 transition-colors cursor-pointer group/link"
                  >
                    <Users size={18} className="group-hover/link:scale-110 transition-transform" />
                    <span>{job.applicationsCount} Applicants</span>
                  </Link>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active</span>
                </div>
              </div>
            </motion.div>
          ))}
          
          {jobs.length === 0 && (
            <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200">
              <p className="text-slate-400 font-medium">You haven't posted any jobs yet.</p>
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[2rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h2 className="text-2xl font-bold text-slate-900">{editingJob ? 'Edit Vacancy' : 'Post New Vacancy'}</h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-slate-200 rounded-full transition-colors"><X size={20} /></button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Job Title</label>
                    <input required className="input-field" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Company Name</label>
                    <input required className="input-field" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Location</label>
                    <input required className="input-field" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Job Type</label>
                    <select className="input-field" value={formData.jobType} onChange={e => setFormData({...formData, jobType: e.target.value})}>
                      <option>Full-time</option>
                      <option>Part-time</option>
                      <option>Remote</option>
                      <option>Contract</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Salary Range (e.g. $80k - $120k)</label>
                  <input className="input-field" value={formData.salary} onChange={e => setFormData({...formData, salary: e.target.value})} />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Job Description</label>
                  <textarea required rows="4" className="input-field" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Requirements</label>
                  <textarea required rows="4" className="input-field" value={formData.requirements} onChange={e => setFormData({...formData, requirements: e.target.value})} />
                </div>

                <div className="pt-4">
                  <button type="submit" className="btn btn-primary w-full py-4 text-lg font-bold">
                    {editingJob ? 'Save Changes' : 'Post Vacancy'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RecruiterDashboard;
