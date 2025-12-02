import React, { useState } from 'react';
import { JobPosting, CompanyTag } from '../types';
import { analyzeJob } from '../services/geminiService';

interface JobCardProps {
  job: JobPosting;
}

const TagBadge: React.FC<{ tag: CompanyTag }> = ({ tag }) => {
  const colors = {
    [CompanyTag.MNC]: 'bg-blue-100 text-blue-800 border-blue-200',
    [CompanyTag.Unicorn]: 'bg-purple-100 text-purple-800 border-purple-200',
    [CompanyTag.Startup]: 'bg-green-100 text-green-800 border-green-200',
    [CompanyTag.LocalGiant]: 'bg-orange-100 text-orange-800 border-orange-200',
    [CompanyTag.Govt]: 'bg-gray-100 text-gray-800 border-gray-200',
  };

  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded border ${colors[tag]}`}>
      {tag}
    </span>
  );
};

export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetInsight = async () => {
    if (insight) {
      setInsight(null); // Toggle off
      return;
    }
    setLoading(true);
    const result = await analyzeJob(job);
    setInsight(result);
    setLoading(false);
  };

  // Format Time
  const timeAgo = (dateStr: string) => {
    const diff = (new Date().getTime() - new Date(dateStr).getTime()) / 1000;
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  return (
    <div className="bg-white border-l-4 border-l-emerald-500 rounded-r-lg shadow-sm hover:shadow-md transition-shadow p-4 mb-3 animate-fade-in-down">
      <div className="flex justify-between items-start">
        <div className="flex gap-3">
          <img src={job.company.logo_url} alt={job.company.name} className="w-12 h-12 rounded bg-gray-50 object-cover" />
          <div>
            <h3 className="font-bold text-gray-900 leading-tight">{job.title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-semibold text-gray-700">{job.company.name}</span>
              {job.company.tags.map(tag => <TagBadge key={tag} tag={tag} />)}
            </div>
            <div className="text-xs text-gray-500 mt-2 flex flex-wrap gap-x-4">
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                {job.location.area}, {job.location.city} ({job.location.type})
              </span>
              <span className="flex items-center gap-1 font-mono text-emerald-700">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                {job.salary.min.toLocaleString()} - {job.salary.max.toLocaleString()} {job.salary.currency}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right flex flex-col items-end gap-2">
           <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full animate-pulse">
             {timeAgo(job.dates.posted)}
           </span>
           <div className="flex -space-x-2 overflow-hidden">
             {job.sources.map((src, i) => (
                <div key={i} title={src.provider} className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-600 uppercase">
                  {src.provider[0]}
                </div>
             ))}
           </div>
        </div>
      </div>

      <div className="mt-4 flex gap-3 border-t pt-3">
         <button className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-2 px-4 rounded transition-colors">
           Apply via {job.sources[0].provider}
         </button>
         <button 
            onClick={handleGetInsight}
            disabled={loading}
            className="flex-1 border border-indigo-200 text-indigo-700 hover:bg-indigo-50 text-sm font-semibold py-2 px-4 rounded transition-colors flex justify-center items-center gap-2">
            {loading ? (
                <svg className="animate-spin h-4 w-4 text-indigo-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            ) : (
                <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                {insight ? 'Hide Intelligence' : 'Get AI Intelligence'}
                </>
            )}
         </button>
      </div>

      {insight && (
        <div className="mt-3 bg-indigo-50 p-3 rounded text-sm text-gray-800 border border-indigo-100">
           <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-500">Gemini 2.5 Analysis</span>
           </div>
           <ul className="list-disc list-inside space-y-1 ml-1" dangerouslySetInnerHTML={{ __html: insight }} />
        </div>
      )}
    </div>
  );
};
