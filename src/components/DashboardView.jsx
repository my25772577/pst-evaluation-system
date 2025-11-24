import React, { useMemo } from 'react';
import { Database, BarChart2, FileText, Plus, CheckCircle } from 'lucide-react';
import { Card, StatCard } from './Shared';

export default function DashboardView({ data, setView }) {
  const stats = useMemo(() => {
    const total = data.length;
    const avgSuccess = total ? (data.reduce((acc, curr) => acc + Number(curr.successRating), 0) / total).toFixed(1) : 0;
    const totalCost = data.reduce((acc, curr) => acc + Number(curr.cost), 0);
    return { total, avgSuccess, totalCost };
  }, [data]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md-grid-cols-3 gap-6">
        <StatCard title="Total Case Studies" value={stats.total} icon={Database} color="blue" />
        <StatCard title="Avg Success Rating" value={`${stats.avgSuccess}/10`} icon={CheckCircle} color="emerald" />
        <StatCard title="Total Investment Tracked" value={`$${(stats.totalCost / 1000000).toFixed(2)}M`} icon={BarChart2} color="indigo" />
      </div>

      <div className="grid grid-cols-1 lg-grid-cols-2 gap-6">
        <Card className="min-h-[300px]">
          <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <div onClick={() => setView('data')} className="p-4 border rounded-lg hover-bg-slate-50 cursor-pointer flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-md text-blue-600"><Plus size={20} /></div>
                <div>
                  <div className="font-semibold text-slate-700">Add New Case Study</div>
                  <div className="text-sm text-slate-500">Input new agency data</div>
                </div>
              </div>
              <span className="text-blue-600 group-hover-translate-x-1 transition-transform">→</span>
            </div>
            <div onClick={() => setView('reports')} className="p-4 border rounded-lg hover-bg-slate-50 cursor-pointer flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <div className="bg-purple-100 p-2 rounded-md text-purple-600"><FileText size={20} /></div>
                <div>
                  <div className="font-semibold text-slate-700">Generate Monthly Report</div>
                  <div className="text-sm text-slate-500">Export PDF analysis</div>
                </div>
              </div>
              <span className="text-purple-600 group-hover-translate-x-1 transition-transform">→</span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
          {data.length === 0 ? (
            <p className="text-slate-400 text-sm italic">No recent activity.</p>
          ) : (
            <ul className="space-y-3">
              {data.slice(0, 4).map((item) => (
                <li key={item.id} className="text-sm flex justify-between items-center py-2 border-b last-border-0 border-slate-100">
                  <span className="font-medium text-slate-700">{item.agencyName}</span>
                  <span className="text-slate-500">{item.techType}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
