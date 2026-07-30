import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import './DashboardWrapper.css';

interface DashboardWrapperProps {
    children: React.ReactNode;
    role: 'student' | 'tpo' | 'recruiter';
    title: string;
}

export default function DashboardWrapper({ children, role, title }: DashboardWrapperProps) {
    return (
        <div className="dashboard-layout">
            <Sidebar role={role} />
            <div className="dashboard-main">
                <Header title={title} />
                <main className="dashboard-content animate-fade-in">
                    {children}
                </main>
            </div>
        </div>
    );
}
