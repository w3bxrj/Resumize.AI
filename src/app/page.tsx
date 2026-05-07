"use client";

import React, { useState, useEffect, useRef } from 'react';
import { AnalysisOutput } from '@/lib/schema';
import { GroundingOutput } from '@/lib/groundingSchema';

const ROLE_TAXONOMY = {
  "Engineering": [
    "Software Engineer", "Frontend Engineer", "Backend Engineer", "Full Stack Developer",
    "DevOps Engineer", "Cloud Engineer", "Mobile Engineer", "Security Engineer", "Embedded Systems Engineer",
    "QA Engineer", "Site Reliability Engineer", "Infrastructure Engineer", "Systems Architect",
    "Game Developer", "Blockchain Engineer", "Firmware Engineer", "Hardware Engineer", "Network Engineer"
  ],
  "Data & AI": [
    "Data Scientist", "Data Analyst", "Machine Learning Engineer", "AI Researcher", "Data Engineer",
    "NLP Engineer", "Computer Vision Engineer", "MLOps Engineer", "Business Intelligence Analyst",
    "Quantitative Researcher", "Statistician", "Big Data Architect"
  ],
  "Product & Design": [
    "Product Manager", "Product Designer", "UX Researcher", "UI Designer", "Art Director",
    "Graphic Designer", "Motion Designer", "Brand Designer", "Technical Product Manager",
    "Design Systems Lead", "UX Writer", "Product Growth Manager"
  ],
  "Marketing & Sales": [
    "Marketing Manager", "Digital Marketer", "SEO Specialist", "Content Strategist",
    "Social Media Manager", "Growth Hacker", "Account Manager", "Sales Engineer",
    "SDR (Sales Development Rep)", "Account Executive", "Business Development Manager"
  ],
  "Business & Ops": [
    "Business Analyst", "Operations Manager", "Project Manager", "Program Manager",
    "Strategy Consultant", "Supply Chain Manager", "HR Manager", "Recruiter",
    "Customer Success Manager", "Finance Manager", "Financial Analyst", "Accountant"
  ],
  "Education & Research": [
    "Teacher", "Professor", "Academic Researcher", "School Principal",
    "Education Consultant", "Instructional Designer", "Corporate Trainer",
    "Librarian", "Special Education Teacher", "Research Assistant"
  ],
  "Creative & Specialized": [
    "Architect", "Civil Engineer", "Mechanical Engineer", "Content Creator",
    "Video Editor", "Podcast Producer", "Legal Counsel", "Journalist",
    "Medical Doctor", "Nurse Practitioner", "Pharmacist", "Psychologist"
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
  const [grounding, setGrounding] = useState<GroundingOutput | null>(null);
  const [score, setScore] = useState(0);
  const [isHighlighted, setIsHighlighted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // FIX: Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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
    "Synthesizing Committee Insights...",
    "Finalizing Recommendations..."
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  // FIX: Helper to select a role and keep search input in sync
  const selectRole = (role: string) => {
    setSelectedRole(role);
    setSearchTerm(role);
    setIsDropdownOpen(false);
  };

  const handleGenerate = async () => {
    if (!file || !selectedRole) return;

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
    // FIX: Reset grounding and score on every new analysis
    setGrounding(null);
    setScore(0);
    setShowLongWaitMessage(false);

    // FIX: Keep stageInterval ref so it can be cleared in both success and error paths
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

      const sendRequest = async (isRetry = false): Promise<any> => {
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

      setLoadingStage(loadingStages.length - 1);

      // FIX: Clear stageInterval on success path, not just error path
      setTimeout(() => {
        clearInterval(stageInterval);
        setAnalysis(data.analysis);
        setGrounding(data.grounding);
        setStatus('complete');
      }, 800);

    } catch (error: any) {
      clearTimeout(waitTimeout);
      setShowLongWaitMessage(false);
      // FIX: clearInterval is now always called (was missing from success branch before)
      clearInterval(stageInterval);
      console.error(error);
      setStatus('idle');

      const message = error.message || 'AI analysis temporarily unavailable. Please try again.';
      alert(message);
    }
  };

  // Animate score counter when analysis arrives
  useEffect(() => {
    if (status === 'complete' && analysis) {
      setScore(0);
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

  // Auto-scroll to active section
  useEffect(() => {
    if (status === 'analyzing') {
      setTimeout(() => {
        document.getElementById('section-processing')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (status === 'complete') {
      setTimeout(() => {
        document.getElementById('section-results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [status]);

  return (
    <>
      {/* TOP NAVIGATION BAR */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-[50px] border-b border-white/10 transition-all duration-700">
        <div className="flex justify-between items-center px-8 md:px-16 py-6 w-full max-w-[1440px] mx-auto">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full liquid-glass flex items-center justify-center overflow-hidden border border-white/10">
              <img src="/logo.png" alt="Resumize.ai Logo" className="w-full h-full object-cover scale-110" />
            </div>
            <span className="tracking-tighter text-primary" style={{ fontFamily: 'var(--font-instrument-serif)', fontSize: '32px' }}>Resumize.ai</span>
          </div>
          <div className="hidden md:flex items-center gap-8 liquid-glass px-8 py-3 rounded-full">
            <button
              onClick={() => {
                document.getElementById('section-upload')?.scrollIntoView({ behavior: 'smooth' });
                setIsHighlighted(true);
                setTimeout(() => setIsHighlighted(false), 2000);
              }}
              className="tracking-widest uppercase text-white/40 hover:text-primary transition-colors duration-500 text-sm font-semibold cursor-pointer bg-transparent border-none"
            >
              Analyse
            </button>
          </div>
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-primary text-on-primary uppercase tracking-[0.2em] px-8 py-3 rounded-full hover:opacity-90 transition-opacity text-xs font-bold"
          >
            Get Started
          </button>
        </div>
      </nav>

      <main>
        {/* SECTION 1: HERO / UPLOAD */}
        <section id="section-upload" className="relative min-h-screen w-full flex flex-col justify-center items-start overflow-hidden pt-24">
          <div className="absolute inset-0 z-0">
            <video autoPlay className="w-full h-full object-cover object-top scale-[1.2]" loop muted playsInline>
              <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/50"></div>
          </div>

          <div className="relative z-10 w-full max-w-[1440px] mx-auto px-8 md:px-16 mt-12 pb-20">
            <div className="max-w-2xl mx-auto text-center">

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full liquid-glass mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                <span className="uppercase tracking-widest text-xs font-bold">AI Career Intelligence</span>
              </div>

              <h1 className="italic mb-4 leading-tight" style={{ fontFamily: 'var(--font-instrument-serif)', fontSize: 'clamp(40px,6vw,80px)', letterSpacing: '-0.02em' }}>
                Zero-Prompt <br /><span style={{ color: 'rgba(255,255,255,0.35)' }}>Resume</span> Helper
              </h1>
              <p className="text-white/60 mb-12 text-lg leading-relaxed">
                Upload your resume and select your target role to receive instant, intelligent career feedback from our AI hiring panel.
              </p>

              <div
                id="upload-zone"
                className={`upload-zone rounded-2xl p-12 mb-8 ${status !== 'analyzing' ? 'cursor-pointer' : ''} ${isDragging ? 'drag-active' : ''} ${isHighlighted ? 'highlight-active' : ''}`}
                onClick={() => status !== 'analyzing' && fileInputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); if (status !== 'analyzing') setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  if (status !== 'analyzing' && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                    setFile(e.dataTransfer.files[0]);
                  }
                }}
                style={{ opacity: status !== 'analyzing' ? 1 : 0.5 }}
              >
                <input type="file" ref={fileInputRef} className="hidden" accept=".pdf,.docx,.txt" onChange={handleFileChange} />

                {!file ? (
                  <div className="flex flex-col items-center gap-3">
                    <span className="material-symbols-outlined text-blue-400" style={{ fontSize: '40px' }}>upload_file</span>
                    <div>
                      <p className="font-semibold text-white text-lg">Upload your resume</p>
                      <p className="text-white/50 text-sm mt-1">Drag & drop or click to browse (PDF, DOCX, TXT)</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <span className="material-symbols-outlined text-green-400" style={{ fontSize: '40px' }}>description</span>
                    <div>
                      <p className="font-semibold text-white text-lg">{file.name}</p>
                      <p className="text-white/50 text-sm">{(file.size / 1024).toFixed(1)} KB ready for analysis</p>
                    </div>
                  </div>
                )}
              </div>

              {/* FIX: Removed conflicting inline opacity style; used consistent className-driven opacity */}
              <div className={`liquid-glass-strong rounded-2xl p-8 text-left mb-4 transition-opacity ${file ? 'opacity-100' : 'opacity-60 pointer-events-none'}`}>
                <h2 className="text-white font-semibold text-lg mb-5">What role are you targeting?</h2>

                {/* FIX: Dropdown container uses relative positioning; inner dropdown is absolute */}
                <div ref={dropdownRef} className="relative mb-5 z-20" style={{ pointerEvents: status !== 'analyzing' ? 'auto' : 'none' }}>
                  <input
                    type="text"
                    placeholder="Search for a role (e.g. Backend Engineer)..."
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-white/30 text-sm outline-none focus:border-white/40 transition-colors"
                    // FIX: Input always shows the current selection or search text correctly
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setSelectedRole(null);
                      setIsDropdownOpen(true);
                    }}
                    onFocus={() => setIsDropdownOpen(true)}
                    disabled={status === 'analyzing'}
                  />

                  {/* FIX: Dropdown is now absolute so it overlays content instead of pushing layout */}
                  {isDropdownOpen && (
                    <div className="absolute top-full left-0 w-full mt-2 bg-[#1a1c23] border border-white/20 shadow-2xl rounded-xl overflow-hidden z-50 max-h-[260px] overflow-y-auto custom-scrollbar">
                      {Object.keys(filteredTaxonomy).length === 0 ? (
                        <div className="p-4 text-center text-white/50 text-sm">No roles found</div>
                      ) : (
                        Object.entries(filteredTaxonomy).map(([category, roles]) => (
                          <div key={category} className="px-4 py-3 border-b border-white/10 last:border-0">
                            <p className={`text-xs font-bold tracking-widest uppercase mb-2 ${
                              category === 'Engineering' ? 'text-blue-400' :
                              category === 'Product & Design' ? 'text-purple-400' :
                              category === 'Data & AI' ? 'text-teal-400' : 'text-amber-400'
                            }`}>{category}</p>
                            {roles.map(role => (
                              <div
                                key={role}
                                className="role-item text-white/90 text-sm hover:bg-white/10 transition-colors"
                                // FIX: Use selectRole helper which syncs both selectedRole and searchTerm
                                onClick={() => selectRole(role)}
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

                {!selectedRole && !searchTerm && (
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-widest mb-3 font-semibold">Trending Roles</p>
                    <div className="flex flex-wrap gap-2">
                      {TRENDING_ROLES.map(role => (
                        <span
                          key={role}
                          className={`role-pill ${selectedRole === role ? 'selected' : ''}`}
                          // FIX: Use selectRole helper so searchTerm is also set, keeping input in sync
                          onClick={() => status !== 'analyzing' && selectRole(role)}
                          style={{ opacity: status !== 'analyzing' ? 1 : 0.7, pointerEvents: status !== 'analyzing' ? 'auto' : 'none' }}
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {selectedRole && (
                  <div className="flex items-center gap-2 text-green-400 text-sm mt-3">
                    <span className="material-symbols-outlined text-base">check_circle</span> Targeting <strong>{selectedRole}</strong>
                  </div>
                )}
              </div>

              <button
                className="analyze-btn"
                disabled={!file || !selectedRole || status === 'analyzing'}
                onClick={handleGenerate}
              >
                {status === 'analyzing' ? 'Processing...' : 'Analyse Career Fit'}
              </button>
            </div>
          </div>

          <div className="absolute bottom-12 left-0 w-full z-10 px-8 md:px-16 hidden md:block">
            <div className="max-w-[1440px] mx-auto flex items-start gap-12">
              <span className="uppercase tracking-widest opacity-40 text-xs font-bold mt-1">In-Sights</span>
              <div className="grid grid-cols-2 gap-x-12 gap-y-2">
                <span className="text-white/60 hover:text-white transition-opacity cursor-default font-semibold text-sm">Zero Prompting</span>
                <span className="text-white/60 hover:text-white transition-opacity cursor-default font-semibold text-sm">Instant Result</span>
                <span className="text-white/60 hover:text-white transition-opacity cursor-default font-semibold text-sm">Great Accuracy</span>
                <span className="text-white/60 hover:text-white transition-opacity cursor-default font-semibold text-sm">Privacy Assured</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: PROCESSING */}
        {status === 'analyzing' && (
          <section id="section-processing" className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <video autoPlay className="w-full h-full object-cover" loop muted playsInline>
                <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-black/60"></div>
            </div>

            <div className="relative z-10 w-full max-w-[640px] mx-auto px-8 text-center pt-20">

              <div className="liquid-glass px-5 py-2 rounded-full inline-block mb-6">
                <span className="text-sm text-white/70">AI is Processing...</span>
              </div>

              <h2 className="italic text-2xl text-blue-300 mb-8 leading-snug" style={{ fontFamily: 'var(--font-instrument-serif)' }}>
                {loadingStages[loadingStage]}
              </h2>

              <div className="w-full bg-white/10 rounded-full mb-8" style={{ height: '4px' }}>
                <div className="progress-bar-fill" style={{ width: `${((loadingStage + 1) / loadingStages.length) * 100}%` }}></div>
              </div>

              <div className="text-left space-y-3">
                {loadingStages.map((stage, idx) => {
                  let stateClass = 'pending';
                  let icon = 'radio_button_checked';
                  let iconColor = 'rgba(255,255,255,0.15)';

                  if (idx < loadingStage) {
                    stateClass = 'done';
                    icon = 'check_circle';
                    iconColor = '#66bb6a';
                  } else if (idx === loadingStage) {
                    stateClass = 'active';
                    icon = idx < 3 ? 'check_circle' : 'radio_button_checked';
                    iconColor = idx < 3 ? '#66bb6a' : '#4fc3f7';
                  }

                  return (
                    <div key={idx} className={`step-item ${stateClass} flex items-center gap-3`}>
                      <span className="material-symbols-outlined text-base" style={{ color: iconColor }}>{icon}</span>
                      <span className="text-white/50 text-sm">{stage}</span>
                    </div>
                  );
                })}
              </div>

              {showLongWaitMessage && (
                <div className="mt-8 text-blue-400 text-sm bg-blue-500/10 p-4 rounded-xl border border-blue-500/20 inline-block">
                  Analyzing with different AI systems to ensure great results... Please stay with us.
                </div>
              )}
            </div>
          </section>
        )}

        {/* SECTION 3: RESULTS */}
        {status === 'complete' && analysis && (
          <section id="section-results" className="relative min-h-screen w-full overflow-hidden">
            <div className="absolute inset-0 z-0">
              <video autoPlay className="w-full h-full object-cover" loop muted playsInline>
                <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-black/65"></div>
            </div>

            <div className="relative z-10 w-full max-w-[900px] mx-auto px-6 py-32">
              <div className="liquid-glass-strong rounded-2xl p-8 mb-8 flex flex-col sm:flex-row items-center gap-8 text-center sm:text-left">
                <div className="score-ring flex-shrink-0">
                  <svg width="120" height="120" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
                    <circle cx="60" cy="60" r="52" fill="none" stroke="url(#scoreGrad)" strokeWidth="8"
                      strokeDasharray="326.7" strokeDashoffset={`${326.7 - (score / 100) * 326.7}`} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.5s ease-out' }} />
                    <defs>
                      <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#4fc3f7" />
                        <stop offset="100%" stopColor="#66bb6a" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="score-number text-white">{score}%</div>
                </div>
                <div>
                  <p className="text-white/50 text-xs tracking-widest uppercase mb-2">AI Verdict</p>
                  <h2 className="text-3xl font-semibold mb-2" style={{ fontFamily: 'var(--font-instrument-serif)', fontStyle: 'italic', color: getFitLabel(score).color }}>
                    {getFitLabel(score).label}
                  </h2>
                  <p className="text-white/60 text-sm leading-relaxed max-w-xl">
                    The AI analysed your background and identified {analysis.transferableSkills.length} key strengths relevant to the <span className="text-white/80">{selectedRole}</span> role.
                  </p>
                </div>
              </div>

              {/* EVIDENCE GROUNDING TABLE */}
              {grounding && grounding.claims && grounding.claims.length > 0 && (
                <div className="liquid-glass-strong rounded-2xl p-8 mb-8 overflow-x-auto">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-white font-semibold text-xl italic" style={{ fontFamily: 'var(--font-instrument-serif)' }}>Evidence Grounding</h3>
                    <div className="flex items-center gap-2 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                      <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Integrity Score</span>
                      <span className="text-sm font-bold text-primary">{grounding.overallIntegrityScore}%</span>
                    </div>
                  </div>

                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="py-3 px-2 text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Claimed Competency</th>
                        <th className="py-3 px-2 text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Confidence</th>
                        <th className="py-3 px-2 text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">Evidence Grounding</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {grounding.claims.map((claim, idx) => (
                        <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                          <td className="py-4 px-2">
                            <p className="text-white text-sm font-medium">{claim.claim}</p>
                            <p className="text-[10px] text-white/30 uppercase mt-1 tracking-wider">{claim.sourceType}</p>
                          </td>
                          <td className="py-4 px-2">
                            <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded ${
                              claim.confidence === 'high' ? 'bg-green-500/10 text-green-400' :
                              claim.confidence === 'medium' ? 'bg-blue-500/10 text-blue-400' :
                              'bg-amber-500/10 text-amber-400'
                            }`}>
                              {claim.confidence}
                            </span>
                          </td>
                          <td className="py-4 px-2">
                            <p className="text-white/60 text-xs italic leading-relaxed mb-1">"{claim.evidence}"</p>
                            <p className="text-white/30 text-[10px] leading-relaxed">{claim.reasoning}</p>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <h3 className="flex items-center gap-2 text-red-400 font-semibold mb-4 text-lg">
                    <span className="material-symbols-outlined text-base">error</span> Gaps to Close
                  </h3>
                  <div className="space-y-3">
                    {analysis.missingSkills.length === 0 && <p className="text-white/40 text-sm">No significant gaps identified.</p>}
                    {analysis.missingSkills.map((skill, idx) => (
                      <div key={idx} className="gap-tag">{skill}</div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 text-green-400 font-semibold mb-4 text-lg">
                    <span className="material-symbols-outlined text-base">verified</span> Transferable Strengths
                  </h3>
                  <div className="space-y-3">
                    {analysis.transferableSkills.length === 0 && <p className="text-white/40 text-sm">No specific transferable strengths listed.</p>}
                    {analysis.transferableSkills.map((skill, idx) => (
                      <div key={idx} className="strength-tag">{skill}</div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-semibold text-white text-xl mb-4" style={{ fontFamily: 'var(--font-instrument-serif)', fontStyle: 'italic' }}>Strategic Roadmap</h3>
                {analysis.tailoredImprovements.map((imp, idx) => (
                  <div key={idx} className="roadmap-item">
                    <div className="roadmap-num">{idx + 1}</div>
                    <p className="text-white/70 text-sm leading-relaxed">{imp}</p>
                  </div>
                ))}
              </div>

              <div className="mb-8">
                <h3 className="font-semibold text-white text-xl mb-4" style={{ fontFamily: 'var(--font-instrument-serif)', fontStyle: 'italic' }}>Resume Rewrite Suggestions</h3>
                {analysis.bulletRewrites.map((rewrite, idx) => (
                  <div key={idx} className="rewrite-card">
                    <p className="text-xs tracking-widest uppercase text-white/40 mb-2">Original Impact</p>
                    <p className="text-white/40 text-sm mb-4 line-through">{rewrite.original}</p>

                    <p className="text-xs tracking-widest uppercase text-green-400 mb-2">Suggested AI Optimisation</p>
                    <p className="text-white text-base leading-relaxed mb-3">{rewrite.suggested}</p>
                    <p className="text-amber-400 text-xs mb-3 opacity-80">⚠ Verify any metrics above reflect your actual experience before using.</p>

                    <details className="group mt-2">
                      <summary className="text-blue-400 text-sm cursor-pointer list-none flex items-center gap-1.5 font-medium select-none">
                        <span className="group-open:rotate-90 transition-transform text-xs">▶</span> View AI Reasoning
                      </summary>
                      <p className="text-white/50 text-sm mt-3 leading-relaxed border-t border-white/5 pt-3">{rewrite.reasoning}</p>
                    </details>
                  </div>
                ))}
              </div>

              <div className="mb-8">
                <h3 className="flex items-center gap-2 font-semibold text-white text-xl mb-5" style={{ fontFamily: 'var(--font-instrument-serif)', fontStyle: 'italic' }}>
                  <span className="material-symbols-outlined text-blue-400 text-base">shield</span> AI Suggested Career Paths
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {analysis.transitionalRoles.map((trans, idx) => (
                    <div
                      key={idx}
                      className="career-card"
                      style={idx === analysis.transitionalRoles.length - 1 && analysis.transitionalRoles.length % 2 !== 0 ? { gridColumn: '1 / -1', maxWidth: '100%' } : {}}
                    >
                      <h4 className="text-white font-semibold mb-2">{trans.role}</h4>
                      <p className="text-white/55 text-sm leading-relaxed">{trans.reasoning}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button className="reset-btn" onClick={() => {
                setStatus('idle');
                setSearchTerm('');
                setSelectedRole(null);
                setFile(null);
                setAnalysis(null);
                setGrounding(null);
                setScore(0);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}>Analyse Another Path</button>
            </div>
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="w-full py-12 border-t border-white/5 bg-background relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center px-8 md:px-16 gap-6 w-full max-w-[1440px] mx-auto">
          <span className="text-primary tracking-tighter" style={{ fontFamily: 'var(--font-instrument-serif)', fontSize: '32px' }}>w3bxrj</span>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
            <a className="uppercase text-white/25 hover:text-primary transition-colors duration-300 text-xs tracking-[0.2em] font-semibold" href="">Contact</a>
          </div>
          <div className="uppercase text-white/25 text-xs tracking-[0.2em] font-semibold text-center md:text-left">
            Made with ❤️ by w3bxrj
          </div>
        </div>
      </footer>
    </>
  );
}