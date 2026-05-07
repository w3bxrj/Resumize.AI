"use client";

import React, { useState, useEffect, useRef } from 'react';
import { AnalysisOutput } from '@/lib/schema';

const roles = ['Software Engineer', 'Product Manager', 'Data Scientist', 'UX Designer'];

export default function Home() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'complete'>('idle');
  const [analysis, setAnalysis] = useState<AnalysisOutput | null>(null);
  const [score, setScore] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleGenerate = async () => {
    if (!file || !selectedRole) return;

    // Client-side validation
    const allowedExtensions = ['pdf', 'docx', 'txt'];
    const extension = file.name.split('.').pop()?.toLowerCase();
    if (!extension || !allowedExtensions.includes(extension)) {
      alert(`Invalid file type. Please upload a ${allowedExtensions.join(', ')} file.`);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File is too large. Please upload a file under 5MB.");
      return;
    }

    setStatus('analyzing');
    setAnalysis(null);
    setScore(0);
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('role', selectedRole);
      
      const res = await fetch('/api/extract', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to process document');
      }

      const data = await res.json();
      setAnalysis(data.analysis);
      setStatus('complete');

    } catch (error: any) {
      console.error(error);
      setStatus('idle');
      alert(error.message || 'An unexpected error occurred. Please try again.');
    }
  };

  // Score count-up animation
  useEffect(() => {
    if (status === 'complete' && analysis) {
      let current = 0;
      const target = analysis.fitScore;
      const interval = setInterval(() => {
        current += 1;
        setScore(current);
        if (current >= target) clearInterval(interval);
      }, 20);
      return () => clearInterval(interval);
    }
  }, [status, analysis]);

  return (
    <>
      {/* Ambient Background */}
      <div className="ambient-bg"></div>
      <div className="noise-overlay"></div>

      <main className="container" style={{ paddingTop: '64px', paddingBottom: '64px', position: 'relative', zIndex: 1 }}>
        
        {/* Header Section */}
        <header style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '16px' }}>
            Zero-Prompt <span className="text-gradient">Resume Helper</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>
            Upload your resume, select your target role, and get instant, intelligent feedback without typing a single prompt.
          </p>
        </header>

        {/* Main UI Container */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '800px', margin: '0 auto' }}>
          
          {/* Upload Dropzone */}
          <section 
            className={`glass-panel upload-zone ${isDragging ? 'drag-active' : ''}`} 
            style={{ textAlign: 'center', padding: '48px', cursor: 'pointer' }}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                setFile(e.dataTransfer.files[0]);
              }
            }}
            onClick={() => fileInputRef.current?.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              accept=".pdf,.docx,.txt"
              onChange={handleFileChange}
            />
            <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>
              {file ? (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#86efac' }}>
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
              ) : (
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-color)' }}>
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
              )}
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>
              {file ? file.name : "Upload your resume"}
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
              {file ? `${(file.size / 1024).toFixed(1)} KB ready for analysis` : 'Drag & drop or click to browse (PDF, DOCX, TXT)'}
            </p>
          </section>

          {/* Role Selection */}
          <section className="glass-panel" style={{ opacity: file ? 1 : 0.5, pointerEvents: file ? 'auto' : 'none', transition: 'all 0.3s ease' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Select Target Role</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '12px' }}>
              {roles.map(role => (
                <div 
                  key={role} 
                  className={`role-card ${selectedRole === role ? 'selected' : ''}`}
                  onClick={() => setSelectedRole(role)}
                >
                  {role}
                </div>
              ))}
            </div>
          </section>

          {/* Generate Button */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button 
              className={`btn-primary ${status === 'analyzing' ? 'animate-pulse' : ''}`}
              disabled={!file || !selectedRole || status !== 'idle'}
              onClick={handleGenerate}
            >
              {status === 'analyzing' ? 'Analyzing Resume...' : 'Generate Feedback'}
            </button>
          </div>

          {/* Results Panel */}
          {status !== 'idle' && (
            <section className="glass-panel animate-fade-in-up" style={{ marginTop: '32px', borderLeft: '4px solid var(--accent-color)' }}>
              
              {status === 'analyzing' || !analysis ? (
                // Shimmering Loading State
                <div>
                  <h2 style={{ fontSize: '1.5rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div className="skeleton" style={{ width: '24px', height: '24px', borderRadius: '50%' }}></div>
                    <span className="text-gradient">AI is thinking...</span>
                  </h2>
                  <div style={{ display: 'flex', gap: '24px', marginBottom: '32px' }}>
                    <div className="skeleton" style={{ flex: 1, height: '120px', borderRadius: '12px' }}></div>
                    <div className="skeleton" style={{ flex: 2, height: '120px', borderRadius: '12px' }}></div>
                  </div>
                  <div>
                    <div className="skeleton" style={{ height: '24px', width: '200px', marginBottom: '16px' }}></div>
                    <div className="skeleton" style={{ height: '80px', width: '100%', borderRadius: '8px' }}></div>
                  </div>
                </div>
              ) : (
                // Actual Results State
                <div>
                  <h2 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Analysis Results for {selectedRole}</h2>
                  
                  <div style={{ display: 'flex', gap: '24px', marginBottom: '32px' }}>
                    <div style={{ flex: 1, background: 'rgba(255,255,255,0.02)', padding: '24px', borderRadius: '12px', textAlign: 'center' }}>
                      <div style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--accent-color)', lineHeight: 1 }}>{score}%</div>
                      <div style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Fit Score</div>
                    </div>
                    <div style={{ flex: 2, background: 'rgba(255,255,255,0.02)', padding: '24px', borderRadius: '12px' }}>
                      <h4 style={{ marginBottom: '12px' }}>Missing Skills</h4>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {analysis.missingSkills.map((skill, index) => (
                          <span 
                            key={skill} 
                            className="skill-pill animate-fade-in-up" 
                            style={{ 
                              background: 'rgba(59, 130, 246, 0.15)', 
                              color: '#93c5fd', 
                              border: '1px solid rgba(59, 130, 246, 0.3)',
                              padding: '6px 14px', 
                              borderRadius: '16px', 
                              fontSize: '0.875rem',
                              animationDelay: `${index * 0.1}s`,
                              cursor: 'default'
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{ marginBottom: '32px' }}>
                    <h4 style={{ marginBottom: '12px' }}>Key Improvements</h4>
                    <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px' }}>
                      {analysis.tailoredImprovements.map((imp, idx) => (
                        <li key={idx} style={{ marginBottom: '8px' }}>{imp}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{ marginBottom: '16px' }}>Suggested Bullet Rewrites</h4>
                    {analysis.bulletRewrites.map((rewrite, idx) => (
                      <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '8px', marginBottom: '16px', borderLeft: '2px solid #86efac' }}>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '8px' }}>Original</div>
                        <p style={{ marginBottom: '16px', textDecoration: 'line-through', opacity: 0.7 }}>{rewrite.original}</p>
                        <div style={{ color: '#86efac', fontSize: '0.875rem', marginBottom: '8px', fontWeight: 600 }}>Suggested</div>
                        <p style={{ fontSize: '1.05rem', marginBottom: '8px' }}>{rewrite.suggested}</p>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>Reason: {rewrite.reasoning}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div style={{ marginTop: '32px', textAlign: 'center' }}>
                    <button className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--accent-color)' }} onClick={() => setStatus('idle')}>
                      Analyze Another Resume
                    </button>
                  </div>
                </div>
              )}
            </section>
          )}

        </div>
      </main>
    </>
  );
}
