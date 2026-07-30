import React from 'react';
import './Assessments.css';

const ASSESSMENTS = [
    {
        type: 'Coding',
        title: 'Data Structures & Algorithms Mock',
        duration: '60 mins',
        questions: 3,
        difficulty: 'Medium',
        status: 'Available'
    },
    {
        type: 'Aptitude',
        title: 'Quantitative & Logical Reasoning',
        duration: '45 mins',
        questions: 50,
        difficulty: 'Easy',
        status: 'Available'
    },
    {
        type: 'Interview',
        title: 'Behavioral Prep - AI Driven',
        duration: '30 mins',
        questions: 5,
        difficulty: 'Hard',
        status: 'In Progress'
    }
];

export default function MockAssessmentsPage() {
    return (
        <div className="assessments-view">
            <div className="header-section mb-2">
                <h2 className="text-gradient">Mock Assessments</h2>
                <p className="text-secondary">Simulate real-world hiring tests to improve your readiness score.</p>
            </div>

            <div className="assessment-grid">
                {ASSESSMENTS.map((test, idx) => (
                    <div key={idx} className="assessment-card glass-panel flex-col">
                        <div className="card-header">
                            <span className={`badge ${test.type.toLowerCase()}`}>{test.type}</span>
                            <span className="duration">⏱️ {test.duration}</span>
                        </div>

                        <h3 className="card-title mt-1">{test.title}</h3>

                        <div className="card-details">
                            <span><strong>{test.questions}</strong> Questions</span>
                            <span>Level: <strong>{test.difficulty}</strong></span>
                        </div>

                        <div className="card-footer mt-auto pt-1">
                            <button className={`btn-primary w-full ${test.status === 'In Progress' ? 'btn-secondary' : ''}`}>
                                {test.status === 'In Progress' ? 'Resume' : 'Start Assessment'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass-panel mt-2 p-2">
                <h3>Performance Insights</h3>
                <p className="text-secondary mt-1">
                    Based on your last 3 tests, you are excelling in <strong>System Design</strong> but need to improve on <strong>Dynamic Programming</strong>.
                </p>
                <button className="btn-primary mt-1" style={{ background: 'transparent', border: '1px solid var(--primary-color)', color: 'var(--text-primary)' }}>
                    Review Past Mistakes
                </button>
            </div>
        </div>
    );
}
