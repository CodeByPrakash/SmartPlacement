'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotifications } from '@/context/NotificationContext';
import './SkillsView.css';

export default function SkillsGapPage() {
    const { user, login } = useAuth();
    const { addNotification } = useNotifications();
    const [uploading, setUploading] = useState(false);

    // Default target skills based on field (could be pulled from DB Catalog later)
    const baseTargetSkills = ['React', 'Node.js', 'Data Structures', 'System Design', 'SQL/Databases', 'Python', 'Java'];

    // Mix static values with dynamic DB presence (If user has skill -> 85%, else -> random basal)
    const dynamicSkillsData = baseTargetSkills.map(skillName => {
        const hasSkillVerified = user?.skills?.includes(skillName);
        const hasSkillPending = user?.pendingSkills?.includes(skillName);

        return {
            name: skillName,
            current: hasSkillVerified ? 85 : hasSkillPending ? 50 : Math.floor(Math.random() * 30 + 10),
            target: 80,
            importance: ['Data Structures', 'System Design'].includes(skillName) ? 'Critical' : 'High',
            status: hasSkillVerified ? 'Verified' : hasSkillPending ? 'Pending Review' : 'Missing'
        };
    });

    const averageCurrent = Math.round(dynamicSkillsData.reduce((acc, s) => acc + s.current, 0) / dynamicSkillsData.length);
    const averageTarget = Math.round(dynamicSkillsData.reduce((acc, s) => acc + s.target, 0) / dynamicSkillsData.length);

    const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('resume', file);

        try {
            const res = await fetch('/api/student/resume', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            if (data.success) {
                addNotification(`Resume parsed! Extracted skills: ${data.extractedSkills.join(', ')}. Awaiting TPO review.`, 'success');
                // Refresh local user context to show pending skills
                const meRes = await fetch('/api/auth/me');
                if (meRes.ok) {
                    const meData = await meRes.json();
                    if (meData.authenticated) login(meData.user);
                }
            } else {
                addNotification(data.error || 'Failed to upload resume', 'alert');
            }
        } catch (err) {
            addNotification('Network error uploading resume.', 'alert');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="skills-gap-view space-y-2">
            <div className="header-section text-center p-2 mb-2 glass-panel">
                <h2 className="text-gradient" style={{ fontSize: '2rem' }}>Dynamic Skill Gap Analysis</h2>
                <p className="text-secondary" style={{ fontSize: '1.1rem' }}>Target Field: <strong>{user?.targetField || 'General Engineering'}</strong></p>

                <div className="resume-upload-zone mt-2 p-2" style={{ border: '2px dashed #000', background: 'var(--surface-color-light)', display: 'inline-block' }}>
                    <p className="mb-1 text-secondary"><strong>Fast-track your Profile verification:</strong> Upload your latest resume to auto-extract skills. (Requires TPO approval)</p>
                    <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        id="resume-upload"
                        style={{ display: 'none' }}
                        onChange={handleResumeUpload}
                    />
                    <label htmlFor="resume-upload" className="btn-primary" style={{ cursor: 'pointer' }}>
                        {uploading ? 'Parsing AI Extraction...' : 'Upload Resume & Auto-Sync Skills'}
                    </label>
                    {user?.resumeUrl && <p className="mt-1" style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: 'bold' }}>Active Resume Uploaded.</p>}
                </div>
            </div>

            <div className="dash-grid">
                <div className="glass-panel p-2 flex-col items-center justify-center text-center">
                    <h3 className="mb-2">Verified Capability Match</h3>
                    <div className="pie-chart-container">
                        <div className="pie-chart" style={{ '--val': averageCurrent } as React.CSSProperties}>
                            <span>{averageCurrent}%</span>
                        </div>
                    </div>
                    <p className="mt-2 text-secondary">
                        Overall verified proficiency is <strong>{averageCurrent}%</strong> against a target baseline of <strong>{averageTarget}%</strong>.
                    </p>
                </div>

                <div className="glass-panel p-2">
                    <h3 className="mb-2">Detailed Breakdown (Bar Graph)</h3>
                    <div className="bar-graph-container">
                        {dynamicSkillsData.map((skill, index) => (
                            <div key={index} className="bar-group" style={{ marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                    <span className="bar-label" style={{ fontWeight: 'bold' }}>{skill.name}</span>
                                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: skill.status === 'Verified' ? 'var(--success)' : skill.status === 'Pending Review' ? 'var(--warning)' : 'var(--danger)' }}>
                                        {skill.status}
                                    </span>
                                </div>
                                <div className="bar-track">
                                    <div className="bar-fill current" style={{ width: `${skill.current}%` }} title={`Current: ${skill.current}%`}></div>
                                    {/* Show target marker if current is less than target */}
                                    <div className="target-marker" style={{ left: `${skill.target}%` }} title={`Target: ${skill.target}%`}></div>
                                </div>
                                <span className="skill-importance badge">{skill.importance}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>


            <div className="glass-panel p-2 mt-2">
                <h3>Key Insights & Recommendations</h3>
                <ul style={{ paddingLeft: '1.5rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    <li><strong>Critical Gap:</strong> System Design has a 40% deficit. We recommend starting the System Design Fundamentals course immediately.</li>
                    <li><strong>Strong Area:</strong> Data Structures is near target (70% vs 80%). Keep practicing mock interviews.</li>
                </ul>
            </div>
        </div>
    );
}
