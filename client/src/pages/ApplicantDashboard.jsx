import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Briefcase, MapPin, Clock, CheckCircle2, XCircle, Search, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ApplicantDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyApplications = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/applications/my', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setApplications(data);
      } catch (error) {
        console.error('Error fetching applications:', error);
      }
      setLoading(false);
    };
    fetchMyApplications();
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'applied': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'reviewing': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'interviewing': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'accepted': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'rejected': return 'bg-red-50 text-red-600 border-red-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="space-y-2 mb-12">
        <h1 className="text-4xl font-extrabold text-slate-900">My Applications</h1>
        <p className="text-slate-500 font-medium">Track the status of your job applications</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary-600" size={40} /></div>
      ) : (
        <div className="grid gap-6">
          {applications.map((app) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={app._id} 
              className="card group hover:border-primary-100 transition-all"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex gap-6">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-primary-600 group-hover:bg-primary-50 transition-all">
                    <Briefcase size={32} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-slate-900">{app.job.title}</h3>
                    <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
                      <span className="flex items-center gap-1.5"><Briefcase size={16} /> {app.job.company}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={16} /> {app.job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 font-bold uppercase tracking-wider pt-2">
                      <Clock size={14} /> Applied on {new Date(app.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-3 w-full md:w-auto">
                  <span className={`px-4 py-2 rounded-full text-sm font-bold border ${getStatusStyle(app.status)}`}>
                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                  </span>
                  <a 
                    href={`http://localhost:5000/${app.resume}`} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary-600 font-bold text-sm hover:underline"
                  >
                    View Submitted Resume
                  </a>
                </div>
              </div>
            </motion.div>
          ))}

          {applications.length === 0 && (
            <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-200">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                <Search size={40} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">No applications yet</h3>
              <p className="text-slate-500 mt-2 max-w-md mx-auto">
                You haven't applied to any jobs. Start exploring opportunities that match your skills!
              </p>
              <div className="mt-8">
                <a href="/jobs" className="btn btn-primary px-8">Find Jobs</a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ApplicantDashboard;
