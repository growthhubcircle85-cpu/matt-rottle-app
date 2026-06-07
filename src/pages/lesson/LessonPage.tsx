import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { courses } from '../../data/courses/courseData';
import { MattRottleSmall } from '../../components/mascot/MattRottle';
import { HeartsDisplay } from '../../components/shared/HeartsDisplay';
import { ProgressBar } from '../../components/shared/ProgressBar';
import { XpGain } from '../../components/shared/XpGain';
import { Button } from '../../components/shared/Button';
import { colors, shadows, borderRadius, fonts } from '../../styles/brand';

const MASCOT_CORRECT = [
  "Brilliant! You nailed it!",
  "Excellent work! Keep it up!",
  "You're on fire! Great job!",
  "That's the right answer! Well done!",
  "Amazing! Your brain is growing!",
];

const MASCOT_INCORRECT = [
  "Not quite, but don't give up!",
  "Almost there! Try again next time!",
  "That's okay — mistakes help us learn!",
  "Don't worry, you'll get it next time!",
  "Keep going! Every attempt counts!",
];

const MASCOT_COMPLETE = [
  "Congratulations! You completed the lesson!",
  "What an amazing performance!",
  "You're officially smarter now!",
  "Matt'Rottle is so proud of you!",
];

export const LessonPage: React.FC = () => {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const navigate = useNavigate();
  const {
    hearts,
    completeLesson, loseHeart, addXp, setMascotMessage,
    resetLesson, enrolledCourses, enrollInCourse,
  } = useStore();

  const [selectedAnswer, setSelectedAnswer] = useState<string | string[] | null>(null);
  const [textInput, setTextInput] = useState('');
  const [matchPairs, setMatchPairs] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [lessonComplete, setLessonComplete] = useState(false);
  const [showXpGain, setShowXpGain] = useState(false);
  const [totalLessonXp, setTotalLessonXp] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [mascotMsg, setMascotMsg] = useState('');
  const [shakeWrong, setShakeWrong] = useState(false);

  const course = useMemo(() => courses.find((c) => c.id === courseId), [courseId]);
  const lesson = useMemo(() => {
    if (!course) return null;
    for (const mod of course.modules) {
      const found = mod.lessons.find((l) => l.id === lessonId);
      if (found) return found;
    }
    return null;
  }, [course, lessonId]);

  useEffect(() => {
    if (lesson) {
      setTotalQuestions(lesson.type === 'match' ? Math.floor(lesson.correctAnswer.length / 2) : 1);
    }
  }, [lesson]);

  useEffect(() => {
    if (courseId && lessonId && !enrolledCourses.includes(courseId)) {
      enrollInCourse(courseId);
    }
  }, [courseId, lessonId, enrolledCourses, enrollInCourse]);

  if (!course || !lesson || !courseId || !lessonId) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', fontFamily: fonts.body }}>
        <p>Lesson not found.</p>
        <Button onClick={() => navigate('/')}>Back to Home</Button>
      </div>
    );
  }

  const currentStep = lesson;
  const progressPercent = lessonComplete
    ? 100
    : totalQuestions > 0
      ? (correctCount / totalQuestions) * 100
      : 0;

  const checkAnswer = () => {
    if (showResult) return;

    let correct = false;

    if (currentStep.type === 'multiple-choice') {
      correct = selectedAnswer === currentStep.correctAnswer;
    } else if (currentStep.type === 'true-false') {
      correct = selectedAnswer === currentStep.correctAnswer;
    } else if (currentStep.type === 'fill-blank') {
      correct = textInput.trim().toLowerCase() === (currentStep.correctAnswer as string).toLowerCase();
    } else if (currentStep.type === 'match') {
      const pairs = currentStep.correctAnswer as string[];
      const expectedPairs: string[] = [];
      for (let i = 0; i < pairs.length; i += 2) {
        expectedPairs.push(pairs[i], pairs[i + 1]);
      }
      correct = matchedPairs.length === expectedPairs.length &&
        matchedPairs.every((val, idx) => val === expectedPairs[idx]);
    }

    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      setCorrectCount((prev) => prev + 1);
      setTotalLessonXp((prev) => prev + currentStep.xpReward);
      setMascotMsg(MASCOT_CORRECT[Math.floor(Math.random() * MASCOT_CORRECT.length)]);
    } else {
      loseHeart();
      setMascotMsg(MASCOT_INCORRECT[Math.floor(Math.random() * MASCOT_INCORRECT.length)]);
      setShakeWrong(true);
      setTimeout(() => setShakeWrong(false), 500);
    }
  };

  const continueToNext = () => {
    if (isCorrect) {
      setShowXpGain(true);
      addXp(currentStep.xpReward);
      setTimeout(() => setShowXpGain(false), 1500);
    }

    setLessonComplete(true);
  };

  const handleLessonComplete = () => {
    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;
    completeLesson(courseId!, lessonId!, score, totalLessonXp);
    setMascotMessage(MASCOT_COMPLETE[Math.floor(Math.random() * MASCOT_COMPLETE.length)]);
    resetLesson();
    navigate(`/course/${courseId}`);
  };

  const handleSelectOption = (option: string) => {
    if (showResult) return;
    setSelectedAnswer(option);
  };

  const handleMatchPair = (item: string) => {
    if (showResult) return;
    if (matchPairs.includes(item)) return;

    const newPairs = [...matchPairs, item];
    setMatchPairs(newPairs);

    if (newPairs.length === 2) {
      const pairs = currentStep.correctAnswer as string[];
      const pairValues: string[] = [];
      for (let i = 0; i < pairs.length; i += 2) {
        pairValues.push(pairs[i], pairs[i + 1]);
      }

      const isMatch = pairValues.includes(newPairs[0]) && pairValues.includes(newPairs[1]) &&
        newPairs[0] !== newPairs[1] &&
        ((pairValues.indexOf(newPairs[0]) % 2 === 0 && pairValues[pairValues.indexOf(newPairs[0]) + 1] === newPairs[1]) ||
         (pairValues.indexOf(newPairs[1]) % 2 === 0 && pairValues[pairValues.indexOf(newPairs[1]) + 1] === newPairs[0]));

      if (isMatch) {
        setMatchedPairs((prev) => [...prev, ...newPairs]);
      }
      setTimeout(() => setMatchPairs([]), 400);
    }
  };

  const styles = {
    page: {
      maxWidth: '600px',
      margin: '0 auto',
      minHeight: '100vh',
      backgroundColor: colors.background,
      display: 'flex',
      flexDirection: 'column' as const,
    } as React.CSSProperties,
    topBar: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 16px',
      backgroundColor: '#FFFFFF',
      borderBottom: '1px solid #F3F4F6',
    } as React.CSSProperties,
    closeBtn: {
      background: 'none',
      border: 'none',
      fontSize: '20px',
      cursor: 'pointer',
      color: colors.textSecondary,
      padding: '4px 8px',
    } as React.CSSProperties,
    progressSection: {
      padding: '12px 16px',
      backgroundColor: '#FFFFFF',
    } as React.CSSProperties,
    content: {
      flex: 1,
      padding: '20px 16px',
      display: 'flex',
      flexDirection: 'column' as const,
    } as React.CSSProperties,
    questionSection: {
      backgroundColor: '#FFFFFF',
      borderRadius: borderRadius.xl,
      boxShadow: shadows.md,
      padding: '24px',
      marginBottom: '16px',
    } as React.CSSProperties,
    questionType: {
      fontFamily: fonts.body,
      fontSize: '12px',
      fontWeight: '600',
      color: colors.primary,
      textTransform: 'uppercase' as const,
      letterSpacing: '0.5px',
      marginBottom: '8px',
    } as React.CSSProperties,
    questionText: {
      fontFamily: fonts.heading,
      fontSize: '20px',
      fontWeight: '700',
      color: colors.text,
      margin: '0 0 8px 0',
      lineHeight: '1.4',
    } as React.CSSProperties,
    subtitle: {
      fontFamily: fonts.body,
      fontSize: '14px',
      color: colors.textSecondary,
      margin: '0 0 20px 0',
    } as React.CSSProperties,
    optionsContainer: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '10px',
    } as React.CSSProperties,
    optionBtn: (selected: boolean, correct: boolean): React.CSSProperties => {
      let bg = '#FFFFFF';
      let border = '2px solid #E5E7EB';
      let textColor: string = colors.text;

      if (showResult) {
        if (correct) {
          bg = '#DCFCE7';
          border = '2px solid #059669';
          textColor = '#059669';
        } else if (selected && !correct) {
          bg = '#FEE2E2';
          border = '2px solid #DC2626';
          textColor = '#DC2626';
        }
      } else if (selected) {
        bg = '#D9770610';
        border = '2px solid #D97706';
        textColor = '#D97706';
      }

      return {
        backgroundColor: bg,
        border,
        borderRadius: borderRadius.lg,
        padding: '14px 16px',
        fontFamily: fonts.body,
        fontSize: '15px',
        fontWeight: '500',
        color: textColor,
        cursor: showResult ? 'default' : 'pointer',
        textAlign: 'left' as const,
        transition: 'all 0.2s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        width: '100%',
        boxSizing: 'border-box' as const,
        animation: shakeWrong && selected && !correct ? 'shake 0.5s ease' : 'none',
      };
    },
    trueFalseContainer: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '12px',
    } as React.CSSProperties,
    trueFalseBtn: (value: string, selected: boolean, correct: boolean): React.CSSProperties => {
      let bg = '#FFFFFF';
      let border = '2px solid #E5E7EB';
      let textColor: string = colors.text;

      if (showResult) {
        if ((value === 'True' && correct) || (value === 'False' && correct)) {
          bg = '#DCFCE7';
          border = '2px solid #059669';
        } else if (selected) {
          bg = '#FEE2E2';
          border = '2px solid #DC2626';
        }
      } else if (selected) {
        bg = '#D9770610';
        border = '2px solid #D97706';
        textColor = '#D97706';
      }

      return {
        backgroundColor: bg,
        border,
        borderRadius: borderRadius.lg,
        padding: '16px',
        fontFamily: fonts.heading,
        fontSize: '18px',
        fontWeight: '700',
        color: textColor,
        cursor: showResult ? 'default' : 'pointer',
        textAlign: 'center' as const,
        transition: 'all 0.2s ease',
      };
    },
    fillBlankInput: {
      width: '100%',
      padding: '14px 16px',
      borderRadius: borderRadius.lg,
      border: `2px solid ${showResult ? (isCorrect ? colors.success : colors.error) : '#E5E7EB'}`,
      fontSize: '16px',
      fontFamily: fonts.body,
      backgroundColor: '#FFFFFF',
      color: colors.text,
      outline: 'none',
      transition: 'border-color 0.2s ease',
      boxSizing: 'border-box' as const,
    } as React.CSSProperties,
    matchContainer: {
      display: 'flex',
      flexWrap: 'wrap' as const,
      gap: '10px',
      justifyContent: 'center',
    } as React.CSSProperties,
    matchItem: (matched: boolean, selected: boolean): React.CSSProperties => ({
      padding: '10px 16px',
      borderRadius: borderRadius.lg,
      border: `2px solid ${matched ? colors.success : selected ? colors.primary : '#E5E7EB'}`,
      backgroundColor: matched ? '#DCFCE7' : selected ? `${colors.primary}10` : '#FFFFFF',
      fontFamily: fonts.body,
      fontSize: '14px',
      fontWeight: '500',
      color: matched ? colors.success : colors.text,
      cursor: matched ? 'default' : 'pointer',
      transition: 'all 0.2s ease',
    }),
    resultSection: {
      backgroundColor: '#FFFFFF',
      borderRadius: borderRadius.xl,
      boxShadow: shadows.md,
      padding: '24px',
      marginBottom: '16px',
      textAlign: 'center' as const,
    } as React.CSSProperties,
    resultIcon: {
      fontSize: '48px',
      marginBottom: '12px',
    } as React.CSSProperties,
    resultTitle: {
      fontFamily: fonts.heading,
      fontSize: '22px',
      fontWeight: '700',
      color: isCorrect ? colors.success : colors.error,
      margin: '0 0 8px 0',
    } as React.CSSProperties,
    explanation: {
      fontFamily: fonts.body,
      fontSize: '14px',
      color: colors.textSecondary,
      lineHeight: '1.5',
      margin: '0',
      padding: '12px',
      backgroundColor: colors.surfaceAlt,
      borderRadius: borderRadius.md,
      textAlign: 'left' as const,
    } as React.CSSProperties,
    mascotBar: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '12px 16px',
      backgroundColor: '#FFFFFF',
      borderTop: '1px solid #F3F4F6',
    } as React.CSSProperties,
    mascotBubble: {
      backgroundColor: colors.surfaceAlt,
      borderRadius: borderRadius.lg,
      padding: '10px 14px',
      fontFamily: fonts.body,
      fontSize: '13px',
      color: colors.text,
      fontWeight: '500',
      flex: 1,
    } as React.CSSProperties,
    bottomBar: {
      padding: '16px',
      backgroundColor: '#FFFFFF',
      borderTop: '1px solid #F3F4F6',
    } as React.CSSProperties,
    completeScreen: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 24px',
      textAlign: 'center' as const,
    } as React.CSSProperties,
    completeIcon: {
      fontSize: '72px',
      marginBottom: '16px',
    } as React.CSSProperties,
    completeTitle: {
      fontFamily: fonts.heading,
      fontSize: '28px',
      fontWeight: '800',
      color: colors.text,
      margin: '0 0 8px 0',
    } as React.CSSProperties,
    completeSubtitle: {
      fontFamily: fonts.body,
      fontSize: '16px',
      color: colors.textSecondary,
      margin: '0 0 24px 0',
    } as React.CSSProperties,
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '16px',
      width: '100%',
      maxWidth: '360px',
      marginBottom: '32px',
    } as React.CSSProperties,
    statCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: borderRadius.lg,
      boxShadow: shadows.md,
      padding: '16px 8px',
      textAlign: 'center' as const,
    } as React.CSSProperties,
    statValue: {
      fontFamily: fonts.heading,
      fontSize: '24px',
      fontWeight: '700',
      color: colors.primary,
    } as React.CSSProperties,
    statLabel: {
      fontFamily: fonts.body,
      fontSize: '11px',
      color: colors.textSecondary,
      marginTop: '4px',
    } as React.CSSProperties,
    correctOptionIndicator: {
      marginLeft: 'auto',
      fontSize: '16px',
    } as React.CSSProperties,
  };

  const keyframes = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-8px); }
      40% { transform: translateX(8px); }
      60% { transform: translateX(-4px); }
      80% { transform: translateX(4px); }
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;

  if (lessonComplete) {
    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;
    const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;

    return (
      <div style={styles.page}>
        <style>{keyframes}</style>
        <XpGain amount={totalLessonXp} show={true} />
        <div style={styles.completeScreen}>
          <div style={styles.completeIcon}>🎉</div>
          <h1 style={styles.completeTitle}>Lesson Complete!</h1>
          <p style={styles.completeSubtitle}>
            {score >= 80 ? "Outstanding performance!" : score >= 50 ? "Good effort! Keep practicing!" : "Don't give up! Try again!"}
          </p>
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statValue}>{totalLessonXp}</div>
              <div style={styles.statLabel}>XP Earned</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statValue}>{accuracy}%</div>
              <div style={styles.statLabel}>Accuracy</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statValue}>{correctCount}/{totalQuestions || 1}</div>
              <div style={styles.statLabel}>Correct</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%', maxWidth: '300px' }}>
            <MattRottleSmall />
            <p style={{ fontFamily: fonts.body, fontSize: '14px', color: colors.text, fontWeight: '500', margin: 0 }}>
              {mascotMsg || "Great work!"}
            </p>
            <Button variant="primary" size="lg" fullWidth onClick={handleLessonComplete}>
              Continue
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <style>{keyframes}</style>
      <XpGain amount={currentStep.xpReward} show={showXpGain} />

      <div style={styles.topBar}>
        <button
          style={styles.closeBtn}
          onClick={() => {
            resetLesson();
            navigate(-1);
          }}
        >
          ✕
        </button>
        <div style={{ flex: 1, padding: '0 16px' }}>
          <ProgressBar progress={progressPercent} color={colors.primary} height={8} />
        </div>
        <HeartsDisplay hearts={hearts} />
      </div>

      <div style={styles.content}>
        <div style={{ animation: 'fadeIn 0.3s ease' }}>
          <div style={styles.questionSection}>
            <div style={styles.questionType}>
              {currentStep.type === 'multiple-choice' ? 'Choose the correct answer' :
               currentStep.type === 'true-false' ? 'True or False?' :
               currentStep.type === 'fill-blank' ? 'Fill in the blank' :
               'Match the pairs'}
            </div>
            <h2 style={styles.questionText}>{currentStep.content}</h2>
            {currentStep.subtitle && (
              <p style={styles.subtitle}>{currentStep.subtitle}</p>
            )}

            {currentStep.type === 'multiple-choice' && (
              <div style={styles.optionsContainer}>
                {currentStep.options?.map((option) => {
                  const isSelected = selectedAnswer === option;
                  const isCorrectOption = option === currentStep.correctAnswer;
                  return (
                    <button
                      key={option}
                      style={styles.optionBtn(
                        isSelected,
                        isCorrectOption
                      )}
                      onClick={() => handleSelectOption(option)}
                    >
                      <span style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: borderRadius.full,
                        border: `2px solid ${showResult && isCorrectOption ? colors.success : isSelected ? colors.primary : '#D1D5DB'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '13px',
                        fontWeight: '600',
                        flexShrink: 0,
                        backgroundColor: showResult && isCorrectOption ? colors.success : isSelected ? colors.primary : 'transparent',
                        color: showResult && isCorrectOption || isSelected ? '#FFFFFF' : colors.textSecondary,
                      }}>
                        {showResult && isCorrectOption ? '✓' : isSelected ? '●' : ''}
                      </span>
                      {option}
                      {showResult && isCorrectOption && (
                        <span style={styles.correctOptionIndicator}>✓</span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {currentStep.type === 'true-false' && (
              <div style={styles.trueFalseContainer}>
                {['True', 'False'].map((value) => (
                  <button
                    key={value}
                    style={styles.trueFalseBtn(
                      value,
                      selectedAnswer === value,
                      value === currentStep.correctAnswer
                    )}
                    onClick={() => handleSelectOption(value)}
                  >
                    {value === 'True' ? '👍' : '👎'} {value}
                  </button>
                ))}
              </div>
            )}

            {currentStep.type === 'fill-blank' && (
              <div>
                <input
                  style={styles.fillBlankInput}
                  type="text"
                  placeholder="Type your answer..."
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  disabled={showResult}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !showResult && textInput.trim()) {
                      checkAnswer();
                    }
                  }}
                  onFocus={(e) => {
                    if (!showResult) e.currentTarget.style.borderColor = colors.primary;
                  }}
                  onBlur={(e) => {
                    if (!showResult) e.currentTarget.style.borderColor = '#E5E7EB';
                  }}
                />
                {showResult && !isCorrect && (
                  <p style={{ fontFamily: fonts.body, fontSize: '13px', color: colors.success, marginTop: '8px', fontWeight: '600' }}>
                    Correct answer: {currentStep.correctAnswer as string}
                  </p>
                )}
              </div>
            )}

            {currentStep.type === 'match' && (
              <div>
                <div style={styles.matchContainer}>
                  {(currentStep.correctAnswer as string[]).map((item) => {
                    const isMatched = matchedPairs.includes(item);
                    const isSelected = matchPairs.includes(item);
                    return (
                      <button
                        key={item}
                        style={styles.matchItem(isMatched, isSelected)}
                        onClick={() => handleMatchPair(item)}
                        disabled={isMatched}
                      >
                        {isMatched ? '✓ ' : ''}{item}
                      </button>
                    );
                  })}
                </div>
                <p style={{ fontFamily: fonts.body, fontSize: '12px', color: colors.textSecondary, textAlign: 'center', marginTop: '12px' }}>
                  Tap pairs to match them. {matchedPairs.length / 2} of {Math.floor((currentStep.correctAnswer as string[]).length / 2)} matched.
                </p>
              </div>
            )}
          </div>

          {showResult && (
            <div style={{ animation: 'fadeIn 0.3s ease' }}>
              <div style={styles.resultSection}>
                <div style={styles.resultIcon}>{isCorrect ? '🌟' : '💫'}</div>
                <h3 style={styles.resultTitle}>
                  {isCorrect ? 'Correct!' : 'Not quite!'}
                </h3>
                {currentStep.explanation && (
                  <p style={styles.explanation}>{currentStep.explanation}</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <div style={styles.mascotBar}>
        <MattRottleSmall />
        <div style={styles.mascotBubble}>
          {mascotMsg || (showResult
            ? (isCorrect ? "Let's see if you got it right!" : "Check your answer above!")
            : "Read the question carefully!")}
        </div>
      </div>

      <div style={styles.bottomBar}>
        {!showResult ? (
          <Button
            variant="primary"
            size="lg"
            fullWidth
            disabled={
              (currentStep.type === 'multiple-choice' && !selectedAnswer) ||
              (currentStep.type === 'true-false' && !selectedAnswer) ||
              (currentStep.type === 'fill-blank' && !textInput.trim()) ||
              (currentStep.type === 'match' && matchedPairs.length < (currentStep.correctAnswer as string[]).length)
            }
            onClick={checkAnswer}
          >
            Check
          </Button>
        ) : (
          <Button
            variant={isCorrect ? 'primary' : 'secondary'}
            size="lg"
            fullWidth
            onClick={continueToNext}
          >
            {isCorrect ? 'Continue' : 'Got it, Continue'}
          </Button>
        )}
      </div>
    </div>
  );
};

export default LessonPage;
