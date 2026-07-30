'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import '../auth.css';

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student',
        branch: 'Computer Science',
        targetField: 'Full Stack',
        strongLanguage: 'JavaScript',
        weakSubject: 'System Design'
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            if (data.success) {
                login(data.user);
            } else {
                setError(data.error || 'Registration failed');
            }
        } catch (err: any) {
            setError('Network error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card glass-panel" style={{ maxWidth: '600px' }}>
                <div className="text-center mb-2">
                    <h1 className="text-gradient">Create Account</h1>
                    <p className="text-secondary mt-1">Setup your specific placement profile.</p>
                </div>

                {error && <div className="auth-error">{error}</div>}

                <form onSubmit={handleRegister} className="auth-form split-form">
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                    </div>
                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                        <label>Password</label>
                        <input type="password" required value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />
                    </div>

                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                        <label>Account Type / Role</label>
                        <select value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })}>
                            <option value="student">Student Account</option>
                            <option value="tpo">TPO / Placement Cell Admin</option>
                            <option value="recruiter">Recruiter / Employer</option>
                        </select>
                    </div>

                    <div className="form-divider" style={{ gridColumn: '1 / -1', margin: '1rem 0', borderBottom: '2px dashed var(--glass-border)' }}></div>
                    <h3 style={{ gridColumn: '1 / -1', marginBottom: '0.5rem' }}>Placement Profile (For Students)</h3>

                    <div className="form-group">
                        <label>Current Branch</label>
                        <select value={formData.branch} onChange={e => setFormData({ ...formData, branch: e.target.value })}>
                            <option>Computer Science</option>
                            <option>Information Technology</option>
                            <option>Electronics & Comm</option>
                            <option>Mechanical</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Target Field</label>
                        <select value={formData.targetField} onChange={e => setFormData({ ...formData, targetField: e.target.value })}>
                            <option>Full Stack</option>
                            <option>Data Science</option>
                            <option>Backend</option>
                            <option>Frontend</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Strong Language</label>
                        <select value={formData.strongLanguage} onChange={e => setFormData({ ...formData, strongLanguage: e.target.value })}>
                            <option>JavaScript</option>
                            <option>Python</option>
                            <option>Java</option>
                            <option>C++</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Weak Subject</label>
                        <select value={formData.weakSubject} onChange={e => setFormData({ ...formData, weakSubject: e.target.value })}>
                            <option>System Design</option>
                            <option>DSA</option>
                            <option>DBMS</option>
                            <option>OS</option>
                        </select>
                    </div>

                    <button type="submit" className="btn-primary mt-1 w-full" disabled={loading} style={{ gridColumn: '1 / -1' }}>
                        {loading ? 'Creating Profile...' : 'Register'}
                    </button>
                </form>

                <p className="text-center mt-2 text-secondary">
                    Already have an account? <Link href="/login" style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Sign in instead</Link>
                </p>
            </div>
        </div>
    );
}
