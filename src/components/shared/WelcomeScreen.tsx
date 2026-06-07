import React, { useState } from 'react';
import { MattRottleLarge } from '../mascot/MattRottle';
import { Button } from './Button';
import { colors, borderRadius, fonts } from '../../styles/brand';
import { useStore } from '../../store/useStore';

interface WelcomeScreenProps {
  onComplete: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');

  const steps = [
    {
      title: "Welcome to Matt'Rottle!",
      subtitle: "Your wise learning companion on a journey through knowledge, culture, and growth.",
      action: "Get Started",
    },
    {
      title: "What should we call you?",
      subtitle: "Choose a name for your learning profile.",
      action: "Continue",
    },
    {
      title: "You're All Set!",
      subtitle: "Start exploring courses, earn XP, build streaks, and unlock achievements. Matt'Rottle will guide you every step of the way.",
      action: "Start Learning",
    },
  ];

  const handleNext = () => {
    if (step === 1 && name.trim()) {
      useStore.setState({ name: name.trim() });
    }
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: colors.background,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 24px',
      textAlign: 'center',
    }}>
      <div style={{
        animation: 'fadeIn 0.5s ease',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        maxWidth: '400px',
      }}>
        <div style={{
          marginBottom: '32px',
          animation: 'pulse 2s ease-in-out infinite',
        }}>
          <MattRottleLarge />
        </div>

        <h1 style={{
          fontFamily: fonts.heading,
          fontSize: '28px',
          fontWeight: '800',
          color: colors.text,
          margin: '0 0 12px 0',
          lineHeight: '1.3',
        }}>
          {steps[step].title}
        </h1>

        <p style={{
          fontFamily: fonts.body,
          fontSize: '16px',
          color: colors.textSecondary,
          lineHeight: '1.6',
          margin: '0 0 32px 0',
        }}>
          {steps[step].subtitle}
        </p>

        {step === 1 && (
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name..."
            autoFocus
            style={{
              width: '100%',
              maxWidth: '300px',
              padding: '14px 18px',
              borderRadius: borderRadius.lg,
              border: `2px solid ${colors.primary}`,
              fontSize: '18px',
              fontFamily: fonts.body,
              fontWeight: '600',
              textAlign: 'center',
              outline: 'none',
              marginBottom: '24px',
              boxSizing: 'border-box',
              backgroundColor: '#FFFFFF',
              color: colors.text,
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && name.trim()) handleNext();
            }}
          />
        )}

        {step === 2 && (
          <div style={{
            display: 'flex',
            gap: '12px',
            marginBottom: '24px',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}>
            {['Nigerian Languages', 'AI Literacy', 'Psychology', 'Cooking', 'Finance'].map((tag) => (
              <span key={tag} style={{
                padding: '6px 14px',
                borderRadius: borderRadius.full,
                backgroundColor: `${colors.primary}15`,
                color: colors.primary,
                fontSize: '13px',
                fontWeight: '600',
                fontFamily: fonts.body,
              }}>
                {tag}
              </span>
            ))}
          </div>
        )}

        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={handleNext}
          disabled={step === 1 && !name.trim()}
        >
          {steps[step].action}
        </Button>

        <div style={{
          display: 'flex',
          gap: '8px',
          marginTop: '24px',
        }}>
          {steps.map((_, i) => (
            <div key={i} style={{
              width: i === step ? '24px' : '8px',
              height: '8px',
              borderRadius: borderRadius.full,
              backgroundColor: i === step ? colors.primary : '#D1D5DB',
              transition: 'all 0.3s ease',
            }} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
