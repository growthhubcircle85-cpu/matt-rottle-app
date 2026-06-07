import React from 'react';
import { useTheme } from '../../store/useTheme';
import { useViralStore } from '../../store/useViralStore';
import { borderRadius, fonts } from '../../styles/brand';
import { ProgressBar } from './ProgressBar';

export const FriendQuests: React.FC = () => {
  const { themeConfig } = useTheme();
  const colors = themeConfig.colors;
  const { friendQuests } = useViralStore();

  return (
    <div>
      <h3 style={{
        fontFamily: fonts.heading,
        fontSize: '16px',
        fontWeight: '700',
        color: colors.text,
        margin: '0 0 10px 0',
      }}>
        Friend Quests
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {friendQuests.map((quest) => {
          const progress = Math.min((quest.progressXp / quest.targetXp) * 100, 100);
          const isComplete = progress >= 100;
          return (
            <div key={quest.id} style={{
              backgroundColor: colors.surface,
              borderRadius: borderRadius.lg,
              padding: '12px 14px',
              border: `1px solid ${isComplete ? colors.success : colors.border}`,
            } as React.CSSProperties}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: borderRadius.full,
                  backgroundColor: colors.primaryLight,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                }}>
                  {quest.friendAvatar}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: fonts.body, fontSize: '14px', fontWeight: '600', color: colors.text }}>
                    {quest.friendName}
                  </div>
                  <div style={{ fontFamily: fonts.body, fontSize: '11px', color: colors.textSecondary }}>
                    {quest.daysLeft} days left · +{quest.reward} XP reward
                  </div>
                </div>
                {isComplete && <span style={{ fontSize: '20px' }}>🎉</span>}
              </div>
              <div style={{ marginTop: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontFamily: fonts.body, fontSize: '11px', color: colors.textSecondary }}>
                    {quest.progressXp}/{quest.targetXp} XP
                  </span>
                </div>
                <ProgressBar progress={progress} color={isComplete ? colors.success : colors.accent} height={6} />
              </div>
            </div>
          );
        })}
        <button style={{
          backgroundColor: colors.surfaceAlt,
          color: colors.accent,
          border: `1px dashed ${colors.accent}`,
          borderRadius: borderRadius.lg,
          padding: '12px',
          fontFamily: fonts.body,
          fontSize: '13px',
          fontWeight: '600',
          cursor: 'pointer',
          textAlign: 'center' as const,
        }}>
          + Invite Friends
        </button>
      </div>
    </div>
  );
};

export default FriendQuests;
