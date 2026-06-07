import React, { useMemo, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTheme } from '../../store/useTheme';
import { useStore } from '../../store/useStore';
import { worlds, type World, type WorldModule } from '../../data/worlds';
import Kiko from '../../components/mascot/Kiko';
import { getKikoMessage } from '../../components/mascot/getKikoMessage';
import { ProgressBar } from '../../components/shared/ProgressBar';
import { borderRadius, fonts } from '../../styles/brand';

function getChildAge(): number {
  const stored = localStorage.getItem('matt-rottle-child-age');
  if (stored) return parseInt(stored, 10);
  return 8;
}

function setChildAge(age: number) {
  localStorage.setItem('matt-rottle-child-age', String(age));
}

function getAgeWord(age: number): string {
  if (age === 0) return '';
  if (age === 1) return '1 year old';
  return `${age} years old`;
}

function getFirstLessonId(module: WorldModule): string {
  return module.quests[0]?.id ?? '';
}

function getModuleProgress(
  moduleId: string,
  completedLessons: Record<string, string[]>,
  world: World,
): number {
  const mod = world.modules.find((m) => m.id === moduleId);
  if (!mod || mod.quests.length === 0) return 0;
  const completed = completedLessons[moduleId] ?? [];
  return Math.round((completed.filter((id) => mod.quests.some((l) => l.id === id)).length / mod.quests.length) * 100);
}

function getWorldProgress(
  world: World,
  completedLessons: Record<string, string[]>,
): number {
  const total = world.modules.reduce((sum, m) => sum + m.quests.length, 0);
  if (total === 0) return 0;
  const completed = world.modules.reduce((sum, m) => {
    const done = completedLessons[m.id] ?? [];
    return sum + done.filter((id) => m.quests.some((l) => l.id === id)).length;
  }, 0);
  return Math.round((completed / total) * 100);
}

function getTotalLessons(world: World): number {
  return world.modules.reduce((sum, m) => sum + m.quests.length, 0);
}

function getCompletedLessonsCount(world: World, completedLessons: Record<string, string[]>): number {
  return world.modules.reduce((sum, m) => {
    const done = completedLessons[m.id] ?? [];
    return sum + done.filter((id) => m.quests.some((l) => l.id === id)).length;
  }, 0);
}

function getLessonTypeIcon(type: string): string {
  switch (type) {
    case 'story': return '📖';
    case 'quiz': return '❓';
    case 'discovery': return '🔍';
    case 'reflection': return '🪞';
    case 'family': return '👨‍👩‍👧';
    case 'practice': return '✏️';
    default: return '📝';
  }
}

export const WorldDetail: React.FC = () => {
  const { worldId } = useParams<{ worldId: string }>();
  const navigate = useNavigate();
  const { themeConfig } = useTheme();
  const colors = themeConfig.colors;
  const isDark = themeConfig.isDark;
  const {
    completedLessons,
    enrolledCourses,
    enrollInCourse,
    setLesson,
  } = useStore();

  const [childAge, setChildAgeState] = useState<number>(getChildAge);
  const [kikoMessage, setKikoMessage] = useState('');

  useEffect(() => {
    setChildAgeState(getChildAge());
  }, []);

  const world = useMemo(() => worlds.find((w) => w.id === worldId), [worldId]);

  useEffect(() => {
    if (!world) return;
    const hour = new Date().getHours();
    const timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night' =
      hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : hour < 21 ? 'evening' : 'night';
    const msg = getKikoMessage({ emotion: 'excited', world: world.title, timeOfDay });
    setKikoMessage(msg);
  }, [world]);

  if (!world) {
    return (
      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        padding: '40px 24px',
        textAlign: 'center',
        minHeight: '100vh',
        backgroundColor: colors.background,
      }}>
        <p style={{ fontFamily: fonts.body, fontSize: '16px', color: colors.textSecondary, marginBottom: '24px' }}>
          This world has not been discovered yet...
        </p>
        <button
          onClick={() => navigate('/')}
          style={{
            fontFamily: fonts.body,
            fontSize: '14px',
            fontWeight: '500',
            color: colors.primary,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '8px 16px',
            borderRadius: borderRadius.md,
          }}
        >
          ← Go back home
        </button>
      </div>
    );
  }

  const worldProgress = getWorldProgress(world, completedLessons);
  const totalLessons = getTotalLessons(world);
  const completedCount = getCompletedLessonsCount(world, completedLessons);

  const handleBeginModule = (moduleId: string) => {
    const lessonId = getFirstLessonId(world.modules.find((m) => m.id === moduleId)!);
    if (!enrolledCourses.includes(world.id)) {
      enrollInCourse(world.id);
    }
    setLesson(world.id, lessonId);
    navigate(`/world/${world.id}/${moduleId}/${lessonId}`);
  };

  const handleContinueModule = (moduleId: string) => {
    const mod = world.modules.find((m) => m.id === moduleId);
    if (!mod) return;
    const completed = completedLessons[moduleId] ?? [];
    const nextLesson = mod.quests.find((l) => !completed.includes(l.id));
    if (nextLesson) {
      if (!enrolledCourses.includes(world.id)) {
        enrollInCourse(world.id);
      }
      setLesson(world.id, nextLesson.id);
      navigate(`/world/${world.id}/${moduleId}/${nextLesson.id}`);
    }
  };

  const getModuleState = (mod: WorldModule): 'locked' | 'available' | 'in-progress' | 'completed' => {
    if (childAge < mod.unlockAge) return 'locked';
    const completed = completedLessons[mod.id] ?? [];
    const completedInModule = mod.quests.filter((l) => completed.includes(l.id)).length;
    if (completedInModule === 0) return 'available';
    if (completedInModule < mod.quests.length) return 'in-progress';
    return 'completed';
  };

  const s = {
    page: {
      maxWidth: '600px',
      margin: '0 auto',
      padding: '0 16px 100px 16px',
      minHeight: '100vh',
      backgroundColor: colors.background,
    } as React.CSSProperties,
    backBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      background: 'none',
      border: 'none',
      fontFamily: fonts.body,
      fontSize: '14px',
      fontWeight: '500',
      color: colors.textSecondary,
      cursor: 'pointer',
      padding: '8px 12px',
      borderRadius: borderRadius.md,
      transition: 'background-color 0.2s ease, color 0.2s ease',
      marginBottom: '16px',
    } as React.CSSProperties,
    heroSection: {
      position: 'relative' as const,
      borderRadius: borderRadius.xl,
      background: world.gradient,
      padding: '32px 24px',
      marginBottom: '20px',
      overflow: 'hidden',
    } as React.CSSProperties,
    heroOverlay: {
      position: 'absolute' as const,
      inset: 0,
      background: isDark ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.05)',
      borderRadius: borderRadius.xl,
    } as React.CSSProperties,
    heroIcon: {
      fontSize: '56px',
      marginBottom: '12px',
      position: 'relative' as const,
    } as React.CSSProperties,
    heroTitle: {
      fontFamily: "'Georgia', 'Times New Roman', serif",
      fontSize: '28px',
      fontWeight: '700',
      color: '#FFFFFF',
      margin: '0 0 6px 0',
      lineHeight: 1.3,
      position: 'relative' as const,
    } as React.CSSProperties,
    heroSubtitle: {
      fontFamily: "'Georgia', 'Times New Roman', serif",
      fontSize: '15px',
      fontWeight: '500',
      color: 'rgba(255,255,255,0.85)',
      margin: '0 0 12px 0',
      fontStyle: 'italic',
      position: 'relative' as const,
    } as React.CSSProperties,
    heroDesc: {
      fontFamily: fonts.body,
      fontSize: '14px',
      color: 'rgba(255,255,255,0.8)',
      margin: '0 0 20px 0',
      lineHeight: 1.6,
      position: 'relative' as const,
    } as React.CSSProperties,
    heroProgress: {
      position: 'relative' as const,
    } as React.CSSProperties,
    heroProgressLabel: {
      fontFamily: fonts.body,
      fontSize: '12px',
      fontWeight: '600',
      color: 'rgba(255,255,255,0.7)',
      marginBottom: '6px',
      display: 'flex',
      justifyContent: 'space-between',
    } as React.CSSProperties,
    kikoRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      backgroundColor: colors.surface,
      borderRadius: borderRadius.xl,
      boxShadow: isDark ? '0 2px 12px rgba(0,0,0,0.3)' : '0 2px 12px rgba(0,0,0,0.06)',
      padding: '16px 18px',
      marginBottom: '24px',
      border: `1px solid ${colors.border}`,
    } as React.CSSProperties,
    kikoBubble: {
      flex: 1,
      backgroundColor: colors.surfaceAlt,
      borderRadius: borderRadius.lg,
      padding: '12px 16px',
      fontFamily: fonts.body,
      fontSize: '13px',
      color: colors.text,
      fontWeight: '500',
      lineHeight: 1.5,
      position: 'relative' as const,
    } as React.CSSProperties,
    kikoTail: {
      position: 'absolute' as const,
      left: '-7px',
      top: '50%',
      transform: 'translateY(-50%)',
      width: 0,
      height: 0,
      borderTop: '6px solid transparent',
      borderBottom: '6px solid transparent',
      borderRight: `7px solid ${colors.surfaceAlt}`,
    } as React.CSSProperties,
    sectionTitle: {
      fontFamily: "'Georgia', 'Times New Roman', serif",
      fontSize: '18px',
      fontWeight: '700',
      color: colors.text,
      margin: '0 0 14px 0',
    } as React.CSSProperties,
    agePicker: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '20px',
      padding: '12px 16px',
      backgroundColor: colors.surface,
      borderRadius: borderRadius.lg,
      border: `1px solid ${colors.border}`,
    } as React.CSSProperties,
    ageLabel: {
      fontFamily: fonts.body,
      fontSize: '13px',
      color: colors.textSecondary,
      whiteSpace: 'nowrap' as const,
    } as React.CSSProperties,
    ageInput: {
      fontFamily: fonts.body,
      fontSize: '14px',
      fontWeight: '600',
      color: colors.text,
      backgroundColor: colors.surfaceAlt,
      border: `1px solid ${colors.border}`,
      borderRadius: borderRadius.sm,
      padding: '6px 10px',
      width: '60px',
      textAlign: 'center' as const,
      outline: 'none',
    } as React.CSSProperties,
    moduleCard: (state: string, accent: string): React.CSSProperties => ({
      position: 'relative' as const,
      backgroundColor: colors.surface,
      borderRadius: borderRadius.xl,
      boxShadow: isDark ? '0 2px 10px rgba(0,0,0,0.25)' : '0 2px 10px rgba(0,0,0,0.05)',
      border: `1px solid ${state === 'locked' ? colors.border : `${accent}30`}`,
      marginBottom: '14px',
      overflow: 'hidden',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      opacity: state === 'locked' ? 0.65 : 1,
    }),
    moduleAccentBar: (accent: string): React.CSSProperties => ({
      position: 'absolute' as const,
      top: 0,
      left: 0,
      width: '4px',
      height: '100%',
      backgroundColor: accent,
      borderRadius: `${borderRadius.xl} 0 0 ${borderRadius.xl}`,
    }),
    moduleContent: {
      padding: '18px 18px 18px 22px',
    } as React.CSSProperties,
    moduleTopRow: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      marginBottom: '8px',
    } as React.CSSProperties,
    moduleIcon: {
      fontSize: '28px',
      flexShrink: 0,
      width: '44px',
      height: '44px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: borderRadius.lg,
      backgroundColor: `${world.color}12`,
    } as React.CSSProperties,
    moduleTitle: {
      fontFamily: "'Georgia', 'Times New Roman', serif",
      fontSize: '16px',
      fontWeight: '700',
      color: colors.text,
      margin: '0 0 3px 0',
      lineHeight: 1.3,
    } as React.CSSProperties,
    moduleDesc: {
      fontFamily: fonts.body,
      fontSize: '13px',
      color: colors.textSecondary,
      margin: 0,
      lineHeight: 1.5,
    } as React.CSSProperties,
    moduleMeta: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '12px',
      flexWrap: 'wrap' as const,
    } as React.CSSProperties,
    lessonCount: {
      fontFamily: fonts.body,
      fontSize: '12px',
      fontWeight: '500',
      color: colors.textSecondary,
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
    } as React.CSSProperties,
    moduleProgress: {
      flex: 1,
      minWidth: '100px',
    } as React.CSSProperties,
    moduleBottom: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    } as React.CSSProperties,
    lockBadge: {
      fontFamily: fonts.body,
      fontSize: '12px',
      fontWeight: '500',
      color: colors.textSecondary,
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      fontStyle: 'italic',
    } as React.CSSProperties,
    beginBtn: (accent: string): React.CSSProperties => ({
      fontFamily: fonts.body,
      fontSize: '13px',
      fontWeight: '600',
      color: '#FFFFFF',
      backgroundColor: accent,
      border: 'none',
      borderRadius: borderRadius.md,
      padding: '8px 18px',
      cursor: 'pointer',
      transition: 'transform 0.15s ease, box-shadow 0.15s ease',
    }),
    continueBtn: (accent: string): React.CSSProperties => ({
      fontFamily: fonts.body,
      fontSize: '13px',
      fontWeight: '600',
      color: accent,
      backgroundColor: 'transparent',
      border: `1.5px solid ${accent}`,
      borderRadius: borderRadius.md,
      padding: '7px 18px',
      cursor: 'pointer',
      transition: 'transform 0.15s ease, background-color 0.15s ease',
    }),
    completedBadge: {
      fontFamily: fonts.body,
      fontSize: '12px',
      fontWeight: '600',
      color: colors.success,
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
    } as React.CSSProperties,
    lockedOverlay: {
      position: 'absolute' as const,
      inset: 0,
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: isDark ? 'rgba(26,31,46,0.5)' : 'rgba(253,248,240,0.6)',
      borderRadius: borderRadius.xl,
      zIndex: 1,
    } as React.CSSProperties,
    lockIcon: {
      fontSize: '24px',
      marginBottom: '6px',
    } as React.CSSProperties,
    lockText: {
      fontFamily: "'Georgia', 'Times New Roman', serif",
      fontSize: '13px',
      fontWeight: '500',
      color: colors.textSecondary,
      fontStyle: 'italic',
    } as React.CSSProperties,
  };

  return (
    <div style={s.page}>
      <button
        style={s.backBtn}
        onClick={() => navigate('/')}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = colors.surfaceAlt;
          e.currentTarget.style.color = colors.text;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = colors.textSecondary;
        }}
      >
        ← Back
      </button>

      <div style={s.heroSection}>
        <div style={s.heroOverlay} />
        <div style={s.heroIcon}>{world.icon}</div>
        <h1 style={s.heroTitle}>{world.title}</h1>
        <p style={s.heroSubtitle}>{world.subtitle}</p>
        <p style={s.heroDesc}>{world.description}</p>
        <div style={s.heroProgress}>
          <div style={s.heroProgressLabel}>
            <span>{completedCount} of {totalLessons} quests</span>
            <span>{worldProgress}%</span>
          </div>
          <ProgressBar progress={worldProgress} color="rgba(255,255,255,0.8)" height={8} showLabel={false} />
        </div>
      </div>

      <div style={s.kikoRow}>
        <div style={{ flexShrink: 0 }}>
          <Kiko width={56} height={56} emotion="excited" />
        </div>
        <div style={s.kikoBubble}>
          <div style={s.kikoTail} />
          {kikoMessage}
        </div>
      </div>

      <div style={s.agePicker}>
        <span style={s.ageLabel}>Your age:</span>
        <input
          type="number"
          min={4}
          max={18}
          value={childAge}
          onChange={(e) => {
            const val = parseInt(e.target.value, 10);
            if (!isNaN(val) && val >= 4 && val <= 18) {
              setChildAgeState(val);
              setChildAge(val);
            }
          }}
          style={s.ageInput}
        />
        <span style={{ ...s.ageLabel, fontSize: '12px', fontStyle: 'italic' }}>
          {getAgeWord(childAge)}
        </span>
      </div>

      <h2 style={s.sectionTitle}>Explore This World</h2>

      {world.modules.map((mod) => {
        const state = getModuleState(mod);
        const moduleProgress = getModuleProgress(mod.id, completedLessons, world);
        const completedInModule = (completedLessons[mod.id] ?? []).filter(
          (id) => mod.quests.some((l) => l.id === id),
        ).length;

        return (
          <div
            key={mod.id}
            style={s.moduleCard(state, world.color)}
            onMouseEnter={(e) => {
              if (state !== 'locked') {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = isDark
                  ? '0 6px 20px rgba(0,0,0,0.35)'
                  : '0 6px 20px rgba(0,0,0,0.1)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = isDark
                ? '0 2px 10px rgba(0,0,0,0.25)'
                : '0 2px 10px rgba(0,0,0,0.05)';
            }}
          >
            {state === 'locked' && (
              <div style={s.lockedOverlay}>
                <div style={s.lockIcon}>🔒</div>
                <span style={s.lockText}>
                  Opens when you&apos;re {mod.unlockAge}
                </span>
              </div>
            )}

            <div style={s.moduleAccentBar(world.color)} />

            <div style={s.moduleContent}>
              <div style={s.moduleTopRow}>
                <div style={s.moduleIcon}>{mod.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={s.moduleTitle}>{mod.title}</h3>
                  <p style={s.moduleDesc}>{mod.description}</p>
                </div>
              </div>

              <div style={s.moduleMeta}>
                <span style={s.lessonCount}>
                  {getLessonTypeIcon(mod.quests[0]?.type ?? 'story')}
                  {' '}
                  {mod.quests.length} quest{mod.quests.length !== 1 ? 's' : ''}
                </span>
                <div style={s.moduleProgress}>
                  <ProgressBar
                    progress={moduleProgress}
                    color={world.color}
                    height={5}
                    showLabel={false}
                  />
                </div>
              </div>

              <div style={s.moduleBottom}>
                {state === 'completed' && (
                  <span style={s.completedBadge}>✓ Complete</span>
                )}
                {state === 'locked' && (
                  <span style={s.lockBadge}>🔒 Locked</span>
                )}
                {state === 'available' && (
                  <span style={{ ...s.lessonCount, opacity: 0.7 }}>
                    {completedInModule}/{mod.quests.length} done
                  </span>
                )}
                {state === 'in-progress' && (
                  <span style={{ ...s.lessonCount, opacity: 0.7 }}>
                    {completedInModule}/{mod.quests.length} done
                  </span>
                )}

                {state === 'available' && (
                  <button
                    style={s.beginBtn(world.color)}
                    onClick={() => handleBeginModule(mod.id)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.04)';
                      e.currentTarget.style.boxShadow = `0 4px 14px ${world.color}40`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    Begin
                  </button>
                )}
                {state === 'in-progress' && (
                  <button
                    style={s.continueBtn(world.color)}
                    onClick={() => handleContinueModule(mod.id)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = `${world.color}10`;
                      e.currentTarget.style.transform = 'scale(1.04)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    Continue
                  </button>
                )}
                {state === 'completed' && (
                  <button
                    style={s.continueBtn(world.color)}
                    onClick={() => handleBeginModule(mod.id)}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = `${world.color}10`;
                      e.currentTarget.style.transform = 'scale(1.04)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    Review
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}

      <div style={{
        textAlign: 'center',
        padding: '32px 0 16px',
        fontFamily: fonts.body,
        fontSize: '12px',
        color: colors.textSecondary,
        opacity: 0.6,
      }}>
        {world.title} · {world.modules.length} modules · {totalLessons} quests
      </div>
    </div>
  );
};

export default WorldDetail;
