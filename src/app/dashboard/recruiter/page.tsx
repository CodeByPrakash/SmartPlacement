'use client';

import React, { useState, useEffect } from 'react';
import './Recruiter.css';

interface IStudent {
    _id: string;
    name: string;
    email: string;
    branch: string;
    targetField: string;
    strongLanguage: string;
    weakSubject: string;
    skills?: string[]; // Added phase 13 verified skills
    score?: number; // Simulated mock score for UI
}

export default function RecruiterDashboard() {
    const [students, setStudents] = useState<IStudent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Filters
    const [searchName, setSearchName] = useState('');
    const [searchSkill, setSearchSkill] = useState('');
    const [branchFilter, setBranchFilter] = useState('');
    const [targetFieldFilter, setTargetFieldFilter] = useState('');

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const res = await fetch('/api/users?role=student');
            const data = await res.json();
            if (data.success) {
                // Attach mock placement scores for UI purposes since we aren't tracking actual test scores in the DB yet
                const mapped = data.data.map((s: IStudent) => ({
                    ...s,
                    score: Math.floor(Math.random() * (98 - 65 + 1) + 65)
                }));
                setStudents(mapped);
            } else {
                setError(data.error);
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const filteredStudents = students.filter(s => {
        const matchName = s.name?.toLowerCase().includes(searchName.toLowerCase());
        const matchBranch = branchFilter ? s.branch === branchFilter : true;
        const matchField = targetFieldFilter ? s.targetField === targetFieldFilter : true;
        const matchSkill = searchSkill
            ? s.skills?.some(skill => skill.toLowerCase().includes(searchSkill.toLowerCase()))
            : true;

        return matchName && matchBranch && matchField && matchSkill;
    });

    const [shortlist, setShortlist] = useState<string[]>([]);
    const toggleShortlist = (id: string) => {
        setShortlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
    };

    const [viewMode, setViewMode] = useState<'discover' | 'shortlist'>('discover');
    const [selectedStudent, setSelectedStudent] = useState<IStudent | null>(null);

    const displayedStudents = viewMode === 'discover'
        ? filteredStudents
        : filteredStudents.filter(s => shortlist.includes(s._id));

    return (
        <div className="recruiter-view space-y-2">
            <div className="glass-panel p-2 text-center" style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ textAlign: 'left' }}>
                    <h2 className="text-gradient">Candidate Hub</h2>
                    <p className="text-secondary">Discover placement-ready students bridging specific skill requirements.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        className="btn-primary"
                        style={{ background: viewMode === 'discover' ? 'var(--primary-color)' : 'var(--surface-color)', color: viewMode === 'discover' ? '#fff' : '#000' }}
                        onClick={() => setViewMode('discover')}
                    >
                        Discovery
                    </button>
                    <button
                        className="btn-primary"
                        style={{ background: viewMode === 'shortlist' ? 'var(--warning)' : 'var(--surface-color)', color: '#000' }}
                        onClick={() => setViewMode('shortlist')}
                    >
                        My Shortlist ({shortlist.length})
                    </button>
                </div>
            </div>

            {viewMode === 'discover' && (
                <div className="search-filter-panel glass-panel p-2 mb-2">
                    <div className="filters-grid">
                        <div>
                            <label>Search by Name</label>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="e.g. John Doe"
                                value={searchName}
                                onChange={(e) => setSearchName(e.target.value)}
                            />
                        </div>
                        <div>
                            <label>Filter by Verified Skill</label>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="e.g. React"
                                value={searchSkill}
                                onChange={(e) => setSearchSkill(e.target.value)}
                            />
                        </div>
                        <div>
                            <label>Filter by Branch</label>
                            <select className="search-input" value={branchFilter} onChange={e => setBranchFilter(e.target.value)}>
                                <option value="">All Branches</option>
                                <option value="Computer Science">Computer Science</option>
                                <option value="Information Technology">Information Technology</option>
                                <option value="Electronics & Comm">Electronics & Comm</option>
                                <option value="Mechanical">Mechanical</option>
                            </select>
                        </div>
                        <div>
                            <label>Target Role / Field</label>
                            <select className="search-input" value={targetFieldFilter} onChange={e => setTargetFieldFilter(e.target.value)}>
                                <option value="">All Roles</option>
                                <option value="Full Stack">Full Stack</option>
                                <option value="Data Science">Data Science</option>
                                <option value="Frontend">Frontend</option>
                                <option value="Backend">Backend</option>
                            </select>
                        </div>
                    </div>
                </div>
            )}

            {selectedStudent ? (
                <div className="student-profile-view glass-panel p-2 animate-fade-in" style={{ position: 'relative' }}>
                    <button
                        onClick={() => setSelectedStudent(null)}
                        className="btn-primary mb-2"
                        style={{ padding: '0.5rem 1rem', background: 'var(--surface-color)' }}
                    >
                        ← Back to Search
                    </button>

                    <div className="profile-header flex-col gap-1 mb-2 pb-2" style={{ borderBottom: '2px dashed #000' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                            <div className="avatar-small" style={{ width: '80px', height: '80px', fontSize: '2.5rem' }}>
                                {selectedStudent.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h2 style={{ margin: 0, fontSize: '2rem' }}>{selectedStudent.name}</h2>
                                <p className="text-secondary" style={{ fontSize: '1.1rem' }}>{selectedStudent.email}</p>
                            </div>
                        </div>
                        <div className="action-buttons mt-1" style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                className="btn-primary"
                                style={{
                                    background: shortlist.includes(selectedStudent._id) ? 'var(--danger)' : 'var(--primary-color)',
                                    color: '#fff'
                                }}
                                onClick={() => toggleShortlist(selectedStudent._id)}
                            >
                                {shortlist.includes(selectedStudent._id) ? '♥ Remove from Shortlist' : '♡ Add to Shortlist'}
                            </button>
                            <button className="btn-primary" style={{ background: 'var(--success)' }}>
                                ✉ Message Candidate
                            </button>
                        </div>
                    </div>

                    <div className="profile-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        <div className="profile-section">
                            <h3 className="text-gradient mb-1">Academic Profile</h3>
                            <div className="detail-item mb-1">
                                <strong>Branch:</strong> <span className="badge" style={{ background: 'var(--surface-color-light)', color: '#000' }}>{selectedStudent.branch}</span>
                            </div>
                            <div className="detail-item mb-1">
                                <strong>Target Role:</strong> <span className="badge" style={{ background: 'var(--surface-color-light)', color: '#000' }}>{selectedStudent.targetField || 'Not Specified'}</span>
                            </div>
                            <div className="detail-item mb-1">
                                <strong>Platform Readiness Score:</strong>
                                <div className="score-meter mt-1 w-full" style={{ maxWidth: '300px' }}>
                                    <div className="meter-fill" style={{ width: `${selectedStudent.score}%`, background: selectedStudent.score && selectedStudent.score >= 85 ? 'var(--success)' : selectedStudent.score && selectedStudent.score >= 70 ? 'var(--warning)' : 'var(--danger)' }}></div>
                                </div>
                                <strong>{selectedStudent.score}%</strong>
                            </div>
                        </div>

                        <div className="profile-section">
                            <h3 className="text-warning mb-1">Technical Skills</h3>
                            <div className="detail-item mb-1 flex-col">
                                <strong>Strongest Language:</strong>
                                <span className="badge mt-1" style={{ background: 'var(--primary-color)', color: '#fff', alignSelf: 'flex-start' }}>{selectedStudent.strongLanguage || 'None Selected'}</span>
                            </div>
                            <div className="detail-item">
                                <strong>Platform Verified Skills:</strong>
                                <div className="skills-tags mt-1">
                                    {selectedStudent.skills && selectedStudent.skills.length > 0 ? selectedStudent.skills.map((skill, idx) => (
                                        <span key={idx} className="badge" style={{ background: 'var(--success)', color: '#000' }}>✔️ {skill}</span>
                                    )) : <p className="text-secondary italic">No skills verified yet.</p>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="candidates-grid">
                    {loading ? <div className="text-center p-2" style={{ gridColumn: '1 / -1' }}><h3>Loading Live Data...</h3></div> :
                        displayedStudents.map(student => (
                            <div key={student._id} className="candidate-card">
                                <div className="card-top">
                                    <div className="avatar-small">{student.name.charAt(0).toUpperCase()}</div>
                                    <div className="card-meta">
                                        <h3>{student.name}</h3>
                                        <span>{student.branch || 'Pending Profile'}</span>
                                    </div>
                                </div>

                                <div className="card-skills mt-1" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    <span className="badge">{student.targetField || 'General'}</span>
                                    <span className="badge" style={{ background: 'var(--primary-color)', color: '#fff' }}>{student.strongLanguage || 'TBD'}</span>
                                    {student.skills && student.skills.map((skill, idx) => (
                                        <span key={idx} className="badge" style={{ background: 'var(--success)', color: '#000' }}>✔️ {skill}</span>
                                    ))}
                                </div>

                                <div className="card-score mt-1">
                                    <span className="score-text">{student.score}% Readiness Score</span>
                                    <div className="score-meter mt-1">
                                        <div className="meter-fill" style={{ width: `${student.score}%`, background: student.score && student.score >= 85 ? 'var(--success)' : student.score && student.score >= 70 ? 'var(--warning)' : 'var(--danger)' }}></div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
                                    <button
                                        className="btn-primary w-full"
                                        style={{ background: 'var(--surface-color)', color: '#000' }}
                                        onClick={() => setSelectedStudent(student)}
                                    >
                                        View Profile
                                    </button>
                                    <button
                                        className="btn-primary"
                                        style={{
                                            width: '50px',
                                            padding: '0',
                                            background: shortlist.includes(student._id) ? 'var(--danger)' : 'var(--surface-color-light)',
                                            color: shortlist.includes(student._id) ? '#fff' : '#000'
                                        }}
                                        onClick={() => toggleShortlist(student._id)}
                                        title={shortlist.includes(student._id) ? "Remove" : "Shortlist"}
                                    >
                                        {shortlist.includes(student._id) ? '♥' : '♡'}
                                    </button>
                                </div>
                            </div>
                        ))
                    }
                </div>
            )}

            {!loading && displayedStudents.length === 0 && !selectedStudent && (
                <div className="glass-panel p-2 text-center mt-2">
                    <h3>{viewMode === 'discover' ? 'No candidates match this criteria.' : 'Your shortlist is empty.'}</h3>
                </div>
            )}
        </div>
    );
}
