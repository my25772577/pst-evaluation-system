import React, { useState } from 'react';
import { Upload, Trash2 } from 'lucide-react';
import { Card, Button, Input, Select } from './Shared';
import { REGIONS, TECH_TYPES } from '../constants';

export default function DataManagementView({ data, onAdd, onBulkAdd, onDelete }) {
  const [mode, setMode] = useState('manual');
  const [formData, setFormData] = useState({
    agencyName: '', techType: TECH_TYPES[0], cost: '', duration: '', region: REGIONS[0], successRating: 5
  });
  const [bulkText, setBulkText] = useState('');

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!formData.agencyName || !formData.cost) return;
    onAdd({
      ...formData,
      cost: Number(formData.cost),
      duration: Number(formData.duration),
      successRating: Number(formData.successRating)
    });
    setFormData({ agencyName: '', techType: TECH_TYPES[0], cost: '', duration: '', region: REGIONS[0], successRating: 5 });
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setBulkText(event.target.result);
    };
    reader.readAsText(file);
  };

  const handleBulkSubmit = () => {
    const lines = bulkText.split('\n').filter(line => line.trim() !== '');
    const newItems = [];
    let errorCount = 0;
    
    lines.forEach((line, index) => {
      const parts = line.split(',').map(s => s.trim());
      
      // Skip header row if it looks like a header (contains "Agency" or "Name" in first column)
      if (index === 0 && (parts[0].toLowerCase().includes('agency') || parts[0].toLowerCase().includes('name'))) {
        return;
      }
      
      // Need at least 5 fields (agency, tech, cost, duration, region) - rating is optional
      if (parts.length >= 5) {
        const [agencyName, techType, cost, duration, region, successRating] = parts;
        
        // Validate required fields
        const costNum = Number(cost);
        const durationNum = Number(duration) || 0;
        const ratingNum = Number(successRating) || 5;
        
        if (agencyName && !isNaN(costNum) && costNum > 0) {
          newItems.push({
            agencyName,
            techType: techType || 'Other',
            cost: costNum,
            duration: durationNum,
            region: region || 'Other',
            successRating: Math.max(1, Math.min(10, ratingNum)) // Clamp between 1-10
          });
        } else {
          errorCount++;
        }
      } else {
        errorCount++;
      }
    });
    
    if (newItems.length > 0) {
      // Use bulk add if available, otherwise fall back to individual adds
      if (onBulkAdd) {
        onBulkAdd(newItems);
      } else {
        // Fallback: add individually (shouldn't happen, but just in case)
        newItems.forEach(item => onAdd(item));
      }
      setBulkText('');
    } else {
      alert(`No valid records found. Please check the format:\nAgency, Tech, Cost, Duration, Region, Rating\n\nExample:\nNYPD,Body Cam,120000,24,East,8`);
    }
  };

  return (
    <div className="grid grid-cols-1 lg-grid-cols-3 gap-8">
      <div className="lg-col-span-1 space-y-6">
        <Card>
          <div className="flex gap-2 mb-6 border-b pb-2">
            <button className={`pb-2 text-sm font-medium ${mode === 'manual' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'}`} onClick={() => setMode('manual')}>Manual Entry</button>
            <button className={`pb-2 text-sm font-medium ${mode === 'bulk' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'}`} onClick={() => setMode('bulk')}>Bulk Import (CSV)</button>
          </div>

          {mode === 'manual' ? (
            <form onSubmit={handleManualSubmit}>
              <Input label="Agency Name" value={formData.agencyName} onChange={e => setFormData({...formData, agencyName: e.target.value})} placeholder="e.g. Seattle PD" required />
              <Select label="Technology Type" options={TECH_TYPES} value={formData.techType} onChange={e => setFormData({...formData, techType: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Cost ($)" type="number" value={formData.cost} onChange={e => setFormData({...formData, cost: e.target.value})} placeholder="50000" required />
                <Input label="Duration (Months)" type="number" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} placeholder="12" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Select label="Region" options={REGIONS} value={formData.region} onChange={e => setFormData({...formData, region: e.target.value})} />
                <Input label="Success (1-10)" type="number" min="1" max="10" value={formData.successRating} onChange={e => setFormData({...formData, successRating: e.target.value})} />
              </div>
              <Button className="w-full mt-4">Add Record</Button>
            </form>
          ) : (
            <div>
              <div className="mb-4 p-4 border-2 border-dashed border-slate-300 rounded-lg bg-slate-50 text-center">
                <div className="flex flex-col items-center justify-center gap-2">
                  <Upload className="text-blue-500" size={24} />
                  <label className="cursor-pointer">
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover-bg-blue-700 transition-colors">Select CSV File</span>
                    <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
                  </label>
                  <span className="text-xs text-slate-500">or paste content below</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-2">
                 <p className="text-xs text-slate-500">Format: Agency, Tech, Cost, Duration, Region, Rating</p>
                 {bulkText && <span className="text-xs text-emerald-600 font-bold">Data Loaded!</span>}
              </div>
              
              <textarea 
                className="w-full h-48 p-3 border rounded-md text-sm font-mono mb-4" 
                placeholder={`NYPD, Body Cam, 120000, 24, East, 8\nLAPD, Drones, 85000, 12, West, 7`}
                value={bulkText}
                onChange={e => setBulkText(e.target.value)}
              />
              <Button onClick={handleBulkSubmit} className="w-full">Parse & Upload</Button>
            </div>
          )}
        </Card>
      </div>

      <div className="lg-col-span-2">
        <Card className="h-full flex flex-col">
          <h3 className="font-bold mb-4 flex items-center justify-between">
            <span>Existing Datasets</span>
            <span className="text-xs font-normal text-slate-500">{data.length} records found</span>
          </h3>
          <div className="flex-1 overflow-auto border rounded-md">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 sticky top-0">
                <tr>
                  <th className="p-3 font-medium">Agency</th>
                  <th className="p-3 font-medium">Tech</th>
                  <th className="p-3 font-medium">Region</th>
                  <th className="p-3 font-medium text-right">Cost</th>
                  <th className="p-3 font-medium text-center">Rating</th>
                  <th className="p-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {data.map(item => (
                  <tr key={item.id} className="hover-bg-slate-50">
                    <td className="p-3 font-medium text-slate-800">{item.agencyName}</td>
                    <td className="p-3 text-slate-600">{item.techType}</td>
                    <td className="p-3 text-slate-600">{item.region}</td>
                    <td className="p-3 text-right text-slate-600">${Number(item.cost).toLocaleString()}</td>
                    <td className="p-3 text-center">
                      <span className={`badge ${item.successRating >= 7 ? 'badge-success' : item.successRating >= 4 ? 'badge-warning' : 'badge-danger'}`}>
                        {item.successRating}
                      </span>
                    </td>
                    <td className="p-3">
                      <button onClick={() => onDelete(item.id)} className="text-slate-400 hover-text-red-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
                {data.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-slate-400">
                      No data available. Add records manually or via bulk import.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
