export interface Lesson {
    id: string;
    title: string;
    description: string;
    category: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    duration: number; // in minutes
    steps: LessonStep[];
    totalSteps: number;
}

export interface LessonStep {
    id: string;
    title: string;
    content: string;
    codeExample?: string;
    language?: string;
    task?: string;
    completed: boolean;
}

export interface UserProgress {
    currentLessonId: string | null;
    currentStepIndex: number;
    completedLessons: string[];
    lessonProgress: {
        [lessonId: string]: {
            completedSteps: number;
            totalSteps: number;
            lastAccessedDate: string;
        };
    };
}

