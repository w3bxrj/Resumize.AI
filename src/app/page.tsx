"use client";

import React, { useState, useEffect, useRef } from 'react';
import { AnalysisOutput } from '@/lib/schema';

const ROLE_TAXONOMY = {
  "Engineering": [
    "Software Engineer", "Frontend Engineer", "Backend Engineer", "Full Stack Developer", 
    "DevOps Engineer", "Cloud Engineer", "Mobile Engineer", "Security Engineer", "Embedded Systems Engineer"
  ],
  "Data & AI": [
    "Data Scientist", "Data Analyst", "Machine Learning Engineer", "AI Researcher", "Data Engineer"
  ],
  "Product & Design": [
    "Product Manager", "Product Designer", "UX Researcher", "UI Designer", "Art Director"
  ],
  "Business & Ops": [
    "Business Analyst", "Operations Manager", "Project Manager", "Sales Engineer", "Marketing Manager"
  ]
};

const TRENDING_ROLES = ["Software Engineer", "Product Manager", "Data Scientist", "UX Designer", "Full Stack Developer"];

export default function Home() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'complete'>('idle');
  const [loadingStage, setLoadingStage] = useState(0);
  const [showLongWaitMessage, setShowLongWaitMessage] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisOutput | null>(null);
  const [score, setScore] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getFitLabel = (score: number) => {
    if (score >= 75) return { label: 'Strong Match', color: '#86efac' };
    if (score >= 55) return { label: 'Moderate Match', color: '#93c5fd' };
    if (score >= 35) return { label: 'Emerging Match', color: '#fcd34d' };
    return { label: 'Exploratory Match', color: '#fca5a5' };
  };

  const filteredTaxonomy = Object.entries(ROLE_TAXONOMY).reduce((acc, [category, roles]) => {
    const matchingRoles = roles.filter(role => 
      role.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (matchingRoles.length > 0) acc[category] = matchingRoles;
    return acc;
  }, {} as Record<string, string[]>);

  const loadingStages = [
    "Uploading Resume...",
    "Extracting Experience...",
    "Convening AI Hiring Panel...",
    "Committee Member: Groq evaluating technical alignment...",
    "Committee Member: GPT OSS mapping career strategy...",
    "Committee Member: Tencent reviewing impact & clarity...",
    "Synthesizing Committee Insights...",
    "Finalizing Recommendations..."
  ];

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
    setLoadingStage(0);
    setAnalysis(null);
    setScore(0);
    setShowLongWaitMessage(false);
    
    // Start loading stage simulation
    const stageInterval = setInterval(() => {
      setLoadingStage(prev => {
        if (prev < loadingStages.length - 1) return prev + 1;
        return prev;
      });
    }, 1000);

    const waitTimeout = setTimeout(() => setShowLongWaitMessage(true), 8000);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('role', selectedRole);
      
      const sendRequest = async (isRetry = false) => {
        const res = await fetch('/api/extract', {
          method: 'POST',
          body: formData,
        });

        if (res.status === 503 && !isRetry) {
          console.log("Client: AI is busy, retrying in 2s...");
          await new Promise(r => setTimeout(r, 2000));
          return sendRequest(true);
        }

        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          throw new Error(errorData.error || 'Failed to process document');
        }

        return res.json();
      };

      const data = await sendRequest();
      clearTimeout(waitTimeout);
      setShowLongWaitMessage(false);
      
      // Ensure the "Finalizing" stage is seen
      setLoadingStage(loadingStages.length - 1);
      setTimeout(() => {
        clearInterval(stageInterval);
        setAnalysis(data.analysis);
        setStatus('complete');
      }, 800);

    } catch (error: any) {
      clearTimeout(waitTimeout);
      setShowLongWaitMessage(false);
      clearInterval(stageInterval);
      console.error(error);
      setStatus('idle');
      
      const message = error.message?.includes('busy') 
        ? "AI systems are currently under heavy load. Please wait a moment and try again." 
        : (error.message || 'An unexpected error occurred. Please try again.');
        
      alert(message);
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
            Upload your resume and select your target role to get instant, intelligent feedback.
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
          <section className="glass-panel" style={{ opacity: file ? 1 : 0.5, pointerEvents: file ? 'auto' : 'none', transition: 'all 0.3s ease', position: 'relative', zIndex: 10 }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>What role are you targeting?</h3>
            
            {/* Search Input */}
            <div style={{ position: 'relative', marginBottom: '20px' }}>
              <input 
                type="text" 
                placeholder="Search for a role (e.g. Backend Engineer)..."
                className="glass-panel"
                style={{ width: '100%', padding: '16px 20px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', outline: 'none' }}
                value={selectedRole || searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setSelectedRole(null);
                  setIsDropdownOpen(true);
                }}
                onFocus={() => setIsDropdownOpen(true)}
              />
              
              {isDropdownOpen && (
                <div 
                  className="glass-panel" 
                  style={{ 
                    position: 'absolute', 
                    top: 'calc(100% + 8px)', 
                    left: 0, 
                    right: 0, 
                    maxHeight: '300px', 
                    overflowY: 'auto', 
                    zIndex: 100, 
                    padding: '8px', 
                    background: 'rgba(11, 15, 25, 0.95)',
                    backdropFilter: 'blur(20px)'
                  }}
                >
                  {Object.keys(filteredTaxonomy).length === 0 ? (
                    <div style={{ padding: '16px', textAlign: 'center', color: 'var(--text-secondary)' }}>No roles found matching "{searchTerm}"</div>
                  ) : (
                    Object.entries(filteredTaxonomy).map(([category, roles]) => (
                      <div key={category} style={{ marginBottom: '12px' }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-color)', textTransform: 'uppercase', padding: '8px 12px', letterSpacing: '0.05em' }}>{category}</div>
                        {roles.map(role => (
                          <div 
                            key={role} 
                            style={{ padding: '10px 12px', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s' }}
                            className="role-item-hover"
                            onClick={() => {
                              setSelectedRole(role);
                              setSearchTerm(role);
                              setIsDropdownOpen(false);
                            }}
                          >
                            {role}
                          </div>
                        ))}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Trending Roles */}
            {!selectedRole && !searchTerm && (
              <>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>Trending Roles</div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {TRENDING_ROLES.map(role => (
                    <div 
                      key={role} 
                      className={`role-card ${selectedRole === role ? 'selected' : ''}`}
                      style={{ padding: '8px 16px', fontSize: '0.9rem' }}
                      onClick={() => setSelectedRole(role)}
                    >
                      {role}
                    </div>
                  ))}
                </div>
              </>
            )}

            {selectedRole && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#86efac', fontSize: '0.875rem', marginTop: '12px' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                Targeting <strong>{selectedRole}</strong>
              </div>
            )}
          </section>

          {/* Generate Button */}
          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
            <button 
              className={`btn-primary ${status === 'analyzing' ? 'animate-pulse' : ''}`}
              disabled={!file || !selectedRole || status !== 'idle'}
              onClick={handleGenerate}
            >
              {status === 'analyzing' ? 'AI is Processing...' : 'Analyze Career Fit'}
            </button>
          </div>

          {/* Results Panel */}
          {status !== 'idle' && (
            <section className="glass-panel animate-fade-in-up" style={{ marginTop: '32px', borderLeft: '4px solid var(--accent-color)' }}>
              
              {status === 'analyzing' || !analysis ? (
                // AI Perception Loading State
                <div style={{ textAlign: 'center', padding: '60px 0' }}>
                  <div className="ai-orb"></div>
                  <h2 style={{ fontSize: '1.75rem', marginBottom: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
                    <span className="text-gradient" style={{ transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)', opacity: 1 }}>
                      {loadingStages[loadingStage]}
                    </span>
                  </h2>
                  <div style={{ width: '100%', maxWidth: '400px', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', margin: '0 auto 40px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        width: `${((loadingStage + 1) / loadingStages.length) * 100}%`, 
                        height: '100%', 
                        background: 'linear-gradient(to right, #3b82f6, #8b5cf6)', 
                        transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
                        boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)'
                      }} 
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {loadingStages.map((stage, idx) => (
                      <div key={idx} style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        gap: '10px', 
                        fontSize: '0.9rem', 
                        opacity: idx === loadingStage ? 1 : idx < loadingStage ? 0.6 : 0.2,
                        color: idx < loadingStage ? '#86efac' : idx === loadingStage ? 'var(--text-primary)' : 'var(--text-secondary)', 
                        transition: 'all 0.4s',
                        transform: idx === loadingStage ? 'scale(1.05)' : 'scale(1)'
                      }}>
                         {idx < loadingStage ? (
                           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                         ) : idx === loadingStage ? (
                           <div className="animate-pulse" style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-color)', boxShadow: '0 0 10px var(--accent-color)' }}></div>
                         ) : (
                           <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}></div>
                         )}
                         {stage}
                      </div>
                    ))}
                  </div>
                  {showLongWaitMessage && (
                    <div className="animate-fade-in" style={{ marginTop: '32px', color: 'var(--accent-color)', fontSize: '0.875rem', background: 'rgba(59, 130, 246, 0.05)', padding: '12px', borderRadius: '8px', border: '1px solid rgba(59, 130, 246, 0.2)', display: 'inline-block' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div className="animate-spin" style={{ width: '12px', height: '12px', border: '2px solid transparent', borderTopColor: 'currentColor', borderRadius: '50%' }}></div>
                        Analyzing with backup AI systems... Please stay with us.
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                // Actual Results State
                <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
                  
                  {/* Top Summary Card */}
                  <div className="glass-panel animate-fade-in-up" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '32px', display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="120" height="120" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                        <circle cx="50" cy="50" r="45" fill="none" stroke={getFitLabel(score).color} strokeWidth="8" strokeDasharray={`${(score / 100) * 282.6} 282.6`} strokeDashoffset="0" strokeLinecap="round" transform="rotate(-90 50 50)" style={{ transition: 'stroke-dasharray 1s ease-out' }} />
                      </svg>
                      <div style={{ position: 'absolute', fontSize: '1.75rem', fontWeight: 800 }}>{score}%</div>
                    </div>
                    <div style={{ flex: 1, minWidth: '300px' }}>
                      <div style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: '4px' }}>AI Verdict</div>
                      <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: getFitLabel(score).color, marginBottom: '8px' }}>{getFitLabel(score).label}</h2>
                      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        The AI analyzed your background and identified {analysis.transferableSkills.length} key strengths relevant to the {selectedRole} role.
                      </p>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
                     {/* Missing Skills */}
                     <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <h4 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem' }}>
                           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fca5a5" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                           Gaps to Close
                        </h4>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                           {analysis.missingSkills.map((skill, idx) => (
                              <span key={idx} className="skill-pill" style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '6px 14px', borderRadius: '16px', fontSize: '0.875rem' }}>{skill}</span>
                           ))}
                        </div>
                     </div>
                     {/* Transferable Skills */}
                     <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <h4 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem' }}>
                           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#86efac" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                           Transferable Strengths
                        </h4>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                           {analysis.transferableSkills.map((skill, idx) => (
                              <span key={idx} className="skill-pill" style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#86efac', border: '1px solid rgba(34, 197, 94, 0.2)', padding: '6px 14px', borderRadius: '16px', fontSize: '0.875rem' }}>{skill}</span>
                           ))}
                        </div>
                     </div>
                  </div>

                  <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <h4 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>Strategic Roadmap</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {analysis.tailoredImprovements.map((imp, idx) => (
                        <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: '16px', alignItems: 'center' }}>
                           <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700 }}>{idx + 1}</div>
                           <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{imp}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                    <h4 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>Resume Rewrite Suggestions</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      {analysis.bulletRewrites.map((rewrite, idx) => (
                        <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', padding: '24px', borderRadius: '16px', borderLeft: '4px solid #86efac', transition: 'all 0.3s' }}>
                          <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>Original Impact</div>
                          <p style={{ marginBottom: '20px', textDecoration: 'line-through', opacity: 0.6, fontSize: '0.95rem' }}>{rewrite.original}</p>
                          
                          <div style={{ color: '#86efac', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', fontWeight: 700 }}>Suggested AI Optimization</div>
                          <p style={{ fontSize: '1.1rem', marginBottom: '16px', fontWeight: 500, lineHeight: 1.5 }}>{rewrite.suggested}</p>
                          
                          <details style={{ marginTop: '16px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '16px' }}>
                            <summary style={{ fontSize: '0.8rem', color: 'var(--accent-color)', cursor: 'pointer', fontWeight: 600, userSelect: 'none' }}>View AI Reasoning</summary>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '12px', lineHeight: 1.6, background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '8px' }}>
                              {rewrite.reasoning}
                            </div>
                          </details>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                    <h4 style={{ marginBottom: '20px', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                      AI Suggested Career Paths
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                      {analysis.transitionalRoles.map((trans, idx) => (
                        <div key={idx} style={{ background: 'rgba(59, 130, 246, 0.05)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(59, 130, 246, 0.1)', transition: 'all 0.3s' }} className="skill-pill">
                           <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px', fontSize: '1rem' }}>{trans.role}</div>
                           <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{trans.reasoning}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div style={{ marginTop: '16px', textAlign: 'center' }}>
                    <button className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--accent-color)', padding: '12px 32px' }} onClick={() => {
                      setStatus('idle');
                      setSearchTerm('');
                      setSelectedRole(null);
                    }}>
                      Analyze Another Path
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
