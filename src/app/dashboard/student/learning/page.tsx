'use client';

import React, { useEffect, useState } from 'react';
import './LearningRoadmap.css';

interface IRoadmapCourse {
    _id: string;
    week: string;
    title: string;
    status: 'In Progress' | 'Not Started' | 'Locked' | 'Completed';
    modules: string[];
    progress: number;
    provider: string;
    courseUrl: string;
    targetField: string[];
    tags: string[];
}

export default function LearningRoadmapPage() {
    const [courses, setCourses] = useState<IRoadmapCourse[]>([]);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);
    // Assuming 'user' and 'addNotification' are provided by a context or hook
    // For this exercise, we'll mock 'user' as always present and 'addNotification' as a console log.
    const user = { id: 'mockUserId' }; // Mock user for the purpose of this edit
    const addNotification = (message: string, type: 'success' | 'alert') => {
        console.log(`Notification (${type}): ${message}`);
    };

    // Form State
    const [profile, setProfile] = useState({
        branch: 'Computer Science',
        targetField: 'Full Stack',
        strongLanguage: 'JavaScript',
        weakSubject: 'System Design'
    });

    const fetchCourses = async () => {
        try {
            setLoading(true);
            const res = await fetch('/api/roadmap');
            if (!res.ok) throw new Error('Failed to fetch roadmap data.');
            const result = await res.json();

            if (result.success && result.data.length > 0) {
                setCourses(result.data);
            }
        } catch (err: any) {
            setError(err.message || 'Something went wrong fetching from MongoDB.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        setGenerating(true);
        setError(null);
        try {
            const res = await fetch('/api/roadmap', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(profile)
            });
            const result = await res.json();
            if (!res.ok || !result.success) throw new Error(result.error);

            // Update the courses list with the newly generated roadmap
            setCourses(result.data);
        } catch (err: any) {
            setError(err.message || 'Failed to generate roadmap.');
        } finally {
            setGenerating(false);
        }
    };

    const handleComplete = async (courseId: string, tags: string[]) => {
        try {
            const res = await fetch(`/api/roadmap/${courseId}/complete`, { method: 'POST' });
            const data = await res.json();
            if (data.success) {
                // Instantly notify student they gained verified skills
                addNotification(`Successfully completed module! Skills verified: ${tags.join(', ')}`, 'success');
                // Refresh roadmap
                fetchCourses(); // Changed from fetchRoadmap() to fetchCourses()
            } else {
                addNotification(data.error || 'Failed to complete module', 'alert');
            }
        } catch (err: any) { // Added any type for err
            addNotification('Network error while completing module.', 'alert');
        }
    };

    if (!user) return <div className="p-2">Loading...</div>;

    return (
        <div className="learning-roadmap-view space-y-2">
            <div className="header-section text-center p-2 mb-2">
                <h2 className="text-gradient">Personalized Learning Roadmap</h2>
                <p className="text-secondary">Curated based on your skill gaps. Powered by GeeksForGeeks and Live DB.</p>
            </div>

            <div className="generator-card glass-panel p-2 mb-2">
                <h3>Generate Dynamic Roadmap</h3>
                <p className="text-secondary mb-1">Fill out your profile to get a highly customized GeeksForGeeks path.</p>
                <form onSubmit={handleGenerate} className="profile-form">
                    <div className="form-group">
                        <label>Current Branch</label>
                        <select value={profile.branch} onChange={e => setProfile({ ...profile, branch: e.target.value })}>
                            <option>Computer Science</option>
                            <option>Information Technology</option>
                            <option>Electronics & Communication</option>
                            <option>Mechanical Engineering</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Target Field</label>
                        <select value={profile.targetField} onChange={e => setProfile({ ...profile, targetField: e.target.value })}>
                            <option>Full Stack</option>
                            <option>Data Science</option>
                            <option>Backend</option>
                            <option>Frontend</option>
                            <option>Core Engineering</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Strong Language</label>
                        <select value={profile.strongLanguage} onChange={e => setProfile({ ...profile, strongLanguage: e.target.value })}>
                            <option>JavaScript</option>
                            <option>Python</option>
                            <option>Java</option>
                            <option>C++</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Weak Subject to Improve</label>
                        <select value={profile.weakSubject} onChange={e => setProfile({ ...profile, weakSubject: e.target.value })}>
                            <option>System Design</option>
                            <option>DSA</option>
                            <option>DBMS</option>
                            <option>OS / Networks</option>
                        </select>
                    </div>
                    <button type="submit" className="btn-primary mt-1" disabled={generating} style={{ gridColumn: '1 / -1' }}>
                        {generating ? 'Generating via MongoDB...' : 'Generate New Roadmap'}
                    </button>
                </form>
            </div>

            <div className="glass-panel p-2">
                {loading || generating ? (
                    <div className="text-center p-2"><h3 className="text-secondary">Loading courses from MongoDB...</h3></div>
                ) : error ? (
                    <div className="text-center p-2 badge" style={{ background: 'var(--danger)', color: '#fff' }}>
                        <h3>Database Error</h3>
                        <p>{error}</p>
                        <p className="mt-1" style={{ fontSize: '0.85rem' }}>Make sure mongod is running locally and URI is valid.</p>
                    </div>
                ) : courses.length === 0 ? (
                    <div className="text-center p-2">
                        <h3>No Roadmap Found</h3>
                        <p className="text-secondary">Use the generator above to create your first customized roadmap.</p>
                    </div>
                ) : (
                    <div className="roadmap-timeline">
                        {courses.map((item, index) => (
                            <div key={item._id || index} className={`roadmap-node ${item.progress > 0 ? 'active' : ''}`}>
                                <div className="node-marker">
                                    <div className="inner-dot"></div>
                                </div>
                                <div className="node-content glass-panel">
                                    <div className="node-header">
                                        <span className="week-label">{item.week}</span>
                                        <span className={`status-badge ${item.status.toLowerCase().replace(' ', '-')}`}>
                                            {item.status}
                                        </span>
                                    </div>
                                    <h3>{item.title}</h3>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                                        <span className="badge" style={{ fontSize: '0.7rem', background: '#000', color: '#fff' }}>
                                            Powered by {item.provider}
                                        </span>
                                        {item.targetField && item.targetField[0] && (
                                            <span className="badge" style={{ fontSize: '0.7rem', background: 'var(--primary-color)', color: '#fff' }}>
                                                {item.targetField[0]}
                                            </span>
                                        )}
                                    </div>

                                    <ul className="module-list">
                                        {item.modules.map((mod, i) => (
                                            <li key={i}>
                                                <span className="bullet"></span>
                                                {mod}
                                            </li>
                                        ))}
                                    </ul>

                                    {item.progress > 0 && (
                                        <div className="course-progress">
                                            <div className="progress-bar-bg" style={{ height: '8px', background: 'var(--surface-color-light)', border: '1px solid #000' }}>
                                                <div className="progress-bar-fill" style={{ width: `${item.progress}%`, background: 'var(--primary-color)', height: '100%' }}></div>
                                            </div>
                                            <span className="text-secondary" style={{ fontSize: '0.85rem' }}>{item.progress}% Completed</span>
                                        </div>
                                    )}

                                    <button
                                        className="btn-primary"
                                        style={{ marginTop: '1rem', opacity: item.status === 'Locked' ? 0.5 : 1 }}
                                        disabled={item.status === 'Locked'}
                                        onClick={() => {
                                            if (item.courseUrl) window.open(item.courseUrl, '_blank')
                                        }}
                                    >
                                        {item.status === 'Locked' ? 'Locked' : 'Continue Course'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
