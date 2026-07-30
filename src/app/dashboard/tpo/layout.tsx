import React from 'react';
import DashboardWrapper from '@/components/layout/DashboardWrapper';

export default function TPOLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <DashboardWrapper role="tpo" title="Placement Cell Analytics">
            {children}
        </DashboardWrapper>
    );
}
