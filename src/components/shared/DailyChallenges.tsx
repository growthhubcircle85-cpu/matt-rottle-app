import React from 'react';
import { useTheme } from '../../store/useTheme';
import { useViralStore } from '../../store/useViralStore';
import type { DailyChallenge } from '../../store/useViralStore';
import { borderRadius, fonts } from '../../styles/brand';
import { ProgressBar } from './ProgressBar';

export const DailyChallenges: React.FC = () => {
  const { themeConfig } = useTheme();
  const colors = themeConfig.colors;
  const { dailyChallenges, claimDailyReward } = useViralStore();

  return (
    <div>
      <h3 style={{
        fontFamily: fonts.heading,
        fontSize: '16px',
        fontWeight: '700',
        color: colors.text,
        margin: '0 0 10px 0',
      }}>
        Daily Challenges
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {dailyChallenges.map((challenge) => (
          <ChallengeCard key={challenge.id} challenge={challenge} onClaim={claimDailyReward} />
        ))}
      </div>
    </div>
  );
};

const ChallengeCard: React.FC<{ challenge: DailyChallenge; onClaim: (id: string) => void }> = ({ challenge, onClaim }) => {
  const { themeConfig } = useTheme();
  const colors = themeConfig.colors;
  const progress = Math.min((challenge.currentXp / challenge.targetXp) * 100, 100);

  return (
    <div style={{
      backgroundColor: colors.surface,
      borderRadius: borderRadius.lg,
      padding: '12px 14px',
      border: `1px solid ${challenge.completed ? colors.success : colors.border}`,
      opacity: challenge.claimed ? 0.6 : 1,
    } as React.CSSProperties}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '24px' }}>{challenge.icon}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: fonts.body, fontSize: '14px', fontWeight: '600', color: colors.text }}>
            {challenge.title}
          </div>
          <div style={{ fontFamily: fonts.body, fontSize: '12px', color: colors.textSecondary }}>
            {challenge.description}
          </div>
        </div>
        {challenge.completed && !challenge.claimed ? (
          <button
            onClick={() => onClaim(challenge.id)}
            style={{
              backgroundColor: colors.success,
              color: '#FFFFFF',
              border: 'none',
              borderRadius: borderRadius.md,
              padding: '6px 12px',
              fontFamily: fonts.body,
              fontSize: '12px',
              fontWeight: '700',
              cursor: 'pointer',
              animation: 'pulse 1s ease-in-out infinite',
            }}
          >
            +{challenge.reward} 💎
          </button>
        ) : challenge.claimed ? (
          <span style={{ fontSize: '18px' }}>✅</span>
        ) : null}
      </div>
      {!challenge.claimed && (
        <div style={{ marginTop: '8px' }}>
          <ProgressBar progress={progress} color={challenge.completed ? colors.success : colors.primary} height={6} />
        </div>
      )}
    </div>
  );
};

export default DailyChallenges;
