import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { useTheme } from '../../store/useTheme';
import { worlds } from '../../data/worlds';
import Kiko from '../../components/mascot/Kiko';
import { getKikoMessage } from '../../components/mascot/getKikoMessage';
import type { World } from '../../data/worlds';

// ── Helpers ───────────────────────────────────────────────────────────────────

function getTimeOfDay(): 'morning' | 'afternoon' | 'evening' | 'night' {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
}

function getGreeting(timeOfDay: string): string {
  switch (timeOfDay) {
    case 'morning': return 'Good morning';
    case 'afternoon': return 'Good afternoon';
    case 'evening': return 'Good evening';
    case 'night': return 'Still awake';
    default: return 'Hello';
  }
}

function getAge(): number | null {
  try {
    const raw = localStorage.getItem('matt-rottle-profile');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.state?.age ?? null;
  } catch {
    return null;
  }
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Get the Family world for quick access
const familyWorld = worlds.find(w => w.id === 'family');

// ── Family Challenges (Offline Activities as Invitations) ──────────────────────

const FAMILY_CHALLENGES = [
  {
    id: 'grandparent-proverb',
    title: 'A Story From Home',
    description: 'Someone in your family knows a proverb. Ask them to share it.',
    icon: '👴',
    realWorldAction: 'Ask an elder in your family about a saying they grew up with.',
  },
  {
    id: 'recipe-memory',
    title: 'Recipe Memory',
    description: 'Someone at home knows how to make a dish with love. Watch them cook.',
    icon: '🍛',
    realWorldAction: 'Ask a family member to teach you how they make their special dish.',
  },
  {
    id: 'family-question',
    title: 'Tonight\'s Question',
    description: 'Someone in your family has an answer you\'ve never heard.',
    icon: '❓',
    realWorldAction: 'Ask someone: "What was your favorite thing when you were my age?"',
  },
  {
    id: 'photo-story',
    title: 'A Photo\'s Story',
    description: 'There\'s a photo somewhere with a story only someone at home can tell.',
    icon: '📸',
    realWorldAction: 'Find a family photo and ask someone to tell you the story behind it.',
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { themeConfig } = useTheme();
  const colors = themeConfig.colors;
  const isDark = themeConfig.isDark;

  const {
    name,
    level,
    dailyXp,
    streak,
    completedLessons,
  } = useStore();

  // ── Derived values ────────────────────────────────────────────────────────

  const timeOfDay = useMemo(() => getTimeOfDay(), []);
  const greeting = useMemo(() => getGreeting(timeOfDay), [timeOfDay]);
  const userAge = useMemo(() => getAge(), []);

  const dailyXpGoal = 50;
  const dailyProgress = Math.min((dailyXp / dailyXpGoal) * 100, 100);

  // ── Kiko message ──────────────────────────────────────────────────────────

  const kikoMessage = useMemo(() => {
    const emotion =
      streak >= 7 ? 'proud' :
      streak >= 3 ? 'excited' :
      streak === 0 ? 'encouraging' :
      timeOfDay === 'night' ? 'sleepy' :
      'happy';

    return getKikoMessage({
      emotion,
      streak,
      level,
      timeOfDay,
    });
  }, [streak, level, timeOfDay]);

  const kikoEmotion = useMemo(() => {
    if (streak >= 7) return 'proud';
    if (streak >= 3) return 'excited';
    if (streak === 0) return 'encouraging';
    if (timeOfDay === 'night') return 'sleepy';
    return 'happy';
  }, [streak, timeOfDay]);

  // ── Today's Path ──────────────────────────────────────────────────────────

  const todaysPath = useMemo(() => {
    const accessibleWorlds = worlds.filter(
      (w) => userAge === null || w.unlockAge <= userAge
    );
    if (accessibleWorlds.length > 0) {
      return pickRandom(accessibleWorlds);
    }
    return worlds[0];
  }, [userAge]);

  const findNextQuest = (world: World) => {
    for (const mod of world.modules) {
      const completedInModule = completedLessons[mod.id] || [];
      for (const quest of mod.quests) {
        if (!completedInModule.includes(quest.id)) {
          return { worldId: world.id, moduleId: mod.id, questId: quest.id };
        }
      }
    }
    return null;
  };

  const todaysQuest = useMemo(() => findNextQuest(todaysPath), [todaysPath, completedLessons]);

  // ── Family Challenge (pick one randomly) ───────────────────────────────────

  const familyChallenge = useMemo(() => pickRandom(FAMILY_CHALLENGES), []);

  // ── Continue Adventure Button (primary CTA) ────────────────────────────────

  const handleContinueAdventure = () => {
    if (todaysQuest) {
      navigate(`/world/${todaysQuest.worldId}/${todaysQuest.moduleId}/${todaysQuest.questId}`);
    } else if (familyWorld) {
      // No quest found, go to Family world as fallback
      navigate(`/world/${familyWorld.id}`);
    } else {
      // Last resort, go to first world
      navigate(`/world/${worlds[0].id}`);
    }
  };

  // ── Styles ──────────────────────────────────────────────────────────────────

  const fontFamily = "'Georgia', 'Times New Roman', serif";
  const bodyFont = "'Segoe UI', system-ui, -apple-system, sans-serif";

  const pageStyle: React.CSSProperties = {
    maxWidth: '520px',
    margin: '0 auto',
    padding: '24px 20px',
    paddingBottom: '120px',
    minHeight: '100vh',
    backgroundColor: colors.background,
    transition: 'background-color 0.3s ease',
  };

  const headingStyle: React.CSSProperties = {
    fontFamily,
    fontSize: '26px',
    fontWeight: '700',
    color: colors.text,
    margin: 0,
    lineHeight: 1.3,
  };

  const sectionTitleStyle: React.CSSProperties = {
    fontFamily,
    fontSize: '18px',
    fontWeight: '600',
    color: colors.text,
    margin: '0 0 16px 0',
    lineHeight: 1.3,
  };

  // Primary CTA Button Style - visually dominant
  const primaryButtonStyle: React.CSSProperties = {
    display: 'block',
    width: '100%',
    padding: '18px 24px',
    backgroundColor: colors.primary,
    color: '#ffffff',
    border: 'none',
    borderRadius: '16px',
    fontSize: '16px',
    fontWeight: '600',
    fontFamily: bodyFont,
    cursor: 'pointer',
    textAlign: 'center',
    boxShadow: isDark
      ? '0 4px 16px rgba(184, 134, 78, 0.4)'
      : '0 4px 16px rgba(184, 134, 78, 0.3)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    marginBottom: '32px',
  };

  // Secondary Card Style
  const cardStyle: React.CSSProperties = {
    backgroundColor: colors.surface,
    borderRadius: '20px',
    padding: '20px',
    marginBottom: '16px',
    boxShadow: isDark
      ? '0 2px 10px rgba(0, 0, 0, 0.15)'
      : '0 2px 10px rgba(139, 101, 68, 0.04)',
    border: `1px solid ${colors.border}`,
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  };

  // ── Render ──────────────────────────────────────────────────────────────

  return (
    <div style={pageStyle}>
      {/* ── Welcome Message ─────────────────────────────────────────────── */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={headingStyle}>
          {greeting}, {name || 'friend'}
        </h1>
        <p style={{
          fontFamily: bodyFont,
          fontSize: '14px',
          color: colors.textSecondary,
          margin: '6px 0 0 0',
          lineHeight: 1.6,
        }}>
          {timeOfDay === 'night'
            ? 'A quiet moment for learning.'
            : 'A new day to explore and grow.'}
        </p>
      </div>

      {/* ── Kiko ──────────────────────────────────────────────────────────── */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        backgroundColor: colors.surface,
        borderRadius: '20px',
        padding: '20px',
        marginBottom: '24px',
        boxShadow: isDark
          ? '0 4px 16px rgba(0, 0, 0, 0.2)'
          : '0 4px 16px rgba(139, 101, 68, 0.06)',
        border: `1px solid ${colors.border}`,
      }}>
        <div style={{ flexShrink: 0 }}>
          <Kiko width={72} height={72} emotion={kikoEmotion} animate={true} />
        </div>
        <div style={{
          flex: 1,
          fontFamily: bodyFont,
          fontSize: '14px',
          color: colors.text,
          lineHeight: 1.6,
          fontWeight: '500',
        }}>
          {kikoMessage}
        </div>
      </div>

      {/* ── Continue Adventure (Primary CTA) ─────────────────────────── */}
      <button
        style={primaryButtonStyle}
        onClick={handleContinueAdventure}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = isDark
            ? '0 6px 20px rgba(184, 134, 78, 0.5)'
            : '0 6px 20px rgba(184, 134, 78, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = isDark
            ? '0 4px 16px rgba(184, 134, 78, 0.4)'
            : '0 4px 16px rgba(184, 134, 78, 0.3)';
        }}
        aria-label="Continue your adventure - start the next quest"
      >
        {todaysQuest ? 'Continue Adventure' : 'Explore Family Stories'}
      </button>

      {/* ── Daily XP Progress ────────────────────────────────────────────── */}
      <div style={{
        backgroundColor: colors.surface,
        borderRadius: '16px',
        padding: '20px',
        marginBottom: '24px',
        boxShadow: isDark
          ? '0 2px 10px rgba(0, 0, 0, 0.15)'
          : '0 2px 10px rgba(139, 101, 68, 0.04)',
        border: `1px solid ${colors.border}`,
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '10px',
        }}>
          <span style={{
            fontFamily: bodyFont,
            fontSize: '13px',
            color: colors.textSecondary,
            fontWeight: '500',
          }}>
            Today's progress
          </span>
          <span style={{
            fontFamily: bodyFont,
            fontSize: '13px',
            color: colors.primary,
            fontWeight: '600',
          }}>
            {dailyXp} / {dailyXpGoal} XP
          </span>
        </div>
        <div
          style={{
            height: '8px',
            backgroundColor: colors.surfaceAlt,
            borderRadius: '4px',
            overflow: 'hidden',
          }}
          role="progressbar"
          aria-valuenow={dailyProgress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div style={{
            height: '100%',
            width: `${dailyProgress}%`,
            backgroundColor: colors.primary,
            borderRadius: '4px',
            transition: 'width 0.5s ease',
          }} />
        </div>
      </div>

      {/* ── Streak ───────────────────────────────────────────────────────── */}
      {streak > 0 && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '32px',
          padding: '0 4px',
        }}>
          <span style={{ fontSize: '20px' }}>🔥</span>
          <span style={{
            fontFamily: bodyFont,
            fontSize: '14px',
            fontWeight: '600',
            color: colors.streak,
          }}>
            {streak} {streak === 1 ? 'day' : 'days'} in a row
          </span>
          <span style={{
            fontFamily: bodyFont,
            fontSize: '12px',
            color: colors.textSecondary,
          }}>
            {streak >= 7
              ? '· incredible consistency'
              : streak >= 3
              ? '· building a habit'
              : '· every day counts'}
          </span>
        </div>
      )}

      {/* ── Today's Path ─────────────────────────────────────────────────── */}
      <div style={{ marginBottom: '36px' }}>
        <h2 style={sectionTitleStyle}>Today's Path</h2>
        <div
          style={{
            backgroundColor: colors.surface,
            borderRadius: '20px',
            padding: '24px 20px',
            cursor: todaysQuest ? 'pointer' : 'default',
            boxShadow: isDark
              ? '0 4px 16px rgba(0, 0, 0, 0.2)'
              : '0 4px 16px rgba(139, 101, 68, 0.06)',
            border: `1px solid ${colors.border}`,
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          }}
          onMouseEnter={(e) => {
            if (todaysQuest) {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = isDark
                ? '0 6px 24px rgba(0, 0, 0, 0.3)'
                : '0 6px 24px rgba(139, 101, 68, 0.1)';
            }
          }}
          onMouseLeave={(e) => {
            if (todaysQuest) {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = isDark
                ? '0 4px 16px rgba(0, 0, 0, 0.2)'
                : '0 4px 16px rgba(139, 101, 68, 0.06)';
            }
          }}
          onClick={() => {
            if (todaysQuest) {
              navigate(`/world/${todaysQuest.worldId}/${todaysQuest.moduleId}/${todaysQuest.questId}`);
            }
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: todaysPath.gradient,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
              flexShrink: 0,
            }}>
              {todaysPath.icon}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{
                fontFamily: bodyFont,
                fontSize: '15px',
                fontWeight: '600',
                color: colors.text,
                margin: '0 0 2px 0',
              }}>
                {todaysPath.title}
              </p>
              <p style={{
                fontFamily: bodyFont,
                fontSize: '13px',
                color: colors.textSecondary,
                margin: 0,
                lineHeight: 1.4,
              }}>
                {todaysPath.description}
              </p>
            </div>
            {todaysQuest && (
              <div style={{
                flexShrink: 0,
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: colors.primary,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M4 2.5L10.5 7L4 11.5V2.5Z"
                    fill="white"
                  />
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── The Four Worlds ──────────────────────────────────────────────── */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={sectionTitleStyle}>The Four Worlds</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {worlds.map((world) => {
            const isLocked = userAge !== null && userAge < world.unlockAge;
            const isSpecial = world.id === 'family';
            const completedCount = world.modules.reduce(
              (sum, mod) => sum + (completedLessons[mod.id]?.length || 0), 0
            );
            const totalLessons = world.modules.reduce(
              (sum, mod) => sum + mod.quests.length, 0
            );
            const progressPercent = totalLessons > 0
              ? Math.round((completedCount / totalLessons) * 100) : 0;

            return (
              <div
                key={world.id}
                style={{
                  backgroundColor: colors.surface,
                  borderRadius: '20px',
                  padding: isSpecial ? '22px 20px' : '18px 20px',
                  cursor: isLocked ? 'default' : 'pointer',
                  boxShadow: isSpecial
                    ? isDark
                      ? '0 4px 20px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255,255,255,0.03)'
                      : '0 4px 20px rgba(196, 122, 90, 0.1), inset 0 1px 0 rgba(255,255,255,0.5)'
                    : isDark
                      ? '0 2px 10px rgba(0, 0, 0, 0.15)'
                      : '0 2px 10px rgba(139, 101, 68, 0.04)',
                  border: isSpecial
                    ? `1.5px solid ${isDark ? 'rgba(196, 122, 90, 0.3)' : 'rgba(196, 122, 90, 0.2)'}`
                    : `1px solid ${colors.border}`,
                  opacity: isLocked ? 0.5 : 1,
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  if (!isLocked) {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = isSpecial
                      ? isDark
                        ? '0 8px 28px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255,255,255,0.04)'
                        : '0 8px 28px rgba(196, 122, 90, 0.15), inset 0 1px 0 rgba(255,255,255,0.5)'
                      : isDark
                        ? '0 4px 18px rgba(0, 0, 0, 0.25)'
                        : '0 4px 18px rgba(139, 101, 68, 0.08)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isLocked) {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = isSpecial
                      ? isDark
                        ? '0 4px 20px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255,255,255,0.03)'
                        : '0 4px 20px rgba(196, 122, 90, 0.1), inset 0 1px 0 rgba(255,255,255,0.5)'
                      : isDark
                        ? '0 2px 10px rgba(0, 0, 0, 0.15)'
                        : '0 2px 10px rgba(139, 101, 68, 0.04)';
                  }
                }}
                onClick={() => {
                  if (!isLocked) {
                    navigate(`/world/${world.id}`);
                  }
                }}
              >
                {/* Subtle gradient overlay for special world */}
                {isSpecial && (
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '40%',
                    height: '100%',
                    background: isDark
                      ? 'linear-gradient(90deg, transparent, rgba(196, 122, 90, 0.04))'
                      : 'linear-gradient(90deg, transparent, rgba(196, 122, 90, 0.03))',
                    pointerEvents: 'none',
                  }} />
                )}

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  position: 'relative',
                }}>
                  {/* Icon */}
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '14px',
                    background: isSpecial
                      ? 'linear-gradient(135deg, #C47A5A, #C8956C)'
                      : world.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    flexShrink: 0,
                  }}>
                    {isLocked ? (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <rect x="5" y="9" width="10" height="8" rx="2" fill="white" opacity="0.9"/>
                        <path d="M8 9V6C8 4.34 9.34 3 11 3C12.66 3 14 4.34 14 6V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.9"/>
                        <circle cx="10" cy="13" r="1" fill={world.color}/>
                      </svg>
                    ) : (
                      world.icon
                    )}
                  </div>

                  {/* Text */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '2px',
                    }}>
                      <p style={{
                        fontFamily: fontFamily,
                        fontSize: '15px',
                        fontWeight: '600',
                        color: colors.text,
                        margin: 0,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}>
                        {world.title}
                      </p>
                      {isSpecial && !isLocked && (
                        <span style={{
                          fontFamily: bodyFont,
                          fontSize: '10px',
                          fontWeight: '600',
                          color: '#C47A5A',
                          backgroundColor: isDark
                            ? 'rgba(196, 122, 90, 0.15)'
                            : 'rgba(196, 122, 90, 0.08)',
                          padding: '2px 7px',
                          borderRadius: '6px',
                          letterSpacing: '0.02em',
                          textTransform: 'uppercase',
                        }}>
                          family
                        </span>
                      )}
                    </div>
                    <p style={{
                      fontFamily: bodyFont,
                      fontSize: '12px',
                      color: colors.textSecondary,
                      margin: 0,
                      lineHeight: 1.4,
                    }}>
                      {isLocked
                        ? `Unlocks at age ${world.unlockAge}`
                        : world.subtitle}
                    </p>

                    {/* Progress */}
                    {!isLocked && totalLessons > 0 && (
                      <div style={{
                        marginTop: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}>
                        <div style={{
                          flex: 1,
                          height: '4px',
                          backgroundColor: colors.surfaceAlt,
                          borderRadius: '2px',
                          overflow: 'hidden',
                        }}>
                          <div style={{
                            height: '100%',
                            width: `${progressPercent}%`,
                            backgroundColor: isSpecial ? '#C47A5A' : world.color,
                            borderRadius: '2px',
                            transition: 'width 0.5s ease',
                          }} />
                        </div>
                        <span style={{
                          fontFamily: bodyFont,
                          fontSize: '11px',
                          color: colors.textSecondary,
                          fontWeight: '500',
                          whiteSpace: 'nowrap',
                        }}>
                          {completedCount}/{totalLessons}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Arrow */}
                  {!isLocked && (
                    <div style={{
                      flexShrink: 0,
                      opacity: 0.35,
                    }}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M6 4L10 8L6 12"
                          stroke={colors.text}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Family Challenges (Offline Activities) ───────────────────────── */}
      <div style={{ marginBottom: '32px' }}>
        <h2 style={sectionTitleStyle}>Outside the Phone</h2>
        <p style={{
          fontFamily: bodyFont,
          fontSize: '14px',
          color: colors.textSecondary,
          margin: '0 0 16px 0',
          lineHeight: 1.6,
        }}>
          The next clue might be waiting at home...
        </p>
        <div
          style={{
            ...cardStyle,
            cursor: 'default',
          }}
          role="region"
          aria-label="Family challenge - offline activity"
        >
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '14px',
          }}>
            <span style={{ fontSize: '32px', flexShrink: 0 }}>{familyChallenge.icon}</span>
            <div style={{ flex: 1 }}>
              <p style={{
                fontFamily: bodyFont,
                fontSize: '15px',
                fontWeight: '600',
                color: colors.text,
                margin: '0 0 4px 0',
              }}>
                {familyChallenge.title}
              </p>
              <p style={{
                fontFamily: bodyFont,
                fontSize: '13px',
                color: colors.textSecondary,
                margin: '0 0 12px 0',
                lineHeight: 1.5,
              }}>
                {familyChallenge.description}
              </p>
              <div style={{
                display: 'inline-block',
                padding: '6px 12px',
                backgroundColor: isDark ? 'rgba(196, 122, 90, 0.15)' : 'rgba(196, 122, 90, 0.08)',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '500',
                color: isDark ? '#E8B49A' : '#C47A5A',
              }}>
                💛 Real-world adventure
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── A Story From Home (Family World CTA) ─────────────────────── */}
      <div style={{ marginBottom: '32px' }}>
        <div
          style={{
            backgroundColor: colors.surface,
            borderRadius: '20px',
            padding: '24px 20px',
            cursor: 'pointer',
            boxShadow: isDark
              ? '0 4px 20px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255,255,255,0.03)'
              : '0 4px 20px rgba(196, 122, 90, 0.1), inset 0 1px 0 rgba(255,255,255,0.5)',
            border: `1.5px solid ${isDark ? 'rgba(196, 122, 90, 0.3)' : 'rgba(196, 122, 90, 0.2)'}`,
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            position: 'relative',
            overflow: 'hidden',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = isDark
              ? '0 8px 28px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255,255,255,0.04)'
              : '0 8px 28px rgba(196, 122, 90, 0.15), inset 0 1px 0 rgba(255,255,255,0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = isDark
              ? '0 4px 20px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255,255,255,0.03)'
              : '0 4px 20px rgba(196, 122, 90, 0.1), inset 0 1px 0 rgba(255,255,255,0.5)';
          }}
          onClick={() => navigate('/world/family')}
          role="button"
          tabIndex={0}
          aria-label="A Story From Home - Explore your family stories"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigate('/world/family');
            }
          }}
        >
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '40%',
            height: '100%',
            background: isDark
              ? 'linear-gradient(90deg, transparent, rgba(196, 122, 90, 0.04))'
              : 'linear-gradient(90deg, transparent, rgba(196, 122, 90, 0.03))',
            pointerEvents: 'none',
          }} />
          <div style={{ position: 'relative' }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>🏠</div>
            <p style={{
              fontFamily: fontFamily,
              fontSize: '16px',
              fontWeight: '600',
              color: colors.text,
              margin: '0 0 6px 0',
            }}>
              A Story From Home
            </p>
            <p style={{
              fontFamily: bodyFont,
              fontSize: '13px',
              color: colors.textSecondary,
              margin: 0,
              lineHeight: 1.5,
            }}>
              Someone in your family left something for you to discover.
            </p>
          </div>
        </div>
      </div>

      {/* ── The Daily Discovery Philosophy ───────────────────────────── */}
      <div style={{
        textAlign: 'center',
        padding: '20px',
        marginBottom: '24px',
      }}>
        <p style={{
          fontFamily: fontFamily,
          fontSize: '14px',
          color: colors.textSecondary,
          margin: 0,
          lineHeight: 1.6,
          fontStyle: 'italic',
        }}>
          One discovery today is enough to keep the path alive.
        </p>
      </div>
    </div>
  );
};

export default HomePage;
