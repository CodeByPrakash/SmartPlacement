'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import '../auth.css';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();
            if (data.success) {
                login(data.user);
            } else {
                setError(data.error || 'Login failed');
            }
        } catch (err: any) {
            setError('Network error');
        } finally {
            setLoading(false);
        }
    };

    const handleMockLogin = async (role: string) => {
        setLoading(true);
        setError('');
        try {
            const res = await fetch('/api/auth/mock-login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ role })
            });
            const data = await res.json();
            if (data.success) {
                login(data.user);
            } else {
                setError(data.error || 'Mock login failed');
            }
        } catch (err: any) {
            setError('Network error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card glass-panel">
                <div className="text-center mb-2">
                    <h1 className="text-gradient">SmartPlacement</h1>
                    <p className="text-secondary mt-1">Sign in to continue your placement journey.</p>
                </div>

                {error && <div className="auth-error">{error}</div>}

                <form onSubmit={handleLogin} className="auth-form">
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            placeholder="student@college.edu"
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                            placeholder="••••••••"
                        />
                    </div>
                    <button type="submit" className="btn-primary mt-1 w-full" disabled={loading}>
                        {loading ? 'Authenticating...' : 'Sign In'}
                    </button>

                    <div className="form-divider" style={{ margin: '1.5rem 0', borderBottom: '2px dashed var(--glass-border)', textAlign: 'center', position: 'relative' }}>
                        <span style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', background: 'var(--surface-color)', padding: '0 10px', fontSize: '0.85rem', color: 'var(--secondary-color)' }}>OR QUICK ACCESS</span>
                    </div>

                    <div className="quick-access-buttons" style={{ display: 'flex', gap: '1rem' }}>
                        <button type="button" className="btn-primary w-full" style={{ background: 'var(--success)', color: '#000' }} onClick={() => handleMockLogin('tpo')} disabled={loading}>
                            TPO Admin
                        </button>
                        <button type="button" className="btn-primary w-full" style={{ background: 'var(--warning)', color: '#000' }} onClick={() => handleMockLogin('recruiter')} disabled={loading}>
                            Recruiter
                        </button>
                        <button type="button" className="btn-primary w-full" style={{ background: 'var(--primary-light)', color: '#000' }} onClick={() => handleMockLogin('student')} disabled={loading}>
                            Student
                        </button>
                    </div>
                </form>

                <p className="text-center mt-2 text-secondary">
                    Don't have an account? <Link href="/register" style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Register here</Link>
                </p>
            </div>
        </div>
    );
}
