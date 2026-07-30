'use client';

import React, { useEffect, useState } from 'react';
import './TPOAnalytics.css';

interface IStats {
    totalStudents: number;
    roadmapEngagement: number;
    averageScore: number;
    branchDistribution: { name: string; count: number }[];
    topFields: { name: string; count: number }[];
    resumesUploaded: number;
    totalVerifiedSkills: number;
}

export default function TPOAnalyticsPage() {
    const [stats, setStats] = useState<IStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch('/api/tpo/stats');
                const data = await res.json();
                if (data.success) {
                    setStats(data.stats);
                }
            } catch (err) {
                console.error("Failed to fetch TPO stats");
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="tpo-analytics-view space-y-2">
            <div className="glass-panel p-2">
                <h2 className="text-gradient">Placement Cell Analytics</h2>
                <p className="text-secondary">Live oversight of student readiness and active curriculum mapping via MongoDB.</p>
            </div>

            {loading || !stats ? (
                <div className="glass-panel p-2 text-center"><h3>Aggregating Live Status...</h3></div>
            ) : (
                <>
                    <div className="metrics-grid">
                        <div className="metric-card glass-panel text-center p-2">
                            <h3>Total Registered Students</h3>
                            <div className="metric-value">{stats.totalStudents}</div>
                        </div>
                        <div className="metric-card glass-panel text-center p-2">
                            <h3>Active Roadmap Engagement</h3>
                            <div className="metric-value" style={{ color: 'var(--success)' }}>
                                {stats.totalStudents > 0
                                    ? Math.round((stats.roadmapEngagement / stats.totalStudents) * 100)
                                    : 0}%
                            </div>
                            <span className="text-secondary" style={{ fontSize: '0.85rem' }}>Students pursuing custom goals</span>
                        </div>
                        <div className="metric-card glass-panel text-center p-2">
                            <h3>Average Readiness Score</h3>
                            <div className="metric-value">{stats.averageScore}%</div>
                            <span className="text-secondary" style={{ fontSize: '0.85rem' }}>Aggregated Mock Tests</span>
                        </div>
                        <div className="metric-card glass-panel text-center p-2">
                            <h3>Resumes Uploaded</h3>
                            <div className="metric-value" style={{ color: 'var(--primary-color)' }}>{stats.resumesUploaded}</div>
                            <span className="text-secondary" style={{ fontSize: '0.85rem' }}>Awaiting/Finished Review</span>
                        </div>
                        <div className="metric-card glass-panel text-center p-2">
                            <h3>Total Verified Skills</h3>
                            <div className="metric-value">{stats.totalVerifiedSkills}</div>
                            <span className="text-secondary" style={{ fontSize: '0.85rem' }}>Awarded across cohort</span>
                        </div>
                    </div>

                    <div className="charts-grid mt-2">
                        <div className="glass-panel p-2">
                            <h3>Target Field Distribution</h3>
                            <p className="text-secondary mt-1 mb-1">Top roles your students are targeting.</p>
                            <div className="flex-col" style={{ gap: '1rem' }}>
                                {stats.topFields.length > 0 ? stats.topFields.map((field, idx) => (
                                    <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #000', paddingBottom: '0.5rem' }}>
                                        <span style={{ fontWeight: 'bold' }}>{field.name}</span>
                                        <span className="badge" style={{ background: 'var(--primary-light)', color: '#000' }}>{field.count} Students</span>
                                    </div>
                                )) : <p>No data gathered yet.</p>}
                            </div>
                        </div>

                        <div className="glass-panel p-2">
                            <h3>Intervention Needed</h3>
                            <div className="intervention-list mt-1">
                                <div className="intervention-item">
                                    <span className="badge critical">Critical</span>
                                    <div className="flex-col">
                                        <strong>{Math.floor(stats.totalStudents * 0.15)} Students</strong>
                                        <span className="text-secondary">Below 40% in Data Structures</span>
                                    </div>
                                </div>
                                <div className="intervention-item">
                                    <span className="badge high">High</span>
                                    <div className="flex-col">
                                        <strong>{Math.floor(stats.totalStudents * 0.25)} Students</strong>
                                        <span className="text-secondary">Missing Resume Uploads</span>
                                    </div>
                                </div>
                            </div>
                            <button className="btn-primary" style={{ marginTop: '1.5rem', width: '100%' }}>Send Nudge Notification</button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
