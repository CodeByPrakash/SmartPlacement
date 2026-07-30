'use client';

import React, { useState } from 'react';
import './Resume.css';

export default function ResumeScorerPage() {
    const [isHovering, setIsHovering] = useState(false);
    const [uploaded, setUploaded] = useState(false);

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setTimeout(() => setUploaded(true), 1500); // Simulate processing
        }
    };

    return (
        <div className="resume-scorer-view">
            <div className="header-section mb-2">
                <h2 className="text-gradient">AI Resume Scorer</h2>
                <p className="text-secondary">Upload your latest resume to get instant feedback and formatting suggestions.</p>
            </div>

            {!uploaded ? (
                <div
                    className={`upload-zone glass-panel ${isHovering ? 'drag-over' : ''}`}
                    onDragOver={(e) => { e.preventDefault(); setIsHovering(true); }}
                    onDragLeave={() => setIsHovering(false)}
                    onDrop={(e) => { e.preventDefault(); setIsHovering(false); setTimeout(() => setUploaded(true), 1500); }}
                >
                    <div className="upload-icon">📄</div>
                    <h3>Drag & Drop your resume here</h3>
                    <p className="text-secondary mb-1">Supports PDF, DOCX (Max 5MB)</p>
                    <label className="btn-primary" style={{ cursor: 'pointer' }}>
                        Browse Files
                        <input type="file" accept=".pdf,.doc,.docx" hidden onChange={handleUpload} />
                    </label>
                </div>
            ) : (
                <div className="results-view animate-fade-in">
                    <div className="score-overview glass-panel flex-row">
                        <div className="score-left">
                            <h3>Overall ATS Score</h3>
                            <div className="large-score text-success">85<span>/100</span></div>
                            <p className="text-secondary">Great potential! A few minor tweaks will make it perfect.</p>
                        </div>
                        <div className="score-right">
                            <button className="btn-primary" onClick={() => setUploaded(false)}>Upload New Version</button>
                        </div>
                    </div>

                    <div className="feedback-grid mt-2">
                        <div className="feedback-card glass-panel border-success">
                            <div className="feedback-header">
                                <span className="icon">✅</span>
                                <h4>Impact & Keywords</h4>
                            </div>
                            <p>Excellent use of action verbs. Strong match with target roles (Software Engineering).</p>
                        </div>

                        <div className="feedback-card glass-panel border-warning">
                            <div className="feedback-header">
                                <span className="icon">⚠️</span>
                                <h4>Quantifiable Results</h4>
                            </div>
                            <p>Add more numbers to your achievements (e.g., "Increased performance by 20%").</p>
                        </div>

                        <div className="feedback-card glass-panel border-danger">
                            <div className="feedback-header">
                                <span className="icon">❌</span>
                                <h4>Formatting Issues</h4>
                            </div>
                            <p>The margins are slightly narrow, which might confuse some ATS parsers.</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
