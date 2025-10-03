import React from 'react';

interface WelcomeScreenProps {
    userName?: string;
    currentLesson: {
        title: string;
        progress: number;
        totalSteps: number;
        completedSteps: number;
    } | null;
    onContinue: () => void;
    onBrowseLessons: () => void;
}

function WelcomeScreen({ userName = "Learner", currentLesson, onContinue, onBrowseLessons }: WelcomeScreenProps) {
    return (
        <div className="welcome-screen">
            <div className="welcome-header">
                <div className="vibe-logo">
                    <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                        <circle cx="30" cy="30" r="28" stroke="currentColor" strokeWidth="2"/>
                        <path d="M20 25 L25 35 L40 20" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </div>
                <h1 className="welcome-title">Vibe Learning</h1>
                <p className="welcome-subtitle">Master Programming, One Lesson at a Time</p>
            </div>

            <div className="greeting-section">
                <h2>Welcome back, {userName}! 👋</h2>
            </div>

            {currentLesson ? (
                <div className="continue-section">
                    <div className="continue-card">
                        <div className="continue-header">
                            <span className="continue-label">Continue Learning</span>
                            <span className="lesson-badge">{currentLesson.completedSteps}/{currentLesson.totalSteps} steps</span>
                        </div>
                        <h3 className="lesson-title">{currentLesson.title}</h3>
                        
                        <div className="progress-container">
                            <div className="progress-bar">
                                <div 
                                    className="progress-fill" 
                                    style={{width: `${currentLesson.progress}%`}}
                                >
                                    <span className="progress-text">{Math.round(currentLesson.progress)}%</span>
                                </div>
                            </div>
                        </div>

                        <button className="btn btn-primary btn-continue" onClick={onContinue}>
                            <span className="btn-icon">▶</span>
                            Continue Lesson
                        </button>
                    </div>
                </div>
            ) : (
                <div className="no-progress-section">
                    <div className="empty-state">
                        <div className="empty-icon">📚</div>
                        <h3>Start Your Learning Journey</h3>
                        <p>You haven't started any lessons yet. Browse our catalog to begin!</p>
                    </div>
                </div>
            )}

            <div className="actions-section">
                <button className="btn btn-secondary" onClick={onBrowseLessons}>
                    <span className="btn-icon">📖</span>
                    Browse All Lessons
                </button>
            </div>

            <div className="stats-section">
                <div className="stat-card">
                    <div className="stat-value">0</div>
                    <div className="stat-label">Completed</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">3</div>
                    <div className="stat-label">Available</div>
                </div>
                <div className="stat-card">
                    <div className="stat-value">0h</div>
                    <div className="stat-label">Learned</div>
                </div>
            </div>
        </div>
    );
}

export default WelcomeScreen;

