import React from 'react';
import { Lesson, LessonStep } from '../types/lesson';

interface LessonViewerProps {
    lesson: Lesson;
    currentStepIndex: number;
    onNext: () => void;
    onPrevious: () => void;
    onComplete: () => void;
    onBack: () => void;
}

function LessonViewer({ 
    lesson, 
    currentStepIndex, 
    onNext, 
    onPrevious, 
    onComplete,
    onBack 
}: LessonViewerProps) {
    const currentStep = lesson.steps[currentStepIndex];
    const progress = ((currentStepIndex + 1) / lesson.totalSteps) * 100;
    const isLastStep = currentStepIndex === lesson.totalSteps - 1;
    const isFirstStep = currentStepIndex === 0;

    return (
        <div className="lesson-viewer">
            <div className="lesson-viewer-header">
                <button className="btn-back" onClick={onBack}>
                    ← Back to Lessons
                </button>
                <div className="lesson-progress-indicator">
                    Step {currentStepIndex + 1} of {lesson.totalSteps}
                </div>
            </div>

            <div className="lesson-title-section">
                <h2>{lesson.title}</h2>
                <div className="progress-bar-mini">
                    <div 
                        className="progress-fill-mini" 
                        style={{width: `${progress}%`}}
                    />
                </div>
            </div>

            <div className="lesson-content">
                <div className="step-header">
                    <h3>{currentStep.title}</h3>
                </div>

                <div className="step-content">
                    <p>{currentStep.content}</p>
                </div>

                {currentStep.codeExample && (
                    <div className="code-example">
                        <div className="code-header">
                            <span className="code-language">{currentStep.language || 'code'}</span>
                            <button className="btn-copy" title="Copy code">
                                📋
                            </button>
                        </div>
                        <pre><code>{currentStep.codeExample}</code></pre>
                    </div>
                )}

                {currentStep.task && (
                    <div className="task-box">
                        <div className="task-icon">✏️</div>
                        <div>
                            <strong>Your Task:</strong>
                            <p>{currentStep.task}</p>
                        </div>
                    </div>
                )}
            </div>

            <div className="lesson-navigation">
                <button 
                    className="btn btn-secondary" 
                    onClick={onPrevious}
                    disabled={isFirstStep}
                >
                    ← Previous
                </button>
                
                {isLastStep ? (
                    <button 
                        className="btn btn-success" 
                        onClick={onComplete}
                    >
                        Complete Lesson ✓
                    </button>
                ) : (
                    <button 
                        className="btn btn-primary" 
                        onClick={onNext}
                    >
                        Next →
                    </button>
                )}
            </div>
        </div>
    );
}

export default LessonViewer;

