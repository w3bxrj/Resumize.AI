import React from 'react';

export default function Home() {
  return (
    <main className="container" style={{ paddingTop: '64px', paddingBottom: '64px' }}>
      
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
        <section className="glass-panel" style={{ textAlign: 'center', padding: '48px' }}>
          <div style={{ marginBottom: '16px' }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-color)' }}>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="17 8 12 3 7 8"></polyline>
              <line x1="12" y1="3" x2="12" y2="15"></line>
            </svg>
          </div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Upload your resume</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>PDF, DOCX, or TXT up to 5MB</p>
          <button style={{ 
            background: 'var(--accent-color)', 
            color: '#fff', 
            border: 'none', 
            padding: '12px 24px', 
            borderRadius: '8px', 
            fontSize: '1rem', 
            fontWeight: 600, 
            cursor: 'pointer' 
          }}>
            Browse Files
          </button>
        </section>

        {/* Role Selection (Progressively Disclosed) */}
        <section className="glass-panel" style={{ opacity: 0.5, pointerEvents: 'none' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Select Target Role</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '12px' }}>
            {['Software Engineer', 'Product Manager', 'Data Scientist', 'UX Designer'].map(role => (
              <div key={role} style={{ 
                border: '1px solid var(--glass-border)', 
                padding: '12px', 
                borderRadius: '8px', 
                textAlign: 'center',
                cursor: 'pointer'
              }}>
                {role}
              </div>
            ))}
          </div>
        </section>

        {/* Generate Button */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button style={{ 
            background: 'var(--text-primary)', 
            color: 'var(--bg-color)', 
            border: 'none', 
            padding: '16px 32px', 
            borderRadius: '8px', 
            fontSize: '1.125rem', 
            fontWeight: 700, 
            cursor: 'not-allowed',
            opacity: 0.5
          }}>
            Generate Feedback
          </button>
        </div>

        {/* Placeholder Results Panel */}
        <section className="glass-panel" style={{ marginTop: '32px', borderLeft: '4px solid var(--accent-color)' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Analysis Results</h2>
          
          <div style={{ display: 'flex', gap: '24px', marginBottom: '32px' }}>
            <div style={{ flex: 1, background: 'rgba(255,255,255,0.02)', padding: '24px', borderRadius: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--accent-color)' }}>85</div>
              <div style={{ color: 'var(--text-secondary)' }}>Fit Score</div>
            </div>
            <div style={{ flex: 2, background: 'rgba(255,255,255,0.02)', padding: '24px', borderRadius: '12px' }}>
              <h4 style={{ marginBottom: '12px' }}>Missing Skills</h4>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {['Docker', 'GraphQL', 'CI/CD'].map(skill => (
                  <span key={skill} style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#93c5fd', padding: '4px 12px', borderRadius: '16px', fontSize: '0.875rem' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h4 style={{ marginBottom: '16px' }}>Suggested Bullet Rewrites</h4>
            <div style={{ background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '8px' }}>Original</div>
              <p style={{ marginBottom: '16px' }}>Helped build the new API using Node.js.</p>
              <div style={{ color: '#86efac', fontSize: '0.875rem', marginBottom: '8px' }}>Suggested</div>
              <p>Architected and deployed a scalable REST API using Node.js, reducing query latency by 40%.</p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
