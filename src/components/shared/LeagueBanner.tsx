import React from 'react';
import { borderRadius, fonts } from '../../styles/brand';

interface LeagueBannerProps {
  league: string;
  rank: number;
  xp: number;
}

const LEAGUE_CONFIG: Record<string, { color: string; icon: string; gradient: string }> = {
  Bronze: { color: '#CD7F32', icon: '🥉', gradient: 'linear-gradient(135deg, #CD7F32 0%, #A0522D 100%)' },
  Silver: { color: '#C0C0C0', icon: '🥈', gradient: 'linear-gradient(135deg, #E8E8E8 0%, #A0A0A0 100%)' },
  Gold: { color: '#FFD700', icon: '🥇', gradient: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)' },
  Platinum: { color: '#E5E4E2', icon: '💎', gradient: 'linear-gradient(135deg, #E5E4E2 0%, #B0C4DE 100%)' },
  Diamond: { color: '#B9F2FF', icon: '💠', gradient: 'linear-gradient(135deg, #B9F2FF 0%, #87CEEB 100%)' },
  Obsidian: { color: '#3C3C3C', icon: '🖤', gradient: 'linear-gradient(135deg, #3C3C3C 0%, #1a1a1a 100%)' },
};

export const LeagueBanner: React.FC<LeagueBannerProps> = ({ league, rank, xp }) => {
  const config = LEAGUE_CONFIG[league] || LEAGUE_CONFIG.Bronze;

  return (
    <div style={{
      background: config.gradient,
      borderRadius: borderRadius.xl,
      padding: '16px 20px',
      color: league === 'Obsidian' ? '#FFFFFF' : '#1C1917',
      boxShadow: `0 4px 20px ${config.color}40`,
      position: 'relative',
      overflow: 'hidden',
    } as React.CSSProperties}>
      <div style={{
        position: 'absolute',
        top: -20,
        right: -20,
        fontSize: '80px',
        opacity: 0.15,
        transform: 'rotate(15deg)',
      } as React.CSSProperties}>
        {config.icon}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative', zIndex: 1 }}>
        <span style={{ fontSize: '32px' }}>{config.icon}</span>
        <div>
          <div style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: '800' }}>
            {league} League
          </div>
          <div style={{ fontFamily: fonts.body, fontSize: '13px', opacity: 0.8 }}>
            Rank #{rank} · {xp} XP this week
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeagueBanner;
