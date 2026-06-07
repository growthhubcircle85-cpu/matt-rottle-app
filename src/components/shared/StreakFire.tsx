import React from 'react';
import { fonts } from '../../styles/brand';

interface StreakFireProps {
  streak: number;
  size?: 'sm' | 'md' | 'lg';
}

export const StreakFire: React.FC<StreakFireProps> = ({
  streak,
  size = 'md',
}) => {
  const sizeMap = {
    sm: { emoji: '16px', number: '12px' },
    md: { emoji: '24px', number: '14px' },
    lg: { emoji: '32px', number: '16px' },
  };

  const shouldGlow = streak >= 7;
  const shouldPulse = streak >= 30;

  const getGlowStyle = (): React.CSSProperties => {
    if (shouldPulse) {
      return {
        animation: 'streakPulse 1.5s ease-in-out infinite',
      };
    }
    if (shouldGlow) {
      return {
        animation: 'streakGlow 2s ease-in-out infinite',
      };
    }
    return {};
  };

  const containerStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    fontFamily: fonts.body,
    ...getGlowStyle(),
  };

  const emojiStyle: React.CSSProperties = {
    fontSize: sizeMap[size].emoji,
    lineHeight: 1,
  };

  const numberStyle: React.CSSProperties = {
    fontSize: sizeMap[size].number,
    fontWeight: '700',
    color: shouldPulse ? '#DC2626' : shouldGlow ? '#F59E0B' : '#78716C',
  };

  const keyframes = `
    @keyframes streakGlow {
      0%, 100% { filter: drop-shadow(0 0 4px rgba(245, 158, 11, 0.4)); }
      50% { filter: drop-shadow(0 0 12px rgba(245, 158, 11, 0.8)); }
    }
    @keyframes streakPulse {
      0%, 100% {
        filter: drop-shadow(0 0 6px rgba(220, 38, 38, 0.5));
        transform: scale(1);
      }
      50% {
        filter: drop-shadow(0 0 16px rgba(220, 38, 38, 0.9));
        transform: scale(1.08);
      }
    }
  `;

  return (
    <>
      <style>{keyframes}</style>
      <div style={containerStyle}>
        <span style={emojiStyle}>🔥</span>
        <span style={numberStyle}>{streak}</span>
      </div>
    </>
  );
};
