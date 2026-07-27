import React, { useState } from 'react';
import { X, Sparkles, MapPin, DollarSign, CheckCircle, FileText, Send, Building, Upload } from 'lucide-react';

export default function JobDetailModal({ job, onClose, onSubmitApplication }) {
  const [applicantName, setApplicantName] = useState('');
  const [email, setEmail] = useState('');
  const [userSkills, setUserSkills] = useState('React, TypeScript, Node.js, Vercel, Git');
  const [resumeText, setResumeText] = useState('');
  const [resumeFileName, setResumeFileName] = useState('');
  const [resumeFileData, setResumeFileData] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!job) return null;

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      alert('Please upload a PDF resume file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setResumeFileName(file.name);
      setResumeFileData(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!applicantName || !email) return;

    onSubmitApplication({
      jobId: job.id,
      appliedJobTitle: job.title,
      candidateName: applicantName,
      email,
      skills: userSkills.split(',').map(s => s.trim()),
      resumeText,
      resumeFileName,
      resumeFileData,
      matchScore: job.aiMatchScore || 92
    });

    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 1800);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={20} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <CheckCircle size={54} color="var(--accent-emerald)" style={{ margin: '0 auto 1rem auto' }} />
            <h2 className="font-heading" style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Application Submitted!</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Your profile and AI match analysis have been sent to <strong>{job.company}</strong>.
            </p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div className="company-logo" style={{ width: '56px', height: '56px', fontSize: '1.4rem' }}>
                {job.logoText || job.company.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h2 className="font-heading" style={{ fontSize: '1.6rem', color: 'var(--text-primary)' }}>{job.title}</h2>
                <div style={{ color: 'var(--text-secondary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Building size={16} /> {job.company} • {job.location}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <div className="ai-match-badge" style={{ marginBottom: '0.75rem' }}>
                <span className="ai-match-badge-score">{job.aiMatchScore || 94}%</span>
                <span>Resume Match</span>
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                High synergy based on required tech stack ({job.tags?.join(', ')}) and role responsibilities.
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h3 className="font-heading" style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Job Overview</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{job.description}</p>
            </div>

            {job.responsibilities && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 className="font-heading" style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Key Responsibilities</h3>
                <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {job.responsibilities.map((resp, i) => (
                    <li key={i} style={{ marginBottom: '0.35rem' }}>{resp}</li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
              <h3 className="font-heading" style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileText size={18} color="var(--accent-purple)" /> Apply for this Position
              </h3>

              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="e.g. Hyderabad Candidate"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      className="input-field"
                      placeholder="e.g. dev@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Key Tech Skills (Comma Separated)</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="React, TypeScript, Node.js, Docker, Vercel"
                    value={userSkills}
                    onChange={(e) => setUserSkills(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Upload Resume PDF</label>
                  <div style={{ border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.9rem', background: 'var(--bg-input)' }}>
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handleResumeUpload}
                      style={{ width: '100%' }}
                    />
                    {resumeFileName && (
                      <div style={{ marginTop: '0.6rem', color: 'var(--accent-emerald)', fontSize: '0.9rem', fontWeight: 600 }}>
                        <Upload size={14} style={{ marginRight: '0.35rem' }} /> {resumeFileName}
                      </div>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Paste Resume Summary / Highlighted Achievements</label>
                  <textarea
                    className="textarea-field"
                    placeholder="Briefly describe your experience, major projects, or AI/software contributions..."
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    rows={4}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                  <button type="button" className="btn-secondary" onClick={onClose}>
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    <Send size={16} /> Submit Application
                  </button>
                </div>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
