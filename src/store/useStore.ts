import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ── Types ───────────────────────────────────────────────────────────────────

export interface UserProfile {
  name: string;
  avatar: string;
  level: number;
  totalXp: number;
  dailyXp: number;
  streak: number;
  longestStreak: number;
  hearts: number;
  gems: number;
  joinDate: string;
  lastActiveDate: string;
}

export interface CourseProgress {
  enrolledCourses: string[];
  completedLessons: Record<string, string[]>;
  currentLesson: { courseId: string; lessonId: string } | null;
  lessonScores: Record<string, number>;
  courseProgress: Record<string, number>;
}

export interface UIState {
  showMascotMessage: boolean;
  mascotMessage: string;
  setMascotMessage: (message: string) => void;
  clearMascotMessage: () => void;
}

export interface UserActions {
  addXp: (amount: number) => void;
  loseHeart: () => boolean;
  refillHearts: () => void;
  completeLesson: (
    courseId: string,
    lessonId: string,
    score: number,
    xpEarned: number
  ) => void;
  enrollInCourse: (courseId: string) => void;
  updateStreak: () => void;
  setLesson: (courseId: string, lessonId: string) => void;
  resetLesson: () => void;
  purchaseHearts: () => void;
  initializeFromStorage: () => void;
  saveToStorage: () => void;
}

export type AppState = UserProfile & CourseProgress & UIState & UserActions;

// ── Constants ───────────────────────────────────────────────────────────────

const MAX_HEARTS = 5;
const XP_PER_LEVEL = 100;
const HEART_COST_GEMS = 5;

// ── Helpers ─────────────────────────────────────────────────────────────────

function todayString(): string {
  return new Date().toISOString().split('T')[0];
}

function daysBetween(a: string, b: string): number {
  const dateA = new Date(a);
  const dateB = new Date(b);
  const diffMs = Math.abs(dateB.getTime() - dateA.getTime());
  return Math.floor(diffMs / 86_400_000);
}

function calculateLevel(totalXp: number): number {
  return Math.floor(totalXp / XP_PER_LEVEL) + 1;
}

function getDefaultProfile(): UserProfile {
  const today = todayString();
  return {
    name: 'Learner',
    avatar: '🧑‍🎓',
    level: 1,
    totalXp: 0,
    dailyXp: 0,
    streak: 0,
    longestStreak: 0,
    hearts: MAX_HEARTS,
    gems: 50,
    joinDate: today,
    lastActiveDate: today,
  };
}

function getDefaultCourseProgress(): CourseProgress {
  return {
    enrolledCourses: [],
    completedLessons: {},
    currentLesson: null,
    lessonScores: {},
    courseProgress: {},
  };
}

// ── Store ───────────────────────────────────────────────────────────────────

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // ── User Profile defaults ──
      ...getDefaultProfile(),

      // ── Course Progress defaults ──
      ...getDefaultCourseProgress(),

      // ── UI State defaults ──
      showMascotMessage: false,
      mascotMessage: '',

      // ── User Actions ──

      addXp: (amount: number) => {
        const state = get();
        const newTotalXp = state.totalXp + amount;
        const newLevel = calculateLevel(newTotalXp);
        const newDailyXp = state.dailyXp + amount;

        set({
          totalXp: newTotalXp,
          level: newLevel,
          dailyXp: newDailyXp,
        });

        if (newLevel > state.level) {
          set({ mascotMessage: `Level up! You are now Level ${newLevel}!`, showMascotMessage: true });
        }

        get().saveToStorage();
      },

      loseHeart: (): boolean => {
        const { hearts } = get();
        if (hearts <= 0) return false;
        set({ hearts: hearts - 1 });
        get().saveToStorage();
        return true;
      },

      refillHearts: () => {
        set({ hearts: MAX_HEARTS });
        get().saveToStorage();
      },

      completeLesson: (
        courseId: string,
        lessonId: string,
        score: number,
        xpEarned: number
      ) => {
        const state = get();

        // Mark lesson complete
        const completedForCourse = state.completedLessons[courseId] ?? [];
        const updatedCompleted = completedForCourse.includes(lessonId)
          ? completedForCourse
          : [...completedForCourse, lessonId];

        const newCompletedLessons = {
          ...state.completedLessons,
          [courseId]: updatedCompleted,
        };

        // Save score
        const newLessonScores = {
          ...state.lessonScores,
          [lessonId]: Math.max(state.lessonScores[lessonId] ?? 0, score),
        };

        // Recalculate course progress (percentage 0–100)
        // We use completed count as a rough metric; real percentage should
        // be computed against total lessons in the course.  Since we don't
        // store total lesson count we store the raw completed count here and
        // let the consuming component derive the percentage when it knows the
        // total.  For persistence we keep the percentage as
        // completedCount * 10 (simple heuristic so progress always moves).
        const coursePercent = Math.min(updatedCompleted.length * 10, 100);

        const newCourseProgress = {
          ...state.courseProgress,
          [courseId]: coursePercent,
        };

        // Clear current lesson
        const newCurrentLesson = null;

        set({
          completedLessons: newCompletedLessons,
          lessonScores: newLessonScores,
          courseProgress: newCourseProgress,
          currentLesson: newCurrentLesson,
        });

        // Grant XP & update streak
        get().addXp(xpEarned);
        get().updateStreak();
        get().saveToStorage();
      },

      enrollInCourse: (courseId: string) => {
        const { enrolledCourses } = get();
        if (enrolledCourses.includes(courseId)) return;
        set({ enrolledCourses: [...enrolledCourses, courseId] });
        get().saveToStorage();
      },

      updateStreak: () => {
        const state = get();
        const today = todayString();
        const lastActive = state.lastActiveDate;

        // Already active today — no change
        if (lastActive === today) return;

        const daysSinceActive = daysBetween(lastActive, today);

        let newStreak: number;
        if (daysSinceActive === 1) {
          // Consecutive day
          newStreak = state.streak + 1;
        } else {
          // Streak broken or first day
          newStreak = 1;
        }

        const newLongestStreak = Math.max(state.longestStreak, newStreak);

        set({
          streak: newStreak,
          longestStreak: newLongestStreak,
          lastActiveDate: today,
        });

        get().saveToStorage();
      },

      setLesson: (courseId: string, lessonId: string) => {
        set({ currentLesson: { courseId, lessonId } });
        get().saveToStorage();
      },

      resetLesson: () => {
        set({ currentLesson: null });
        get().saveToStorage();
      },

      purchaseHearts: () => {
        const { gems } = get();
        if (gems < HEART_COST_GEMS) return;
        set({
          gems: gems - HEART_COST_GEMS,
          hearts: MAX_HEARTS,
        });
        get().saveToStorage();
      },

      // ── Persistence helpers ──

      initializeFromStorage: () => {
        // Zustand's persist middleware handles hydration automatically.
        // This method is a no-op hook for any extra initialisation logic
        // (e.g. heart regeneration timers) that consuming code can call.
        get().updateStreak();
      },

      saveToStorage: () => {
        // Trigger persist rehydration by touching the state.
        // The persist middleware serialises on every set() call, so this
        // is mostly a convenience for external callers.
        set({});
      },

      // ── UI Actions ──

      setMascotMessage: (message: string) => {
        set({ mascotMessage: message, showMascotMessage: true });
      },

      clearMascotMessage: () => {
        set({ mascotMessage: '', showMascotMessage: false });
      },
    }),
    {
      name: 'matt-rottle-storage',
      partialize: (state) => ({
        // User Profile
        name: state.name,
        avatar: state.avatar,
        level: state.level,
        totalXp: state.totalXp,
        dailyXp: state.dailyXp,
        streak: state.streak,
        longestStreak: state.longestStreak,
        hearts: state.hearts,
        gems: state.gems,
        joinDate: state.joinDate,
        lastActiveDate: state.lastActiveDate,
        // Course Progress
        enrolledCourses: state.enrolledCourses,
        completedLessons: state.completedLessons,
        currentLesson: state.currentLesson,
        lessonScores: state.lessonScores,
        courseProgress: state.courseProgress,
      }),
    }
  )
);
