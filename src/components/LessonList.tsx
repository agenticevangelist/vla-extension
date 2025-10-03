import React from 'react';
import { Lesson } from '../types/lesson';

interface LessonListProps {
    lessons: Lesson[];
    onSelectLesson: (lessonId: string) => void;
    onBack: () => void;
}

function LessonList({ lessons, onSelectLesson, onBack }: LessonListProps) {
    const getDifficultyColor = (difficulty: string) => {
        switch(difficulty) {
            case 'beginner': return '#4caf50';
            case 'intermediate': return '#ff9800';
            case 'advanced': return '#f44336';
            default: return '#999';
        }
    };

    const getDifficultyIcon = (difficulty: string) => {
        switch(difficulty) {
            case 'beginner': return '⭐';
            case 'intermediate': return '⭐⭐';
            case 'advanced': return '⭐⭐⭐';
            default: return '⭐';
        }
    };

    return (
        <div className="lesson-list">
            <div className="lesson-list-header">
                <button className="btn-back" onClick={onBack}>
                    ← Back
                </button>
                <h2>All Lessons</h2>
            </div>

            <div className="lessons-container">
                {lessons.map((lesson) => (
                    <div 
                        key={lesson.id} 
                        className="lesson-card"
                        onClick={() => onSelectLesson(lesson.id)}
                    >
                        <div className="lesson-card-header">
                            <span className="lesson-category">{lesson.category}</span>
                            <span 
                                className="lesson-difficulty"
                                style={{color: getDifficultyColor(lesson.difficulty)}}
                            >
                                {getDifficultyIcon(lesson.difficulty)} {lesson.difficulty}
                            </span>
                        </div>
                        
                        <h3 className="lesson-card-title">{lesson.title}</h3>
                        <p className="lesson-card-description">{lesson.description}</p>
                        
                        <div className="lesson-card-footer">
                            <span className="lesson-duration">⏱ {lesson.duration} min</span>
                            <span className="lesson-steps">{lesson.totalSteps} steps</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default LessonList;

