import React, { useEffect, useRef, useState } from 'react';
import { borderRadius, fonts } from '../../styles/brand';

interface ProgressBarProps {
  progress: number;
  color?: string;
  height?: number;
  showLabel?: boolean;
  animated?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color = '#D97706',
  height = 8,
  showLabel = false,
  animated = true,
}) => {
  const [displayProgress, setDisplayProgress] = useState(0);
  const animFrameRef = useRef<number | null>(null);
  const prevProgressRef = useRef(0);

  useEffect(() => {
    const clampedProgress = Math.min(100, Math.max(0, progress));
    const start = prevProgressRef.current;
    const end = clampedProgress;

    if (!animated) {
      setDisplayProgress(end);
      prevProgressRef.current = end;
      return;
    }

    const duration = 500;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const t = Math.min(elapsed / duration, 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

      setDisplayProgress(start + (end - start) * eased);

      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        prevProgressRef.current = end;
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [progress, animated]);

  const containerStyle: React.CSSProperties = {
    width: '100%',
    position: 'relative',
  };

  const trackStyle: React.CSSProperties = {
    width: '100%',
    height: `${height}px`,
    backgroundColor: '#E5E7EB',
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  };

  const fillStyle: React.CSSProperties = {
    width: `${displayProgress}%`,
    height: '100%',
    background: `linear-gradient(90deg, ${color}, ${adjustBrightness(color, 20)})`,
    borderRadius: borderRadius.full,
    transition: animated ? 'none' : 'width 0.3s ease',
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: fonts.body,
    fontSize: '12px',
    fontWeight: '600',
    color: color,
    marginBottom: '4px',
    textAlign: 'right',
  };

  return (
    <div style={containerStyle}>
      {showLabel && (
        <div style={labelStyle}>
          {Math.round(displayProgress)}%
        </div>
      )}
      <div style={trackStyle}>
        <div style={fillStyle} />
      </div>
    </div>
  );
};

function adjustBrightness(hex: string, percent: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, ((num >> 16) & 0xff) + percent);
  const g = Math.min(255, ((num >> 8) & 0xff) + percent);
  const b = Math.min(255, (num & 0xff) + percent);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}
