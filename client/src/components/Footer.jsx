import React from 'react';
import { Briefcase, Twitter, Github, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-primary-600 p-2 rounded-lg text-white">
                <Briefcase size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Job<span className="text-primary-600">Hub</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Empowering talented individuals to find their dream careers and helping companies build exceptional teams.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-slate-900 mb-6">For Candidates</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-primary-600 transition-colors">Browse Jobs</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Job Alerts</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Candidate Dashboard</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">For Recruiters</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-primary-600 transition-colors">Post a Job</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Browse Applicants</a></li>
              <li><a href="#" className="hover:text-primary-600 transition-colors">Recruiter Dashboard</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary-50 hover:text-primary-600 transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary-50 hover:text-primary-600 transition-all">
                <Github size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-primary-50 hover:text-primary-600 transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400">
          <p>© 2026 JobHub Inc. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
