// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Matt'Rottle — Emotional Color Theme
// A father's gift to his children
// Every color chosen with love, every shadow cast with care
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export type Theme = 'light' | 'dark';

export interface ThemeColors {
  // Backgrounds
  background: string;
  surface: string;
  surfaceAlt: string;

  // Text
  text: string;
  textSecondary: string;

  // Primary — Earthy Gold
  primary: string;
  primaryLight: string;
  primaryDark: string;

  // Secondary — Natural Green
  secondary: string;
  secondaryLight: string;

  // Accent — Warm Terracotta
  accent: string;

  // Status
  success: string;
  error: string;

  // Gamification
  hearts: string;
  xp: string;
  gems: string;
  streak: string;

  // Borders & Shadows
  border: string;
  shadow: string;
  shadowHover: string;
}

export interface WorldTheme {
  color: string;
  gradient: string;
  icon: string;
  emotion: string;
}

export interface ThemeConfig {
  colors: ThemeColors;
  isDark: boolean;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Typography
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const typography = {
  headingFont: "'Georgia', 'Times New Roman', serif",
  bodyFont: "'Segoe UI', system-ui, -apple-system, sans-serif",
  lineHeight: {
    body: 1.7,
    heading: 1.3,
    tight: 1.2,
  },
  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
  },
} as const;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Border Radius
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const borderRadius = {
  small: '8px',
  medium: '12px',
  large: '16px',
  xl: '24px',
  full: '9999px',
} as const;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Light Theme — "Peaceful Morning"
// A warm morning in a family home
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const lightTheme: ThemeConfig = {
  isDark: false,
  colors: {
    // Backgrounds — warm, inviting, like sunlight on ivory
    background: '#FDF8F0',
    surface: '#FFFFFF',
    surfaceAlt: '#F5EDE0',

    // Text — warm charcoal, never harsh
    text: '#2D2A26',
    textSecondary: '#8A8279',

    // Primary — Earthy gold, like African earth
    primary: '#C8956C',
    primaryLight: '#E0B890',
    primaryDark: '#8B6544',

    // Secondary — Natural green, like African forest
    secondary: '#5B8A72',
    secondaryLight: '#8FB89E',

    // Accent — Warm terracotta
    accent: '#C47A5A',

    // Status — Gentle, never aggressive
    success: '#6B9E7A',
    error: '#C45A5A',

    // Gamification — Warm, rewarding colors
    hearts: '#E07A6A',
    xp: '#C8956C',
    gems: '#4A8B8C',
    streak: '#D4956A',

    // Borders & Shadows — barely visible warmth
    border: '#E8DFD4',
    shadow: 'rgba(139, 101, 68, 0.08)',
    shadowHover: 'rgba(139, 101, 68, 0.15)',
  },
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Dark Theme — "Warm African Night"
// Like sitting under stars with family, warm firelight, Deep South sahara night sky
// A father's embrace at dusk — not cold corporate darkness, but the warmth
// of gathering close when the sun sets. Every color chosen to feel like home.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const darkTheme: ThemeConfig = {
  isDark: true,
  colors: {
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // BACKGROUNDS — Deep, warm, embracing like a night sky over the veld
    // Not cold blue-gray, but deep purple-charcoal that holds warmth
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // Main background: deep aubergine-purple like the sky just after sunset
    // This is the color of "come sit by the fire" not "welcome to the office"
    background: '#1E1B2E',
    // Surface: warm charcoal with burgundy undertones — like worn leather
    // Slightly lighter to create depth, but never cold or sterile
    surface: '#2A2333',
    // Alt surface: a touch more purple, for layered cards and sections
    // Creates subtle dimension without harsh contrast
    surfaceAlt: '#342840',

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // TEXT — Warm moonlight, never stark. Like reading by lamplight.
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // Primary text: warm ivory/cream — #FDF6ED is moonlight through curtains
    // This is the color of old book pages, not clinical white
    text: '#FDF6ED',
    // Secondary text: warm gray-brown, like embers cooling
    // Softer than primary, recedes gently, never competes
    textSecondary: '#B8A898',

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // PRIMARY — Candlelight Gold. This should GLOW against the dark.
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // Like molten gold in firelight — rich, luminous, alive
    // This is the color that draws the eye and warms the heart
    primary: '#E8C47A',
    // Light variant: softer glow, like candle flame at distance
    primaryLight: '#F5D69A',
    // Dark variant: deep honey-amber, for depth and grounding
    primaryDark: '#C9A060',

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // SECONDARY — Deep Emerald. Jewelry against the night.
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // Rich green like old copper, like leaves in firelight
    secondary: '#6B9B7A',
    // Light: softer sage, luminous but restrained
    secondaryLight: '#8FB89E',

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // ACCENT — Warm Amber. The flicker at the edge of vision.
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // Terracotta-amber like clay pots by the fire, like sunset's last breath
    accent: '#D48A5A',

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // STATUS — Clear but gentle. Never jarring against the warm dark.
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // Success: emerald-green that harmonizes, doesn't scream
    success: '#7AB390',
    // Error: deep rose-red like embers, alarming but not harsh
    error: '#C96A6A',

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // GAMIFICATION — Colors that POP and GLOW. These are the STARS.
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // Hearts: deep rose-coral, like heartbeats in the dark
    hearts: '#E07A6A',
    // XP: pure gold, the reward that gleams
    xp: '#E8C47A',
    // Gems: rich emerald-teal, precious and luminous
    gems: '#5AA89A',
    // Streak: FIRE. This should literally look like it's glowing
    // Orange-amber that pulses with energy — the flame that keeps burning
    streak: '#F5A623',

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // BORDERS & SHADOWS — Warm transparency, not cold blackness
    // Shadows here are colored light, not absence of light
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // Border: deep plum-brown, visible but soft, never harsh
    border: '#4A3F55',
    // Shadow: WARM rgba with amber/brown base — this is firelight shadow
    // cast by objects near the flame, not shadow from absence of light
    shadow: 'rgba(184, 134, 78, 0.25)',
    // Hover: deeper warm shadow, the object moves closer to the fire
    shadowHover: 'rgba(184, 134, 78, 0.40)',
  },
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// CSS Custom Properties for "Warm African Night" Theme
// Add these to your global CSS for smooth transitions and effects
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const darkThemeCSS = `
/* ═══════════════════════════════════════════════════════════════════════
   WARM AFRICAN NIGHT — CSS Custom Properties
   Copy these into your global stylesheet
   ═══════════════════════════════════════════════════════════════════════ */

:root[data-theme='dark'],
.dark {
  /* ─────────────────────────────────────────────────────────────────────
     Core Colors with Smooth Transition Support
     ───────────────────────────────────────────────────────────────────── */
  --color-bg-dark: #1E1B2E;
  --color-surface-dark: #2A2333;
  --color-surface-alt-dark: #342840;

  --color-text-dark: #FDF6ED;
  --color-text-secondary-dark: #B8A898;

  --color-primary-glow: #E8C47A;
  --color-primary-soft: #F5D69A;
  --color-primary-deep: #C9A060;

  --color-secondary-emerald: #6B9B7A;
  --color-secondary-sage: #8FB89E;

  --color-accent-amber: #D48A5A;

  --color-success: #7AB390;
  --color-error: #C96A6A;

  --color-hearts: #E07A6A;
  --color-xp: #E8C47A;
  --color-gems: #5AA89A;
  --color-streak-fire: #F5A623;

  --color-border-warm: #4A3F55;

  /* ─────────────────────────────────────────────────────────────────────
     Warm Shadows — Firelight Shadows, not Void Blackness
     These cast amber-tinted depth, like candlelit rooms
     ───────────────────────────────────────────────────────────────────── */
  --shadow-warm-sm: 0 1px 3px rgba(184, 134, 78, 0.2),
                    0 1px 2px rgba(184, 134, 78, 0.15);
  --shadow-warm-md: 0 4px 12px rgba(184, 134, 78, 0.25),
                    0 2px 4px rgba(184, 134, 78, 0.18);
  --shadow-warm-lg: 0 12px 32px rgba(184, 134, 78, 0.3),
                    0 4px 8px rgba(184, 134, 78, 0.2);
  --shadow-warm-xl: 0 24px 48px rgba(184, 134, 78, 0.35),
                    0 8px 16px rgba(184, 134, 78, 0.25);

  /* Glow shadow for primary elements — this is the FIRELIGHT EFFECT */
  --shadow-glow: 0 0 20px rgba(232, 196, 122, 0.4),
                 0 0 40px rgba(232, 196, 122, 0.2);

  /* Streak fire glow — literal flame effect */
  --shadow-streak-fire: 0 0 16px rgba(245, 166, 35, 0.6),
                        0 0 32px rgba(245, 166, 35, 0.4),
                        0 0 48px rgba(245, 166, 35, 0.2);

  /* ─────────────────────────────────────────────────────────────────────
     Gradient Backgrounds — Depth and Movement
     Not flat colors, but living, breathing surfaces
     ───────────────────────────────────────────────────────────────────── */
  --gradient-night-sky: linear-gradient(
    180deg,
    #1E1B2E 0%,
    #2A2333 50%,
    #342840 100%
  );

  --gradient-surface-warm: linear-gradient(
    135deg,
    #2A2333 0%,
    #342840 100%
  );

  --gradient-firelight: radial-gradient(
    ellipse at center,
    rgba(232, 196, 122, 0.08) 0%,
    transparent 70%
  );

  /* ─────────────────────────────────────────────────────────────────────
     Smooth Theme Transition Animation
     Fade between light/dark like sunset/sunrise, not a harsh switch
     ───────────────────────────────────────────────────────────────────── */
  --transition-theme: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  --transition-colors: color 0.3s ease, background-color 0.3s ease,
                       border-color 0.3s ease, box-shadow 0.3s ease;
}

/* ═══════════════════════════════════════════════════════════════════════
   OPTIONAL: Starry Background Effect for Night Mode
   Add subtle twinkling stars to the background for magic
   ═══════════════════════════════════════════════════════════════════════ */

.starry-background {
  position: relative;
}

.starry-background::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  background-image:
    radial-gradient(2px 2px at 20px 30px, rgba(255, 255, 255, 0.8), transparent),
    radial-gradient(2px 2px at 40px 70px, rgba(255, 255, 255, 0.6), transparent),
    radial-gradient(1px 1px at 90px 40px, rgba(255, 255, 255, 0.7), transparent),
    radial-gradient(2px 2px at 130px 80px, rgba(255, 255, 255, 0.5), transparent),
    radial-gradient(1px 1px at 160px 120px, rgba(255, 255, 255, 0.6), transparent),
    radial-gradient(2px 2px at 200px 50px, rgba(255, 255, 255, 0.7), transparent),
    radial-gradient(1px 1px at 250px 150px, rgba(255, 255, 255, 0.5), transparent),
    radial-gradient(2px 2px at 300px 90px, rgba(255, 255, 255, 0.6), transparent);
  background-repeat: repeat;
  background-size: 350px 200px;
  opacity: 0.3;
  z-index: 0;
  animation: twinkle 4s ease-in-out infinite;
}

.starry-background::after {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  background-image:
    radial-gradient(1px 1px at 50px 100px, rgba(232, 196, 122, 0.4), transparent),
    radial-gradient(1px 1px at 120px 60px, rgba(232, 196, 122, 0.3), transparent),
    radial-gradient(1px 1px at 180px 140px, rgba(232, 196, 122, 0.4), transparent),
    radial-gradient(1px 1px at 240px 30px, rgba(232, 196, 122, 0.3), transparent);
  background-repeat: repeat;
  background-size: 300px 180px;
  opacity: 0.2;
  z-index: 0;
  animation: twinkle 5s ease-in-out infinite 1s;
}

@keyframes twinkle {
  0%, 100% { opacity: 0.25; }
  50% { opacity: 0.4; }
}

/* ═══════════════════════════════════════════════════════════════════════
   OPTIONAL: Warm Vignette Overlay
   Softens edges, draws focus to center — like firelight illumination
   ═══════════════════════════════════════════════════════════════════════ */

.vignette-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  background: radial-gradient(
    ellipse at center,
    transparent 0%,
    transparent 50%,
    rgba(30, 27, 46, 0.4) 100%
  );
  z-index: 1;
}

/* ═══════════════════════════════════════════════════════════════════════
   SPECIAL: StreakFire Component Glow Effect
   When a streak is active, make it literally glow like fire
   ═══════════════════════════════════════════════════════════════════════ */

.streak-active {
  box-shadow: var(--shadow-streak-fire);
  animation: streak-pulse 2s ease-in-out infinite;
}

@keyframes streak-pulse {
  0%, 100% {
    box-shadow:
      0 0 16px rgba(245, 166, 35, 0.6),
      0 0 32px rgba(245, 166, 35, 0.4);
    transform: scale(1);
  }
  50% {
    box-shadow:
      0 0 24px rgba(245, 166, 35, 0.8),
      0 0 48px rgba(245, 166, 35, 0.5);
    transform: scale(1.05);
  }
}

/* ═══════════════════════════════════════════════════════════════════════
   Firelight Ambient Glow — Add to main container for atmospheric warmth
   ═══════════════════════════════════════════════════════════════════════ */

.firelight-ambient {
  position: relative;
}

.firelight-ambient::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    ellipse at 50% 50%,
    rgba(232, 196, 122, 0.03) 0%,
    transparent 60%
  );
  pointer-events: none;
  animation: firelight-flicker 8s ease-in-out infinite;
}

@keyframes firelight-flicker {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  33% { opacity: 0.7; transform: scale(1.02); }
  66% { opacity: 0.4; transform: scale(0.98); }
}
`;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// World Themes
// Each world is a journey, each journey has its own warmth
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const worldThemes: Record<string, WorldTheme> = {
  'Roots': {
    color: '#8B6544',
    gradient: 'linear-gradient(135deg, #8B6544 0%, #C8956C 100%)',
    icon: '🌳',
    emotion: 'Where you come from shapes who you become',
  },
  'Life': {
    color: '#5B8A72',
    gradient: 'linear-gradient(135deg, #5B8A72 0%, #8FB89E 100%)',
    icon: '🌱',
    emotion: 'Every person carries a world within them',
  },
  'Future': {
    color: '#4A6B8C',
    gradient: 'linear-gradient(135deg, #4A6B8C 0%, #8A8AB8 100%)',
    icon: '🌐',
    emotion: 'Navigate the world with wisdom and grace',
  },
  'Family': {
    color: '#C47A5A',
    gradient: 'linear-gradient(135deg, #C47A5A 0%, #C8956C 100%)',
    icon: '🏠',
    emotion: 'What we build together lasts forever',
  },
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Shadow Presets
// Warm shadows for light mode, deep shadows for dark mode
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const shadows = {
  light: {
    small: '0 1px 3px rgba(139, 101, 68, 0.06), 0 1px 2px rgba(139, 101, 68, 0.04)',
    medium: '0 4px 12px rgba(139, 101, 68, 0.08), 0 2px 4px rgba(139, 101, 68, 0.04)',
    large: '0 12px 32px rgba(139, 101, 68, 0.10), 0 4px 8px rgba(139, 101, 68, 0.05)',
    xl: '0 24px 48px rgba(139, 101, 68, 0.12), 0 8px 16px rgba(139, 101, 68, 0.06)',
    warm: '0 8px 24px rgba(200, 149, 108, 0.15)',
  },
  dark: {
    // Warm firelight shadows — amber-toned, not cold black
    // These mimic candlelight/shadows near a fire
    small: '0 1px 3px rgba(184, 134, 78, 0.2), 0 1px 2px rgba(184, 134, 78, 0.15)',
    medium: '0 4px 12px rgba(184, 134, 78, 0.25), 0 2px 4px rgba(184, 134, 78, 0.18)',
    large: '0 12px 32px rgba(184, 134, 78, 0.3), 0 4px 8px rgba(184, 134, 78, 0.2)',
    xl: '0 24px 48px rgba(184, 134, 78, 0.35), 0 8px 16px rgba(184, 134, 78, 0.25)',
    warm: '0 8px 24px rgba(232, 196, 122, 0.15)',
    // Special glow shadows for dark mode elements
    glow: '0 0 20px rgba(232, 196, 122, 0.4), 0 0 40px rgba(232, 196, 122, 0.2)',
    streakFire: '0 0 16px rgba(245, 166, 35, 0.6), 0 0 32px rgba(245, 166, 35, 0.4)',
  },
} as const;

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Helper: Get theme by mode
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const getTheme = (mode: Theme): ThemeConfig => {
  return mode === 'dark' ? darkTheme : lightTheme;
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Helper: Get world gradient
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const getWorldTheme = (worldName: string): WorldTheme => {
  return (
    worldThemes[worldName] || {
      color: '#C8956C',
      gradient: 'linear-gradient(135deg, #C8956C 0%, #E0B890 100%)',
      icon: '✨',
      emotion: 'Every journey begins with a single step',
    }
  );
};
