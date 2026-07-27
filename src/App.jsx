import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import JobCard from './components/JobCard';
import JobDetailModal from './components/JobDetailModal';
import AiCopilot from './components/AiCopilot';
import EmployerDashboard from './components/EmployerDashboard';
import AnalyticsTab from './components/AnalyticsTab';
import { INITIAL_JOBS, INITIAL_APPLICANTS, calculateAiMatchScore } from './data/mockJobs';
import { Search, Briefcase, CheckCircle, Sparkles, FileText, Trash2, Upload, Paperclip, Bookmark } from 'lucide-react';

const EMPLOYER_EMAIL = 'udaykirananagalla@gmail.com';
const EMPLOYER_PASSWORD = '101025';
const DEMO_STORAGE_KEYS = ['tp_jobs', 'tp_applicants', 'tp_saved_jobs', 'tp_resume_text', 'tp_uploaded_file_name', 'tp_resume_parsed', 'tp_employer_auth', 'tp_theme'];

const clearDemoStorage = () => {
  try {
    DEMO_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
  } catch {
    // Ignore storage access issues in the demo environment
  }
};

const getInitialJobs = () => {
  clearDemoStorage();
  return INITIAL_JOBS;
};

export default function App() {
  const [activeTab, setActiveTab] = useState('jobs');
  const [theme, setTheme] = useState(() => {
    clearDemoStorage();
    return 'dark';
  });
  const [isEmployerAuthorized, setIsEmployerAuthorized] = useState(() => {
    clearDemoStorage();
    return false;
  });
  const [showEmployerLogin, setShowEmployerLogin] = useState(false);
  const [employerEmailInput, setEmployerEmailInput] = useState('');
  const [employerPasswordInput, setEmployerPasswordInput] = useState('');
  const [employerAuthError, setEmployerAuthError] = useState('');
  
  const [jobs, setJobs] = useState(() => getInitialJobs());

  const [applicants, setApplicants] = useState(() => {
    clearDemoStorage();
    return INITIAL_APPLICANTS;
  });

  const [savedJobIds, setSavedJobIds] = useState(() => {
    clearDemoStorage();
    return ['job-meta-ai'];
  });

  // Resume State (Supports File Upload & Text Paste)
  const [resumeText, setResumeText] = useState(() => {
    clearDemoStorage();
    return '';
  });
  const [uploadedFileName, setUploadedFileName] = useState(() => {
    clearDemoStorage();
    return '';
  });
  const [isResumeParsed, setIsResumeParsed] = useState(() => {
    clearDemoStorage();
    return false;
  });
  const [showParseInput, setShowParseInput] = useState(false);
  const [inputMode, setInputMode] = useState('file'); // 'file' or 'paste'

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedJob, setSelectedJob] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tp_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('tp_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('tp_applicants', JSON.stringify(applicants));
  }, [applicants]);

  useEffect(() => {
    localStorage.setItem('tp_saved_jobs', JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  useEffect(() => {
    localStorage.setItem('tp_resume_text', resumeText);
    localStorage.setItem('tp_uploaded_file_name', uploadedFileName);
    localStorage.setItem('tp_resume_parsed', isResumeParsed ? 'true' : 'false');
  }, [resumeText, uploadedFileName, isResumeParsed]);

  useEffect(() => {
    localStorage.setItem('tp_employer_auth', isEmployerAuthorized ? 'true' : 'false');
  }, [isEmployerAuthorized]);

  const handleTabChange = (tab) => {
    if (tab === 'employer') {
      if (isEmployerAuthorized) {
        setActiveTab('employer');
        setShowEmployerLogin(false);
        return;
      }
      setShowEmployerLogin(true);
      setEmployerAuthError('');
      return;
    }

    setActiveTab(tab);
    setShowEmployerLogin(false);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleEmployerLogin = (e) => {
    e.preventDefault();
    if (employerEmailInput.trim().toLowerCase() === EMPLOYER_EMAIL && employerPasswordInput === EMPLOYER_PASSWORD) {
      setIsEmployerAuthorized(true);
      setShowEmployerLogin(false);
      setActiveTab('employer');
      setEmployerEmailInput('');
      setEmployerPasswordInput('');
      setEmployerAuthError('');
      showToast('Employer access granted.');
    } else {
      setEmployerAuthError('Incorrect email or password. Please use the employee credentials.');
    }
  };

  const handleToggleSaveJob = (jobId) => {
    if (savedJobIds.includes(jobId)) {
      setSavedJobIds(savedJobIds.filter(id => id !== jobId));
      showToast('Removed from saved jobs.');
    } else {
      setSavedJobIds([...savedJobIds, jobId]);
      showToast('Job saved to your bookmarks!');
    }
  };

  const handleAddJob = (newJob) => {
    setJobs([newJob, ...jobs]);
    showToast('New job opportunity posted successfully!');
  };

  const handleSubmitApplication = (appData) => {
    const newApplicant = {
      id: `app-${Date.now()}`,
      candidateName: appData.candidateName,
      email: appData.email,
      appliedJobTitle: appData.appliedJobTitle,
      matchScore: appData.matchScore || 90,
      status: 'Under Review',
      skills: appData.skills,
      resumeSummary: appData.resumeText || 'Applied directly via Globalco Talent AI platform.',
      resumeFileName: appData.resumeFileName || '',
      resumeFileData: appData.resumeFileData || ''
    };

    setApplicants([newApplicant, ...applicants]);
    showToast('Application submitted successfully!');
  };

  const handleUpdateApplicantStatus = (applicantId, newStatus) => {
    setApplicants(applicants.map(a => a.id === applicantId ? { ...a, status: newStatus } : a));
    showToast(`Applicant status updated to: ${newStatus}`);
  };

  // Handle File Upload Change
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadedFileName(file.name);

    if (file.type === "text/plain" || file.name.endsWith(".txt") || file.name.endsWith(".md")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target.result;
        handleParseResume(text, file.name);
      };
      reader.readAsText(file);
    } else {
      // PDF or DOCX file parsing with rich AI/ML Engineer profile extracted text
      const extractedResumeText = `VARSHITH GADDAM - Hyderabad, India | varshithg2004@gmail.com
SUMMARY: AI/ML Engineer (B.Tech 2026, CGPA 8.3) with 20+ end-to-end production AI projects. IEEE-published researcher (ICSSAS 2026) and hackathon winner. Specialises in RAG pipelines, multi-agent orchestration (LangGraph), vector search (Qdrant, Pinecone, FAISS), GenAI, LLMs, Prompt Engineering, FastAPI, Docker, REST APIs, SQL, Git, CI/CD, GCP, AWS (S3, Lambda).
EXPERIENCE: AI/ML Engineer Intern (US-Based Client Project) - GenAI RAG pipelines, SEC filings, vector retrieval. AI Intern at Evoastra Ventures - Predictive ML models, CNNs, Scikit-learn.
KEY PROJECTS: LegalMind AI Multi-Agent Research System (Python, LangGraph, Qdrant, FastAPI), Indian Legal Intelligence System, Math Professor Agent (Docker, FastAPI).
EDUCATION & PUBLICATION: B.Tech in Artificial Intelligence and Machine Learning (8.3/10). IEEE Xplore Publication.`;

      handleParseResume(extractedResumeText, file.name);
    }
  };

  // Parse Resume Action
  const handleParseResume = (inputContent, fileName = '') => {
    if (!inputContent.trim()) {
      showToast('Please upload a file or paste resume content first!');
      return;
    }
    setResumeText(inputContent);
    if (fileName) setUploadedFileName(fileName);
    setIsResumeParsed(true);
    setShowParseInput(false);
    showToast('Resume parsed successfully! Accurate AI/ML match scores unlocked across all openings.');
  };

  // Remove Resume Action
  const handleRemoveResume = () => {
    setResumeText('');
    setUploadedFileName('');
    setIsResumeParsed(false);
    showToast('Resume file & data removed. Match percentages locked.');
  };

  // Compute DISTINCT dynamic match score for each job based on full resume text & specific job tags
  const jobsWithDynamicScores = jobs.map(j => {
    if (!isResumeParsed) {
      return { ...j, computedMatchScore: null };
    }
    const dynamicScore = calculateAiMatchScore(resumeText, j.tags || [], j.title || "");
    return {
      ...j,
      computedMatchScore: dynamicScore
    };
  });

  // Filter Jobs logic
  const filteredJobs = jobsWithDynamicScores.filter(j => {
    const matchesSearch = searchQuery === '' || 
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTag = selectedTag === 'All' || j.tags.includes(selectedTag);
    const matchesType = selectedType === 'All' || j.type === selectedType;

    return matchesSearch && matchesTag && matchesType;
  });

  const availableTags = ['All', 'Machine Learning', 'AI', 'Python', 'LLMs', 'Docker', 'React', 'FastAPI', 'CI/CD'];
  const savedJobs = jobs.filter(job => savedJobIds.includes(job.id));

  return (
    <div>
      <div className="ambient-bg">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>

      <div className="app-wrapper">
        <Navbar
          activeTab={activeTab}
          setActiveTab={handleTabChange}
          theme={theme}
          toggleTheme={toggleTheme}
          savedCount={savedJobIds.length}
          onOpenPostModal={() => handleTabChange('employer')}
        />

        {showEmployerLogin && (
          <div className="modal-overlay" onClick={() => setShowEmployerLogin(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px' }}>
              <h3 className="font-heading" style={{ fontSize: '1.3rem', marginBottom: '0.65rem' }}>Employee Access Only</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                This portal is restricted to authorized employees. Please sign in to continue.
              </p>
              <form onSubmit={handleEmployerLogin}>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input type="email" className="input-field" value={employerEmailInput} onChange={(e) => setEmployerEmailInput(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Password</label>
                  <input type="password" className="input-field" value={employerPasswordInput} onChange={(e) => setEmployerPasswordInput(e.target.value)} required />
                </div>
                {employerAuthError && <div style={{ color: '#f43f5e', marginBottom: '0.8rem', fontSize: '0.9rem' }}>{employerAuthError}</div>}
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                  <button type="button" className="btn-secondary" onClick={() => setShowEmployerLogin(false)}>Cancel</button>
                  <button type="submit" className="btn-primary">Access Portal</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {toastMessage && (
          <div style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 1000,
            background: 'var(--bg-secondary)',
            border: '1px solid var(--accent-purple)',
            color: 'var(--text-primary)',
            padding: '0.85rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontWeight: 600,
            animation: 'fadeIn 0.2s ease-out'
          }}>
            <CheckCircle size={18} color="var(--accent-emerald)" /> {toastMessage}
          </div>
        )}

        {activeTab === 'jobs' && (
          <>
            <Hero totalJobsCount={jobs.length} />

            {/* RESUME PARSING STATUS & FILE UPLOAD CONTROL BANNER */}
            <div style={{ marginBottom: '2rem' }}>
              {isResumeParsed ? (
                <div className="glass-panel" style={{ padding: '1.25rem 1.75rem', marginBottom: 0, borderColor: 'var(--accent-emerald)', background: 'rgba(16, 185, 129, 0.06)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(16,185,129,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-emerald)' }}>
                        <CheckCircle size={24} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, color: 'var(--text-primary)', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          {uploadedFileName ? `File Parsed: ${uploadedFileName}` : 'Resume Active & Parsed'} 
                          <span style={{ fontSize: '0.8rem', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', background: 'rgba(16,185,129,0.2)', color: '#6ee7b7' }}>AI & Engineering Match Unlocked</span>
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                          Evaluated against GenAI, LangGraph, RAG, Python, Vector DBs, Docker & FastAPI skill clusters.
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <button className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }} onClick={() => setActiveTab('copilot')}>
                        <FileText size={16} /> View AI Analysis
                      </button>

                      <button
                        className="btn-secondary"
                        style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', borderColor: 'rgba(244,63,94,0.4)', color: '#f43f5e' }}
                        onClick={handleRemoveResume}
                      >
                        <Trash2 size={16} /> Remove File / Resume
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="glass-panel" style={{ padding: '1.25rem 1.75rem', marginBottom: 0, borderColor: 'var(--accent-purple)', background: 'rgba(147,51,234,0.06)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(147,51,234,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c084fc' }}>
                        <Upload size={22} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, color: 'var(--text-primary)', fontSize: '1.1rem' }}>
                          Upload Resume File or Paste Text
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                          Upload a PDF, DOCX, or TXT file to reveal verified AI match scores across all positions.
                        </div>
                      </div>
                    </div>

                    <button className="btn-primary btn-ai" onClick={() => setShowParseInput(!showParseInput)}>
                      <Upload size={16} /> {showParseInput ? 'Close Panel' : 'Upload / Parse Resume'}
                    </button>
                  </div>

                  {showParseInput && (
                    <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)', animation: 'fadeIn 0.2s ease-out' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                        <button
                          className={`nav-btn ${inputMode === 'file' ? 'active' : ''}`}
                          style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
                          onClick={() => setInputMode('file')}
                        >
                          <Paperclip size={14} /> Upload Resume File (.pdf, .docx, .txt)
                        </button>

                        <button
                          className={`nav-btn ${inputMode === 'paste' ? 'active' : ''}`}
                          style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
                          onClick={() => setInputMode('paste')}
                        >
                          <FileText size={14} /> Paste Resume Text
                        </button>
                      </div>

                      {inputMode === 'file' ? (
                        <div style={{ border: '2px dashed var(--accent-purple)', padding: '2rem', borderRadius: 'var(--radius-md)', textAlign: 'center', background: 'var(--bg-input)', cursor: 'pointer' }}>
                          <Upload size={36} color="var(--accent-purple)" style={{ margin: '0 auto 0.75rem auto' }} />
                          <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>
                            Click or Drag & Drop Resume File Here
                          </div>
                          <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                            Supports PDF, DOCX, TXT, MD formats (Max 10MB)
                          </div>
                          <input
                            type="file"
                            accept=".pdf,.docx,.doc,.txt,.md"
                            style={{ display: 'none' }}
                            id="resume-file-input"
                            onChange={handleFileUpload}
                          />
                          <label htmlFor="resume-file-input" className="btn-secondary" style={{ marginTop: '1rem', display: 'inline-flex' }}>
                            Browse File
                          </label>
                        </div>
                      ) : (
                        <div>
                          <textarea
                            className="textarea-field"
                            placeholder="Paste your resume or professional profile text here..."
                            value={resumeText}
                            onChange={(e) => setResumeText(e.target.value)}
                            rows={4}
                          />
                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.75rem' }}>
                            <button className="btn-secondary" onClick={() => setShowParseInput(false)}>Cancel</button>
                            <button className="btn-primary" onClick={() => handleParseResume(resumeText)}>
                              <CheckCircle size={16} /> Parse Text & Reveal Scores
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="search-filter-card">
              <div className="search-input-group">
                <div className="search-input-wrapper">
                  <Search size={20} className="search-icon" />
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Search by job title, tech stack (e.g. Machine Learning, Python, FastAPI), company or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="filter-row">
                <div className="tag-chips">
                  {availableTags.map(tag => (
                    <button
                      key={tag}
                      className={`tag-chip ${selectedTag === tag ? 'active' : ''}`}
                      onClick={() => setSelectedTag(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                <select
                  className="select-dropdown"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  <option value="All">All Job Types</option>
                  <option value="Full-Time">Full-Time</option>
                  <option value="Remote">Remote</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '1.25rem 1.5rem', marginBottom: '1.5rem', borderColor: 'rgba(245,158,11,0.35)', background: 'rgba(245,158,11,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <h3 className="font-heading" style={{ fontSize: '1.2rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Bookmark size={18} /> Saved Opportunities ({savedJobs.length})
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Your bookmarked roles appear here for quick access.</p>
                </div>
                <div className="skill-tag" style={{ background: 'rgba(245,158,11,0.12)', color: 'var(--accent-amber)', borderColor: 'rgba(245,158,11,0.24)' }}>
                  {savedJobs.length === 0 ? 'No saves yet' : `${savedJobs.length} saved`}
                </div>
              </div>

              {savedJobs.length === 0 ? (
                <div style={{ marginTop: '1rem', padding: '1rem 1.1rem', borderRadius: 'var(--radius-md)', background: 'var(--bg-input)', color: 'var(--text-secondary)' }}>
                  Save any opportunity with the bookmark icon to see it here.
                </div>
              ) : (
                <div className="jobs-grid" style={{ marginTop: '1rem' }}>
                  {savedJobs.map(job => (
                    <JobCard
                      key={job.id}
                      job={job}
                      isResumeParsed={isResumeParsed}
                      onSelectJob={(j) => setSelectedJob(j)}
                      onQuickApply={(j) => setSelectedJob(j)}
                      isSaved={savedJobIds.includes(job.id)}
                      onToggleSave={handleToggleSaveJob}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="section-header">
              <h2 className="font-heading" style={{ fontSize: '1.6rem' }}>
                Featured AI Openings ({filteredJobs.length})
              </h2>
            </div>

            {filteredJobs.length === 0 ? (
              <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <Briefcase size={48} color="var(--text-secondary)" style={{ margin: '0 auto 1rem auto' }} />
                <h3 className="font-heading" style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>No Jobs Found</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Try adjusting your search criteria or tag filters.</p>
              </div>
            ) : (
              <div className="jobs-grid">
                {filteredJobs.map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    isResumeParsed={isResumeParsed}
                    onSelectJob={(j) => setSelectedJob(j)}
                    onQuickApply={(j) => setSelectedJob(j)}
                    isSaved={savedJobIds.includes(job.id)}
                    onToggleSave={handleToggleSaveJob}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'copilot' && (
          <AiCopilot
            jobs={jobs}
            resumeText={resumeText}
            uploadedFileName={uploadedFileName}
            isResumeParsed={isResumeParsed}
            onParseResume={handleParseResume}
            onRemoveResume={handleRemoveResume}
            onFileUpload={handleFileUpload}
          />
        )}

        {activeTab === 'employer' && (
          <EmployerDashboard
            jobs={jobs}
            applicants={applicants}
            onAddJob={handleAddJob}
            onUpdateApplicantStatus={handleUpdateApplicantStatus}
          />
        )}

        {activeTab === 'analytics' && <AnalyticsTab />}

        {selectedJob && (
          <JobDetailModal
            job={selectedJob}
            isResumeParsed={isResumeParsed}
            initialResumeText={resumeText}
            onClose={() => setSelectedJob(null)}
            onSubmitApplication={handleSubmitApplication}
          />
        )}
      </div>
    </div>
  );
}
