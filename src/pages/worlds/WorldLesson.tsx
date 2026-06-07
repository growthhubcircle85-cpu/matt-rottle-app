import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Kiko from '../../components/mascot/Kiko';
import type { KikoEmotion } from '../../components/mascot/Kiko';
import { getKikoMessage } from '../../components/mascot/getKikoMessage';
import { worlds } from '../../data/worlds';
import { useStore } from '../../store/useStore';
import { useTheme } from '../../store/useTheme';
import { typography, borderRadius, shadows } from '../../styles/theme';

// ── Types ────────────────────────────────────────────────────────────────────

type FeedbackState = 'none' | 'correct' | 'wrong';

// ── Kiko encouragement messages (wrong answers) ──────────────────────────────

const wrongAnswerMessages = [
  'Hmm, not quite. Kiko knows you will get it next time.',
  'That is okay! Every attempt teaches you something.',
  'Not this time, but Kiko believes in you.',
  'Close! Kiko can see you are thinking hard.',
  'Wrong answer, right effort. That is what matters most.',
];

const correctAnswerMessages = [
  'Yes! You got it! Kiko is so proud of you.',
  'Wonderful! You really understand this.',
  'That is right! Kiko knew you could do it.',
  'Beautiful thinking! You nailed it.',
];

const completionWisdoms = [
  'Every quest you finish makes you a little wiser than before.',
  'Knowledge is a gift you give yourself. What a beautiful gift.',
  'Your curiosity is your superpower. Never lose it.',
  'The best investment you can make is in yourself.',
  'Small steps lead to great journeys.',
];

// ── Helper ───────────────────────────────────────────────────────────────────

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ── Component ────────────────────────────────────────────────────────────────

const WorldLesson: React.FC = () => {
  const { worldId, moduleId, lessonId } = useParams<{ worldId: string; moduleId: string; lessonId: string }>();
  const navigate = useNavigate();
  const { themeConfig } = useTheme();
  const { hearts, loseHeart, completeLesson } = useStore();
  const colors = themeConfig.colors;

  // Find the lesson data
  const world = useMemo(() => worlds.find((w) => w.id === worldId), [worldId]);
  const module = useMemo(
    () => world?.modules.find((m) => m.id === moduleId),
    [world, moduleId]
  );
  const lesson = useMemo(
    () => module?.quests.find((q) => q.id === lessonId),
    [module, lessonId]
  );

  // Find lesson index for progress
  const lessonIndex = useMemo(() => {
    if (!module || !lessonId) return 0;
    return module.quests.findIndex((q) => q.id === lessonId);
  }, [module, lessonId]);

  const totalLessons = module?.quests.length ?? 1;
  const progress = ((lessonIndex + 1) / totalLessons) * 100;

  // State
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState>('none');
  const [textInput, setTextInput] = useState('');
  const [kikoEmotion, setKikoEmotion] = useState<KikoEmotion>('happy');
  const [kikoMessage, setKikoMessage] = useState('');
  const [showCompletion, setShowCompletion] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);
  const [heartsLost, setHeartsLost] = useState(0);

  // Set initial Kiko message
  useEffect(() => {
    if (lesson) {
      const emotion: KikoEmotion = lesson.type === 'story' ? 'thinking' : 'happy';
      setKikoEmotion(emotion);
      setKikoMessage(
        getKikoMessage({
          emotion,
          world: world?.title,
        })
      );
    }
  }, [lesson, world]);

  // ── Handlers ─────────────────────────────────────────────────────────────

  const handleClose = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  const handleSelectAnswer = useCallback(
    (option: string) => {
      if (feedback !== 'none') return;
      setSelectedAnswer(option);

      if (!lesson) return;

      const isCorrect =
        lesson.correctAnswer === option ||
        (Array.isArray(lesson.correctAnswer) &&
          lesson.correctAnswer.includes(option));

      if (isCorrect) {
        setFeedback('correct');
        setKikoEmotion('celebrating');
        setKikoMessage(pick(correctAnswerMessages));
      } else {
        setFeedback('wrong');
        setKikoEmotion('encouraging');
        setKikoMessage(pick(wrongAnswerMessages));
        const lost = loseHeart();
        if (lost) setHeartsLost((h) => h + 1);
      }
    },
    [feedback, lesson, loseHeart]
  );

  const handleContinue = useCallback(() => {
    if (!lesson || !world || !module) return;

    // If quiz was wrong, let them retry or move on
    if (feedback === 'wrong' && lesson.type === 'quiz') {
      // Allow retry
      setFeedback('none');
      setSelectedAnswer(null);
      setKikoEmotion('encouraging');
      setKikoMessage(getKikoMessage({ emotion: 'encouraging' }));
      return;
    }

    // If this is a quiz and we haven't answered yet, prompt
    if (lesson.type === 'quiz' && feedback === 'none') {
      setKikoEmotion('thinking');
      setKikoMessage('Take your time. Choose the answer that feels right to you.');
      return;
    }

    // If reflection/practice, check if they wrote something
    if (
      (lesson.type === 'reflection' || lesson.type === 'practice') &&
      feedback === 'none'
    ) {
      if (textInput.trim().length === 0) {
        setKikoEmotion('thinking');
        setKikoMessage('Kiko would love to hear your thoughts. Write anything at all.');
        return;
      }
      setFeedback('correct');
    }

    // Mark lesson complete
    const score = feedback === 'wrong' ? 50 : 100;
    completeLesson(module.id, lesson.id, score, lesson.xpReward);
    setXpEarned(lesson.xpReward);

    // Show completion
    setTimeout(() => {
      setShowCompletion(true);
      setKikoEmotion('celebrating');
      setKikoMessage(
        getKikoMessage({
          emotion: 'celebrating',
          isQuestComplete: true,
          level: useStore.getState().level,
        })
      );
    }, 800);
  }, [
    feedback,
    lesson,
    world,
    module,
    textInput,
    completeLesson,
  ]);

  const handleGoToNext = useCallback(() => {
    if (!module || !lesson) return;

    const currentIndex = module.quests.findIndex((q) => q.id === lesson.id);
    const nextLesson = module.quests[currentIndex + 1];

    if (nextLesson) {
      navigate(`/world/${worldId}/${moduleId}/${nextLesson.id}`);
      // Reset state for next lesson
      setSelectedAnswer(null);
      setFeedback('none');
      setTextInput('');
      setShowCompletion(false);
      setXpEarned(0);
      setHeartsLost(0);
      setKikoEmotion('happy');
      setKikoMessage(getKikoMessage({ emotion: 'happy' }));
    } else {
      // Module complete — go back to world
      navigate(`/world/${worldId}`);
    }
  }, [module, lesson, navigate, worldId, moduleId]);

  // ── Redirect if lesson not found ─────────────────────────────────────────

  if (!world || !module || !lesson) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: colors.background,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: typography.bodyFont,
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <Kiko emotion="sad" width={120} height={120} />
          <p
            style={{
              color: colors.textSecondary,
              fontSize: typography.fontSize.lg,
              marginTop: 16,
            }}
          >
            Lesson not found.
          </p>
          <button
            onClick={() => navigate('/')}
            style={{
              marginTop: 12,
              padding: '10px 24px',
              background: colors.primary,
              color: '#fff',
              border: 'none',
              borderRadius: borderRadius.medium,
              fontSize: typography.fontSize.base,
              cursor: 'pointer',
              fontFamily: typography.bodyFont,
            }}
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  // ── Render lesson content based on type ──────────────────────────────────

  const renderLessonContent = () => {
    switch (lesson.type) {
      case 'story':
      case 'discovery':
        return renderStoryOrDiscovery();
      case 'quiz':
        return renderQuiz();
      case 'reflection':
        return renderReflection();
      case 'family':
        return renderFamily();
      case 'practice':
        return renderPractice();
      default:
        return renderStoryOrDiscovery();
    }
  };

  const renderStoryOrDiscovery = () => (
    <div>
      {lesson.subtitle && (
        <p
          style={{
            color: colors.primary,
            fontFamily: typography.headingFont,
            fontSize: typography.fontSize.lg,
            fontStyle: 'italic',
            marginBottom: 20,
            lineHeight: typography.lineHeight.body,
          }}
        >
          {lesson.subtitle}
        </p>
      )}
      <p
        style={{
          color: colors.text,
          fontFamily: typography.bodyFont,
          fontSize: typography.fontSize.lg,
          lineHeight: typography.lineHeight.body,
          whiteSpace: 'pre-line',
        }}
      >
        {lesson.content}
      </p>
      {lesson.type === 'discovery' && (
        <div
          style={{
            marginTop: 24,
            padding: '16px 20px',
            background: `${colors.primary}10`,
            borderRadius: borderRadius.medium,
            borderLeft: `3px solid ${colors.primary}`,
          }}
        >
          <p
            style={{
              color: colors.textSecondary,
              fontSize: typography.fontSize.sm,
              fontFamily: typography.bodyFont,
              lineHeight: typography.lineHeight.body,
            }}
          >
            ✨ Take a moment to explore this in your mind. What stands out to you?
          </p>
        </div>
      )}
    </div>
  );

  const renderQuiz = () => (
    <div>
      <p
        style={{
          color: colors.text,
          fontFamily: typography.bodyFont,
          fontSize: typography.fontSize.lg,
          lineHeight: typography.lineHeight.body,
          marginBottom: 24,
        }}
      >
        {lesson.content}
      </p>
      {lesson.options && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {lesson.options.map((option: string, index: number) => {
            const isSelected = selectedAnswer === option;
            const isCorrectOption =
              lesson.correctAnswer === option ||
              (Array.isArray(lesson.correctAnswer) &&
                lesson.correctAnswer.includes(option));
            const showCorrect = feedback !== 'none' && isCorrectOption;
            const showWrong = feedback === 'wrong' && isSelected && !isCorrectOption;

            let borderColor = colors.border;
            let bgColor = colors.surface;
            if (showCorrect) {
              borderColor = colors.success;
              bgColor = `${colors.success}15`;
            } else if (showWrong) {
              borderColor = colors.error;
              bgColor = `${colors.error}10`;
            } else if (isSelected) {
              borderColor = colors.primary;
              bgColor = `${colors.primary}10`;
            }

            return (
              <button
                key={index}
                onClick={() => handleSelectAnswer(option)}
                disabled={feedback !== 'none'}
                style={{
                  padding: '14px 18px',
                  background: bgColor,
                  border: `2px solid ${borderColor}`,
                  borderRadius: borderRadius.medium,
                  textAlign: 'left',
                  cursor: feedback !== 'none' ? 'default' : 'pointer',
                  fontFamily: typography.bodyFont,
                  fontSize: typography.fontSize.base,
                  color: colors.text,
                  transition: 'all 0.25s ease',
                  opacity: feedback !== 'none' && !isSelected && !isCorrectOption ? 0.5 : 1,
                  boxShadow: isSelected ? shadows.light.medium : 'none',
                }}
              >
                <span style={{ marginRight: 12, color: colors.textSecondary }}>
                  {String.fromCharCode(65 + index)}.
                </span>
                {option}
                {showCorrect && (
                  <span style={{ marginLeft: 10, color: colors.success }}>✓</span>
                )}
                {showWrong && (
                  <span style={{ marginLeft: 10, color: colors.error }}>✗</span>
                )}
              </button>
            );
          })}
        </div>
      )}
      {feedback === 'wrong' && lesson.explanation && (
        <div
          style={{
            marginTop: 16,
            padding: '14px 18px',
            background: `${colors.primary}08`,
            borderRadius: borderRadius.medium,
            borderLeft: `3px solid ${colors.primaryLight}`,
          }}
        >
          <p
            style={{
              color: colors.textSecondary,
              fontSize: typography.fontSize.sm,
              lineHeight: typography.lineHeight.body,
              fontFamily: typography.bodyFont,
            }}
          >
            {lesson.explanation}
          </p>
        </div>
      )}
    </div>
  );

  const renderReflection = () => (
    <div>
      {lesson.subtitle && (
        <p
          style={{
            color: colors.primary,
            fontFamily: typography.headingFont,
            fontSize: typography.fontSize.lg,
            fontStyle: 'italic',
            marginBottom: 20,
            lineHeight: typography.lineHeight.body,
          }}
        >
          {lesson.subtitle}
        </p>
      )}
      <p
        style={{
          color: colors.text,
          fontFamily: typography.bodyFont,
          fontSize: typography.fontSize.lg,
          lineHeight: typography.lineHeight.body,
          marginBottom: 20,
        }}
      >
        {lesson.content}
      </p>
      <textarea
        value={textInput}
        onChange={(e) => setTextInput(e.target.value)}
        placeholder="Write your thoughts here..."
        disabled={feedback !== 'none'}
        style={{
          width: '100%',
          minHeight: 160,
          padding: '14px 18px',
          background: colors.surface,
          border: `2px solid ${colors.border}`,
          borderRadius: borderRadius.medium,
          fontFamily: typography.bodyFont,
          fontSize: typography.fontSize.base,
          color: colors.text,
          resize: 'vertical',
          outline: 'none',
          lineHeight: typography.lineHeight.body,
          transition: 'border-color 0.2s ease',
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = colors.primary;
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = colors.border;
        }}
      />
      <p
        style={{
          color: colors.textSecondary,
          fontSize: typography.fontSize.xs,
          marginTop: 8,
          fontFamily: typography.bodyFont,
        }}
      >
        There are no wrong answers here. Just be honest with yourself.
      </p>
    </div>
  );

  const renderFamily = () => (
    <div>
      {lesson.subtitle && (
        <p
          style={{
            color: colors.primary,
            fontFamily: typography.headingFont,
            fontSize: typography.fontSize.lg,
            fontStyle: 'italic',
            marginBottom: 20,
            lineHeight: typography.lineHeight.body,
          }}
        >
          {lesson.subtitle}
        </p>
      )}
      <p
        style={{
          color: colors.text,
          fontFamily: typography.bodyFont,
          fontSize: typography.fontSize.lg,
          lineHeight: typography.lineHeight.body,
          whiteSpace: 'pre-line',
        }}
      >
        {lesson.content}
      </p>
      {lesson.options && lesson.options.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 24 }}>
          {lesson.options.map((option: string, index: number) => {
            const isSelected = selectedAnswer === option;
            const isCorrectOption =
              lesson.correctAnswer === option ||
              (Array.isArray(lesson.correctAnswer) &&
                lesson.correctAnswer.includes(option));
            const showCorrect = feedback !== 'none' && isCorrectOption;
            const showWrong = feedback === 'wrong' && isSelected && !isCorrectOption;

            let borderColor = colors.border;
            let bgColor = colors.surface;
            if (showCorrect) {
              borderColor = colors.success;
              bgColor = `${colors.success}15`;
            } else if (showWrong) {
              borderColor = colors.error;
              bgColor = `${colors.error}10`;
            } else if (isSelected) {
              borderColor = colors.primary;
              bgColor = `${colors.primary}10`;
            }

            return (
              <button
                key={index}
                onClick={() => handleSelectAnswer(option)}
                disabled={feedback !== 'none'}
                style={{
                  padding: '14px 18px',
                  background: bgColor,
                  border: `2px solid ${borderColor}`,
                  borderRadius: borderRadius.medium,
                  textAlign: 'left',
                  cursor: feedback !== 'none' ? 'default' : 'pointer',
                  fontFamily: typography.bodyFont,
                  fontSize: typography.fontSize.base,
                  color: colors.text,
                  transition: 'all 0.25s ease',
                  opacity: feedback !== 'none' && !isSelected && !isCorrectOption ? 0.5 : 1,
                }}
              >
                <span style={{ marginRight: 12, color: colors.textSecondary }}>
                  {String.fromCharCode(65 + index)}.
                </span>
                {option}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  const renderPractice = () => (
    <div>
      {lesson.subtitle && (
        <div
          style={{
            padding: '16px 20px',
            background: `${colors.primary}08`,
            borderRadius: borderRadius.medium,
            marginBottom: 20,
            borderLeft: `3px solid ${colors.primary}`,
          }}
        >
          <p
            style={{
              color: colors.text,
              fontFamily: typography.headingFont,
              fontSize: typography.fontSize.base,
              lineHeight: typography.lineHeight.body,
              fontStyle: 'italic',
            }}
          >
            {lesson.subtitle}
          </p>
        </div>
      )}
      <p
        style={{
          color: colors.text,
          fontFamily: typography.bodyFont,
          fontSize: typography.fontSize.lg,
          lineHeight: typography.lineHeight.body,
          marginBottom: 20,
        }}
      >
        {lesson.content}
      </p>
      {lesson.options && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {lesson.options.map((option: string, index: number) => {
            const isSelected = selectedAnswer === option;

            return (
              <button
                key={index}
                onClick={() => handleSelectAnswer(option)}
                disabled={feedback !== 'none'}
                style={{
                  padding: '14px 18px',
                  background: isSelected ? `${colors.primary}15` : colors.surface,
                  border: `2px solid ${isSelected ? colors.primary : colors.border}`,
                  borderRadius: borderRadius.medium,
                  textAlign: 'left',
                  cursor: feedback !== 'none' ? 'default' : 'pointer',
                  fontFamily: typography.bodyFont,
                  fontSize: typography.fontSize.base,
                  color: colors.text,
                  transition: 'all 0.25s ease',
                }}
              >
                {option}
                {isSelected && feedback !== 'none' && (
                  <span style={{ marginLeft: 10, color: colors.success }}>✓ Practiced</span>
                )}
              </button>
            );
          })}
        </div>
      )}
      {lesson.options && lesson.options.length === 0 && (
        <textarea
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          placeholder="Practice here..."
          disabled={feedback !== 'none'}
          style={{
            width: '100%',
            minHeight: 120,
            padding: '14px 18px',
            background: colors.surface,
            border: `2px solid ${colors.border}`,
            borderRadius: borderRadius.medium,
            fontFamily: typography.bodyFont,
            fontSize: typography.fontSize.base,
            color: colors.text,
            resize: 'vertical',
            outline: 'none',
            lineHeight: typography.lineHeight.body,
          }}
        />
      )}
    </div>
  );

  // ── Button label ─────────────────────────────────────────────────────────

  const getButtonLabel = () => {
    if (feedback === 'wrong' && lesson.type === 'quiz') {
      return 'Try Again';
    }
    if (feedback !== 'none') {
      return 'Continue';
    }
    if (lesson.type === 'quiz') {
      return 'Check Answer';
    }
    if (lesson.type === 'reflection' || lesson.type === 'practice') {
      return 'Continue';
    }
    return 'Continue';
  };

  const getButtonAction = () => {
    if (feedback === 'wrong' && lesson.type === 'quiz') {
      return handleContinue;
    }
    if (feedback !== 'none') {
      return handleContinue;
    }
    return handleContinue;
  };

  // ── Completion screen ────────────────────────────────────────────────────

  if (showCompletion) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: colors.background,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 24px',
          fontFamily: typography.bodyFont,
        }}
      >
        {/* Kiko celebrating */}
        <div
          style={{
            animation: 'kikoFloat 2s ease-in-out infinite',
          }}
        >
          <Kiko emotion="celebrating" width={160} height={160} />
        </div>

        {/* Title */}
        <h2
          style={{
            fontFamily: typography.headingFont,
            fontSize: typography.fontSize['2xl'],
            color: colors.text,
            marginTop: 24,
            marginBottom: 8,
            textAlign: 'center',
          }}
        >
           Quest Complete!
        </h2>

        <p
          style={{
            color: colors.textSecondary,
            fontSize: typography.fontSize.base,
            textAlign: 'center',
            marginBottom: 32,
            lineHeight: typography.lineHeight.body,
          }}
        >
          {pick(completionWisdoms)}
        </p>

        {/* XP earned */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 24px',
            background: `${colors.xp}15`,
            borderRadius: borderRadius.full,
            marginBottom: 16,
          }}
        >
          <span style={{ fontSize: 20 }}>⭐</span>
          <span
            style={{
              fontFamily: typography.headingFont,
              fontSize: typography.fontSize.xl,
              color: colors.xp,
              fontWeight: typography.fontWeight.bold,
            }}
          >
            +{xpEarned} XP
          </span>
        </div>

        {/* Hearts lost (if any) */}
        {heartsLost > 0 && (
          <p
            style={{
              color: colors.textSecondary,
              fontSize: typography.fontSize.sm,
              marginBottom: 16,
            }}
          >
            You used {heartsLost} heart{heartsLost > 1 ? 's' : ''} on this quest. That is okay.
          </p>
        )}

        {/* Lesson summary */}
        <div
          style={{
            maxWidth: 480,
            width: '100%',
            padding: '20px 24px',
            background: colors.surface,
            borderRadius: borderRadius.large,
            boxShadow: shadows.light.medium,
            marginBottom: 24,
          }}
        >
          <p
            style={{
              color: colors.textSecondary,
              fontSize: typography.fontSize.sm,
              marginBottom: 8,
              fontFamily: typography.bodyFont,
            }}
          >
            {world.icon} {world.title} › {module.title}
          </p>
          <p
            style={{
              color: colors.text,
              fontSize: typography.fontSize.base,
              fontFamily: typography.headingFont,
              fontWeight: typography.fontWeight.semibold,
            }}
          >
            {lesson.title}
          </p>
          <div
            style={{
              marginTop: 12,
              padding: '10px 14px',
              background: `${colors.primary}08`,
              borderRadius: borderRadius.small,
            }}
          >
            <p
              style={{
                color: colors.textSecondary,
                fontSize: typography.fontSize.xs,
                fontFamily: typography.bodyFont,
                fontStyle: 'italic',
              }}
            >
              {lesson.emotionalTag && `Feeling: ${lesson.emotionalTag}`}
            </p>
          </div>
        </div>

        {/* Family note (if available) */}
        {lesson.familyNote && (
          <div
            style={{
              maxWidth: 480,
              width: '100%',
              padding: '18px 22px',
              background: `${colors.accent}10`,
              borderRadius: borderRadius.large,
              borderLeft: `4px solid ${colors.accent}`,
              marginBottom: 32,
            }}
          >
            <p
              style={{
                color: colors.textSecondary,
                fontSize: typography.fontSize.xs,
                fontFamily: typography.bodyFont,
                fontWeight: typography.fontWeight.semibold,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: 8,
              }}
            >
              📝 A Note From Dad
            </p>
            <p
              style={{
                color: colors.text,
                fontSize: typography.fontSize.base,
                fontFamily: typography.headingFont,
                fontStyle: 'italic',
                lineHeight: typography.lineHeight.body,
              }}
            >
              "{lesson.familyNote}"
            </p>
          </div>
        )}

        {/* Kiko message */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            maxWidth: 480,
            marginBottom: 32,
          }}
        >
          <KikoSmall emotion="celebrating" />
          <p
            style={{
              color: colors.textSecondary,
              fontSize: typography.fontSize.sm,
              fontFamily: typography.bodyFont,
              lineHeight: typography.lineHeight.body,
              fontStyle: 'italic',
            }}
          >
            {kikoMessage}
          </p>
        </div>

        {/* Continue button */}
        <button
          onClick={handleGoToNext}
          style={{
            padding: '14px 48px',
            background: world.gradient,
            color: '#FFFFFF',
            border: 'none',
            borderRadius: borderRadius.full,
            fontSize: typography.fontSize.lg,
            fontFamily: typography.bodyFont,
            fontWeight: typography.fontWeight.semibold,
            cursor: 'pointer',
            boxShadow: shadows.light.warm,
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = shadows.light.large;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = shadows.light.warm;
          }}
        >
          Continue
        </button>

        {/* Inline keyframes */}
        <style>{`
          @keyframes kikoFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
          }
        `}</style>
      </div>
    );
  }

  // ── Main lesson view ─────────────────────────────────────────────────────

  return (
    <div
      style={{
        minHeight: '100vh',
        background: colors.background,
        display: 'flex',
        flexDirection: 'column',
        fontFamily: typography.bodyFont,
      }}
    >
      {/* ── Top bar ─────────────────────────────────────────────────────── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '16px 20px',
          gap: 12,
        }}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          style={{
            width: 36,
            height: 36,
            borderRadius: borderRadius.full,
            background: colors.surfaceAlt,
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: colors.textSecondary,
            fontSize: 18,
            flexShrink: 0,
            transition: 'background 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = colors.border;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = colors.surfaceAlt;
          }}
        >
          ✕
        </button>

        {/* Progress bar */}
        <div
          style={{
            flex: 1,
            height: 8,
            background: colors.surfaceAlt,
            borderRadius: borderRadius.full,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: world.gradient,
              borderRadius: borderRadius.full,
              transition: 'width 0.5s ease',
            }}
          />
        </div>

        {/* Hearts */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            flexShrink: 0,
          }}
        >
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              style={{
                fontSize: 18,
                opacity: i < hearts ? 1 : 0.25,
                transition: 'opacity 0.3s ease',
              }}
            >
              ❤️
            </span>
          ))}
        </div>
      </div>

      {/* ── Lesson content ──────────────────────────────────────────────── */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          padding: '0 24px',
          maxWidth: 640,
          width: '100%',
          margin: '0 auto',
        }}
      >
        {/* Lesson header */}
        <div style={{ marginBottom: 24 }}>
          <p
            style={{
              color: colors.textSecondary,
              fontSize: typography.fontSize.xs,
              fontWeight: typography.fontWeight.medium,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: 6,
            }}
          >
            {lesson.type.charAt(0).toUpperCase() + lesson.type.slice(1)}
          </p>
          <h1
            style={{
              fontFamily: typography.headingFont,
              fontSize: typography.fontSize['2xl'],
              color: colors.text,
              lineHeight: typography.lineHeight.heading,
              margin: 0,
            }}
          >
            {lesson.title}
          </h1>
        </div>

        {/* Content card */}
        <div
          style={{
            flex: 1,
            padding: '24px 28px',
            background: colors.surface,
            borderRadius: borderRadius.large,
            boxShadow: shadows.light.small,
            overflowY: 'auto',
          }}
        >
          {renderLessonContent()}
        </div>

        {/* Feedback area */}
        {feedback !== 'none' && lesson.type === 'quiz' && (
          <div
            style={{
              marginTop: 16,
              padding: '14px 18px',
              background:
                feedback === 'correct'
                  ? `${colors.success}12`
                  : `${colors.primary}08`,
              borderRadius: borderRadius.medium,
              borderLeft: `3px solid ${feedback === 'correct' ? colors.success : colors.primaryLight}`,
            }}
          >
            <p
              style={{
                color: colors.text,
                fontSize: typography.fontSize.base,
                fontFamily: typography.bodyFont,
                lineHeight: typography.lineHeight.body,
                margin: 0,
              }}
            >
              {feedback === 'correct' && lesson.explanation
                ? lesson.explanation
                : kikoMessage}
            </p>
          </div>
        )}
      </div>

      {/* ── Kiko + action area (bottom) ─────────────────────────────────── */}
      <div
        style={{
          padding: '16px 24px 32px',
          maxWidth: 640,
          width: '100%',
          margin: '0 auto',
        }}
      >
        {/* Kiko row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 12,
            marginBottom: 20,
          }}
        >
          <Kiko emotion={kikoEmotion} width={64} height={64} animate={false} />
          <div
            style={{
              flex: 1,
              padding: '10px 14px',
              background: colors.surfaceAlt,
              borderRadius: `${borderRadius.large} ${borderRadius.large} ${borderRadius.large} 4px`,
              maxWidth: 400,
            }}
          >
            <p
              style={{
                color: colors.textSecondary,
                fontSize: typography.fontSize.sm,
                fontFamily: typography.bodyFont,
                lineHeight: typography.lineHeight.body,
                margin: 0,
              }}
            >
              {kikoMessage}
            </p>
          </div>
        </div>

        {/* Check / Continue button */}
        <button
          onClick={getButtonAction()}
          style={{
            width: '100%',
            padding: '14px 0',
            background:
              feedback === 'none' && lesson.type === 'quiz'
                ? colors.primary
                : feedback !== 'none'
                ? world.gradient
                : colors.primary,
            color: '#FFFFFF',
            border: 'none',
            borderRadius: borderRadius.full,
            fontSize: typography.fontSize.lg,
            fontFamily: typography.bodyFont,
            fontWeight: typography.fontWeight.semibold,
            cursor: 'pointer',
            boxShadow: shadows.light.warm,
            transition: 'transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = shadows.light.large;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = shadows.light.warm;
          }}
        >
          {getButtonLabel()}
        </button>
      </div>
    </div>
  );
};

// ── Small Kiko for inline use ────────────────────────────────────────────────

const KikoSmall: React.FC<{ emotion?: KikoEmotion }> = ({ emotion = 'happy' }) => (
  <Kiko emotion={emotion} width={40} height={40} animate={false} />
);

export default WorldLesson;
