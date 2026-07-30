import React from 'react';
import DashboardWrapper from '@/components/layout/DashboardWrapper';

export default function StudentLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <DashboardWrapper role="student" title="Student Portal">
            {children}
        </DashboardWrapper>
    );
}
