import React from 'react';
import { MapPin, DollarSign, Clock, Bookmark, ArrowRight, Lock } from 'lucide-react';

export default function JobCard({ job, isResumeParsed, onSelectJob, onQuickApply, isSaved, onToggleSave }) {
  const matchScore = job.computedMatchScore || job.aiMatchScore || 90;

  return (
    <div className="job-card">
      <div>
        <div className="job-header">
          <div className="company-badge">
            <div className="company-logo">
              {job.logoText || job.company.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="company-name">{job.company}</div>
              <div className="job-title">{job.title}</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.4rem' }}>
            {isResumeParsed ? (
              <div className="ai-match-badge">
                <span className="ai-match-badge-score">{matchScore}%</span>
                <span>Fit</span>
              </div>
            ) : (
              <div className="skill-tag" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Lock size={12} /> Parse resume
              </div>
            )}

            {job.featured && (
              <span className="skill-tag" style={{ background: 'rgba(109,60,255,0.1)', color: 'var(--accent-purple)', border: '1px solid rgba(109,60,255,0.2)', fontWeight: 700 }}>
                Featured
              </span>
            )}
          </div>
        </div>

        <div className="meta-info">
          <div className="meta-item"><MapPin size={14} /> {job.location}</div>
          <div className="meta-item"><DollarSign size={14} /> {job.salary}</div>
          <div className="meta-item"><Clock size={14} /> {job.postedAt}</div>
        </div>

        <div className="skills-list">
          {job.tags && job.tags.map((tag, idx) => (
            <span key={idx} className="skill-tag">{tag}</span>
          ))}
        </div>
      </div>

      <div className="job-card-actions">
        <button className="btn-secondary" style={{ flex: 1 }} onClick={() => onSelectJob(job)}>
          View Details <ArrowRight size={14} />
        </button>
        <button className="btn-primary btn-ai" onClick={() => onQuickApply(job)}>
          Apply
        </button>
        <button className="theme-toggle-btn" onClick={() => onToggleSave(job.id)} title={isSaved ? 'Saved' : 'Save Job'} style={{ color: isSaved ? 'var(--accent-amber)' : 'inherit' }}>
          <Bookmark size={16} fill={isSaved ? 'var(--accent-amber)' : 'none'} />
        </button>
      </div>
    </div>
  );
}
