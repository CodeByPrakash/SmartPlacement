'use client';

import React, { useState } from 'react';
import './Prediction.css';

export default function PredictionPage() {
    const [uploaded, setUploaded] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setAnalyzing(true);
            setTimeout(() => {
                setAnalyzing(false);
                setUploaded(true);
            }, 2000); // Simulate processing delay
        }
    };

    const handleReset = () => {
        setUploaded(false);
        setAnalyzing(false);
    };

    return (
        <div className="prediction-view">
            <div className="header-section mb-2">
                <h2 className="text-gradient" style={{ fontSize: '2rem' }}>Placement Prediction & Analysis</h2>
                <p className="text-secondary" style={{ fontSize: '1.1rem' }}>Upload your academic and extracurricular CSV data to generate a placement offer rate prediction.</p>
            </div>

            {!uploaded && !analyzing && (
                <div className="upload-zone text-center glass-panel">
                    <div className="upload-icon">📊</div>
                    <h3>Upload Data Format (.csv/.xlsx)</h3>
                    <p className="text-secondary mb-2 mt-1">Include CGPA, Projects, Certifications, and Past Internship history for highest accuracy.</p>
                    <label className="btn-primary" style={{ cursor: 'pointer' }}>
                        Upload Dataset
                        <input type="file" accept=".csv,.xlsx" hidden onChange={handleUpload} />
                    </label>
                </div>
            )}

            {analyzing && (
                <div className="analyzing-state glass-panel text-center p-2">
                    <div className="spinner"></div>
                    <h3 className="mt-2">Running Predictive Models...</h3>
                    <p className="text-secondary mt-1">Analyzing features against 10,000+ past placement records.</p>
                </div>
            )}

            {uploaded && !analyzing && (
                <div className="results-view animate-fade-in">

                    <div className="dash-grid">
                        <div className="glass-panel p-2 flex-col items-center text-center">
                            <h3 className="mb-1">Predicted Offer Rate</h3>
                            <div className="pie-chart-container">
                                <div className="pie-chart success-chart" style={{ '--val': 82 } as React.CSSProperties}>
                                    <span>82%</span>
                                </div>
                            </div>
                            <p className="mt-2 text-secondary">
                                You have a <strong>High Probability</strong> of receiving an offer within the first 3 months of placements.
                            </p>
                        </div>

                        <div className="glass-panel p-2">
                            <h3 className="mb-2">Key Factor Analysis</h3>
                            <div className="factor-graphs">

                                <div className="bar-group">
                                    <span className="bar-label">CGPA (8.2)</span>
                                    <div className="bar-track">
                                        <div className="bar-fill" style={{ width: '85%', background: 'var(--primary-color)' }}></div>
                                    </div>
                                    <span className="badge" style={{ background: 'var(--success)', color: '#fff' }}>+High Impact</span>
                                </div>

                                <div className="bar-group">
                                    <span className="bar-label">Projects (3)</span>
                                    <div className="bar-track">
                                        <div className="bar-fill" style={{ width: '70%', background: 'var(--info)' }}></div>
                                    </div>
                                    <span className="badge" style={{ background: 'var(--success)', color: '#fff' }}>+Positive</span>
                                </div>

                                <div className="bar-group">
                                    <span className="bar-label">Internships (0)</span>
                                    <div className="bar-track">
                                        <div className="bar-fill" style={{ width: '20%', background: 'var(--danger)' }}></div>
                                    </div>
                                    <span className="badge" style={{ background: 'var(--danger)', color: '#fff' }}>-Low Impact</span>
                                </div>

                            </div>
                        </div>
                    </div>

                    <div className="glass-panel mt-2 p-2 flex-row justify-between items-center" style={{ display: 'flex' }}>
                        <div>
                            <h3 style={{ margin: 0 }}>Need higher accuracy?</h3>
                            <p className="text-secondary mt-1" style={{ margin: 0 }}>Ensure your dataset matches the specific header format.</p>
                        </div>
                        <button className="btn-primary" onClick={handleReset}>Run Another Prediction</button>
                    </div>
                </div>
            )}
        </div>
    );
}
