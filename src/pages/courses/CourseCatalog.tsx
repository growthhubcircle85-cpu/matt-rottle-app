import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { courses } from '../../data/courses/courseData';
import { Badge } from '../../components/shared/Badge';
import { ProgressBar } from '../../components/shared/ProgressBar';
import { Button } from '../../components/shared/Button';
import { colors, shadows, borderRadius, fonts } from '../../styles/brand';

const DIFFICULTY_OPTIONS = ['All', 'Beginner', 'Intermediate', 'Advanced'] as const;
const TAG_OPTIONS = ['All', ...Array.from(new Set(courses.map((c) => c.tag)))];

export const CourseCatalog: React.FC = () => {
  const navigate = useNavigate();
  const { enrolledCourses, courseProgress, enrollInCourse } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');
  const [tagFilter, setTagFilter] = useState<string>('All');

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch =
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDifficulty =
        difficultyFilter === 'All' || course.difficulty === difficultyFilter;
      const matchesTag = tagFilter === 'All' || course.tag === tagFilter;
      return matchesSearch && matchesDifficulty && matchesTag;
    });
  }, [searchQuery, difficultyFilter, tagFilter]);

  const handleEnroll = (e: React.MouseEvent, courseId: string) => {
    e.stopPropagation();
    enrollInCourse(courseId);
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'Beginner': return colors.success;
      case 'Intermediate': return colors.warning;
      case 'Advanced': return colors.error;
      default: return colors.textSecondary;
    }
  };

  const styles = {
    page: {
      maxWidth: '800px',
      margin: '0 auto',
      padding: '16px',
      minHeight: '100vh',
      backgroundColor: colors.background,
    } as React.CSSProperties,
    topBar: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '20px',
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
    title: {
      fontFamily: fonts.heading,
      fontSize: '22px',
      fontWeight: '700',
      color: colors.text,
      margin: 0,
    } as React.CSSProperties,
    searchContainer: {
      marginBottom: '16px',
    } as React.CSSProperties,
    searchInput: {
      width: '100%',
      padding: '12px 16px',
      borderRadius: borderRadius.lg,
      border: '2px solid #E5E7EB',
      fontSize: '15px',
      fontFamily: fonts.body,
      backgroundColor: '#FFFFFF',
      color: colors.text,
      outline: 'none',
      transition: 'border-color 0.2s ease',
      boxSizing: 'border-box' as const,
    } as React.CSSProperties,
    filterRow: {
      display: 'flex',
      gap: '8px',
      marginBottom: '8px',
      flexWrap: 'wrap' as const,
    } as React.CSSProperties,
    filterChip: (active: boolean): React.CSSProperties => ({
      padding: '6px 14px',
      borderRadius: borderRadius.full,
      fontSize: '13px',
      fontWeight: '600',
      fontFamily: fonts.body,
      border: `1.5px solid ${active ? colors.primary : '#E5E7EB'}`,
      backgroundColor: active ? colors.primary : '#FFFFFF',
      color: active ? '#FFFFFF' : colors.text,
      cursor: 'pointer',
      transition: 'all 0.15s ease',
    }),
    coursesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '12px',
    } as React.CSSProperties,
    courseCard: {
      backgroundColor: '#FFFFFF',
      borderRadius: borderRadius.lg,
      boxShadow: shadows.md,
      padding: '16px',
      cursor: 'pointer',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      display: 'flex',
      flexDirection: 'column' as const,
    } as React.CSSProperties,
    courseIcon: {
      fontSize: '32px',
      marginBottom: '8px',
    } as React.CSSProperties,
    courseTitle: {
      fontFamily: fonts.body,
      fontSize: '15px',
      fontWeight: '700',
      color: colors.text,
      margin: '0 0 4px 0',
    } as React.CSSProperties,
    courseDesc: {
      fontFamily: fonts.body,
      fontSize: '12px',
      color: colors.textSecondary,
      margin: '0 0 8px 0',
      lineHeight: '1.4',
      flex: 1,
    } as React.CSSProperties,
    courseMeta: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      marginBottom: '8px',
      flexWrap: 'wrap' as const,
    } as React.CSSProperties,
    lessonCount: {
      fontFamily: fonts.body,
      fontSize: '11px',
      color: colors.textSecondary,
    } as React.CSSProperties,
    enrollBtn: {
      marginTop: 'auto',
    } as React.CSSProperties,
    noResults: {
      textAlign: 'center' as const,
      padding: '40px 20px',
      fontFamily: fonts.body,
      fontSize: '15px',
      color: colors.textSecondary,
    } as React.CSSProperties,
  };

  return (
    <div style={styles.page}>
      <div style={styles.topBar}>
        <button
          style={styles.backBtn}
          onClick={() => navigate('/')}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#F3F4F6';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          ←
        </button>
        <h1 style={styles.title}>Course Catalog</h1>
      </div>

      <div style={styles.searchContainer}>
        <input
          style={styles.searchInput}
          type="text"
          placeholder="Search courses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = colors.primary;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = '#E5E7EB';
          }}
        />
      </div>

      <div style={styles.filterRow}>
        {DIFFICULTY_OPTIONS.map((diff) => (
          <button
            key={diff}
            style={styles.filterChip(difficultyFilter === diff)}
            onClick={() => setDifficultyFilter(diff)}
          >
            {diff}
          </button>
        ))}
      </div>

      <div style={styles.filterRow}>
        {TAG_OPTIONS.map((tag) => (
          <button
            key={tag}
            style={styles.filterChip(tagFilter === tag)}
            onClick={() => setTagFilter(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      {filteredCourses.length === 0 ? (
        <div style={styles.noResults}>
          No courses found. Try a different search or filter.
        </div>
      ) : (
        <div style={styles.coursesGrid}>
          {filteredCourses.map((course) => {
            const isEnrolled = enrolledCourses.includes(course.id);
            const progress = courseProgress[course.id] || 0;

            return (
              <div
                key={course.id}
                style={styles.courseCard}
                onClick={() => navigate(`/course/${course.id}`)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = shadows.lg;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = shadows.md;
                }}
              >
                <div style={styles.courseIcon}>{course.icon}</div>
                <p style={styles.courseTitle}>{course.title}</p>
                <p style={styles.courseDesc}>{course.description}</p>
                <div style={styles.courseMeta}>
                  <Badge color={getDifficultyColor(course.difficulty)} size="sm">
                    {course.difficulty}
                  </Badge>
                  <span style={styles.lessonCount}>
                    {course.totalLessons} lessons
                  </span>
                </div>
                {isEnrolled && (
                  <ProgressBar progress={progress} color={course.color} height={6} />
                )}
                <div style={styles.enrollBtn}>
                  {isEnrolled ? (
                    <Button
                      variant="primary"
                      size="sm"
                      fullWidth
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/course/${course.id}`);
                      }}
                    >
                      {progress > 0 ? `${Math.round(progress)}% Complete` : 'Continue'}
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth
                      onClick={(e) => handleEnroll(e, course.id)}
                    >
                      Enroll Free
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CourseCatalog;
