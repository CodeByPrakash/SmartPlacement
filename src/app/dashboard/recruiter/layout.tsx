import React from 'react';
import DashboardWrapper from '@/components/layout/DashboardWrapper';

export default function RecruiterLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <DashboardWrapper role="recruiter" title="Recruiter Dashboard">
            {children}
        </DashboardWrapper>
    );
}
