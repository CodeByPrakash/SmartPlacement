'use client';

import React, { useState, useEffect } from 'react';
import './Courses.css';

interface ICourse {
    _id: string;
    title: string;
    provider: string;
    courseUrl: string;
    difficulty: string;
    targetField: string[];
    tags: string[];
}

export default function ManageCoursesPage() {
    const [courses, setCourses] = useState<ICourse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [editing, setEditing] = useState<ICourse | null>(null);
    const [formData, setFormData] = useState({
        title: '',
        provider: 'GeeksForGeeks',
        courseUrl: '',
        difficulty: 'Beginner',
        targetField: '',
        tags: ''
    });

    const fetchCourses = async () => {
        try {
            const res = await fetch('/api/catalog', { cache: 'no-store' });
            const data = await res.json();
            if (data.success) {
                setCourses(data.data);
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Form payload processing
        const payload = {
            title: formData.title,
            provider: formData.provider,
            courseUrl: formData.courseUrl,
            difficulty: formData.difficulty,
            targetField: formData.targetField.split(',').map(s => s.trim()).filter(Boolean),
            tags: formData.tags.split(',').map(s => s.trim()).filter(Boolean)
        };

        const url = editing ? `/api/catalog/${editing._id}` : '/api/catalog';
        const method = editing ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            if (res.ok) {
                setEditing(null);
                setFormData({ title: '', provider: 'GeeksForGeeks', courseUrl: '', difficulty: 'Beginner', targetField: '', tags: '' });
                fetchCourses();
            }
        } catch (err) {
            console.error('Failed to save course');
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this course from the global catalog?')) {
            try {
                await fetch(`/api/catalog/${id}`, { method: 'DELETE' });
                fetchCourses();
            } catch (err) { }
        }
    };

    const startEdit = (course: ICourse) => {
        setEditing(course);
        setFormData({
            title: course.title,
            provider: course.provider,
            courseUrl: course.courseUrl,
            difficulty: course.difficulty,
            targetField: course.targetField.join(', '),
            tags: course.tags.join(', ')
        });
    };

    return (
        <div className="manage-courses-view space-y-2">
            <div className="glass-panel p-2 header-box mb-2">
                <h2>Manage Global Course Catalog</h2>
                <p className="text-secondary">Control the curriculum links and roadmap data delivered to students based on their profile parameters.</p>
            </div>

            <div className="courses-grid">
                {/* Editor Form */}
                <div className="glass-panel p-2">
                    <h3>{editing ? 'Edit Course' : 'Add New Course'}</h3>
                    <form onSubmit={handleSubmit} className="course-form">
                        <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                            <div className="form-group">
                                <label>Course Title</label>
                                <input type="text" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Provider (e.g., GeeksForGeeks)</label>
                                <input type="text" value={formData.provider} onChange={e => setFormData({ ...formData, provider: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Destination URL</label>
                                <input type="url" value={formData.courseUrl} onChange={e => setFormData({ ...formData, courseUrl: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Difficulty</label>
                                <select value={formData.difficulty} onChange={e => setFormData({ ...formData, difficulty: e.target.value })}>
                                    <option>Beginner</option>
                                    <option>Intermediate</option>
                                    <option>Advanced</option>
                                </select>
                            </div>
                            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                <label>Target Fields (Comma separated)</label>
                                <input type="text" value={formData.targetField} onChange={e => setFormData({ ...formData, targetField: e.target.value })} placeholder="Full Stack, Data Science" required />
                            </div>
                            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                <label>Tags & Languages (Comma separated)</label>
                                <input type="text" value={formData.tags} onChange={e => setFormData({ ...formData, tags: e.target.value })} placeholder="React, Python, DSA" required />
                            </div>
                        </div>
                        <div className="form-actions mt-1">
                            <button type="submit" className="btn-primary w-full">{editing ? 'Save Changes' : 'Create Course Link'}</button>
                            {editing && <button type="button" className="btn-primary w-full" style={{ background: 'var(--surface-color-light)', color: '#000' }} onClick={() => setEditing(null)}>Cancel</button>}
                        </div>
                    </form>
                </div>

                {/* Catalog List */}
                <div className="catalog-list glass-panel p-2 flex-col gap-1">
                    <h3>Active Course Catalog Hub</h3>
                    {loading ? <p>Loading...</p> : (
                        <div className="catalog-scroll-area">
                            {courses.map(course => (
                                <div key={course._id} className="catalog-card">
                                    <div className="card-top">
                                        <div className="flex-col">
                                            <h4>{course.title}</h4>
                                            <span className="badge mt-1">{course.provider}</span>
                                        </div>
                                        <div className="card-actions">
                                            <button onClick={() => startEdit(course)}>Edit</button>
                                            <button onClick={() => handleDelete(course._id)} className="danger-text">Delete</button>
                                        </div>
                                    </div>
                                    <div className="card-bottom mt-1">
                                        <p><strong>Fields:</strong> {course.targetField.join(', ')}</p>
                                        <p><strong>Tags:</strong> {course.tags.join(', ')}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
