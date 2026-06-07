import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../store/useTheme';
import { useStore } from '../../store/useStore';
import { worlds } from '../../data/worlds';
import { worldThemes } from '../../styles/theme';
import Kiko from '../../components/mascot/Kiko';

function getChildAge(): number {
  const stored = localStorage.getItem('matt-rottle-child-age');
  if (stored) return parseInt(stored, 10);
  return 8;
}

export const WorldsPage: React.FC = () => {
  const navigate = useNavigate();
  const { themeConfig } = useTheme();
  const colors = themeConfig.colors;
  const { completedLessons } = useStore();
  const childAge = getChildAge();

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: colors.background,
      padding: '20px',
      paddingBottom: '100px',
    }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <Kiko width={48} height={48} emotion="happy" />
          <div>
            <h1 style={{
              fontFamily: "'Georgia', serif",
              fontSize: '24px',
              color: colors.text,
              margin: 0,
            }}>
              Four Worlds
            </h1>
            <p style={{
              fontFamily: "'Segoe UI', sans-serif",
              fontSize: '13px',
              color: colors.textSecondary,
              margin: 0,
            }}>
              Your journey of discovery
            </p>
          </div>
        </div>

        <p style={{
          fontFamily: "'Georgia', serif",
          fontSize: '14px',
          color: colors.textSecondary,
          lineHeight: 1.7,
          marginBottom: '24px',
          marginTop: '16px',
        }}>
          Each world is an adventure. Explore them all, at your own pace.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {worlds.map((world) => {
            const theme = worldThemes[world.title] || { color: colors.primary, gradient: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryLight} 100%)`, icon: '✨' };
            const isLocked = childAge < world.unlockAge;

            const totalLessons = world.modules.reduce((sum, m) => sum + m.quests.length, 0);
            const completed = world.modules.reduce((sum, m) => {
              const done = completedLessons[m.id] ?? [];
              return sum + done.filter((id) => m.quests.some((q) => q.id === id)).length;
            }, 0);
            const progress = totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0;

            return (
              <button
                key={world.id}
                onClick={() => !isLocked && navigate(`/world/${world.id}`)}
                disabled={isLocked}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '20px',
                  backgroundColor: colors.surface,
                  borderRadius: '16px',
                  border: `1px solid ${colors.border}`,
                  cursor: isLocked ? 'not-allowed' : 'pointer',
                  opacity: isLocked ? 0.5 : 1,
                  textAlign: 'left' as const,
                  width: '100%',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 2px 8px rgba(139, 101, 68, 0.06)',
                }}
              >
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '14px',
                  background: isLocked ? colors.surfaceAlt : theme.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px',
                  flexShrink: 0,
                }}>
                  {isLocked ? '🔒' : theme.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontFamily: "'Georgia', serif",
                    fontSize: '16px',
                    fontWeight: '600',
                    color: colors.text,
                    marginBottom: '2px',
                  }}>
                    {world.title}
                  </div>
                  <div style={{
                    fontFamily: "'Segoe UI', sans-serif",
                    fontSize: '12px',
                    color: colors.textSecondary,
                    marginBottom: '8px',
                  }}>
                    {isLocked ? `Opens at age ${world.unlockAge}` : world.subtitle}
                  </div>
                  {!isLocked && totalLessons > 0 && (
                    <div style={{
                      height: '4px',
                      backgroundColor: colors.surfaceAlt,
                      borderRadius: '9999px',
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        height: '100%',
                        width: `${progress}%`,
                        backgroundColor: theme.color,
                        borderRadius: '9999px',
                        transition: 'width 0.3s ease',
                      }} />
                    </div>
                  )}
                </div>
                {!isLocked && (
                  <span style={{
                    fontFamily: "'Segoe UI', sans-serif",
                    fontSize: '12px',
                    color: colors.textSecondary,
                    flexShrink: 0,
                  }}>
                    {completed}/{totalLessons}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WorldsPage;
