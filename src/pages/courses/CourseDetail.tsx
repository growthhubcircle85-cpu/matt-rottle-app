import React, { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { courses } from '../../data/courses/courseData';
import { Button } from '../../components/shared/Button';
import { ProgressBar } from '../../components/shared/ProgressBar';
import { Badge } from '../../components/shared/Badge';
import { colors, shadows, borderRadius, fonts } from '../../styles/brand';

export const CourseDetail: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const {
    enrolledCourses, completedLessons, courseProgress,
    enrollInCourse, setLesson,
  } = useStore();

  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());

  const course = useMemo(() => courses.find((c) => c.id === courseId), [courseId]);

  if (!course) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', fontFamily: fonts.body }}>
        <p>Course not found.</p>
        <Button onClick={() => navigate('/')}>Back to Home</Button>
      </div>
    );
  }

  const isEnrolled = enrolledCourses.includes(course.id);
  const progress = courseProgress[course.id] || 0;
  const completedForCourse = completedLessons[course.id] || [];

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => {
      const next = new Set(prev);
      if (next.has(moduleId)) {
        next.delete(moduleId);
      } else {
        next.add(moduleId);
      }
      return next;
    });
  };

  const totalXpEarned = course.modules.reduce((modXp, mod) => {
    return modXp + mod.lessons.reduce((lesXp, les) => {
      return lesXp + (completedForCourse.includes(les.id) ? les.xpReward : 0);
    }, 0);
  }, 0);

  const getNextLesson = () => {
    for (const mod of course.modules) {
      for (const lesson of mod.lessons) {
        if (!completedForCourse.includes(lesson.id)) {
          return lesson;
        }
      }
    }
    return null;
  };

  const handleStartLesson = (lessonId: string) => {
    setLesson(course.id, lessonId);
    navigate(`/lesson/${course.id}/${lessonId}`);
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Beginner': return colors.success;
      case 'Intermediate': return colors.warning;
      case 'Advanced': return colors.error;
      default: return colors.textSecondary;
    }
  };

  const nextLesson = getNextLesson();

  const styles = {
    page: {
      maxWidth: '600px',
      margin: '0 auto',
      padding: '16px',
      minHeight: '100vh',
      backgroundColor: colors.background,
    } as React.CSSProperties,
    topBar: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '16px',
    } as React.CSSProperties,
    backBtn: {
      background: 'none',
      border: 'none',
      fontSize: '20px',
      cursor: 'pointer',
      color: colors.text,
      padding: '8px',
      borderRadius: borderRadius.md,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background-color 0.15s ease',
    } as React.CSSProperties,
    header: {
      backgroundColor: '#FFFFFF',
      borderRadius: borderRadius.xl,
      boxShadow: shadows.md,
      padding: '24px',
      marginBottom: '20px',
      textAlign: 'center' as const,
    } as React.CSSProperties,
    headerIcon: {
      fontSize: '56px',
      marginBottom: '12px',
    } as React.CSSProperties,
    headerTitle: {
      fontFamily: fonts.heading,
      fontSize: '24px',
      fontWeight: '700',
      color: colors.text,
      margin: '0 0 8px 0',
    } as React.CSSProperties,
    headerDesc: {
      fontFamily: fonts.body,
      fontSize: '14px',
      color: colors.textSecondary,
      margin: '0 0 16px 0',
      lineHeight: '1.5',
    } as React.CSSProperties,
    headerMeta: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
      marginBottom: '16px',
      flexWrap: 'wrap' as const,
    } as React.CSSProperties,
    statsRow: {
      display: 'flex',
      justifyContent: 'center',
      gap: '24px',
      marginBottom: '16px',
    } as React.CSSProperties,
    statItem: {
      textAlign: 'center' as const,
    } as React.CSSProperties,
    statValue: {
      fontFamily: fonts.heading,
      fontSize: '20px',
      fontWeight: '700',
      color: colors.text,
    } as React.CSSProperties,
    statLabel: {
      fontFamily: fonts.body,
      fontSize: '12px',
      color: colors.textSecondary,
    } as React.CSSProperties,
    moduleSection: {
      marginBottom: '12px',
    } as React.CSSProperties,
    moduleHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      backgroundColor: '#FFFFFF',
      borderRadius: borderRadius.lg,
      boxShadow: shadows.sm,
      padding: '14px 16px',
      cursor: 'pointer',
      transition: 'box-shadow 0.15s ease',
      border: 'none',
      width: '100%',
      textAlign: 'left' as const,
    } as React.CSSProperties,
    moduleIcon: {
      fontSize: '24px',
      flexShrink: 0,
    } as React.CSSProperties,
    moduleInfo: {
      flex: 1,
    } as React.CSSProperties,
    moduleTitle: {
      fontFamily: fonts.body,
      fontSize: '15px',
      fontWeight: '600',
      color: colors.text,
      margin: 0,
    } as React.CSSProperties,
    moduleDesc: {
      fontFamily: fonts.body,
      fontSize: '12px',
      color: colors.textSecondary,
      margin: '2px 0 0 0',
    } as React.CSSProperties,
    moduleArrow: (expanded: boolean): React.CSSProperties => ({
      fontSize: '14px',
      color: colors.textSecondary,
      transition: 'transform 0.2s ease',
      transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)',
    }),
    lessonList: {
      paddingLeft: '48px',
      overflow: 'hidden',
      transition: 'max-height 0.3s ease',
    } as React.CSSProperties,
    lessonItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '10px 0',
      borderBottom: '1px solid #F3F4F6',
    } as React.CSSProperties,
    lessonCheck: (completed: boolean): React.CSSProperties => ({
      width: '24px',
      height: '24px',
      borderRadius: borderRadius.full,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      flexShrink: 0,
      backgroundColor: completed ? colors.success : '#E5E7EB',
      color: completed ? '#FFFFFF' : 'transparent',
      transition: 'all 0.2s ease',
    }),
    lessonTitle: {
      fontFamily: fonts.body,
      fontSize: '14px',
      fontWeight: '500',
      color: colors.text,
      flex: 1,
    } as React.CSSProperties,
    lessonXp: {
      fontFamily: fonts.body,
      fontSize: '12px',
      color: colors.xp,
      fontWeight: '600',
    } as React.CSSProperties,
    lessonType: {
      fontSize: '14px',
    } as React.CSSProperties,
  };

  return (
    <div style={styles.page}>
      <div style={styles.topBar}>
        <button
          style={styles.backBtn}
          onClick={() => navigate(-1)}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#F3F4F6';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          ←
        </button>
        <span style={{ fontFamily: fonts.body, fontSize: '14px', color: colors.textSecondary }}>
          Course Detail
        </span>
      </div>

      <div style={styles.header}>
        <div style={styles.headerIcon}>{course.icon}</div>
        <h1 style={styles.headerTitle}>{course.title}</h1>
        <p style={styles.headerDesc}>{course.description}</p>
        <div style={styles.headerMeta}>
          <Badge color={getDifficultyColor(course.difficulty)} size="md">
            {course.difficulty}
          </Badge>
          <Badge color={colors.accent} size="md" variant="outlined">
            {course.tag}
          </Badge>
        </div>
        <div style={styles.statsRow}>
          <div style={styles.statItem}>
            <div style={styles.statValue}>{course.totalLessons}</div>
            <div style={styles.statLabel}>Lessons</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statValue}>{course.modules.length}</div>
            <div style={styles.statLabel}>Modules</div>
          </div>
          <div style={styles.statItem}>
            <div style={styles.statValue}>{totalXpEarned}</div>
            <div style={styles.statLabel}>XP Earned</div>
          </div>
        </div>
        <ProgressBar progress={progress} color={course.color} height={8} showLabel />
      </div>

      {nextLesson && (
        <div style={{ marginBottom: '20px' }}>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => handleStartLesson(nextLesson.id)}
          >
            {progress > 0 ? `Continue: ${nextLesson.title}` : `Start: ${nextLesson.title}`}
          </Button>
        </div>
      )}

      {course.modules.map((mod) => {
        const isExpanded = expandedModules.has(mod.id);
        const completedInModule = mod.lessons.filter((l) => completedForCourse.includes(l.id)).length;

        return (
          <div key={mod.id} style={styles.moduleSection}>
            <button
              style={styles.moduleHeader}
              onClick={() => toggleModule(mod.id)}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = shadows.md;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = shadows.sm;
              }}
            >
              <span style={styles.moduleIcon}>{mod.icon}</span>
              <div style={styles.moduleInfo}>
                <p style={styles.moduleTitle}>{mod.title}</p>
                <p style={styles.moduleDesc}>
                  {completedInModule}/{mod.lessons.length} completed
                </p>
              </div>
              <span style={styles.moduleArrow(isExpanded)}>▶</span>
            </button>
            {isExpanded && (
              <div style={styles.lessonList}>
                {mod.lessons.map((lesson) => {
                  const completed = completedForCourse.includes(lesson.id);
                  return (
                    <div key={lesson.id} style={styles.lessonItem}>
                      <div style={styles.lessonCheck(completed)}>
                        {completed ? '✓' : ''}
                      </div>
                      <span style={styles.lessonType}>
                        {lesson.type === 'multiple-choice' ? '❓' :
                         lesson.type === 'fill-blank' ? '✏️' :
                         lesson.type === 'match' ? '🔗' :
                         lesson.type === 'true-false' ? '⚖️' : '📝'}
                      </span>
                      <span style={{
                        ...styles.lessonTitle,
                        opacity: completed ? 0.6 : 1,
                        textDecoration: completed ? 'line-through' : 'none',
                      }}>
                        {lesson.title}
                      </span>
                      <span style={styles.lessonXp}>+{lesson.xpReward} XP</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {!isEnrolled && (
        <div style={{ marginTop: '24px' }}>
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={() => {
              enrollInCourse(course.id);
              if (nextLesson) {
                handleStartLesson(nextLesson.id);
              }
            }}
          >
            Enroll & Start Learning
          </Button>
        </div>
      )}
    </div>
  );
};

export default CourseDetail;
