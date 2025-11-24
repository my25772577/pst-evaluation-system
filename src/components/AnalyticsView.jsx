import React, { useState, useMemo } from 'react';
import { Filter } from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { Card } from './Shared';
import { COLORS, REGIONS } from '../constants';

export default function AnalyticsView({ data }) {
  const [filterRegion, setFilterRegion] = useState('All');
  
  const filteredData = useMemo(() => {
    return filterRegion === 'All' ? data : data.filter(d => d.region === filterRegion);
  }, [data, filterRegion]);

  const costData = useMemo(() => {
    return filteredData.slice(0, 10).map(d => ({ name: d.agencyName, cost: d.cost }));
  }, [filteredData]);

  const techDistribution = useMemo(() => {
    const counts = {};
    filteredData.forEach(d => { counts[d.techType] = (counts[d.techType] || 0) + 1; });
    return Object.keys(counts).map(k => ({ name: k, value: counts[k] }));
  }, [filteredData]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-lg border shadow-sm">
        <div className="flex items-center gap-2 text-slate-600">
          <Filter size={18} />
          <span className="font-medium">Filter Configuration:</span>
        </div>
        <div className="flex items-center gap-4">
          <select 
            className="border p-2 rounded text-sm bg-slate-50"
            value={filterRegion}
            onChange={e => setFilterRegion(e.target.value)}
          >
            <option value="All">All Regions</option>
            {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg-grid-cols-2 gap-6">
        <Card className="min-h-[400px]">
          <h3 className="font-bold mb-6 text-slate-700">Cost Analysis by Agency</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={costData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{fontSize: 12}} interval={0} angle={-45} textAnchor="end" height={60} />
              <YAxis tick={{fontSize: 12}} />
              <RechartsTooltip formatter={(val) => `$${val.toLocaleString()}`} />
              <Bar dataKey="cost" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="min-h-[400px]">
          <h3 className="font-bold mb-6 text-slate-700">Technology Adoption Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={techDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {techDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
      
      <Card>
        <h3 className="font-bold mb-4">Adoption Insights</h3>
        <p className="text-slate-600 text-sm leading-relaxed">
          Based on the current dataset of {filteredData.length} entries, the dominant technology in the {filterRegion === 'All' ? 'national' : filterRegion} sector appears to be 
          <span className="font-bold text-slate-800"> {techDistribution.sort((a,b) => b.value - a.value)[0]?.name || 'N/A'}</span>. 
          The average investment cost is trending towards 
          <span className="font-bold text-slate-800"> ${filteredData.length ? (filteredData.reduce((a,b) => a + Number(b.cost), 0) / filteredData.length).toFixed(0) : 0}</span> per agency.
        </p>
      </Card>
    </div>
  );
}
