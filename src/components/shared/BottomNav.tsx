import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../../store/useTheme';
import { borderRadius } from '../../styles/brand';

interface NavItem {
  path: string;
  icon: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { path: '/', icon: '🏠', label: 'Home' },
  { path: '/worlds', icon: '🌍', label: 'Worlds' },
  { path: '/profile', icon: '👤', label: 'Profile' },
];

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { themeConfig } = useTheme();
  const colors = themeConfig.colors;

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: colors.surface,
      borderTop: `1px solid ${colors.border}`,
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      padding: '8px 0 calc(8px + env(safe-area-inset-bottom, 0px))',
      zIndex: 100,
    } as React.CSSProperties}>
      {NAV_ITEMS.map((item) => {
        const active = isActive(item.path);
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2px',
              padding: '6px 20px',
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              borderRadius: borderRadius.md,
              transition: 'all 0.2s ease',
              backgroundColor: active ? colors.primaryLight : 'transparent',
            }}
          >
            <span style={{ fontSize: '20px', transition: 'transform 0.2s ease', transform: active ? 'scale(1.15)' : 'scale(1)' }}>
              {item.icon}
            </span>
            <span style={{
              fontFamily: "'Segoe UI', system-ui, sans-serif",
              fontSize: '11px',
              fontWeight: active ? '600' : '400',
              color: active ? colors.primary : colors.textSecondary,
              transition: 'color 0.2s ease',
            }}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
