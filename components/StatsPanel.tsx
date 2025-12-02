import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { JobPosting, CompanyTag } from '../types';

interface StatsPanelProps {
  jobs: JobPosting[];
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ jobs }) => {
  // Calculate distribution of Job Types
  const typeData = [
    { name: 'Remote', count: jobs.filter(j => j.location.type === 'Remote').length },
    { name: 'On-site', count: jobs.filter(j => j.location.type === 'On-site').length },
    { name: 'Hybrid', count: jobs.filter(j => j.location.type === 'Hybrid').length },
  ];

  // Calculate MNC vs Startup
  const mncCount = jobs.filter(j => j.company.tags.includes(CompanyTag.MNC)).length;
  const startupCount = jobs.filter(j => j.company.tags.includes(CompanyTag.Startup)).length;

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-lg shadow-sm">
        <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">Market Pulse (Last Hour)</h4>
        
        <div className="grid grid-cols-2 gap-2 mb-6">
            <div className="bg-emerald-50 p-3 rounded text-center">
                <span className="block text-2xl font-bold text-emerald-600">{jobs.length}</span>
                <span className="text-xs text-emerald-800">Active Jobs</span>
            </div>
            <div className="bg-blue-50 p-3 rounded text-center">
                <span className="block text-2xl font-bold text-blue-600">{mncCount}</span>
                <span className="text-xs text-blue-800">MNC Openings</span>
            </div>
        </div>

        <h5 className="text-xs font-semibold text-gray-500 mb-2">Work Mode Distribution</h5>
        <div className="h-32 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={typeData}>
              <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip cursor={{fill: 'transparent'}} contentStyle={{fontSize: '12px'}} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : index === 1 ? '#6366f1' : '#f59e0b'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-4 rounded-lg shadow-sm text-white">
          <h4 className="font-bold text-sm uppercase tracking-wide mb-2 text-indigo-300">Dedup Engine Status</h4>
          <div className="space-y-3">
             <div className="flex justify-between items-center text-sm">
                 <span className="text-gray-400">Sources Scanned</span>
                 <span className="font-mono text-emerald-400">5</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                 <span className="text-gray-400">Duplicates Merged</span>
                 <span className="font-mono text-yellow-400">142</span>
             </div>
             <div className="w-full bg-gray-700 h-1.5 rounded-full mt-2">
                 <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '98%' }}></div>
             </div>
             <p className="text-[10px] text-gray-400 text-center pt-1">System Healthy • Latency 120ms</p>
          </div>
      </div>
    </div>
  );
};
