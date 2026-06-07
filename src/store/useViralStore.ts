// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Matt'Rottle — Viral Gamification Store
// Duolingo-style engagement mechanics for world-class retention
// A father's gift: making learning addictive (in the good way)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ════════════════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════════════════

export type League =
  | 'Bronze'
  | 'Silver'
  | 'Gold'
  | 'Platinum'
  | 'Diamond'
  | 'Obsidian'
  | 'Legend';

export interface LeagueEntry {
  rank: number;
  name: string;
  avatar?: string;
  xp: number;
  isYou?: boolean;
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  icon: string;
  targetXp: number;
  currentXp: number;
  reward: number; // gems
  completed: boolean;
  claimed: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface FriendQuest {
  id: string;
  friendName: string;
  friendAvatar: string;
  targetXp: number;
  progressXp: number;
  reward: number;
  daysLeft: number;
  isCompleted: boolean;
  isClaimed: boolean;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'streak' | 'xp' | 'league' | 'lesson' | 'social' | 'special';
  tier?: 'bronze' | 'silver' | 'gold' | 'diamond';
  progress: number;
  target: number;
  unlocked: boolean;
  unlockedAt?: number;
  reward?: number; // gems
}

export interface StreakData {
  current: number;
  longest: number;
  totalDays: number;
  lastPracticeDate: string; // ISO date string
  freezeCount: number;
  freezeUsed: boolean; // used today
}

export interface GemShopItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  cost: number;
  type: 'powerup' | 'cosmetic' | 'repair';
  purchased: boolean;
  quantity?: number;
}

// ════════════════════════════════════════════════════════════════════════
// CONSTANTS
// ════════════════════════════════════════════════════════════════════════

const LEAGUE_ORDER: League[] = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Obsidian', 'Legend'];

const LEAGUE_XP_THRESHOLDS = {
  Bronze: 0,
  Silver: 500,
  Gold: 1200,
  Platinum: 2200,
  Diamond: 3500,
  Obsidian: 5000,
  Legend: 7000,
};

const FAKE_NAMES = [
  'AdaObi', 'Chidi_Writes', 'BolaFlex', 'NnekaCodes',
  'EmekaAI', 'FatimaLearn', 'TundeData', 'AmaraSkill',
  'KemiTeaches', 'ZubinBuilds', 'NiaCreates', 'JidePlans',
  'AminaDraws', 'TolaSings', 'DipoCodes', 'ZuriDesigns',
];

const ACHIEVEMENT_DEFINITIONS: Omit<Achievement, 'progress' | 'target' | 'unlocked' | 'unlockedAt'>[] = [
  // Streak Achievements
  { id: 'streak-7', name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '🔥', category: 'streak', tier: 'bronze', reward: 10 },
  { id: 'streak-30', name: 'Monthly Master', description: 'Maintain a 30-day streak', icon: '🔥', category: 'streak', tier: 'silver', reward: 25 },
  { id: 'streak-100', name: 'Century Streak', description: 'Maintain a 100-day streak', icon: '🔥', category: 'streak', tier: 'gold', reward: 50 },
  { id: 'streak-365', name: 'Year of Fire', description: 'Maintain a 365-day streak', icon: '🔥', category: 'streak', tier: 'diamond', reward: 200 },

  // XP Achievements
  { id: 'xp-1000', name: 'First Thousand', description: 'Earn 1,000 total XP', icon: '⭐', category: 'xp', tier: 'bronze', reward: 15 },
  { id: 'xp-5000', name: 'Five K Hero', description: 'Earn 5,000 total XP', icon: '⭐', category: 'xp', tier: 'silver', reward: 30 },
  { id: 'xp-10000', name: 'Ten K Legend', description: 'Earn 10,000 total XP', icon: '⭐', category: 'xp', tier: 'gold', reward: 60 },
  { id: 'xp-50000', name: 'Fifty K Sage', description: 'Earn 50,000 total XP', icon: '⭐', category: 'xp', tier: 'diamond', reward: 250 },

  // League Achievements
  { id: 'league-promote-1', name: 'Rising Star', description: 'Get promoted from any league', icon: '🏆', category: 'league', tier: 'bronze', reward: 20 },
  { id: 'league-promote-5', name: 'Climbing Higher', description: 'Get promoted 5 times', icon: '🏆', category: 'league', tier: 'silver', reward: 40 },
  { id: 'league-top1', name: 'Top of the Class', description: 'Finish #1 in any league', icon: '👑', category: 'league', tier: 'gold', reward: 50 },

  // Lesson Achievements
  { id: 'lesson-10', name: 'First Steps', description: 'Complete 10 lessons', icon: '📚', category: 'lesson', tier: 'bronze', reward: 10 },
  { id: 'lesson-50', name: 'Dedicated Learner', description: 'Complete 50 lessons', icon: '📚', category: 'lesson', tier: 'silver', reward: 25 },
  { id: 'lesson-100', name: 'Century Scholar', description: 'Complete 100 lessons', icon: '📚', category: 'lesson', tier: 'gold', reward: 50 },
  { id: 'lesson-perfect-10', name: 'Sharpshooter', description: 'Get perfect scores on 10 lessons', icon: '💯', category: 'lesson', tier: 'silver', reward: 30 },
  { id: 'lesson-perfect-50', name: 'Flawless Master', description: 'Get perfect scores on 50 lessons', icon: '💯', category: 'lesson', tier: 'diamond', reward: 150 },

  // Social Achievements
  { id: 'friend-quest-1', name: 'Team Player', description: 'Complete 1 friend quest', icon: '🤝', category: 'social', tier: 'bronze', reward: 15 },
  { id: 'friend-quest-10', name: 'Friendship Goals', description: 'Complete 10 friend quests', icon: '🤝', category: 'social', tier: 'silver', reward: 35 },

  // Special Achievements
  { id: 'daily-challenge-7', name: 'Challenge Accepted', description: 'Complete 7 daily challenges', icon: '⚡', category: 'special', tier: 'bronze', reward: 20 },
  { id: 'daily-challenge-30', name: 'Daily Champion', description: 'Complete 30 daily challenges', icon: '⚡', category: 'special', tier: 'silver', reward: 45 },
  { id: 'first-gem-spend', name: 'First Purchase', description: 'Spend your first gems', icon: '💎', category: 'special', tier: 'bronze', reward: 5 },
  { id: 'gem-hoarder', name: 'Gem Collector', description: 'Accumulate 500 gems', icon: '💎', category: 'special', tier: 'silver', reward: 25 },
];

// ════════════════════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ════════════════════════════════════════════════════════════════════════

function generateDailyChallenges(): DailyChallenge[] {
  const challengePool = [
    { title: 'XP Hunter', description: 'Earn 50 XP today', icon: '⚡', targetXp: 50, reward: 15, difficulty: 'easy' as const },
    { title: 'XP Crusher', description: 'Earn 100 XP today', icon: '⚡', targetXp: 100, reward: 25, difficulty: 'medium' as const },
    { title: 'XP Legend', description: 'Earn 200 XP today', icon: '⚡', targetXp: 200, reward: 40, difficulty: 'hard' as const },
    { title: 'Lesson Starter', description: 'Complete 2 lessons', icon: '📚', targetXp: 2, reward: 15, difficulty: 'easy' as const },
    { title: 'Lesson Warrior', description: 'Complete 5 lessons', icon: '📚', targetXp: 5, reward: 25, difficulty: 'medium' as const },
    { title: 'Lesson Master', description: 'Complete 10 lessons', icon: '📚', targetXp: 10, reward: 40, difficulty: 'hard' as const },
    { title: 'Perfect Score', description: 'Get 100% on any lesson', icon: '💯', targetXp: 1, reward: 30, difficulty: 'medium' as const },
    { title: 'Explorer', description: 'Try a new course', icon: '🗺️', targetXp: 1, reward: 20, difficulty: 'easy' as const },
    { title: 'Speed Demon', description: 'Complete a lesson in under 2 minutes', icon: '⏱️', targetXp: 1, reward: 25, difficulty: 'hard' as const },
    { title: 'Streak Keeper', description: 'Keep your streak alive', icon: '🔥', targetXp: 1, reward: 20, difficulty: 'easy' as const },
  ];

  // Pick 3-4 challenges based on difficulty mix
  const shuffled = challengePool.sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, 4);

  return selected.map((c, i) => ({
    ...c,
    id: `daily-${Date.now()}-${i}`,
    currentXp: 0,
    completed: false,
    claimed: false,
  }));
}

function generateLeagueEntries(userXp: number, userRank: number): LeagueEntry[] {
  const entries: LeagueEntry[] = [];
  const usedNames = new Set<string>();

  // Add user
  entries.push({
    rank: userRank,
    name: 'You',
    xp: userXp,
    isYou: true,
  });

  // Generate 29 other entries
  while (entries.length < 30) {
    const name = FAKE_NAMES[Math.floor(Math.random() * FAKE_NAMES.length)];
    if (!usedNames.has(name)) {
      usedNames.add(name);
      entries.push({
        rank: entries.length + 1,
        name,
        xp: Math.floor(Math.random() * 800) + 200,
      });
    }
  }

  // Sort by XP and reassign ranks
  return entries
    .sort((a, b) => b.xp - a.xp)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));
}

function generateFriendQuests(): FriendQuest[] {
  const friends = FAKE_NAMES.slice(0, 4);
  return friends.map((name, i) => ({
    id: `quest-${i}`,
    friendName: name,
    friendAvatar: ['🦉', '📚', '🎯', '🌟'][i],
    targetXp: 300,
    progressXp: Math.floor(Math.random() * 250),
    reward: 40,
    daysLeft: Math.floor(Math.random() * 5) + 2,
    isCompleted: false,
    isClaimed: false,
  }));
}

function createAchievementState(): Achievement[] {
  return ACHIEVEMENT_DEFINITIONS.map((def) => ({
    ...def,
    progress: 0,
    target: getAchievementTarget(def.id),
    unlocked: false,
  }));
}

function getAchievementTarget(id: string): number {
  const targets: Record<string, number> = {
    'streak-7': 7,
    'streak-30': 30,
    'streak-100': 100,
    'streak-365': 365,
    'xp-1000': 1000,
    'xp-5000': 5000,
    'xp-10000': 10000,
    'xp-50000': 50000,
    'league-promote-1': 1,
    'league-promote-5': 5,
    'league-top1': 1,
    'lesson-10': 10,
    'lesson-50': 50,
    'lesson-100': 100,
    'lesson-perfect-10': 10,
    'lesson-perfect-50': 50,
    'friend-quest-1': 1,
    'friend-quest-10': 10,
    'daily-challenge-7': 7,
    'daily-challenge-30': 30,
    'first-gem-spend': 1,
    'gem-hoarder': 500,
  };
  return targets[id] || 1;
}

function generateGemShop(): GemShopItem[] {
  return [
    // Power-ups
    { id: 'streak-freeze', name: 'Streak Freeze', description: 'Protect your streak for 1 day', icon: '🧊', cost: 20, type: 'powerup' as const, purchased: false, quantity: 0 },
    { id: 'double-xp-15', name: 'Double XP (15 min)', description: '2x XP for 15 minutes', icon: '⚡', cost: 30, type: 'powerup' as const, purchased: false, quantity: 0 },
    { id: 'double-xp-30', name: 'Double XP (30 min)', description: '2x XP for 30 minutes', icon: '⚡⚡', cost: 50, type: 'powerup' as const, purchased: false, quantity: 0 },
    { id: 'mistake-repair', name: 'Mistake Repair', description: 'Fix a wrong answer', icon: '✨', cost: 10, type: 'powerup' as const, purchased: false, quantity: 0 },
    { id: 'lesson-skip', name: 'Lesson Skip', description: 'Skip any lesson', icon: '⏭️', cost: 100, type: 'powerup' as const, purchased: false, quantity: 0 },

    // Cosmetics (future expansion)
    { id: 'outfit-casual', name: 'Casual Kiko', description: 'Outfit for Kiko', icon: '👕', cost: 150, type: 'cosmetic' as const, purchased: false },
    { id: 'outfit-formal', name: 'Formal Kiko', description: 'Dressy outfit for Kiko', icon: '🎩', cost: 200, type: 'cosmetic' as const, purchased: false },
    { id: 'theme-sunset', name: 'Sunset Theme', description: 'Warm sunset app theme', icon: '🌅', cost: 250, type: 'cosmetic' as const, purchased: false },
  ];
}

// ════════════════════════════════════════════════════════════════════════
// STORE INTERFACE
// ════════════════════════════════════════════════════════════════════════

export interface ViralState {
  // League State
  currentLeague: League;
  leagueRank: number;
  leagueXp: number; // XP earned in current league week
  leagueEntries: LeagueEntry[];
  totalXp: number; // All-time XP
  leaguePromotions: number;

  // Streak State
  streak: StreakData;

  // Gems & Currency
  gems: number;
  totalGemsEarned: number;
  gemShop: GemShopItem[];

  // Daily Progress
  dailyChallenges: DailyChallenge[];
  dailyGoalXp: number;
  dailyXpEarned: number;

  // Friend Quests
  friendQuests: FriendQuest[];

  // Achievements
  achievements: Achievement[];
  newlyUnlockedAchievements: string[];

  // Power-ups & Multipliers
  xpMultiplierActive: boolean;
  xpMultiplierEndsAt: number | null;
  streakFreezeActive: boolean;

  // UI State
  soundEnabled: boolean;
  showAchievementToast: boolean;
  currentAchievementToast: Achievement | null;
  showLeaguePromotion: boolean;
  newLeague: League | null;

  // actions
  // XP & Progress
  addXp: (xp: number, isPerfect?: boolean) => void;
  updateDailyChallenges: (xpEarned: number, lessonCompleted?: boolean) => void;
  claimDailyReward: (challengeId: string) => void;
  claimLeagueReward: () => void;

  // Streak Management
  updateStreak: (practiceDate: string) => void;
  useStreakFreeze: () => boolean;
  buyStreakFreeze: () => boolean;

  // League Management
  addLeagueXp: (xp: number) => void;
  getLeagueProgress: () => { current: number; next: number | null; percentage: number };

  // Achievements
  updateAchievement: (id: string, progress: number) => void;
  checkAchievements: () => void;
  getUnlockedAchievements: () => Achievement[];

  // Gems & Shop
  addGems: (amount: number, reason?: string) => void;
  spendGems: (amount: number, itemId: string) => boolean;
  getGemBalance: () => number;

  // Friend Quests
  addFriendQuestXp: (xp: number) => void;

  // Power-ups
  activateDoubleXp: (durationMinutes: number) => void;
  getActiveMultiplier: () => number;

  // Settings
  toggleSound: () => void;
  setDailyGoal: (xp: number) => void;

  // UI Actions
  dismissAchievementToast: () => void;
  dismissLeaguePromotion: () => void;

  // Utilities
  refreshDailyChallenges: () => void;
  initializeViral: () => void;
  getLeagueName: () => string;
}

// ════════════════════════════════════════════════════════════════════════
// ZUSTAND STORE
// ════════════════════════════════════════════════════════════════════════

export const useViralStore = create<ViralState>()(
  persist(
    (set, get) => ({
      // ────────────────────────────────────────────────────────────────────
      // INITIAL STATE
      // ────────────────────────────────────────────────────────────────────
      currentLeague: 'Bronze',
      leagueRank: 1,
      leagueXp: 0,
      leagueEntries: generateLeagueEntries(0, 1),
      totalXp: 0,
      leaguePromotions: 0,

      streak: {
        current: 0,
        longest: 0,
        totalDays: 0,
        lastPracticeDate: '',
        freezeCount: 2, // Start with 2 free streak freezes
        freezeUsed: false,
      },

      gems: 0,
      totalGemsEarned: 0,
      gemShop: generateGemShop(),

      dailyChallenges: generateDailyChallenges(),
      dailyGoalXp: 50,
      dailyXpEarned: 0,

      friendQuests: generateFriendQuests(),

      achievements: createAchievementState(),
      newlyUnlockedAchievements: [],

      xpMultiplierActive: false,
      xpMultiplierEndsAt: null,
      streakFreezeActive: false,

      soundEnabled: true,
      showAchievementToast: false,
      currentAchievementToast: null,
      showLeaguePromotion: false,
      newLeague: null,

      // ────────────────────────────────────────────────────────────────────
      // XP & PROGRESS ACTIONS
      // ────────────────────────────────────────────────────────────────────

      addXp: (xp: number, isPerfect = false) => {
        const state = get();
        const multiplier = state.getActiveMultiplier();
        const actualXp = Math.floor(xp * multiplier);
        const bonusXp = isPerfect ? Math.floor(actualXp * 0.5) : 0; // 50% bonus for perfect
        const totalEarned = actualXp + bonusXp;

        // Update total XP
        const newTotalXp = state.totalXp + totalEarned;

        // Update daily XP
        const newDailyXp = state.dailyXpEarned + totalEarned;

        // Add league XP
        get().addLeagueXp(totalEarned);

        // Update daily challenges
        get().updateDailyChallenges(totalEarned, true);

        // Check for achievement unlocks
        get().updateAchievement('xp-1000', newTotalXp);
        get().updateAchievement('xp-5000', newTotalXp);
        get().updateAchievement('xp-10000', newTotalXp);
        get().updateAchievement('xp-50000', newTotalXp);

        // Bonus gems for perfect score
        if (isPerfect) {
          get().addGems(2, 'Perfect score bonus');
          get().updateAchievement('lesson-perfect-10', 1); // Increment counter
        }

        set({
          totalXp: newTotalXp,
          dailyXpEarned: newDailyXp,
        });

        // Show notification for big gains
        if (totalEarned >= 50) {
          // Could trigger a toast here
        }
      },

      updateDailyChallenges: (xpEarned, lessonCompleted = false) => {
        set((state) => ({
          dailyChallenges: state.dailyChallenges.map((challenge) => {
            if (challenge.completed || challenge.claimed) return challenge;

            let newCurrent = challenge.currentXp;

            if (challenge.description.includes('XP')) {
              newCurrent += xpEarned;
            } else if (challenge.description.includes('lesson')) {
              if (lessonCompleted) newCurrent += 1;
            } else if (challenge.description.includes('streak')) {
              // Handled separately
            }

            const completed = newCurrent >= challenge.targetXp;
            return {
              ...challenge,
              currentXp: newCurrent,
              completed,
            };
          }),
        }));

        // Check for daily challenge achievement
        const challengesCompleted = get().dailyChallenges.filter((c) => c.completed).length;
        get().updateAchievement('daily-challenge-7', challengesCompleted);
      },

      claimDailyReward: (challengeId: string) => {
        const state = get();
        const challenge = state.dailyChallenges.find((c) => c.id === challengeId);

        if (challenge && challenge.completed && !challenge.claimed) {
          get().addGems(challenge.reward, 'Daily challenge completed');

          set({
            dailyChallenges: state.dailyChallenges.map((c) =>
              c.id === challengeId ? { ...c, claimed: true } : c
            ),
          });
        }
      },

      claimLeagueReward: () => {
        // End of season reward based on final league position
        const { currentLeague } = get();
        const rewards: Record<League, number> = {
          Bronze: 50,
          Silver: 75,
          Gold: 100,
          Platinum: 150,
          Diamond: 200,
          Obsidian: 300,
          Legend: 500,
        };
        get().addGems(rewards[currentLeague], 'League season reward');
      },

      // ────────────────────────────────────────────────────────────────────
      // STREAK MANAGEMENT
      // ────────────────────────────────────────────────────────────────────

      updateStreak: (practiceDate: string) => {
        const state = get();
        const { streak } = state;

        const lastDate = streak.lastPracticeDate ? new Date(streak.lastPracticeDate) : null;
        const currentDate = new Date(practiceDate);

        // Normalize to date only (ignore time)
        const lastDateOnly = lastDate ? new Date(lastDate.toISOString().split('T')[0]) : null;
        const currentDateOnly = new Date(currentDate.toISOString().split('T')[0]);

        if (!lastDateOnly) {
          // First practice ever
          set({
            streak: {
              ...streak,
              current: 1,
              longest: 1,
              totalDays: 1,
              lastPracticeDate: practiceDate,
            },
          });
          get().updateAchievement('streak-7', 1);
          return;
        }

        const diffTime = currentDateOnly.getTime() - lastDateOnly.getTime();
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
          // Already practiced today, don't double count
          return;
        }

        if (diffDays === 1) {
          // Perfect streak continuation
          const newCurrent = streak.current + 1;
          const newLongest = Math.max(newCurrent, streak.longest);
          const newTotal = streak.totalDays + 1;

          // Update streak achievements
          get().updateAchievement('streak-7', newCurrent);
          get().updateAchievement('streak-30', newCurrent);
          get().updateAchievement('streak-100', newCurrent);
          get().updateAchievement('streak-365', newCurrent);

          // Bonus gems for milestones
          if ([7, 30, 100, 365].includes(newCurrent)) {
            const bonusGems = newCurrent === 365 ? 100 : newCurrent === 100 ? 50 : newCurrent === 30 ? 20 : 10;
            get().addGems(bonusGems, `Streak milestone: ${newCurrent} days`);
          }

          set({
            streak: {
              ...streak,
              current: newCurrent,
              longest: newLongest,
              totalDays: newTotal,
              lastPracticeDate: practiceDate,
              freezeUsed: false, // Reset for next day
            },
          });
        } else if (diffDays > 1) {
          // Streak broken
          if (streak.freezeCount > 0 && !streak.freezeUsed) {
            // Use freeze automatically
            set({
              streak: {
                ...streak,
                freezeCount: streak.freezeCount - 1,
                freezeUsed: true,
                lastPracticeDate: practiceDate,
                totalDays: streak.totalDays + 1,
              },
            });
          } else {
            // Streak is dead
            set({
              streak: {
                ...streak,
                current: 1,
                lastPracticeDate: practiceDate,
                totalDays: streak.totalDays + 1,
                freezeUsed: false,
              },
            });
          }
        }
      },

      useStreakFreeze: () => {
        const { streak } = get();
        if (streak.freezeCount > 0 && !streak.freezeUsed) {
          set({
            streak: {
              ...streak,
              freezeCount: streak.freezeCount - 1,
              freezeUsed: true,
            },
          });
          return true;
        }
        return false;
      },

      buyStreakFreeze: () => {
        const state = get();
        if (state.gems >= 20 && state.streak.freezeCount < 5) {
          get().spendGems(20, 'streak-freeze');
          set({
            streak: {
              ...state.streak,
              freezeCount: state.streak.freezeCount + 1,
            },
          });
          return true;
        }
        return false;
      },

      // ────────────────────────────────────────────────────────────────────
      // LEAGUE MANAGEMENT
      // ────────────────────────────────────────────────────────────────────

      addLeagueXp: (xp: number) => {
        const state = get();
        const newLeagueXp = state.leagueXp + xp;
        const currentIdx = LEAGUE_ORDER.indexOf(state.currentLeague);

        // Check for promotion
        let newLeague = state.currentLeague;
        let promoted = false;

        if (currentIdx < LEAGUE_ORDER.length - 1) {
          const nextLeague = LEAGUE_ORDER[currentIdx + 1];
          const threshold = LEAGUE_XP_THRESHOLDS[nextLeague as keyof typeof LEAGUE_XP_THRESHOLDS];

          if (newLeagueXp >= threshold) {
            newLeague = nextLeague;
            promoted = true;
            get().updateAchievement('league-promote-1', state.leaguePromotions + 1);

            // Trigger promotion toast
            set({
              showLeaguePromotion: true,
              newLeague,
              leaguePromotions: state.leaguePromotions + 1,
            });

            // Bonus gems for promotion
            get().addGems(25, 'League promotion bonus');
          }
        }

        // Regenerate league table with new XP
        const newEntries = generateLeagueEntries(newLeagueXp, promoted ? 1 : state.leagueRank);

        set({
          leagueXp: newLeagueXp,
          currentLeague: newLeague,
          leagueEntries: newEntries,
        });
      },

      getLeagueProgress: () => {
        const { currentLeague, leagueXp } = get();
        const currentIdx = LEAGUE_ORDER.indexOf(currentLeague);
        const nextLeague = LEAGUE_ORDER[currentIdx + 1];

        if (!nextLeague) {
          // Max league (Legend)
          return { current: leagueXp, next: null, percentage: 100 };
        }

        const currentThreshold = LEAGUE_XP_THRESHOLDS[currentLeague as keyof typeof LEAGUE_XP_THRESHOLDS];
        const nextThreshold = LEAGUE_XP_THRESHOLDS[nextLeague as keyof typeof LEAGUE_XP_THRESHOLDS];
        const progress = leagueXp - currentThreshold;
        const total = nextThreshold - currentThreshold;
        const percentage = Math.min(100, Math.floor((progress / total) * 100));

        return { current: leagueXp, next: nextThreshold, percentage };
      },

      // ────────────────────────────────────────────────────────────────────
      // ACHIEVEMENTS
      // ────────────────────────────────────────────────────────────────────

      updateAchievement: (id: string, progress: number) => {
        const state = get();
        const achievement = state.achievements.find((a) => a.id === id);

        if (!achievement || achievement.unlocked) return;

        const newProgress = Math.min(achievement.target, achievement.progress + progress);

        if (newProgress >= achievement.target && !achievement.unlocked) {
          // Achievement unlocked!
          const unlockedAchievement = { ...achievement, progress: newProgress, unlocked: true, unlockedAt: Date.now() };

          set({
            achievements: state.achievements.map((a) =>
              a.id === id ? unlockedAchievement : a
            ),
            newlyUnlockedAchievements: [...state.newlyUnlockedAchievements, id],
            showAchievementToast: true,
            currentAchievementToast: unlockedAchievement,
          });

          // Award gems
          if (achievement.reward) {
            get().addGems(achievement.reward, `Achievement: ${achievement.name}`);
          }
        } else if (newProgress < achievement.target) {
          set({
            achievements: state.achievements.map((a) =>
              a.id === id ? { ...a, progress: newProgress } : a
            ),
          });
        }
      },

      checkAchievements: () => {
        // Call this periodically to check all achievements
        const state = get();

        // Streak achievements
        get().updateAchievement('streak-7', state.streak.current);
        get().updateAchievement('streak-30', state.streak.current);
        get().updateAchievement('streak-100', state.streak.current);
        get().updateAchievement('streak-365', state.streak.current);

        // XP achievements
        get().updateAchievement('xp-1000', state.totalXp);
        get().updateAchievement('xp-5000', state.totalXp);
        get().updateAchievement('xp-10000', state.totalXp);
        get().updateAchievement('xp-50000', state.totalXp);

        // Lesson counts would need to be tracked separately
        // This is a simplified version
      },

      getUnlockedAchievements: () => {
        return get().achievements.filter((a) => a.unlocked);
      },

      // ────────────────────────────────────────────────────────────────────
      // GEMS & SHOP
      // ────────────────────────────────────────────────────────────────────

      addGems: (amount: number, _reason = '') => {
        const state = get();
        set({
          gems: state.gems + amount,
          totalGemsEarned: state.totalGemsEarned + amount,
        });

        // Check gem hoarder achievement
        if (state.gems >= 500) {
          get().updateAchievement('gem-hoarder', 500);
        }
      },

      spendGems: (amount: number, itemId: string): boolean => {
        const state = get();

        if (state.gems < amount) {
          return false;
        }

        // Mark item as purchased if it exists
        const item = state.gemShop.find((i) => i.id === itemId);
        if (item) {
          set({
            gems: state.gems - amount,
            gemShop: state.gemShop.map((i) =>
              i.id === itemId
                ? {
                    ...i,
                    purchased: true,
                    quantity: (i.quantity || 0) + 1,
                  }
                : i
            ),
          });

          // Track first purchase achievement
          if (itemId !== 'first-gem-spend') {
            get().updateAchievement('first-gem-spend', 1);
          }

          return true;
        }

        return false;
      },

      getGemBalance: () => get().gems,

      // ────────────────────────────────────────────────────────────────────
      // FRIEND QUESTS
      // ────────────────────────────────────────────────────────────────────

      addFriendQuestXp: (xp: number) => {
        set((state) => ({
          friendQuests: state.friendQuests.map((quest) => {
            if (quest.isCompleted || quest.isClaimed) return quest;

            const newProgress = Math.min(quest.targetXp, quest.progressXp + xp);
            const isCompleted = newProgress >= quest.targetXp;

            if (isCompleted && !quest.isCompleted) {
              // Award gems
              get().addGems(quest.reward, 'Friend quest completed');
              get().updateAchievement('friend-quest-1', 1);
            }

            return {
              ...quest,
              progressXp: newProgress,
              isCompleted,
            };
          }),
        }));
      },

      // ────────────────────────────────────────────────────────────────────
      // POWER-UPS & MULTIPLIERS
      // ────────────────────────────────────────────────────────────────────

      activateDoubleXp: (durationMinutes: number) => {
        set({
          xpMultiplierActive: true,
          xpMultiplierEndsAt: Date.now() + durationMinutes * 60 * 1000,
        });
      },

      getActiveMultiplier: () => {
        const { xpMultiplierActive, xpMultiplierEndsAt } = get();

        if (xpMultiplierActive && xpMultiplierEndsAt && Date.now() < xpMultiplierEndsAt) {
          return 2;
        }

        // Check if multiplier expired
        if (xpMultiplierActive && xpMultiplierEndsAt && Date.now() >= xpMultiplierEndsAt) {
          set({ xpMultiplierActive: false, xpMultiplierEndsAt: null });
        }

        return 1;
      },

      // ────────────────────────────────────────────────────────────────────
      // SETTINGS
      // ────────────────────────────────────────────────────────────────────

      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

      setDailyGoal: (xp: number) => set({ dailyGoalXp: xp }),

      // ────────────────────────────────────────────────────────────────────
      // UI ACTIONS
      // ────────────────────────────────────────────────────────────────────

      dismissAchievementToast: () => {
        set({
          showAchievementToast: false,
          currentAchievementToast: null,
          newlyUnlockedAchievements: [],
        });
      },

      dismissLeaguePromotion: () => {
        set({
          showLeaguePromotion: false,
          newLeague: null,
        });
      },

      // ────────────────────────────────────────────────────────────────────
      // UTILITIES
      // ────────────────────────────────────────────────────────────────────

      refreshDailyChallenges: () => {
        // Reset unclaimed challenges and generate new ones
        set({ dailyChallenges: generateDailyChallenges() });
      },

      initializeViral: () => {
        const state = get();

        // Check if multiplier expired
        if (state.xpMultiplierActive && state.xpMultiplierEndsAt && Date.now() > state.xpMultiplierEndsAt) {
          set({ xpMultiplierActive: false, xpMultiplierEndsAt: null });
        }

        // Check if daily challenges need refresh (new day)
        // Could store lastRefreshDate and compare
      },

      getLeagueName: () => {
        const { currentLeague } = get();
        return `${currentLeague} League`;
      },
    }),

    {
      name: 'matt-rottle-viral',
      partialize: (state) => ({
        // Persist everything except UI transient state
        currentLeague: state.currentLeague,
        leagueRank: state.leagueRank,
        leagueXp: state.leagueXp,
        leagueEntries: state.leagueEntries,
        totalXp: state.totalXp,
        leaguePromotions: state.leaguePromotions,
        streak: state.streak,
        gems: state.gems,
        totalGemsEarned: state.totalGemsEarned,
        dailyGoalXp: state.dailyGoalXp,
        dailyXpEarned: state.dailyXpEarned,
        achievements: state.achievements,
        soundEnabled: state.soundEnabled,
      }),
    }
  )
);