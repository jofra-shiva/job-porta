import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Briefcase, Users, Building2, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
            >
              Find the perfect <span className="gradient-text">career</span> for your future.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-500 max-w-2xl mx-auto"
            >
              Search thousands of job openings from top companies and startups. 
              Take the next step in your professional journey today.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link to="/jobs" className="btn btn-primary px-8 py-4 text-lg">
                Explore All Jobs
              </Link>
              <Link to="/register" className="btn btn-outline px-8 py-4 text-lg bg-white">
                Post a Vacancy
              </Link>
            </motion.div>
          </div>
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-full h-full opacity-30 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-200 rounded-full blur-[120px]"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: Briefcase, label: 'Active Jobs', value: '12,000+' },
            { icon: Building2, label: 'Companies', value: '450+' },
            { icon: Users, label: 'Candidates', value: '80,000+' },
            { icon: Star, label: 'Success Rate', value: '98%' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center space-y-2"
            >
              <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon size={24} />
              </div>
              <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-slate-500 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-slate-900">Popular Categories</h2>
            <p className="text-slate-500 font-medium">Explore roles that fit your expertise</p>
          </div>
          <Link to="/jobs" className="text-primary-600 font-semibold hover:underline">View all categories</Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {['Software Dev', 'Marketing', 'Design', 'Finance', 'Data Science', 'Customer Service', 'Management', 'Operations'].map((cat, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="card group cursor-pointer"
            >
              <h3 className="font-bold text-lg text-slate-800 group-hover:text-primary-600 transition-colors">{cat}</h3>
              <p className="text-sm text-slate-400 mt-1">200+ Open positions</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[2.5rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white max-w-2xl mx-auto leading-tight">
              Ready to take the next step in your career?
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              Join thousands of professionals who have found their dream jobs through JobHub.
            </p>
            <div className="pt-6">
              <Link to="/register" className="btn bg-white text-slate-900 hover:bg-slate-100 px-10 py-4 text-lg font-bold">
                Get Started Now
              </Link>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
        </div>
      </section>
    </div>
  );
};

export default Home;
