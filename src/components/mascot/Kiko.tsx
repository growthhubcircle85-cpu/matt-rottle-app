import React from 'react';

export type KikoEmotion =
  | 'happy'
  | 'excited'
  | 'proud'
  | 'encouraging'
  | 'thinking'
  | 'sad'
  | 'celebrating'
  | 'sleepy'
  | 'curious'
  | 'focused'
  | 'surprised'
  | 'loving'
  | 'determined'
  | 'tired'
  | 'playful'
  | 'grateful';

interface KikoProps {
  width?: number;
  height?: number;
  emotion?: KikoEmotion;
  animate?: boolean;
  className?: string;
}

const Kiko: React.FC<KikoProps> = ({
  width = 140,
  height = 140,
  emotion = 'happy',
  animate = true,
  className,
}) => {
  // Larger, more expressive eyes (increased from 6.5x7.5 to 9x10.5)
  const eyeRx = 9;
  const eyeRy = 10.5;

  // Bigger head (increased from r=28 to r=34)
  const headRadius = 34;
  const headY = 50;

  const getEyeScale = (): string => {
    switch (emotion) {
      case 'happy': return 'scale(1, 0.55)';
      case 'excited': return 'scale(1.2, 1.2)';
      case 'proud': return 'scale(1, 0.75)';
      case 'encouraging': return 'scale(1, 0.65)';
      case 'thinking': return 'scale(1, 0.85)';
      case 'sad': return 'scale(1, 0.45)';
      case 'celebrating': return 'scale(1.15, 1.15)';
      case 'sleepy': return 'scale(1, 0.2)';
      case 'curious': return 'scale(1.1, 1.1)';
      case 'focused': return 'scale(0.7, 0.5)';
      case 'surprised': return 'scale(1.4, 1.4)';
      case 'loving': return 'scale(1, 0.6)';
      case 'determined': return 'scale(0.85, 0.65)';
      case 'tired': return 'scale(1, 0.35)';
      case 'playful': return 'scale(1.1, 1.2)';
      case 'grateful': return 'scale(1, 0.5)';
      default: return 'scale(1, 1)';
    }
  };

  const getMouthPath = (): string => {
    switch (emotion) {
      case 'happy': return 'M 54 80 Q 64 90 74 80';
      case 'excited': return 'M 50 78 Q 64 96 78 78';
      case 'proud': return 'M 54 78 Q 64 88 74 78';
      case 'encouraging': return 'M 54 80 Q 64 88 74 80';
      case 'thinking': return 'M 56 80 Q 64 84 72 80';
      case 'sad': return 'M 54 86 Q 64 78 74 86';
      case 'celebrating': return 'M 50 78 Q 64 100 78 78';
      case 'sleepy': return 'M 56 82 Q 64 85 72 82';
      case 'curious': return 'M 56 80 Q 64 86 72 80';
      case 'focused': return 'M 56 82 Q 64 86 72 82';
      case 'surprised': return 'M 56 80 Q 64 96 72 80';
      case 'loving': return 'M 54 80 Q 64 92 74 80';
      case 'determined': return 'M 56 82 Q 64 88 72 82';
      case 'tired': return 'M 58 82 Q 64 84 70 82';
      case 'playful': return 'M 52 82 Q 64 94 76 82 A 6 6 0 0 0 52 82';
      case 'grateful': return 'M 56 80 Q 64 88 72 80';
      default: return 'M 54 80 Q 64 90 74 80';
    }
  };

  const getEyeY = (): number => {
    switch (emotion) {
      case 'thinking': return 56;
      case 'sad': return 60;
      case 'sleepy': return 58;
      case 'curious': return 54;
      case 'focused': return 58;
      case 'surprised': return 52;
      case 'loving': return 56;
      case 'determined': return 57;
      case 'tired': return 58;
      case 'playful': return 54;
      case 'grateful': return 56;
      default: return 56;
    }
  };

  // Eyebrow configurations for each emotion
  const getEyebrows = () => {
    switch (emotion) {
      case 'sad':
        return (
          <>
            <path d="M 38 42 Q 48 36 56 42" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 72 42 Q 82 36 90 42" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'proud':
        return (
          <>
            <path d="M 38 40 Q 48 34 56 40" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 72 40 Q 82 34 90 40" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'encouraging':
        return (
          <>
            <path d="M 38 42 Q 48 38 56 42" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 72 42 Q 82 38 90 42" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'curious':
        return (
          <>
            <path d="M 38 44 Q 48 40 56 44" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 72 38 Q 82 34 90 42" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'focused':
        return (
          <>
            <path d="M 38 38 Q 48 42 56 38" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 72 38 Q 82 42 90 38" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'surprised':
        return (
          <>
            <path d="M 38 36 Q 48 32 56 36" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 72 36 Q 82 32 90 36" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'determined':
        return (
          <>
            <path d="M 38 38 Q 48 36 56 40" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 72 40 Q 82 36 90 38" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'tired':
        return (
          <>
            <path d="M 38 44 Q 48 48 56 44" stroke="#8B6B42" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
            <path d="M 72 44 Q 82 48 90 44" stroke="#8B6B42" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
          </>
        );
      case 'playful':
        return (
          <>
            <path d="M 38 40 Q 48 36 56 40" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 76 42 Q 86 38 94 40" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'loving':
      case 'grateful':
        return (
          <>
            <path d="M 38 42 Q 48 44 56 42" stroke="#8B6B42" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M 72 42 Q 82 44 90 42" stroke="#8B6B42" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        );
      case 'excited':
      case 'celebrating':
        return (
          <>
            <path d="M 38 36 Q 48 32 56 36" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M 72 36 Q 82 32 90 36" stroke="#8B6B42" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      default:
        return null;
    }
  };

  // Emotion-specific visual flags
  const showBlush = emotion === 'happy' || emotion === 'excited' || emotion === 'celebrating' || emotion === 'loving' || emotion === 'grateful';
  const showTear = emotion === 'sad';
  const showQuestion = emotion === 'thinking' || emotion === 'curious';
  const showHearts = emotion === 'loving' || emotion === 'grateful';
  const showTongue = emotion === 'playful';
  const showSleepLines = emotion === 'tired';
  const showFocusLines = emotion === 'focused' || emotion === 'determined';

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 140 140"
      className={className}
      style={{ overflow: 'visible' }}
      aria-label={`Kiko the owl mascot, feeling ${emotion}`}
    >
      <style>{`
        @keyframes kiko-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes kiko-breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
        @keyframes kiko-bounce {
          0%, 100% { transform: translateY(0) scaleY(1); }
          30% { transform: translateY(-8px) scaleY(1.04); }
          60% { transform: translateY(-3px) scaleY(0.97); }
        }
        @keyframes kiko-sparkle {
          0%, 100% { opacity: 0; transform: scale(0) rotate(0deg); }
          50% { opacity: 1; transform: scale(1) rotate(180deg); }
        }
        @keyframes kiko-confetti {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(30px) rotate(360deg); opacity: 0; }
        }
        @keyframes kiko-zzz {
          0%, 100% { opacity: 0; transform: translate(0, 0); }
          50% { opacity: 1; transform: translate(5px, -10px); }
        }
        @keyframes kiko-tear {
          0%, 100% { opacity: 0; transform: translateY(0); }
          50% { opacity: 0.9; transform: translateY(5px); }
        }
        @keyframes kiko-heartbeat {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        @keyframes kiko-wing-wave {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-12deg); }
        }
        @keyframes kiko-glow {
          0%, 100% { filter: drop-shadow(0 0 3px rgba(184, 134, 78, 0.4)); }
          50% { filter: drop-shadow(0 0 10px rgba(245, 214, 154, 0.7)); }
        }
        @keyframes kiko-proud-glow {
          0%, 100% { filter: drop-shadow(0 0 4px rgba(245, 237, 224, 0.5)); }
          50% { filter: drop-shadow(0 0 12px rgba(245, 237, 224, 0.8)); }
        }
        @keyframes kiko-love-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes kiko-curiosity-bob {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-5deg); }
        }
        @keyframes kiko-focus-pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        @kiko-transition { transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }

        .kiko-bob { animation: kiko-bob 3.5s ease-in-out infinite; }
        .kiko-breathe { animation: kiko-breathe 4s ease-in-out infinite; }
        .kiko-bounce { animation: kiko-bounce 0.7s ease-in-out infinite; }
        .kiko-sparkle { animation: kiko-sparkle 1.4s ease-in-out infinite; }
        .kiko-confetti { animation: kiko-confetti 1.6s ease-out infinite; }
        .kiko-zzz { animation: kiko-zzz 2.8s ease-in-out infinite; }
        .kiko-tear { animation: kiko-tear 2.2s ease-in-out infinite; }
        .kiko-heartbeat { animation: kiko-heartbeat 1.2s ease-in-out infinite; }
        .kiko-wing-wave { animation: kiko-wing-wave 1.8s ease-in-out infinite; transform-origin: 32px 80px; }
        .kiko-glow { animation: kiko-glow 3.5s ease-in-out infinite; }
        .kiko-proud-glow { animation: kiko-proud-glow 3s ease-in-out infinite; }
        .kiko-love-float { animation: kiko-love-float 2s ease-in-out infinite; }
        .kiko-curiosity-bob { animation: kiko-curiosity-bob 2.5s ease-in-out infinite; transform-origin: 70px 70px; }
        .kiko-focus-pulse { animation: kiko-focus-pulse 1.5s ease-in-out infinite; }
        .kiko-transition { transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
      `}</style>

      <g
        className={`${animate ? 'kiko-bob kiko-breathe' : ''}`}
        style={{ transformOrigin: '70px 75px' }}
      >
        {/* Soft shadow underneath */}
        <ellipse cx="70" cy="125" rx="28" ry="6" fill="#000" opacity="0.1" />

        {/* Body - larger and fluffier */}
        <ellipse
          cx="70"
          cy="82"
          rx="38"
          ry="42"
          fill="#B8864E"
          className="kiko-transition"
        />

        {/* Inner body glow for warmth */}
        <ellipse
          cx="70"
          cy="82"
          rx="34"
          ry="38"
          fill="#C4945A"
          opacity="0.3"
        />

        {/* Detailed left wing with feather lines */}
        <g className={`kiko-transition ${emotion === 'encouraging' ? 'kiko-wing-wave' : ''}`} style={{ transformOrigin: '34px 88px' }}>
          <path
            d="M 32 68 Q 14 80 18 102 Q 24 114 38 108 Q 34 94 36 76 Z"
            fill="#5B8A72"
          />
          {/* Feather details */}
          <path d="M 34 72 Q 24 82 26 96" stroke="#4A7A62" strokeWidth="1.5" fill="none" opacity="0.5" />
          <path d="M 36 70 Q 20 84 22 100" stroke="#4A7A62" strokeWidth="1.5" fill="none" opacity="0.3" />
          <path d="M 38 68 Q 18 86 20 104" stroke="#4A7A62" strokeWidth="1.5" fill="none" opacity="0.2" />
        </g>

        {/* Detailed right wing with feather lines */}
        <g className={`kiko-transition ${emotion === 'celebrating' ? 'kiko-wing-wave' : ''}`} style={{ transformOrigin: '106px 88px', animationDirection: 'reverse' }}>
          <path
            d="M 108 68 Q 126 80 122 102 Q 116 114 102 108 Q 106 94 104 76 Z"
            fill="#5B8A72"
          />
          {/* Feather details */}
          <path d="M 106 72 Q 116 82 114 96" stroke="#4A7A62" strokeWidth="1.5" fill="none" opacity="0.5" />
          <path d="M 104 70 Q 120 84 118 100" stroke="#4A7A62" strokeWidth="1.5" fill="none" opacity="0.3" />
          <path d="M 102 68 Q 122 86 120 104" stroke="#4A7A62" strokeWidth="1.5" fill="none" opacity="0.2" />
        </g>

        {/* Head - bigger and rounder */}
        <circle
          cx="70"
          cy={headY}
          r={headRadius}
          fill="#B8864E"
          className="kiko-transition"
        />

        {/* Fluffier ear tufts - more detailed */}
        <g className="kiko-transition">
          {/* Left ear tuft */}
          <path d="M 42 26 L 32 6 L 44 18 L 40 8 L 46 22 Z" fill="#B8864E" />
          <path d="M 43 25 L 35 10 L 42 20 Z" fill="#A07040" opacity="0.6" />
          {/* Right ear tuft */}
          <path d="M 98 26 L 108 6 L 96 18 L 100 8 L 94 22 Z" fill="#B8864E" />
          <path d="M 97 25 L 105 10 L 98 20 Z" fill="#A07040" opacity="0.6" />
        </g>

        {/* Face disc - larger */}
        <ellipse
          cx="70"
          cy="52"
          rx="26"
          ry="24"
          fill="#F5EDE0"
          className="kiko-transition"
        />

        {/* Heart-shaped chest marking */}
        <path
          d="M 70 92
             C 70 92, 64 86, 60 86
             C 56 86, 54 90, 54 94
             C 54 100, 62 106, 70 112
             C 78 106, 86 100, 86 94
             C 86 90, 84 86, 80 86
             C 76 86, 70 92, 70 92 Z"
          fill="#E8DCC8"
          opacity="0.6"
          className="kiko-transition"
        />

        {/* Belly - softer gradient */}
        <ellipse
          cx="70"
          cy="88"
          rx="24"
          ry="30"
          fill="#F5EDE0"
        />

        {/* Graduation Cap - slightly larger */}
        <g opacity="0.9">
          <polygon
            points="42,28 70,14 98,28 70,44"
            fill="#2D2A26"
          />
          <rect
            x="66"
            y="12"
            width="10"
            height="5"
            rx="1.5"
            fill="#2D2A26"
          />
          <line
            x1="70"
            y1="16"
            x2="70"
            y2="8"
            stroke="#B8864E"
            strokeWidth="2"
          />
          <circle
            cx="70"
            cy="6"
            r="3.5"
            fill="#D4944A"
            className="kiko-transition"
          />
        </g>

        {/* Eye sockets - larger */}
        <ellipse cx="52" cy={getEyeY()} rx="13" ry="14" fill="#EDE3D4" />
        <ellipse cx="88" cy={getEyeY()} rx="13" ry="14" fill="#EDE3D4" />

        {/* Eyes group */}
        <g transform={`translate(0, ${getEyeY() - 56})`}>
          {/* Left eye */}
          <g transform="translate(52, 56)">
            <ellipse
              cx="0"
              cy="0"
              rx={eyeRx}
              ry={eyeRy}
              fill="#2D2A26"
              transform={getEyeScale()}
              className="kiko-transition"
            />
            {/* Larger eye shine */}
            <ellipse
              cx="2"
              cy="-3"
              rx="3.5"
              ry="3.5"
              fill="white"
              opacity="0.95"
            />
            <ellipse
              cx="-2"
              cy="2.5"
              rx="1.8"
              ry="1.8"
              fill="white"
              opacity="0.5"
            />
            {/* Heart pupils for loving emotion */}
            {emotion === 'loving' && (
              <g transform="scale(0.4)">
                <path d="M 0 8 C -8 0 -8 -8 0 -8 C 8 -8 8 0 0 8" fill="#E07A6A" />
              </g>
            )}
          </g>

          {/* Right eye */}
          <g transform="translate(88, 56)">
            <ellipse
              cx="0"
              cy="0"
              rx={eyeRx}
              ry={eyeRy}
              fill="#2D2A26"
              transform={getEyeScale()}
              className="kiko-transition"
            />
            {/* Larger eye shine */}
            <ellipse
              cx="2"
              cy="-3"
              rx="3.5"
              ry="3.5"
              fill="white"
              opacity="0.95"
            />
            <ellipse
              cx="-2"
              cy="2.5"
              rx="1.8"
              ry="1.8"
              fill="white"
              opacity="0.5"
            />
            {/* Heart pupils for loving emotion */}
            {emotion === 'loving' && (
              <g transform="scale(0.4)">
                <path d="M 0 8 C -8 0 -8 -8 0 -8 C 8 -8 8 0 0 8" fill="#E07A6A" />
              </g>
            )}
          </g>
        </g>

        {/* Playful tongue */}
        {showTongue && (
          <g className="kiko-transition">
            <path
              d="M 62 84 Q 64 92 66 88 Q 68 94 70 90 Q 72 94 74 88 Q 76 92 78 84"
              fill="#E89A7A"
              stroke="#C47A5A"
              strokeWidth="1"
            />
          </g>
        )}

        {/* Beak - cuter, smaller */}
        <path
          d="M 66 68 L 70 75 L 74 68 Z"
          fill="#D4944A"
          stroke="#C08030"
          strokeWidth="0.5"
          className="kiko-transition"
        />

        {/* Eyebrows - emotion specific */}
        {getEyebrows()}

        {/* Cheek blush */}
        {showBlush && (
          <>
            <circle cx="32" cy="66" r="7" fill="#E8B89A" opacity="0.5" />
            <circle cx="108" cy="66" r="7" fill="#E8B89A" opacity="0.5" />
          </>
        )}

        {/* Mouth */}
        <path
          d={getMouthPath()}
          stroke="#8B6B42"
          strokeWidth="2.2"
          fill={emotion === 'surprised' || emotion === 'playful' ? '#2D2A26' : 'none'}
          strokeLinecap="round"
          className="kiko-transition"
        />

        {/* Feet - cuter, rounder */}
        <g className="kiko-transition">
          {/* Left foot */}
          <ellipse cx="52" cy="120" rx="8" ry="5" fill="#D4944A" />
          <path d="M 46 118 Q 44 122 48 121" stroke="#C08030" strokeWidth="1" fill="none" />
          <path d="M 52 118 L 52 122" stroke="#C08030" strokeWidth="1" />
          <path d="M 58 118 Q 60 122 56 121" stroke="#C08030" strokeWidth="1" fill="none" />

          {/* Right foot */}
          <ellipse cx="88" cy="120" rx="8" ry="5" fill="#D4944A" />
          <path d="M 82 118 Q 80 122 84 121" stroke="#C08030" strokeWidth="1" fill="none" />
          <path d="M 88 118 L 88 122" stroke="#C08030" strokeWidth="1" />
          <path d="M 94 118 Q 96 122 92 121" stroke="#C08030" strokeWidth="1" fill="none" />
        </g>

        {/* === Emotion-specific overlays === */}

        {/* Happy glow */}
        {emotion === 'happy' && (
          <circle
            cx="70"
            cy="55"
            r="48"
            fill="none"
            stroke="#D4A574"
            strokeWidth="1.5"
            opacity="0.3"
            className="kiko-glow"
          />
        )}

        {/* Excited sparkles + bounce */}
        {emotion === 'excited' && (
          <g className={animate ? 'kiko-bounce' : ''} style={{ transformOrigin: '70px 82px' }}>
            <polygon points="32,22 35,12 38,22 28,18 42,18" fill="#F5D69A" className="kiko-sparkle" />
            <polygon points="108,22 111,12 114,22 104,18 118,18" fill="#F5D69A" className="kiko-sparkle" style={{ animationDelay: '0.3s' }} />
            <polygon points="22,48 25,40 28,48 18,44 32,44" fill="#8FB89E" className="kiko-sparkle" style={{ animationDelay: '0.5s' }} />
            <polygon points="118,48 121,40 124,48 114,44 128,44" fill="#8FB89E" className="kiko-sparkle" style={{ animationDelay: '0.8s' }} />
          </g>
        )}

        {/* Proud glow */}
        {emotion === 'proud' && (
          <g className="kiko-proud-glow">
            <circle cx="70" cy="55" r="52" fill="none" stroke="#F5EDE0" strokeWidth="2" opacity="0.5" />
            <circle cx="70" cy="55" r="58" fill="none" stroke="#D4A574" strokeWidth="1" opacity="0.3" />
          </g>
        )}

        {/* Sad tear */}
        {emotion === 'sad' && showTear && (
          <g className="kiko-tear">
            <ellipse cx="52" cy="76" rx="2.5" ry="4" fill="#9BB5C9" opacity="0.8" />
          </g>
        )}

        {/* Thinking/Curious question mark */}
        {showQuestion && (
          <g transform="translate(100, 24)" className="kiko-sparkle" style={{ animationDuration: '2.5s' }}>
            <text
              fontSize="18"
              fill="#B8864E"
              fontWeight="700"
              fontFamily="Georgia, serif"
            >?</text>
          </g>
        )}

        {/* Celebrating confetti + sparkles */}
        {emotion === 'celebrating' && (
          <>
            <g className="kiko-sparkle">
              <polygon points="22,22 25,14 28,22 18,18 32,18" fill="#F5D69A" />
              <polygon points="118,22 121,14 124,22 114,18 128,18" fill="#8FB89E" />
              <polygon points="16,42 19,36 22,42 12,38 26,38" fill="#E8B89A" />
              <polygon points="124,42 127,36 130,42 120,38 134,38" fill="#D4A574" />
            </g>
            <g>
              <rect x="16" y="32" width="5" height="5" rx="1" fill="#D4A574" transform="rotate(45 18.5 34.5)" className="kiko-confetti" />
              <rect x="119" y="32" width="5" height="5" rx="1" fill="#8FB89E" transform="rotate(45 121.5 34.5)" className="kiko-confetti" style={{ animationDelay: '0.2s' }} />
              <rect x="10" y="52" width="4" height="4" rx="0.5" fill="#F5EDE0" transform="rotate(30 12 54)" className="kiko-confetti" style={{ animationDelay: '0.4s' }} />
              <rect x="130" y="52" width="4" height="4" rx="0.5" fill="#E8B89A" transform="rotate(30 132 54)" className="kiko-confetti" style={{ animationDelay: '0.6s' }} />
            </g>
            <circle cx="70" cy="55" r="56" fill="none" stroke="#F5EDE0" strokeWidth="2" opacity="0.4" className="kiko-glow" />
          </>
        )}

        {/* Sleepy ZZZ + moon */}
        {emotion === 'sleepy' && (
          <>
            <g className="kiko-zzz">
              <text x="92" y="30" fontSize="14" fill="#B8864E" fontWeight="700" fontFamily="Georgia, serif">Z</text>
              <text x="102" y="20" fontSize="12" fill="#B8864E" fontWeight="600" fontFamily="Georgia, serif" opacity="0.8">z</text>
              <text x="110" y="12" fontSize="10" fill="#B8864E" fontWeight="500" fontFamily="Georgia, serif" opacity="0.6">z</text>
            </g>
            <g transform="translate(18, 18)" opacity="0.6">
              <path d="M 10 0 A 10 10 0 1 1 10 20 A 7 7 0 1 0 10 0" fill="#F5EDE0" />
            </g>
          </>
        )}

        {/* Loving hearts floating */}
        {showHearts && (
          <g className="kiko-love-float">
            <path
              d="M 25 40 C 25 40, 20 35, 18 35 C 14 35, 12 38, 12 42 C 12 48, 18 52, 25 58 C 32 52, 38 48, 38 42 C 38 38, 36 35, 32 35 C 30 35, 25 40, 25 40 Z"
              fill="#E87A6A"
              opacity="0.7"
              className="kiko-heartbeat"
            />
            <path
              d="M 115 35 C 115 35, 110 30, 107 30 C 103 30, 101 33, 101 37 C 101 43, 107 47, 115 53 C 122 47, 128 43, 128 37 C 128 33, 126 30, 122 30 C 120 30, 115 35, 115 35 Z"
              fill="#E87A6A"
              opacity="0.5"
              className="kiko-heartbeat"
              style={{ animationDelay: '0.4s' }}
            />
          </g>
        )}

        {/* Tired lines */}
        {showSleepLines && (
          <g className="kiko-focus-pulse">
            <path d="M 25 45 L 18 50" stroke="#8B6B42" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
            <path d="M 28 52 L 20 56" stroke="#8B6B42" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
            <path d="M 115 45 L 122 50" stroke="#8B6B42" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
            <path d="M 112 52 L 120 56" stroke="#8B6B42" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
          </g>
        )}

        {/* Focus/determination lines */}
        {showFocusLines && (
          <g className="kiko-focus-pulse">
            <line x1="30" y1="40" x2="20" y2="36" stroke="#8B6B42" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
            <line x1="110" y1="40" x2="120" y2="36" stroke="#8B6B42" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
          </g>
        )}
      </g>
    </svg>
  );
};

export const KikoSmall: React.FC<Omit<KikoProps, 'width' | 'height'>> = (props) => (
  <Kiko {...props} width={56} height={56} />
);

export const KikoLarge: React.FC<Omit<KikoProps, 'width' | 'height'>> = (props) => (
  <Kiko {...props} width={240} height={240} />
);

export const KikoHuge: React.FC<Omit<KikoProps, 'width' | 'height'>> = (props) => (
  <Kiko {...props} width={320} height={320} />
);

export default Kiko;