
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { AnalysisReport } from '../types';

interface Props {
  report: AnalysisReport;
}

const ComparisonChart: React.FC<Props> = ({ report }) => {
  // Use optional chaining and default values to prevent crashes if the model misses a field
  const data = [
    {
      name: report.userSite?.url || 'Your Site',
      pageSpeed: report.userSite?.metrics?.pageSpeed ?? 0,
      seoScore: report.userSite?.metrics?.seoScore ?? 0,
      isUser: true
    },
    ...(report.competitors || []).map(comp => ({
      name: comp?.url || 'Competitor',
      pageSpeed: comp?.metrics?.pageSpeed ?? 0,
      seoScore: comp?.metrics?.seoScore ?? 0,
      isUser: false
    }))
  ];

  return (
    <div className="h-[400px] w-full mt-6 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-slate-800">Performance Comparison</h3>
        <div className="text-[10px] text-slate-400 font-medium">SCORES (0-100)</div>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis 
            dataKey="name" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#64748b', fontSize: 11 }}
            dy={10}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#64748b', fontSize: 11 }}
            domain={[0, 100]}
          />
          <Tooltip 
            cursor={{ fill: '#f8fafc' }}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend verticalAlign="top" wrapperStyle={{ paddingBottom: '20px' }} />
          <Bar dataKey="pageSpeed" name="PageSpeed" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          <Bar dataKey="seoScore" name="SEO Score" fill="#10b981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ComparisonChart;
