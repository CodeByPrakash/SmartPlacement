'use client';

import React, { useState, useEffect } from 'react';

interface IPendingStudent {
    _id: string;
    name: string;
    branch: string;
    resumeUrl: string;
    pendingSkills: string[];
    skills: string[];
}

export default function ResumeReviewPage() {
    const [queue, setQueue] = useState<IPendingStudent[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchQueue = async () => {
        try {
            const res = await fetch('/api/tpo/resumes');
            const data = await res.json();
            if (data.success) {
                setQueue(data.data);
            }
        } catch (err) {
            console.error('Failed to fetch resume queue');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQueue();
    }, []);

    const handleAction = async (studentId: string, action: 'accept' | 'reject') => {
        try {
            const res = await fetch('/api/tpo/resumes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ studentId, action })
            });
            if (res.ok) {
                fetchQueue();
            }
        } catch (err) {
            console.error('Failed skill action');
        }
    };

    return (
        <div className="space-y-2">
            <div className="glass-panel p-2">
                <h2 className="text-gradient">Student Resume Review Queue</h2>
                <p className="text-secondary">Review AI-extracted skills from recently uploaded student resumes. Accepting will inject these skills into their official verified profile.</p>
            </div>

            <div className="queue-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {loading ? <div className="text-center p-2">Loading...</div> : queue.length === 0 ? (
                    <div className="glass-panel p-2 text-center" style={{ gridColumn: '1 / -1' }}>No resumes pending review!</div>
                ) : (
                    queue.map(student => (
                        <div key={student._id} className="glass-panel p-2 flex-col gap-1">
                            <h3>{student.name}</h3>
                            <span className="badge inline-block mb-1">{student.branch}</span>

                            <a href={student.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mb-1" style={{ textAlign: 'center', textDecoration: 'none' }}>
                                View Original Resume
                            </a>

                            <div className="skills-to-verify p-1" style={{ border: '2px dashed #000', background: 'var(--surface-color)' }}>
                                <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>Extracted Pending Skills:</p>
                                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                    {student.pendingSkills.map(s => (
                                        <span key={s} className="badge" style={{ background: 'var(--warning)', color: '#000' }}>{s}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="action-buttons mt-1" style={{ display: 'flex', gap: '1rem' }}>
                                <button className="btn-primary w-full" style={{ background: 'var(--success)' }} onClick={() => handleAction(student._id, 'accept')}>Accept</button>
                                <button className="btn-primary w-full" style={{ background: 'var(--danger)' }} onClick={() => handleAction(student._id, 'reject')}>Reject</button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
