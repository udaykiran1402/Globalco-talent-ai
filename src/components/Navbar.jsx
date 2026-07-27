import React from 'react';
import { Sparkles, Briefcase, Bot, Building2, BarChart3, Sun, Moon, PlusCircle } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, theme, toggleTheme, savedCount, onOpenPostModal }) {
  return (
    <nav className="navbar">
      <div className="brand-logo" onClick={() => setActiveTab('jobs')}>
        <div className="logo-icon">
          <Sparkles size={20} />
        </div>
        <div>
          Globalco Talent <span className="gradient-text">AI</span>
        </div>
      </div>

      <div className="nav-links">
        <button className={`nav-btn ${activeTab === 'jobs' ? 'active' : ''}`} onClick={() => setActiveTab('jobs')}>
          <Briefcase size={16} /> Find Jobs
        </button>
        <button className={`nav-btn ${activeTab === 'copilot' ? 'active' : ''}`} onClick={() => setActiveTab('copilot')}>
          <Bot size={16} /> AI Copilot
        </button>
        <button className={`nav-btn ${activeTab === 'employer' ? 'active' : ''}`} onClick={() => setActiveTab('employer')}>
          <Building2 size={16} /> Employer Portal
        </button>
        <button className={`nav-btn ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
          <BarChart3 size={16} /> Analytics
        </button>
      </div>

      <div className="nav-actions">
        <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle Light/Dark Theme">
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <button className="btn-primary" onClick={onOpenPostModal}>
          <PlusCircle size={16} /> Post a Job
        </button>
      </div>
    </nav>
  );
}
