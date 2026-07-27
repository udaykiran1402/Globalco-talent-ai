import React from 'react';
import { Sparkles, TrendingUp, Zap, Target } from 'lucide-react';

export default function Hero({ totalJobsCount }) {
  return (
    <div className="hero">
      <div className="hero-badge">
        <Sparkles size={15} /> AI hiring platform for modern recruiters
      </div>

      <h1 className="hero-title">
        Match the right talent <br />
        <span className="gradient-text">in minutes, not days</span>
      </h1>

      <p className="hero-subtitle">
        Discover strong engineering candidates, compare their fit across roles, and move faster with a simpler hiring workflow designed for recruiters and HR teams.
      </p>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-val gradient-text">{totalJobsCount || 140}+ </div>
          <div className="stat-lbl">Curated openings</div>
        </div>

        <div className="stat-card">
          <div className="stat-val" style={{ color: 'var(--accent-emerald)' }}>97%</div>
          <div className="stat-lbl">Role-fit precision</div>
        </div>

        <div className="stat-card">
          <div className="stat-val" style={{ color: 'var(--accent-cyan)' }}>$145K</div>
          <div className="stat-lbl">Average package</div>
        </div>

        <div className="stat-card">
          <div className="stat-val" style={{ color: '#a78bfa' }}>24/7</div>
          <div className="stat-lbl">AI-assisted screening</div>
        </div>
      </div>
    </div>
  );
}
