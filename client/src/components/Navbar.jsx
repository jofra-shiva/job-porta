import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, LogOut, User, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-primary-600 p-2 rounded-lg text-white">
              <Briefcase size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Job<span className="text-primary-600">Hub</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/jobs" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Find Jobs</Link>
            {user ? (
              <div className="flex items-center space-x-4">
                {user.role === 'recruiter' ? (
                  <Link to="/recruiter-dashboard" className="btn btn-outline py-2">Dashboard</Link>
                ) : (
                  <Link to="/applicant-dashboard" className="btn btn-outline py-2">My Applications</Link>
                )}
                <Link to="/profile" className="flex items-center space-x-2 pl-4 border-l border-slate-200 group">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all">
                    <User size={18} />
                  </div>
                  <span className="text-sm font-semibold text-slate-700 group-hover:text-primary-600 transition-colors">{user.name}</span>
                </Link>
                <button onClick={handleLogout} className="text-slate-400 hover:text-red-500 transition-colors">
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-slate-600 font-medium hover:text-primary-600">Sign In</Link>
                <Link to="/register" className="btn btn-primary">Post a Job</Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 p-4 space-y-4 shadow-xl">
          <Link to="/jobs" className="block text-slate-600 font-medium">Find Jobs</Link>
          {user ? (
            <>
              {user.role === 'recruiter' ? (
                <Link to="/recruiter-dashboard" className="block text-slate-600 font-medium">Dashboard</Link>
              ) : (
                <Link to="/applicant-dashboard" className="block text-slate-600 font-medium">My Applications</Link>
              )}
              <button onClick={handleLogout} className="block w-full text-left text-red-500 font-medium">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="block text-slate-600 font-medium">Sign In</Link>
              <Link to="/register" className="block btn btn-primary text-center">Post a Job</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
