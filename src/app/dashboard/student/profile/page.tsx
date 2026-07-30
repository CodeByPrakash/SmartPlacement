'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import './Profile.css';

export default function ProfilePage() {
    const { user, login } = useAuth(); // use login to refresh context
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [profileData, setProfileData] = useState({
        name: '',
        branch: '',
        targetField: '',
        strongLanguage: '',
        weakSubject: ''
    });

    useEffect(() => {
        if (user) {
            setProfileData({
                name: user.name || '',
                branch: user.branch || '',
                targetField: user.targetField || '',
                strongLanguage: user.strongLanguage || '',
                weakSubject: user.weakSubject || ''
            });
        }
    }, [user]);

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const res = await fetch('/api/auth/me', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(profileData)
            });
            const data = await res.json();
            if (res.ok && data.success) {
                setMessage('Profile updated successfully!');
                login(data.user); // Refresh the global context
            } else {
                setMessage(data.error || 'Failed to update profile');
            }
        } catch (err) {
            setMessage('Network Error');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return <div className="p-2">Loading Profile...</div>;

    return (
        <div className="profile-wrapper">
            <div className="glass-panel profile-card">
                <div className="profile-header">
                    <div className="avatar-large">{user.name.charAt(0).toUpperCase()}</div>
                    <div>
                        <h2>{user.name}</h2>
                        <span className="badge text-secondary">{user.email}</span>
                        <span className="badge mt-1 inline-block" style={{ background: 'var(--primary-color)', color: '#fff' }}>
                            Role: {user.role.toUpperCase()}
                        </span>
                    </div>
                </div>

                <hr className="divider" />

                <h3>Edit Placement Profile</h3>
                {message && <div className={`alert ${message.includes('success') ? 'success' : 'error'}`}>{message}</div>}

                <form onSubmit={handleUpdate} className="profile-form">
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" value={profileData.name} onChange={e => setProfileData({ ...profileData, name: e.target.value })} required />
                    </div>

                    <div className="form-group">
                        <label>Current Branch</label>
                        <select value={profileData.branch} onChange={e => setProfileData({ ...profileData, branch: e.target.value })}>
                            <option>Computer Science</option>
                            <option>Information Technology</option>
                            <option>Electronics & Comm</option>
                            <option>Mechanical</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Target Field</label>
                        <select value={profileData.targetField} onChange={e => setProfileData({ ...profileData, targetField: e.target.value })}>
                            <option>Full Stack</option>
                            <option>Data Science</option>
                            <option>Backend</option>
                            <option>Frontend</option>
                            <option>Core Engineering</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Strong Language</label>
                        <select value={profileData.strongLanguage} onChange={e => setProfileData({ ...profileData, strongLanguage: e.target.value })}>
                            <option>JavaScript</option>
                            <option>Python</option>
                            <option>Java</option>
                            <option>C++</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Weak Subject</label>
                        <select value={profileData.weakSubject} onChange={e => setProfileData({ ...profileData, weakSubject: e.target.value })}>
                            <option>System Design</option>
                            <option>DSA</option>
                            <option>DBMS</option>
                            <option>OS / Networks</option>
                        </select>
                    </div>

                    <button type="submit" className="btn-primary mt-1" disabled={loading} style={{ gridColumn: '1 / -1' }}>
                        {loading ? 'Saving...' : 'Update Profile & Settings'}
                    </button>
                    <p className="text-secondary mt-1" style={{ fontSize: '0.85rem', gridColumn: '1 / -1' }}>
                        Note: Updating your profile will affect future generated Learning Roadmaps and Job Recommendations.
                    </p>
                </form>
            </div>
        </div>
    );
}
