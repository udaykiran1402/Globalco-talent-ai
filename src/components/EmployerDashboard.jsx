import React, { useState } from 'react';
import { PlusCircle, Users, CheckCircle, Clock, Search, ShieldCheck } from 'lucide-react';

export default function EmployerDashboard({ jobs, applicants, onAddJob, onUpdateApplicantStatus }) {
  const [showPostForm, setShowPostForm] = useState(false);
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('Hyderabad, India');
  const [salary, setSalary] = useState('₹30,00,000 - ₹45,00,000 / yr');
  const [type, setType] = useState('Full-Time');
  const [experience, setExperience] = useState('Mid-Senior (3-5 yrs)');
  const [tagsInput, setTagsInput] = useState('React, TypeScript, Node.js, Vercel');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!title || !company || !description) return;

    const newJob = {
      id: `job-${Date.now()}`,
      title,
      company,
      logoText: company.substring(0, 2).toUpperCase(),
      location,
      salary,
      type,
      experience,
      postedAt: 'Just now',
      featured: true,
      tags: tagsInput.split(',').map(t => t.trim()),
      description,
      deadline,
      responsibilities: ["Develop enterprise features", "Collaborate on CI/CD pipelines"],
      aiMatchScore: 94
    };

    onAddJob(newJob);
    setShowPostForm(false);
    setTitle('');
    setCompany('');
    setDescription('');
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <h2 className="font-heading" style={{ fontSize: '2rem' }}>Employer Portal & Applicant Tracking</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Post open engineering roles and review AI-ranked candidate applications.</p>
        </div>

        <button className="btn-primary" onClick={() => setShowPostForm(!showPostForm)}>
          <PlusCircle size={18} /> {showPostForm ? 'Close Form' : 'Post New Job'}
        </button>
      </div>

      {showPostForm && (
        <div className="glass-panel" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <h3 className="font-heading" style={{ fontSize: '1.4rem', marginBottom: '1.25rem' }}>Post a New Job Opportunity</h3>

          <form onSubmit={handlePostSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Job Title *</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g. Lead React & AI Engineer"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Company Name *</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g. Acme Tech Solutions"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  className="input-field"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Salary Range</label>
                <input
                  type="text"
                  className="input-field"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Job Type</label>
                <select className="select-dropdown" style={{ width: '100%', padding: '0.85rem' }} value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="Full-Time">Full-Time</option>
                  <option value="Remote">Remote</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Required Tech Stack Tags (Comma Separated)</label>
              <input
                type="text"
                className="input-field"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Full Job Description *</label>
              <textarea
                className="textarea-field"
                placeholder="Describe role responsibilities, tech stack, and benefits..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={4}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Application Deadline</label>
              <input
                type="date"
                className="input-field"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button type="button" className="btn-secondary" onClick={() => setShowPostForm(false)}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Publish Listing
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="glass-panel" style={{ marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <h3 className="font-heading" style={{ fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={20} color="var(--accent-purple)" /> Candidate Applications ({applicants.length})
          </h3>
        </div>

        {applicants.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
            No candidate applications received yet.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Applied Role</th>
                  <th>Match</th>
                  <th>Skills</th>
                  <th>Status</th>
                  <th>Resume</th>
                </tr>
              </thead>
              <tbody>
                {applicants.map((app) => (
                  <tr key={app.id}>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{app.candidateName}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{app.email}</div>
                    </td>
                    <td style={{ fontSize: '0.875rem' }}>{app.appliedJobTitle}</td>
                    <td>
                      <span className="ai-match-badge">
                        <ShieldCheck size={14} /> {app.matchScore}%
                      </span>
                    </td>
                    <td>
                      <div className="skills-list" style={{ marginBottom: 0 }}>
                        {app.skills?.slice(0, 3).map((s, i) => (
                          <span key={i} className="skill-tag">{s}</span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <select
                        className="select-dropdown"
                        style={{ padding: '0.35rem 0.6rem', fontSize: '0.8rem' }}
                        value={app.status}
                        onChange={(e) => onUpdateApplicantStatus(app.id, e.target.value)}
                      >
                        <option value="Under Review">Under Review</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Interview Scheduled">Interview Scheduled</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                    <td>
                      <button
                        className="btn-secondary"
                        style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
                        onClick={() => {
                          if (app.resumeFileData) {
                            const link = document.createElement('a');
                            link.href = app.resumeFileData;
                            link.download = app.resumeFileName || `${app.candidateName || 'resume'}.pdf`;
                            link.click();
                          } else {
                            alert(`Candidate Summary:\n${app.resumeSummary || 'No summary provided.'}`);
                          }
                        }}
                      >
                        View Resume
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="glass-panel">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <h3 className="font-heading" style={{ fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={20} color="var(--accent-purple)" /> Posted Job Opportunities ({jobs.length})
          </h3>
        </div>

        {jobs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
            No job opportunities posted yet.
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {jobs.map((job) => (
              <div key={job.id} style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.1rem', background: 'var(--bg-input)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>{job.title}</div>
                    <div style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{job.company} • {job.location}</div>
                  </div>
                  <div className="skill-tag" style={{ background: 'rgba(147,51,234,0.12)', color: 'var(--accent-purple)', borderColor: 'rgba(147,51,234,0.24)' }}>
                    {job.type}
                  </div>
                </div>

                <p style={{ color: 'var(--text-secondary)', marginBottom: '0.8rem', lineHeight: 1.6 }}>{job.description}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginBottom: '0.8rem' }}>
                  {(job.tags || []).map((tag, idx) => (
                    <span key={idx} className="skill-tag">{tag}</span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <span><strong>Salary:</strong> {job.salary}</span>
                  <span><strong>Experience:</strong> {job.experience || 'Not specified'}</span>
                  <span><strong>Deadline:</strong> {job.deadline ? new Date(job.deadline).toLocaleDateString() : 'Not set'}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
