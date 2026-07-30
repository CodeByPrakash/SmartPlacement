'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import './Sidebar.css';

interface SidebarProps {
    role: 'student' | 'tpo' | 'recruiter';
}

export default function Sidebar({ role }: SidebarProps) {
    const { logout } = useAuth();

    return (
        <aside className="sidebar glass-panel">
            <div className="sidebar-header">
                <h2 className="text-gradient">SmartPlacement</h2>
            </div>
            <nav className="sidebar-nav">
                <ul>
                    {role === 'student' && (
                        <>
                            <li><Link href="/dashboard/student">Dashboard</Link></li>
                            <li><Link href="/dashboard/student/profile">Profile Settings</Link></li>
                            <li><Link href="/dashboard/student/skills">Skill Gap Analysis</Link></li>
                            <li><Link href="/dashboard/student/prediction">Placement Prediction</Link></li>
                            <li><Link href="/dashboard/student/learning">Learning Roadmap</Link></li>
                            <li><Link href="/dashboard/student/assessments">Mock Assessments</Link></li>
                            <li><Link href="/dashboard/student/resume">Resume Scorer</Link></li>
                        </>
                    )}
                    {role === 'tpo' && (
                        <>
                            <li><Link href="/dashboard/tpo">Analytics Overview</Link></li>
                            <li><Link href="/dashboard/tpo/students">Student Management</Link></li>
                            <li><Link href="/dashboard/tpo/courses">Manage Course Catalog</Link></li>
                            <li><Link href="/dashboard/tpo/resumes">Review Resumes Queue</Link></li>
                        </>
                    )}
                    {role === 'recruiter' && (
                        <>
                            <li><Link href="/dashboard/recruiter">Candidate Hub</Link></li>
                        </>
                    )}
                </ul>
            </nav>
            <div className="sidebar-footer">
                <button className="btn-primary" style={{ width: '100%' }} onClick={logout}>Logout</button>
            </div>
        </aside>
    );
}
