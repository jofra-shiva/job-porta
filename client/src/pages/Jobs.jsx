import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, MapPin, Briefcase, Filter, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    keyword: '',
    location: '',
    jobType: ''
  });

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get('http://localhost:5000/api/jobs', { params: filters });
      setJobs(data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, [filters.jobType]); // Re-fetch on job type change, others on search click

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-slate-900">Explore Careers</h1>
          <p className="text-slate-500 font-medium">{jobs.length} jobs available for you</p>
        </div>
        
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="w-full md:w-auto flex flex-col sm:flex-row gap-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Job title or keyword"
              className="w-full pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/10"
              value={filters.keyword}
              onChange={(e) => setFilters({...filters, keyword: e.target.value})}
            />
          </div>
          <div className="relative flex-1 min-w-[200px]">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Location"
              className="w-full pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/10"
              value={filters.location}
              onChange={(e) => setFilters({...filters, location: e.target.value})}
            />
          </div>
          <button type="submit" className="btn btn-primary">Find Jobs</button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white rounded-2xl p-6 border border-slate-100">
            <div className="flex items-center space-x-2 mb-6">
              <Filter size={20} className="text-primary-600" />
              <h3 className="font-bold text-slate-900">Filters</h3>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">Job Type</label>
                <div className="space-y-3">
                  {['Full-time', 'Part-time', 'Remote', 'Contract'].map((type) => (
                    <label key={type} className="flex items-center space-x-3 cursor-pointer group">
                      <input 
                        type="radio" 
                        name="jobType" 
                        className="w-5 h-5 text-primary-600 border-slate-200 focus:ring-primary-500" 
                        onChange={() => setFilters({...filters, jobType: type})}
                        checked={filters.jobType === type}
                      />
                      <span className="text-slate-600 group-hover:text-primary-600 transition-colors">{type}</span>
                    </label>
                  ))}
                  <button 
                    onClick={() => setFilters({...filters, jobType: ''})}
                    className="text-xs text-primary-600 font-bold hover:underline"
                  >
                    Clear Filter
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Job Listings */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="grid gap-6">
              {[1,2,3].map(i => <div key={i} className="h-40 bg-slate-100 animate-pulse rounded-2xl"></div>)}
            </div>
          ) : (
            <div className="grid gap-6">
              <AnimatePresence>
                {jobs.map((job) => (
                  <motion.div
                    key={job._id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="card group hover:border-primary-200 hover:bg-primary-50/10"
                  >
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                      <div className="flex gap-5">
                        <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-primary-600 group-hover:bg-primary-50 transition-all">
                          <Briefcase size={28} />
                        </div>
                        <div className="space-y-1">
                          <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                            {job.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 font-medium">
                            <span className="flex items-center gap-1.5">
                              <Building2 size={16} /> {job.company}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <MapPin size={16} /> {job.location}
                            </span>
                            <span className="px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
                              {job.jobType}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="text-left md:text-right">
                          <p className="text-lg font-bold text-slate-900">{job.salary || 'Competitive'}</p>
                          <p className="text-xs text-slate-400 font-medium">Posted {new Date(job.createdAt).toLocaleDateString()}</p>
                        </div>
                        <Link 
                          to={`/job/${job._id}`} 
                          className="btn btn-outline p-2.5 rounded-full hover:bg-primary-600 hover:text-white border-slate-200"
                        >
                          <ChevronRight size={20} />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {jobs.length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                    <Search size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">No jobs found</h3>
                  <p className="text-slate-500 mt-2">Try adjusting your filters or search keywords.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Building2 = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>
  </svg>
);

export default Jobs;
