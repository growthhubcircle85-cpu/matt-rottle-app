export interface User {
  id: string;
  name: string;
  avatar: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  hearts: number;
  maxHearts: number;
  streak: number;
  lastActiveDate: string;
  gems: number;
  coins: number;
  completedLessons: string[];
  completedCourses: string[];
  achievements: Achievement[];
  createdAt: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  requirement: {
    type: 'xp' | 'streak' | 'lessons' | 'level';
    value: number;
  };
}

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
  category: CourseCategory;
  lessons: Lesson[];
  totalXP: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export type CourseCategory = 
  | 'nigerian-languages'
  | 'ai-literacy'
  | 'psychology'
  | 'cooking'
  | 'motivation'
  | 'finance'
  | 'african-migrant';

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  type: LessonType;
  xpReward: number;
  difficulty: number;
  steps: LessonStep[];
  isLocked: boolean;
  order: number;
}

export type LessonType = 'vocabulary' | 'quiz' | 'reading' | 'listening' | 'matching' | 'fill-blank' | 'scenario';

export interface LessonStep {
  id: string;
  type: 'multiple-choice' | 'fill-blank' | 'matching' | 'true-false' | 'ordering' | 'listening' | 'reading';
  question: string;
  instruction?: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation?: string;
  audio?: string;
  image?: string;
  points: number;
}

export interface LeaderboardEntry {
  userId: string;
  name: string;
  avatar: string;
  xp: number;
  level: number;
  streak: number;
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  difficulty: 'easy' | 'medium' | 'hard';
  completed: boolean;
  expiresAt: string;
}
