import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Database, BarChart2, FileText, LogOut, 
  ShieldCheck, AlertCircle, CheckCircle
} from 'lucide-react';
import { NavItem } from './components/Shared';
import DashboardView from './components/DashboardView';
import DataManagementView from './components/DataManagementView';
import AnalyticsView from './components/AnalyticsView';
import ReportsView from './components/ReportsView';
import LoginScreen from './components/LoginScreen';
import { INITIAL_DATA } from './constants';

// --- Main Application Component ---

export default function PSTESApp() {
  const [user, setUser] = useState(null); // Simulates auth state
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('dashboard');
  const [caseStudies, setCaseStudies] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // --- Initialization ---

  useEffect(() => {
    // Simulate checking for a logged-in user
    const savedUser = localStorage.getItem('pstes_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    // Load data from LocalStorage or initialize with seed data
    const savedData = localStorage.getItem('pstes_data');
    if (savedData) {
      setCaseStudies(JSON.parse(savedData));
    } else {
      setCaseStudies(INITIAL_DATA);
      localStorage.setItem('pstes_data', JSON.stringify(INITIAL_DATA));
    }
    setLoading(false);
  }, []);

  // --- Actions ---

  const notify = (msg, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3000);
  };

  const handleLogin = (email) => {
    setLoading(true);
    setTimeout(() => {
      const mockUser = { uid: "researcher-id-123", email: email || "demo@pstes.gov" };
      setUser(mockUser);
      localStorage.setItem('pstes_user', JSON.stringify(mockUser));
      setLoading(false);
    }, 800);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('pstes_user');
    setView('dashboard');
  };

  const addCaseStudy = (data) => {
    const newItem = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      ...data,
      createdAt: new Date().toISOString()
    };
    
    // Use functional update to ensure we always have the latest state
    setCaseStudies(prev => {
      const updatedData = [newItem, ...prev];
      localStorage.setItem('pstes_data', JSON.stringify(updatedData));
      return updatedData;
    });
    notify("Case study added successfully");
  };

  const addBulkCaseStudies = (items) => {
    const timestamp = Date.now();
    const newItems = items.map((item, index) => ({
      id: `${timestamp}-${index}-${Math.random().toString(36).substr(2, 9)}`,
      ...item,
      createdAt: new Date().toISOString()
    }));
    
    // Add all items in one batch
    setCaseStudies(prev => {
      const updatedData = [...newItems, ...prev];
      localStorage.setItem('pstes_data', JSON.stringify(updatedData));
      return updatedData;
    });
    notify(`${newItems.length} case study(ies) added successfully`);
  };

  const deleteCaseStudy = (id) => {
    const updatedData = caseStudies.filter(item => item.id !== id);
    setCaseStudies(updatedData);
    localStorage.setItem('pstes_data', JSON.stringify(updatedData));
    notify("Record deleted");
  };

  // --- Render ---

  if (loading) return <div className="flex h-screen items-center justify-center text-slate-500">Loading PSTES System...</div>;
  if (!user) return <LoginScreen onLogin={handleLogin} />;

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shadow-xl z-20">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center gap-2 text-white font-bold text-xl">
            <ShieldCheck className="w-8 h-8 text-blue-500" />
            <span>PSTES</span>
          </div>
          <p className="text-xs text-slate-500 mt-2">Public Safety Tech Eval System</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <NavItem icon={LayoutDashboard} label="Dashboard" active={view === 'dashboard'} onClick={() => setView('dashboard')} />
          <NavItem icon={Database} label="Data Management" active={view === 'data'} onClick={() => setView('data')} />
          <NavItem icon={BarChart2} label="Analytics" active={view === 'analytics'} onClick={() => setView('analytics')} />
          <NavItem icon={FileText} label="Reports" active={view === 'reports'} onClick={() => setView('reports')} />
        </nav>

        <div className="p-4 border-t border-slate-700">
          <div className="text-xs text-slate-500 mb-2">Logged in as</div>
          <div className="text-sm text-white font-medium truncate mb-4">{user.email}</div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-red-400 hover-text-red-300 transition-colors">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-slate-800">
            {view === 'dashboard' && 'Executive Overview'}
            {view === 'data' && 'Data Management Module'}
            {view === 'analytics' && 'Analytics & Insights'}
            {view === 'reports' && 'Report Generator'}
          </h1>
          <div className="flex items-center gap-4">
            <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-full font-bold">Local Demo Mode</span>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          {view === 'dashboard' && <DashboardView data={caseStudies} setView={setView} />}
          {view === 'data' && <DataManagementView data={caseStudies} onAdd={addCaseStudy} onBulkAdd={addBulkCaseStudies} onDelete={deleteCaseStudy} />}
          {view === 'analytics' && <AnalyticsView data={caseStudies} />}
          {view === 'reports' && <ReportsView data={caseStudies} />}
        </div>

        {/* Notifications */}
        <div className="fixed bottom-4 right-4 space-y-2 z-50">
          {notifications.map(n => (
            <div key={n.id} className={`notification ${n.type === 'error' ? 'notification-error' : 'notification-success'}`}>
              {n.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle size={18} />}
              {n.msg}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
