import React, { useEffect, useState } from 'react';
import { fonts } from '../../styles/brand';

interface XpGainProps {
  amount: number;
  show: boolean;
  onComplete?: () => void;
}

export const XpGain: React.FC<XpGainProps> = ({
  amount,
  show,
  onComplete,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsAnimating(true);
        });
      });

      const timer = setTimeout(() => {
        setIsAnimating(false);
        setTimeout(() => {
          setIsVisible(false);
          onComplete?.();
        }, 400);
      }, 1200);

      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
      setIsAnimating(false);
    }
  }, [show, onComplete]);

  if (!isVisible) return null;

  const containerStyle: React.CSSProperties = {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: isAnimating
      ? 'translate(-50%, -120px)'
      : 'translate(-50%, -50%)',
    opacity: isAnimating ? 0 : 1,
    transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
    zIndex: 1100,
    pointerEvents: 'none',
  };

  const textStyle: React.CSSProperties = {
    fontFamily: fonts.heading,
    fontSize: '48px',
    fontWeight: '800',
    color: '#F59E0B',
    textShadow: '0 0 20px rgba(245, 158, 11, 0.5), 0 0 40px rgba(245, 158, 11, 0.3)',
    whiteSpace: 'nowrap',
  };

  return (
    <div style={containerStyle}>
      <div style={textStyle}>+{amount} XP</div>
    </div>
  );
};
