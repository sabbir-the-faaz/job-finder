import React, { useState, useEffect, useMemo } from 'react';
import { JobPosting, JobType, CompanyTag } from './types';
import { getInitialJobs, generateMockJob } from './services/mockDataService';
import { JobCard } from './components/JobCard';
import { StatsPanel } from './components/StatsPanel';

const App: React.FC = () => {
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeType, setActiveType] = useState<JobType | 'All'>('All');
  const [isLive, setIsLive] = useState(true);

  // Initialize Data
  useEffect(() => {
    setJobs(getInitialJobs(10));
  }, []);

  // Simulate WebSocket Real-time Updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const newJob = generateMockJob();
      setJobs(prev => {
        const updated = [newJob, ...prev];
        return updated.slice(0, 100); // Keep buffer size manageable
      });
    }, 4000); // New job every 4 seconds

    return () => clearInterval(interval);
  }, [isLive]);

  // Filtering Logic
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            job.company.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = activeType === 'All' || job.location.type === activeType;
      return matchesSearch && matchesType;
    });
  }, [jobs, searchTerm, activeType]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="bg-emerald-600 p-1.5 rounded text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
             </div>
             <h1 className="text-xl font-bold tracking-tight text-gray-900">JobFlow <span className="text-emerald-600">BD</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold transition-colors ${isLive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
               <span className={`block w-2 h-2 rounded-full ${isLive ? 'bg-green-600 animate-pulse' : 'bg-gray-400'}`}></span>
               {isLive ? 'LIVE FEED' : 'PAUSED'}
            </div>
            <button 
              onClick={() => setIsLive(!isLive)}
              className="text-sm text-gray-500 hover:text-gray-900 underline">
              {isLive ? 'Pause Updates' : 'Resume'}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Sidebar: Filters */}
          <div className="lg:col-span-3 space-y-6">
             <div className="bg-white p-4 rounded-lg shadow-sm sticky top-24">
               <h3 className="font-bold text-gray-900 mb-4">Filters</h3>
               
               <div className="mb-4">
                 <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Search</label>
                 <input 
                   type="text" 
                   placeholder="e.g. Python, Pathao..."
                   className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                 />
               </div>

               <div className="mb-6">
                 <label className="block text-xs font-semibold text-gray-500 uppercase mb-2">Job Type</label>
                 <div className="space-y-2">
                    {['All', JobType.Remote, JobType.Hybrid, JobType.OnSite].map(type => (
                      <label key={type} className="flex items-center cursor-pointer">
                        <input 
                          type="radio" 
                          name="jobType" 
                          className="text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                          checked={activeType === type}
                          onChange={() => setActiveType(type as JobType | 'All')}
                        />
                        <span className="ml-2 text-sm text-gray-700">{type}</span>
                      </label>
                    ))}
                 </div>
               </div>
               
               <div className="pt-4 border-t">
                  <p className="text-xs text-gray-400">
                    Pro Tip: Use Boolean operators in search (e.g. "React AND Remote") in the next version.
                  </p>
               </div>
             </div>
          </div>

          {/* Center: Feed */}
          <div className="lg:col-span-6">
             <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-gray-800">Latest Circulars</h2>
                <span className="text-xs text-gray-500">Auto-refreshing...</span>
             </div>
             
             <div className="space-y-0">
               {filteredJobs.length === 0 ? (
                 <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
                   <p className="text-gray-500">No jobs found matching your criteria.</p>
                 </div>
               ) : (
                 filteredJobs.map(job => (
                   <JobCard key={job.id} job={job} />
                 ))
               )}
             </div>
          </div>

          {/* Right Sidebar: Stats */}
          <div className="lg:col-span-3">
            <div className="sticky top-24">
              <StatsPanel jobs={jobs} />
              
              <div className="mt-6 bg-yellow-50 border border-yellow-100 p-4 rounded-lg">
                 <h4 className="font-bold text-yellow-800 text-sm mb-1">Disclaimer</h4>
                 <p className="text-xs text-yellow-700 leading-relaxed">
                   This is a demo of the JobFlow engine. Jobs shown are simulated based on real market patterns for Bangladesh.
                 </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;
