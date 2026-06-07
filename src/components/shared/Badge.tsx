import React from 'react';
import { borderRadius, fonts } from '../../styles/brand';

interface BadgeProps {
  children: React.ReactNode;
  color?: string;
  variant?: 'filled' | 'outlined';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  color = '#D97706',
  variant = 'filled',
  size = 'sm',
}) => {
  const sizeStyles: Record<string, React.CSSProperties> = {
    sm: {
      padding: '2px 8px',
      fontSize: '11px',
      fontWeight: '600',
    },
    md: {
      padding: '4px 12px',
      fontSize: '13px',
      fontWeight: '600',
    },
  };

  const filledStyle: React.CSSProperties = {
    backgroundColor: color,
    color: '#FFFFFF',
    border: 'none',
  };

  const outlinedStyle: React.CSSProperties = {
    backgroundColor: 'transparent',
    color: color,
    border: `1.5px solid ${color}`,
  };

  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.full,
    fontFamily: fonts.body,
    whiteSpace: 'nowrap',
    lineHeight: 1.4,
    ...sizeStyles[size],
    ...(variant === 'filled' ? filledStyle : outlinedStyle),
  };

  return (
    <span style={baseStyle}>
      {children}
    </span>
  );
};
