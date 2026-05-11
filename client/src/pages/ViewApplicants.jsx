import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, User, Mail, FileText, CheckCircle, XCircle, Clock, Search, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ViewApplicants = () => {
  const { jobId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appRes, jobRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/applications/job/${jobId}`, {
            headers: { Authorization: `Bearer ${user.token}` }
          }),
          axios.get(`http://localhost:5000/api/jobs/${jobId}`)
        ]);
        setApplications(appRes.data);
        setJob(jobRes.data);
      } catch (error) {
        console.error('Error fetching applicants:', error);
      }
      setLoading(false);
    };
    fetchData();
  }, [jobId, user.token]);

  const handleStatusUpdate = async (appId, newStatus) => {
    setUpdating(appId);
    try {
      await axios.put(`http://localhost:5000/api/applications/${appId}/status`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      setApplications(prev => prev.map(app => 
        app._id === appId ? { ...app, status: newStatus } : app
      ));
    } catch (error) {
      alert('Failed to update status');
    }
    setUpdating(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'applied': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'reviewing': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'interviewing': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'accepted': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'rejected': return 'bg-red-50 text-red-600 border-red-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <Loader2 className="animate-spin text-primary-600" size={48} />
      <p className="text-slate-500 font-medium">Loading applicants...</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={() => navigate('/recruiter-dashboard')}
        className="flex items-center gap-2 text-slate-500 hover:text-primary-600 font-medium mb-8 transition-colors"
      >
        <ArrowLeft size={20} /> Back to Dashboard
      </button>

      <div className="space-y-2 mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900">
          Applicants for <span className="text-primary-600">{job?.title}</span>
        </h1>
        <p className="text-slate-500 font-medium">Manage and review candidates who applied for this position</p>
      </div>

      <div className="grid gap-6">
        {applications.map((app) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={app._id} 
            className="card group overflow-hidden border-l-4 border-l-transparent hover:border-l-primary-600 transition-all"
          >
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
              <div className="flex gap-6 flex-1">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
                  <User size={32} />
                </div>
                <div className="space-y-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{app.applicant.name}</h3>
                    <div className="flex items-center gap-4 text-sm font-medium text-slate-500 mt-1">
                      <span className="flex items-center gap-1.5"><Mail size={16} /> {app.applicant.email}</span>
                      <span className="flex items-center gap-1.5"><Clock size={16} /> Applied {new Date(app.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {app.applicant.profile?.skills?.map((skill, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-50 text-slate-600 text-xs font-bold rounded-md border border-slate-100">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
                <a 
                  href={`http://localhost:5000/${app.resume}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-outline flex items-center justify-center gap-2 py-2 px-4"
                >
                  <FileText size={18} /> View Resume
                </a>

                <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-100">
                  <select 
                    value={app.status}
                    disabled={updating === app._id}
                    onChange={(e) => handleStatusUpdate(app._id, e.target.value)}
                    className={`bg-transparent text-sm font-bold px-3 py-1.5 rounded-lg border-none focus:ring-0 cursor-pointer ${getStatusColor(app.status)}`}
                  >
                    <option value="applied">Applied</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="interviewing">Interviewing</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                  {updating === app._id && <Loader2 size={16} className="animate-spin text-primary-600 mr-2" />}
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {applications.length === 0 && (
          <div className="text-center py-24 bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
              <Search size={40} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">No applicants yet</h3>
            <p className="text-slate-500 mt-2 max-w-md mx-auto">
              This job hasn't received any applications yet. Make sure your job description is clear and attractive!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewApplicants;
