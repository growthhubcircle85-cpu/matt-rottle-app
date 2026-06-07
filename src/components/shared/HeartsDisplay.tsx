import React, { useState } from 'react';
import { colors, borderRadius, fonts } from '../../styles/brand';

interface HeartsDisplayProps {
  hearts: number;
  maxHearts?: number;
  onRefill?: () => void;
}

export const HeartsDisplay: React.FC<HeartsDisplayProps> = ({
  hearts,
  maxHearts = 5,
  onRefill,
}) => {
  const [showRefillConfirm, setShowRefillConfirm] = useState(false);

  const handleRefillClick = () => {
    setShowRefillConfirm(true);
  };

  const handleConfirmRefill = () => {
    onRefill?.();
    setShowRefillConfirm(false);
  };

  const containerStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    position: 'relative',
  };

  const heartsContainerStyle: React.CSSProperties = {
    display: 'flex',
    gap: '2px',
  };

  const heartStyle = (filled: boolean): React.CSSProperties => ({
    fontSize: '20px',
    opacity: filled ? 1 : 0.3,
    filter: filled ? 'none' : 'grayscale(100%)',
    transition: 'opacity 0.2s ease, filter 0.2s ease',
    lineHeight: 1,
  });

  const refillButtonStyle: React.CSSProperties = {
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    fontFamily: fonts.body,
    fontWeight: '600',
    color: colors.primary,
    padding: '2px 6px',
    borderRadius: borderRadius.md,
    transition: 'background-color 0.15s ease',
  };

  const confirmContainerStyle: React.CSSProperties = {
    position: 'absolute',
    top: '100%',
    left: '50%',
    transform: 'translateX(-50%)',
    marginTop: '8px',
    backgroundColor: '#FFFFFF',
    borderRadius: borderRadius.lg,
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    padding: '12px 16px',
    zIndex: 100,
    whiteSpace: 'nowrap',
    textAlign: 'center',
  };

  const confirmTextStyle: React.CSSProperties = {
    fontFamily: fonts.body,
    fontSize: '13px',
    color: colors.text,
    marginBottom: '8px',
  };

  const confirmButtonStyle: React.CSSProperties = {
    backgroundColor: colors.primary,
    color: '#FFFFFF',
    border: 'none',
    borderRadius: borderRadius.md,
    padding: '6px 14px',
    fontFamily: fonts.body,
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
  };

  const cancelButtonStyle: React.CSSProperties = {
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: borderRadius.md,
    padding: '6px 10px',
    fontFamily: fonts.body,
    fontSize: '13px',
    color: colors.textSecondary,
    cursor: 'pointer',
    marginLeft: '4px',
  };

  return (
    <div style={containerStyle}>
      <div style={heartsContainerStyle}>
        {Array.from({ length: maxHearts }, (_, i) => (
          <span key={i} style={heartStyle(i < hearts)}>
            {i < hearts ? '❤️' : '🤍'}
          </span>
        ))}
      </div>

      {onRefill && hearts < maxHearts && (
        <>
          <button
            style={refillButtonStyle}
            onClick={handleRefillClick}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = colors.surfaceAlt;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            + Refill
          </button>

          {showRefillConfirm && (
            <div style={confirmContainerStyle}>
              <div style={confirmTextStyle}>
                Refill hearts for{' '}
                <span style={{ fontWeight: '700', color: colors.xp }}>
                  💎 5 gems
                </span>
              </div>
              <div>
                <button style={confirmButtonStyle} onClick={handleConfirmRefill}>
                  Confirm
                </button>
                <button
                  style={cancelButtonStyle}
                  onClick={() => setShowRefillConfirm(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
