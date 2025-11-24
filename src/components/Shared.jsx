import React from 'react';

export const Card = ({ children, className = "" }) => (
  <div className={`card ${className}`}>
    {children}
  </div>
);

export const Button = ({ children, onClick, variant = 'primary', className = "", disabled = false }) => {
  return (
    <button onClick={onClick} disabled={disabled} className={`btn btn-${variant} ${className}`}>
      {children}
    </button>
  );
};

export const Input = ({ label, ...props }) => (
  <div className="form-group">
    <label>{label}</label>
    <input className="form-control" {...props} />
  </div>
);

export const Select = ({ label, options, ...props }) => (
  <div className="form-group">
    <label>{label}</label>
    <select className="form-control" {...props}>
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);

export const StatCard = ({ title, value, icon: Icon, color }) => {
  return (
    <Card className="stat-card">
      <div className={`icon-circle ${color || 'blue'}`}>
        <Icon size={24} />
      </div>
      <div>
        <div className="stat-title">{title}</div>
        <div className="stat-value">{value}</div>
      </div>
    </Card>
  );
};

export const NavItem = ({ icon: Icon, label, active, onClick }) => {
  return (
    <div onClick={onClick} className={`nav-item ${active ? 'active' : ''}`}>
      <Icon size={20} />
      <span>{label}</span>
    </div>
  );
};