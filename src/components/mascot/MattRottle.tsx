import React from 'react';

export type MascotEmotion = 'happy' | 'excited' | 'proud' | 'encouraging' | 'sad' | 'thinking' | 'celebrating' | 'sleepy';

interface MattRottleProps {
  width?: number;
  height?: number;
  emotion?: MascotEmotion;
  animate?: boolean;
  className?: string;
}

const MattRottle: React.FC<MattRottleProps> = ({
  width = 120,
  height = 120,
  emotion = 'happy',
  animate = true,
  className
}) => {
  const getEyeTransform = () => {
    switch (emotion) {
      case 'happy': return 'scale(1, 0.6)';
      case 'excited': return 'scale(1.2, 1.2)';
      case 'proud': return 'scale(1, 0.8)';
      case 'encouraging': return 'scale(1, 0.7)';
      case 'sad': return 'scale(1, 0.5)';
      case 'thinking': return 'scale(1, 0.9)';
      case 'celebrating': return 'scale(1.1, 1.1)';
      case 'sleepy': return 'scale(1, 0.3)';
      default: return 'scale(1, 1)';
    }
  };

  const getMouthPath = () => {
    switch (emotion) {
      case 'happy': return 'M 50 85 Q 60 95 70 85';
      case 'excited': return 'M 45 85 Q 60 100 75 85';
      case 'proud': return 'M 50 82 Q 60 92 70 82';
      case 'encouraging': return 'M 50 85 Q 60 92 70 85';
      case 'sad': return 'M 50 90 Q 60 82 70 90';
      case 'thinking': return 'M 55 85 Q 60 88 65 85';
      case 'celebrating': return 'M 45 82 Q 60 105 75 82';
      case 'sleepy': return 'M 55 85 Q 60 88 65 85';
      default: return 'M 50 85 Q 60 95 70 85';
    }
  };

  const getEyeY = () => {
    switch (emotion) {
      case 'thinking': return 55;
      case 'sad': return 60;
      case 'sleepy': return 58;
      default: return 55;
    }
  };

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 120 120"
      className={className}
      style={{ overflow: 'visible' }}
    >
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(10deg); }
        }
        @keyframes confetti {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(20px) rotate(360deg); opacity: 0; }
        }
        @keyframes zzz {
          0%, 100% { opacity: 0; transform: translate(0, 0); }
          50% { opacity: 1; transform: translate(5px, -10px); }
        }
        @keyframes tear {
          0%, 100% { opacity: 0; transform: translateY(0); }
          50% { opacity: 1; transform: translateY(5px); }
        }
        @keyframes glow {
          0%, 100% { filter: drop-shadow(0 0 3px currentColor); }
          50% { filter: drop-shadow(0 0 8px currentColor); }
        }
        .mascot-bounce { animation: bounce 0.5s ease-in-out infinite; }
        .mascot-sparkle { animation: sparkle 1s ease-in-out infinite; }
        .mascot-float { animation: float 2s ease-in-out infinite; }
        .mascot-confetti { animation: confetti 1s ease-in-out infinite; }
        .mascot-zzz { animation: zzz 2s ease-in-out infinite; }
        .mascot-tear { animation: tear 2s ease-in-out infinite; }
        .mascot-glow { animation: glow 2s ease-in-out infinite; }
        .mascot-transition { transition: all 0.3s ease-in-out; }
      `}</style>

      <g className={animate ? 'mascot-transition' : ''}>
        {/* Body */}
        <ellipse
          cx="60"
          cy="70"
          rx="35"
          ry="40"
          fill="#D97706"
          className="mascot-transition"
        />

        {/* Belly */}
        <ellipse
          cx="60"
          cy="75"
          rx="20"
          ry="25"
          fill="#FEF3C7"
        />

        {/* Left Wing */}
        <path
          d="M 25 60 Q 15 70 20 85 Q 25 95 35 90 Q 30 80 35 65 Z"
          fill="#10B981"
          className={`mascot-transition ${emotion === 'encouraging' ? 'mascot-float' : ''}`}
          style={{ transformOrigin: '35px 75px' }}
        />

        {/* Right Wing */}
        <path
          d="M 95 60 Q 105 70 100 85 Q 95 95 85 90 Q 90 80 85 65 Z"
          fill="#10B981"
          className={`mascot-transition ${emotion === 'celebrating' ? 'mascot-float' : ''}`}
          style={{ transformOrigin: '85px 75px' }}
        />

        {/* Head */}
        <circle
          cx="60"
          cy="45"
          r="30"
          fill="#D97706"
        />

        {/* Face */}
        <circle
          cx="60"
          cy="48"
          r="22"
          fill="#FEF3C7"
        />

        {/* Graduation Cap */}
        <polygon
          points="35,30 60,20 85,30 60,40"
          fill="#1C1917"
        />
        <rect
          x="55"
          y="18"
          width="10"
          height="5"
          fill="#1C1917"
        />
        <line
          x1="60"
          y1="20"
          x2="60"
          y2="15"
          stroke="#F59E0B"
          strokeWidth="2"
        />
        <circle
          cx="60"
          cy="13"
          r="3"
          fill="#F59E0B"
        />

        {/* Kente Scarf */}
        <path
          d="M 35 55 Q 45 60 60 55 Q 75 60 85 55 Q 80 65 70 60 Q 60 65 50 60 Q 40 65 35 55"
          fill="#10B981"
        />
        <path
          d="M 40 57 Q 50 62 60 57 Q 70 62 80 57"
          stroke="#D97706"
          strokeWidth="2"
          fill="none"
        />

        {/* Eyes */}
        <g transform={`translate(0, ${getEyeY() - 55})`}>
          <g transform={`translate(45, 55)`}>
            <ellipse
              cx="0"
              cy="0"
              rx="6"
              ry="7"
              fill="#1C1917"
              transform={getEyeTransform()}
              className="mascot-transition"
            />
            <ellipse
              cx="1"
              cy="-2"
              rx="2"
              ry="2"
              fill="white"
            />
          </g>
          <g transform={`translate(75, 55)`}>
            <ellipse
              cx="0"
              cy="0"
              rx="6"
              ry="7"
              fill="#1C1917"
              transform={getEyeTransform()}
              className="mascot-transition"
            />
            <ellipse
              cx="1"
              cy="-2"
              rx="2"
              ry="2"
              fill="white"
            />
          </g>
        </g>

        {/* Eyebrows */}
        {emotion === 'sad' && (
          <>
            <path d="M 40 48 Q 45 45 50 48" stroke="#78350F" strokeWidth="2" fill="none" />
            <path d="M 70 48 Q 75 45 80 48" stroke="#78350F" strokeWidth="2" fill="none" />
          </>
        )}
        {emotion === 'proud' && (
          <>
            <path d="M 40 48 Q 45 42 50 48" stroke="#78350F" strokeWidth="2" fill="none" />
            <path d="M 70 48 Q 75 42 80 48" stroke="#78350F" strokeWidth="2" fill="none" />
          </>
        )}

        {/* Mouth */}
        <path
          d={getMouthPath()}
          stroke="#78350F"
          strokeWidth="2"
          fill="none"
          className="mascot-transition"
        />

        {/* Emotion-specific elements */}
        {emotion === 'happy' && (
          <g className="mascot-glow" style={{ color: '#F59E0B' }}>
            <circle cx="60" cy="45" r="35" fill="none" stroke="#F59E0B" strokeWidth="1" opacity="0.3" />
          </g>
        )}

        {emotion === 'excited' && (
          <>
            <circle cx="30" cy="25" r="3" fill="#F59E0B" className="mascot-sparkle" />
            <circle cx="90" cy="25" r="3" fill="#F59E0B" className="mascot-sparkle" style={{ animationDelay: '0.3s' }} />
            <circle cx="25" cy="40" r="2" fill="#10B981" className="mascot-sparkle" style={{ animationDelay: '0.5s' }} />
            <circle cx="95" cy="40" r="2" fill="#10B981" className="mascot-sparkle" style={{ animationDelay: '0.7s' }} />
            <g className="mascot-bounce">
              <ellipse cx="60" cy="70" rx="35" ry="40" fill="transparent" />
            </g>
          </>
        )}

        {emotion === 'proud' && (
          <g className="mascot-glow" style={{ color: '#F59E0B' }}>
            <circle cx="60" cy="45" r="38" fill="none" stroke="#F59E0B" strokeWidth="2" opacity="0.5" />
            <circle cx="60" cy="45" r="42" fill="none" stroke="#D97706" strokeWidth="1" opacity="0.3" />
          </g>
        )}

        {emotion === 'encouraging' && (
          <>
            <g className="mascot-glow" style={{ color: '#10B981' }}>
              <circle cx="60" cy="45" r="36" fill="none" stroke="#10B981" strokeWidth="1" opacity="0.3" />
            </g>
            <g transform="translate(15, 65) rotate(-20)">
              <path d="M 0 0 Q -5 -10 0 -20 Q 5 -10 0 0" fill="#10B981" />
            </g>
          </>
        )}

        {emotion === 'sad' && (
          <>
            <ellipse cx="60" cy="60" rx="40" ry="45" fill="#3B82F6" opacity="0.1" />
            <g className="mascot-tear">
              <ellipse cx="45" cy="68" rx="2" ry="3" fill="#60A5FA" />
            </g>
          </>
        )}

        {emotion === 'thinking' && (
          <>
            <g transform="translate(85, 25)">
              <text fontSize="16" fill="#78350F" fontWeight="bold">?</text>
            </g>
            <g transform="translate(20, 65) rotate(20)">
              <path d="M 0 0 Q -5 -10 0 -20 Q 5 -10 0 0" fill="#10B981" />
            </g>
          </>
        )}

        {emotion === 'celebrating' && (
          <>
            <g className="mascot-sparkle">
              <circle cx="20" cy="30" r="3" fill="#F59E0B" />
              <circle cx="100" cy="30" r="3" fill="#10B981" />
              <circle cx="30" cy="20" r="2" fill="#D97706" />
              <circle cx="90" cy="20" r="2" fill="#047857" />
            </g>
            <g className="mascot-confetti">
              <rect x="25" y="35" width="4" height="4" fill="#F59E0B" transform="rotate(45)" />
              <rect x="91" y="35" width="4" height="4" fill="#10B981" transform="rotate(45)" />
              <rect x="15" y="45" width="3" height="3" fill="#D97706" transform="rotate(30)" />
              <rect x="102" y="45" width="3" height="3" fill="#047857" transform="rotate(30)" />
            </g>
            <g className="mascot-glow" style={{ color: '#F59E0B' }}>
              <circle cx="60" cy="45" r="40" fill="none" stroke="#F59E0B" strokeWidth="2" opacity="0.5" />
            </g>
          </>
        )}

        {emotion === 'sleepy' && (
          <>
            <g className="mascot-zzz">
              <text x="80" y="30" fontSize="12" fill="#78350F" fontWeight="bold">Z</text>
              <text x="88" y="22" fontSize="10" fill="#78350F" fontWeight="bold">z</text>
              <text x="94" y="16" fontSize="8" fill="#78350F" fontWeight="bold">z</text>
            </g>
            <g className="mascot-float">
              <path d="M 25 25 Q 30 20 35 25 Q 30 30 25 25" fill="#FEF3C7" />
              <circle cx="22" cy="22" r="2" fill="#FEF3C7" />
            </g>
          </>
        )}

        {/* Feet */}
        <ellipse cx="45" cy="105" rx="10" ry="5" fill="#D97706" />
        <ellipse cx="75" cy="105" rx="10" ry="5" fill="#D97706" />
      </g>
    </svg>
  );
};

export const MattRottleSmall: React.FC<Omit<MattRottleProps, 'width' | 'height'>> = (props) => (
  <MattRottle {...props} width={48} height={48} />
);

export const MattRottleLarge: React.FC<Omit<MattRottleProps, 'width' | 'height'>> = (props) => (
  <MattRottle {...props} width={200} height={200} />
);

export default MattRottle;
