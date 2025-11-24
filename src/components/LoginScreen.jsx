import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    onLogin(email);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4 text-blue-600">
            <ShieldCheck size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">PSTES Access</h1>
          <p className="text-slate-500">Public Safety Technology Evaluation System</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
            <input type="email" className="w-full px-4 py-2 border rounded-md focus-outline-none" placeholder="researcher@agency.gov" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input type="password" className="w-full px-4 py-2 border rounded-md focus-outline-none" placeholder="••••••••" />
          </div>
          <button disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded-md font-bold hover-bg-blue-700 transition-colors disabled-opacity-50">
            {loading ? 'Authenticating...' : 'Login (Demo Mode)'}
          </button>
        </form>
        <p className="mt-4 text-xs text-center text-slate-400">No account required. Enter any email to begin.</p>
      </div>
    </div>
  );
}
