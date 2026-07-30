'use client';

import React, { useState, useEffect } from 'react';

interface IStudent {
    _id: string;
    name: string;
    email: string;
    branch: string;
    targetField: string;
    skills?: string[];
}

export default function StudentManagement() {
    const [students, setStudents] = useState<IStudent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Search & Filter State
    const [searchQuery, setSearchQuery] = useState('');

    // Modal State
    const [resetModalOpen, setResetModalOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState<IStudent | null>(null);
    const [newPassword, setNewPassword] = useState('');
    const [actionMessage, setActionMessage] = useState({ text: '', type: '' });

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const res = await fetch('/api/users?role=student');
            const data = await res.json();

            if (data.success) {
                setStudents(data.data);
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

    const filteredStudents = students.filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.branch?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = async (studentId: string, studentName: string) => {
        if (!confirm(`Are you absolutely sure you want to permanently delete ${studentName}'s account? This action cannot be undone.`)) {
            return;
        }

        try {
            const res = await fetch(`/api/tpo/students/${studentId}`, {
                method: 'DELETE',
            });
            const data = await res.json();

            if (data.success) {
                setActionMessage({ text: data.message, type: 'success' });
                setStudents(prev => prev.filter(s => s._id !== studentId));
            } else {
                setActionMessage({ text: data.error, type: 'error' });
            }
        } catch (err: any) {
            setActionMessage({ text: err.message, type: 'error' });
        }

        // Clear message after 3 seconds
        setTimeout(() => setActionMessage({ text: '', type: '' }), 3000);
    };

    const handlePasswordReset = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedStudent || newPassword.length < 6) return;

        try {
            const res = await fetch(`/api/tpo/students/${selectedStudent._id}/reset`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ newPassword }),
            });
            const data = await res.json();

            if (data.success) {
                setActionMessage({ text: data.message, type: 'success' });
                setResetModalOpen(false);
                setNewPassword('');
                setSelectedStudent(null);
            } else {
                setActionMessage({ text: data.error, type: 'error' });
            }
        } catch (err: any) {
            setActionMessage({ text: err.message, type: 'error' });
        }

        // Clear message after 3 seconds
        setTimeout(() => setActionMessage({ text: '', type: '' }), 3000);
    };

    const openResetModal = (student: IStudent) => {
        setSelectedStudent(student);
        setNewPassword('');
        setResetModalOpen(true);
    };

    return (
        <div className="space-y-2">
            <div className="glass-panel p-2">
                <h2 className="text-gradient">Student Management</h2>
                <p className="text-secondary">View registered students, perform account recoveries, and manage roster data.</p>

                <div style={{ marginTop: '1.5rem' }}>
                    <input
                        type="text"
                        placeholder="Search by name, email, or branch..."
                        className="form-input"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ maxWidth: '400px' }}
                    />
                </div>
            </div>

            {actionMessage.text && (
                <div className={`glass-panel p-1 ${actionMessage.type === 'error' ? 'text-danger' : 'text-success'}`} style={{ border: `2px solid var(--${actionMessage.type === 'error' ? 'danger' : 'success'})` }}>
                    <strong>{actionMessage.type === 'error' ? 'Error: ' : 'Success: '}</strong> {actionMessage.text}
                </div>
            )}

            <div className="glass-panel p-2">
                {loading ? (
                    <div className="text-center">Loading roster data...</div>
                ) : error ? (
                    <div className="text-danger">Failed to load students: {error}</div>
                ) : filteredStudents.length === 0 ? (
                    <div className="text-center text-secondary">No students found matching your search.</div>
                ) : (
                    <div className="table-wrapper" style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #000', backgroundColor: 'var(--surface-color-light)' }}>
                                    <th style={{ padding: '1rem' }}>Name</th>
                                    <th style={{ padding: '1rem' }}>Email</th>
                                    <th style={{ padding: '1rem' }}>Branch</th>
                                    <th style={{ padding: '1rem', textAlign: 'right' }}>Admin Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredStudents.map((student) => (
                                    <tr key={student._id} style={{ borderBottom: '1px solid #ccc' }}>
                                        <td style={{ padding: '1rem', fontWeight: 'bold' }}>{student.name}</td>
                                        <td style={{ padding: '1rem' }}>{student.email}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span className="badge" style={{ background: 'var(--surface-color-light)', color: '#000' }}>
                                                {student.branch || 'N/A'}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                                <button
                                                    className="btn-primary"
                                                    style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', background: 'var(--warning)', color: '#000' }}
                                                    onClick={() => openResetModal(student)}
                                                >
                                                    Reset Password
                                                </button>
                                                <button
                                                    className="btn-primary"
                                                    style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem', background: 'var(--danger)', color: '#fff' }}
                                                    onClick={() => handleDelete(student._id, student.name)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Password Reset Modal Overlay */}
            {resetModalOpen && selectedStudent && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
                    <div className="glass-panel p-2 animate-fade-in" style={{ width: '100%', maxWidth: '400px', backgroundColor: 'var(--surface-color)' }}>
                        <h3 className="mb-1 text-warning">Force Password Reset</h3>
                        <p className="mb-2 text-secondary" style={{ fontSize: '0.9rem' }}>
                            You are about to reset the password for <strong>{selectedStudent.name}</strong> ({selectedStudent.email}).
                        </p>

                        <form onSubmit={handlePasswordReset}>
                            <div className="form-group mb-2">
                                <label>New Password (Min 6 chars)</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    required
                                    minLength={6}
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    placeholder="Enter new temporary password"
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                                <button
                                    type="button"
                                    className="btn-primary"
                                    style={{ background: 'var(--surface-color-light)', color: '#000' }}
                                    onClick={() => { setResetModalOpen(false); setSelectedStudent(null); }}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn-primary"
                                    style={{ background: 'var(--warning)', color: '#000' }}
                                >
                                    Confirm Reset
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
