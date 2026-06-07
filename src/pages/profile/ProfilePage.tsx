import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { courses } from '../../data/courses/courseData';
import { ProgressBar } from '../../components/shared/ProgressBar';
import { Badge } from '../../components/shared/Badge';
import { Button } from '../../components/shared/Button';
import { Modal } from '../../components/shared/Modal';
import { colors, shadows, borderRadius, fonts } from '../../styles/brand';

const ACHIEVEMENTS = [
  { id: 'first-lesson', name: 'First Steps', desc: 'Complete your first lesson', icon: '🎯', check: (s: ReturnType<typeof useStore.getState>) => Object.values(s.completedLessons).flat().length >= 1 },
  { id: 'five-lessons', name: 'Getting Started', desc: 'Complete 5 lessons', icon: '📚', check: (s: ReturnType<typeof useStore.getState>) => Object.values(s.completedLessons).flat().length >= 5 },
  { id: 'ten-lessons', name: 'Knowledge Seeker', desc: 'Complete 10 lessons', icon: '🎓', check: (s: ReturnType<typeof useStore.getState>) => Object.values(s.completedLessons).flat().length >= 10 },
  { id: 'streak-3', name: 'On Fire', desc: '3-day streak', icon: '🔥', check: (s: ReturnType<typeof useStore.getState>) => s.streak >= 3 },
  { id: 'streak-7', name: 'Week Warrior', desc: '7-day streak', icon: '⚡', check: (s: ReturnType<typeof useStore.getState>) => s.streak >= 7 },
  { id: 'level-5', name: 'Rising Star', desc: 'Reach Level 5', icon: '⭐', check: (s: ReturnType<typeof useStore.getState>) => s.level >= 5 },
  { id: 'level-10', name: 'Expert Learner', desc: 'Reach Level 10', icon: '👑', check: (s: ReturnType<typeof useStore.getState>) => s.level >= 10 },
  { id: 'enroll-3', name: 'Explorer', desc: 'Enroll in 3 courses', icon: '🗺️', check: (s: ReturnType<typeof useStore.getState>) => s.enrolledCourses.length >= 3 },
];

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const store = useStore();
  const {
    name, avatar, level, totalXp, streak, enrolledCourses,
    completedLessons, gems,
  } = store;

  const [isEditingName, setIsEditingName] = useState(false);
  const [editName, setEditName] = useState(name);
  const [showResetModal, setShowResetModal] = useState(false);

  const xpPerLevel = 100;
  const xpInLevel = totalXp % xpPerLevel;
  const xpPercent = (xpInLevel / xpPerLevel) * 100;

  const totalLessonsCompleted = Object.values(completedLessons).flat().length;
  const leaderboardPosition = Math.max(1, 50 - Math.floor(totalXp / 20));

  const handleSaveName = () => {
    if (editName.trim()) {
      useStore.setState({ name: editName.trim() });
    }
    setIsEditingName(false);
  };

  const handleReset = () => {
    localStorage.removeItem('matt-rottle-storage');
    window.location.reload();
  };

  const handleAvatarChange = () => {
    const avatars = ['🧑‍🎓', '👨‍🎓', '👩‍🎓', '🦉', '📚', '🌟', '🎯', '🧠', '💡', '🔥'];
    const currentIndex = avatars.indexOf(avatar);
    const nextAvatar = avatars[(currentIndex + 1) % avatars.length];
    useStore.setState({ avatar: nextAvatar });
  };

  const styles = {
    page: {
      maxWidth: '600px',
      margin: '0 auto',
      padding: '16px',
      minHeight: '100vh',
      backgroundColor: colors.background,
    } as React.CSSProperties,
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '24px',
    } as React.CSSProperties,
    backBtn: {
      background: 'none',
      border: 'none',
      fontSize: '20px',
      cursor: 'pointer',
      color: colors.text,
      padding: '8px',
      borderRadius: borderRadius.md,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background-color 0.15s ease',
    } as React.CSSProperties,
    title: {
      fontFamily: fonts.heading,
      fontSize: '22px',
      fontWeight: '700',
      color: colors.text,
      margin: 0,
    } as React.CSSProperties,
    profileCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: borderRadius.xl,
      boxShadow: shadows.md,
      padding: '24px',
      marginBottom: '20px',
      textAlign: 'center' as const,
    } as React.CSSProperties,
    avatarBtn: {
      width: '80px',
      height: '80px',
      borderRadius: borderRadius.full,
      backgroundColor: colors.surfaceAlt,
      border: `3px solid ${colors.primary}`,
      fontSize: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      margin: '0 auto 12px auto',
      transition: 'transform 0.2s ease',
    } as React.CSSProperties,
    nameSection: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      marginBottom: '4px',
    } as React.CSSProperties,
    nameText: {
      fontFamily: fonts.heading,
      fontSize: '22px',
      fontWeight: '700',
      color: colors.text,
    } as React.CSSProperties,
    editBtn: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      color: colors.primary,
      padding: '2px',
    } as React.CSSProperties,
    nameInput: {
      fontFamily: fonts.heading,
      fontSize: '22px',
      fontWeight: '700',
      color: colors.text,
      border: `2px solid ${colors.primary}`,
      borderRadius: borderRadius.md,
      padding: '4px 8px',
      textAlign: 'center' as const,
      outline: 'none',
      width: '200px',
    } as React.CSSProperties,
    levelSection: {
      margin: '12px 0',
    } as React.CSSProperties,
    levelBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      backgroundColor: colors.primaryLight,
      color: '#FFFFFF',
      padding: '6px 16px',
      borderRadius: borderRadius.full,
      fontSize: '15px',
      fontWeight: '700',
      fontFamily: fonts.body,
      marginBottom: '8px',
    } as React.CSSProperties,
    xpLabel: {
      fontFamily: fonts.body,
      fontSize: '13px',
      color: colors.textSecondary,
      marginTop: '8px',
    } as React.CSSProperties,
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '12px',
      marginBottom: '20px',
    } as React.CSSProperties,
    statCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: borderRadius.lg,
      boxShadow: shadows.sm,
      padding: '16px',
      textAlign: 'center' as const,
    } as React.CSSProperties,
    statIcon: {
      fontSize: '28px',
      marginBottom: '4px',
    } as React.CSSProperties,
    statValue: {
      fontFamily: fonts.heading,
      fontSize: '22px',
      fontWeight: '700',
      color: colors.text,
    } as React.CSSProperties,
    statLabel: {
      fontFamily: fonts.body,
      fontSize: '12px',
      color: colors.textSecondary,
    } as React.CSSProperties,
    sectionTitle: {
      fontFamily: fonts.heading,
      fontSize: '18px',
      fontWeight: '700',
      color: colors.text,
      margin: '0 0 12px 0',
    } as React.CSSProperties,
    achievementsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
      gap: '10px',
      marginBottom: '20px',
    } as React.CSSProperties,
    achievementCard: (unlocked: boolean): React.CSSProperties => ({
      backgroundColor: '#FFFFFF',
      borderRadius: borderRadius.lg,
      boxShadow: shadows.sm,
      padding: '14px 10px',
      textAlign: 'center' as const,
      opacity: unlocked ? 1 : 0.5,
      transition: 'opacity 0.2s ease',
    }),
    achievementIcon: {
      fontSize: '32px',
      marginBottom: '6px',
    } as React.CSSProperties,
    achievementName: {
      fontFamily: fonts.body,
      fontSize: '13px',
      fontWeight: '600',
      color: colors.text,
      margin: '0 0 2px 0',
    } as React.CSSProperties,
    achievementDesc: {
      fontFamily: fonts.body,
      fontSize: '11px',
      color: colors.textSecondary,
      margin: 0,
    } as React.CSSProperties,
    leaderboardCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: borderRadius.lg,
      boxShadow: shadows.md,
      padding: '20px',
      marginBottom: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
    } as React.CSSProperties,
    rankBadge: {
      width: '48px',
      height: '48px',
      borderRadius: borderRadius.full,
      backgroundColor: leaderboardPosition <= 10 ? '#FEF3C7' : '#F3F4F6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: fonts.heading,
      fontSize: '18px',
      fontWeight: '700',
      color: leaderboardPosition <= 10 ? colors.primary : colors.textSecondary,
      flexShrink: 0,
    } as React.CSSProperties,
    leaderboardInfo: {
      flex: 1,
    } as React.CSSProperties,
    leaderboardTitle: {
      fontFamily: fonts.body,
      fontSize: '14px',
      fontWeight: '600',
      color: colors.text,
      margin: 0,
    } as React.CSSProperties,
    leaderboardSub: {
      fontFamily: fonts.body,
      fontSize: '12px',
      color: colors.textSecondary,
      margin: '2px 0 0 0',
    } as React.CSSProperties,
    settingsSection: {
      backgroundColor: '#FFFFFF',
      borderRadius: borderRadius.lg,
      boxShadow: shadows.sm,
      marginBottom: '20px',
      overflow: 'hidden',
    } as React.CSSProperties,
    settingsItem: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 16px',
      borderBottom: '1px solid #F3F4F6',
      cursor: 'pointer',
      transition: 'background-color 0.15s ease',
    } as React.CSSProperties,
    settingsLabel: {
      fontFamily: fonts.body,
      fontSize: '14px',
      color: colors.text,
    } as React.CSSProperties,
    settingsValue: {
      fontFamily: fonts.body,
      fontSize: '14px',
      color: colors.textSecondary,
    } as React.CSSProperties,
    dangerBtn: {
      backgroundColor: 'transparent',
      border: `1px solid ${colors.error}`,
      color: colors.error,
      borderRadius: borderRadius.lg,
      padding: '12px 20px',
      fontFamily: fonts.body,
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer',
      width: '100%',
      transition: 'all 0.15s ease',
    } as React.CSSProperties,
    logoutHint: {
      textAlign: 'center' as const,
      fontFamily: fonts.body,
      fontSize: '12px',
      color: colors.textSecondary,
      padding: '12px 0 24px 0',
    } as React.CSSProperties,
    modalContent: {
      textAlign: 'center' as const,
    } as React.CSSProperties,
    modalIcon: {
      fontSize: '48px',
      marginBottom: '12px',
    } as React.CSSProperties,
    modalText: {
      fontFamily: fonts.body,
      fontSize: '15px',
      color: colors.text,
      lineHeight: '1.5',
      marginBottom: '20px',
    } as React.CSSProperties,
    modalBtns: {
      display: 'flex',
      gap: '10px',
      justifyContent: 'center',
    } as React.CSSProperties,
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <button
          style={styles.backBtn}
          onClick={() => navigate('/')}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#F3F4F6';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          ←
        </button>
        <h1 style={styles.title}>Profile</h1>
      </div>

      <div style={styles.profileCard}>
        <button
          style={styles.avatarBtn}
          onClick={handleAvatarChange}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
          title="Click to change avatar"
        >
          {avatar}
        </button>
        <div style={styles.nameSection}>
          {isEditingName ? (
            <input
              style={styles.nameInput}
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              onBlur={handleSaveName}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveName();
                if (e.key === 'Escape') {
                  setEditName(name);
                  setIsEditingName(false);
                }
              }}
              autoFocus
            />
          ) : (
            <>
              <span style={styles.nameText}>{name}</span>
              <button
                style={styles.editBtn}
                onClick={() => {
                  setEditName(name);
                  setIsEditingName(true);
                }}
              >
                ✏️
              </button>
            </>
          )}
        </div>
        <div style={styles.levelSection}>
          <div style={styles.levelBadge}>⭐ Level {level}</div>
          <ProgressBar progress={xpPercent} color={colors.xp} height={8} />
          <p style={styles.xpLabel}>{xpInLevel}/{xpPerLevel} XP to next level</p>
        </div>
      </div>

      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>⚡</div>
          <div style={styles.statValue}>{totalXp}</div>
          <div style={styles.statLabel}>Total XP</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>🔥</div>
          <div style={styles.statValue}>{streak}</div>
          <div style={styles.statLabel}>Day Streak</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>📚</div>
          <div style={styles.statValue}>{totalLessonsCompleted}</div>
          <div style={styles.statLabel}>Lessons Done</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statIcon}>🎓</div>
          <div style={styles.statValue}>{enrolledCourses.length}</div>
          <div style={styles.statLabel}>Courses Enrolled</div>
        </div>
      </div>

      <h2 style={styles.sectionTitle}>Achievements</h2>
      <div style={styles.achievementsGrid}>
        {ACHIEVEMENTS.map((ach) => {
          const unlocked = ach.check(store);
          return (
            <div key={ach.id} style={styles.achievementCard(unlocked)}>
              <div style={styles.achievementIcon}>{ach.icon}</div>
              <p style={styles.achievementName}>{ach.name}</p>
              <p style={styles.achievementDesc}>{ach.desc}</p>
            </div>
          );
        })}
      </div>

      <div style={styles.leaderboardCard}>
        <div style={styles.rankBadge}>
          {leaderboardPosition <= 3 ? '🏆' : `#${leaderboardPosition}`}
        </div>
        <div style={styles.leaderboardInfo}>
          <p style={styles.leaderboardTitle}>Leaderboard Position</p>
          <p style={styles.leaderboardSub}>
            You're ranked #{leaderboardPosition} out of 50 learners
          </p>
        </div>
        <Badge color={leaderboardPosition <= 10 ? colors.primary : colors.textSecondary} size="sm">
          {leaderboardPosition <= 10 ? 'Top 10' : `#${leaderboardPosition}`}
        </Badge>
      </div>

      <h2 style={styles.sectionTitle}>Settings</h2>
      <div style={styles.settingsSection}>
        <div style={styles.settingsItem}>
          <span style={styles.settingsLabel}>Name</span>
          <span style={styles.settingsValue}>{name}</span>
        </div>
        <div style={styles.settingsItem}>
          <span style={styles.settingsLabel}>Level</span>
          <span style={styles.settingsValue}>{level}</span>
        </div>
        <div style={styles.settingsItem}>
          <span style={styles.settingsLabel}>Total XP</span>
          <span style={styles.settingsValue}>{totalXp}</span>
        </div>
        <div style={styles.settingsItem}>
          <span style={styles.settingsLabel}>Gems</span>
          <span style={styles.settingsValue}>💎 {gems}</span>
        </div>
        <div style={styles.settingsItem}>
          <span style={styles.settingsLabel}>Courses Enrolled</span>
          <span style={styles.settingsValue}>{enrolledCourses.length} / {courses.length}</span>
        </div>
      </div>

      <button
        style={styles.dangerBtn}
        onClick={() => setShowResetModal(true)}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#FEE2E2';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
        }}
      >
        Reset All Progress
      </button>

      <p style={styles.logoutHint}>
        Progress is saved locally on this device.
      </p>

      <Modal isOpen={showResetModal} onClose={() => setShowResetModal(false)} title="Reset Progress?">
        <div style={styles.modalContent}>
          <div style={styles.modalIcon}>⚠️</div>
          <p style={styles.modalText}>
            This will permanently delete all your progress, including XP, streaks, completed lessons, and achievements. This action cannot be undone.
          </p>
          <div style={styles.modalBtns}>
            <Button variant="ghost" onClick={() => setShowResetModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleReset}>
              Yes, Reset Everything
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ProfilePage;
