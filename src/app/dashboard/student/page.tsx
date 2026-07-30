import './StudentDashboard.css';

export default function StudentDashboard() {
    return (
        <div className="student-dashboard">
            <div className="stats-grid">
                <div className="stat-card glass-panel text-center">
                    <h3>Placement Readiness Score</h3>
                    <div className="score-circle" style={{ '--score': 78 } as React.CSSProperties}>
                        <span>78%</span>
                    </div>
                    <p className="status-text text-warning">Needs Improvement</p>
                </div>

                <div className="stat-card glass-panel text-center">
                    <h3>Resume Score</h3>
                    <div className="score-circle success" style={{ '--score': 85 } as React.CSSProperties}>
                        <span>85/100</span>
                    </div>
                    <p className="status-text text-success">Good to go!</p>
                </div>

                <div className="stat-card glass-panel">
                    <h3>Upcoming Assessments</h3>
                    <ul className="assessment-list">
                        <li>
                            <div className="assessment-info">
                                <strong>Software Engineering Aptitude</strong>
                                <span>Tomorrow, 10:00 AM</span>
                            </div>
                            <button className="btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>Join</button>
                        </li>
                        <li>
                            <div className="assessment-info">
                                <strong>Data Structures Mock Interview</strong>
                                <span>Mar 5, 2:00 PM</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="recent-activity glass-panel mt-2">
                <h2>Recent Activity & Progress</h2>
                <div className="activity-timeline">
                    <div className="timeline-item">
                        <div className="timeline-dot bg-success"></div>
                        <div className="timeline-content">
                            <strong>Completed: Frontend React Quiz</strong>
                            <p>Score: 92% - Excellent performance</p>
                            <span className="timestamp">2 days ago</span>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="timeline-dot bg-warning"></div>
                        <div className="timeline-content">
                            <strong>Resume Reviewed</strong>
                            <p>Action required: Add more quantifiable achievements.</p>
                            <span className="timestamp">5 days ago</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
