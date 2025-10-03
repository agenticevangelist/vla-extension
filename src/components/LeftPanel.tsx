/* eslint-disable @typescript-eslint/naming-convention */
import React from 'react';
import WelcomeScreen from './WelcomeScreen';
import LessonList from './LessonList';
import LessonViewer from './LessonViewer';
import { LESSONS } from '../data/lessons';
import { Lesson, UserProgress } from '../types/lesson';

interface LeftPanelProp {
    initialView?: 'welcome' | 'lessons' | 'viewer';
    userProgress?: UserProgress | null;
}

function LeftPanel({
    initialView = 'welcome',
    userProgress = null
}: LeftPanelProp) {
    const [view, setView] = React.useState(initialView);
    const [selectedLessonId, setSelectedLessonId] = React.useState<string | null>(
        userProgress?.currentLessonId || null
    );
    const [currentStepIndex, setCurrentStepIndex] = React.useState(
        userProgress?.currentStepIndex || 0
    );

    const getCurrentLesson = (): Lesson | null => {
        if (!selectedLessonId) return null;
        return LESSONS.find(l => l.id === selectedLessonId) || null;
    };

    const getCurrentLessonForWelcome = () => {
        if (!userProgress?.currentLessonId) return null;
        
        const lesson = LESSONS.find(l => l.id === userProgress.currentLessonId);
        if (!lesson) return null;

        const progress = userProgress.lessonProgress[userProgress.currentLessonId];
        if (!progress) return null;

        return {
            title: lesson.title,
            progress: (progress.completedSteps / progress.totalSteps) * 100,
            totalSteps: progress.totalSteps,
            completedSteps: progress.completedSteps
        };
    };

    const handleContinue = () => {
        if (userProgress?.currentLessonId) {
            setSelectedLessonId(userProgress.currentLessonId);
            setCurrentStepIndex(userProgress.currentStepIndex);
            setView('viewer');
            postMessage({ action: 'CONTINUE_LESSON' });
        }
    };

    const handleBrowseLessons = () => {
        setView('lessons');
    };

    const handleSelectLesson = (lessonId: string) => {
        setSelectedLessonId(lessonId);
        setCurrentStepIndex(0);
        setView('viewer');
        postMessage({ action: 'START_LESSON', data: { lessonId } });
    };

    const handleNext = () => {
        const lesson = getCurrentLesson();
        if (lesson && currentStepIndex < lesson.totalSteps - 1) {
            const newIndex = currentStepIndex + 1;
            setCurrentStepIndex(newIndex);
            postMessage({ 
                action: 'UPDATE_PROGRESS', 
                data: { 
                    lessonId: selectedLessonId, 
                    stepIndex: newIndex 
                } 
            });
        }
    };

    const handlePrevious = () => {
        if (currentStepIndex > 0) {
            setCurrentStepIndex(currentStepIndex - 1);
        }
    };

    const handleComplete = () => {
        postMessage({ 
            action: 'COMPLETE_LESSON', 
            data: { lessonId: selectedLessonId } 
        });
        setView('welcome');
        setSelectedLessonId(null);
        setCurrentStepIndex(0);
    };

    const handleBack = () => {
        if (view === 'lessons') {
            setView('welcome');
        } else if (view === 'viewer') {
            setView('lessons');
        }
    };

    const postMessage = (message: any) => {
        if (typeof window !== 'undefined' && (window as any).vscode) {
            (window as any).vscode.postMessage(message);
        }
    };

    return (
        <div className='panel-wrapper'>
            {view === 'welcome' && (
                <WelcomeScreen
                    currentLesson={getCurrentLessonForWelcome()}
                    onContinue={handleContinue}
                    onBrowseLessons={handleBrowseLessons}
                />
            )}
            
            {view === 'lessons' && (
                <LessonList
                    lessons={LESSONS}
                    onSelectLesson={handleSelectLesson}
                    onBack={handleBack}
                />
            )}
            
            {view === 'viewer' && selectedLessonId && (
                <LessonViewer
                    lesson={getCurrentLesson()!}
                    currentStepIndex={currentStepIndex}
                    onNext={handleNext}
                    onPrevious={handlePrevious}
                    onComplete={handleComplete}
                    onBack={handleBack}
                />
            )}
        </div>
    );
}

export default LeftPanel;