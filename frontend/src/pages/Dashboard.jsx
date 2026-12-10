import React, { Fragment, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, PlayCircle, ClipboardCheck, GraduationCap, ChevronDown, ChevronRight } from 'lucide-react';
import { courses as courseCatalog } from '../services/mockData';
import { getA2FinalAssessmentResult } from '../services/a2LessonPlans';
import { getB1FinalAssessmentResult } from '../services/b1LessonPlans';

const Dashboard = ({ userProgress, lessons: enrichedLessons }) => {
  const [expandedLevels, setExpandedLevels] = useState(['a1']);

  const displayCourses = useMemo(() => {
    const lessonsBySlug = new Map(enrichedLessons.map((lesson) => [lesson.slug, lesson]));

    return courseCatalog.map((course, index) => ({
      ...course,
      isLocked: index > 3,
      lessons: course.lessons.map((lesson) => lessonsBySlug.get(lesson.slug) || { ...lesson, status: 'locked' }),
    }));
  }, [enrichedLessons]);

  const a1Course = courseCatalog.find((course) => course.slug === 'a1');
  const totalLessons = a1Course.lessons.length;
  const completedLessonsCount = userProgress.a1Progress?.completedCount
    ?? a1Course.lessons.filter((lesson) => userProgress.completedLessons.includes(lesson.id)).length;
  const progressPercentage = userProgress.a1Progress?.percentage
    ?? Math.min(99, Math.round((completedLessonsCount / totalLessons) * 100));
  const finalAssessmentPassed = userProgress.a1Progress?.finalAssessmentPassed ?? false;
  const getCourseCompletedCount = (course) => course.lessons.filter((lesson) => (
    userProgress.completedLessons.includes(lesson.id)
  )).length;

  const toggleLevel = (levelSlug) => {
    setExpandedLevels((prev) =>
      prev.includes(levelSlug)
        ? prev.filter((level) => level !== levelSlug)
        : [...prev, levelSlug]
    );
  };

  const getLessonStatus = (lesson) => {
    if (lesson.status === 'completed') {
      return {
        icon: <CheckCircle2 className="h-5 w-5 text-green-500" />,
        label: 'Concluída',
        isLocked: false,
      };
    }

    if (lesson.status === 'current') {
      return {
        icon: <PlayCircle className="h-5 w-5 text-orange-500" />,
        label: 'Atual',
        isLocked: false,
      };
    }

    if (lesson.status === 'available') {
      return {
        icon: <PlayCircle className="h-5 w-5 text-primary" />,
        label: 'Disponível',
        isLocked: false,
      };
    }

    return {
      icon: <Lock className="h-5 w-5 text-gray-400" />,
      label: 'Bloqueada',
      isLocked: true,
    };
  };

  return (
    <div className="dashboard-page space-y-8">
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Painel do Aluno</h1>
          <p className="dashboard-subtitle">Sua jornada para a fluência começa aqui.</p>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <div>
            <h2 className="progress-title">Resumo do seu Trabalho</h2>
            <p className="progress-description">Acompanhe suas 48 aulas. A aula 48 é a prova final do A1.</p>
          </div>
          <GraduationCap className="h-10 w-10 text-orange-500" />
        </div>
        <div className="pt-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-primary">Progresso do A1</span>
            <span className="text-sm font-bold text-orange-500">{progressPercentage.toFixed(1)}%</span>
          </div>
          <div className="progress-bar-container">
            <div className="progress-fill" style={{ width: `${progressPercentage}%` }} />
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <p className="stat-label">Concluídas</p>
              <p className="stat-value">{completedLessonsCount}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Aulas A1</p>
              <p className="stat-value">{completedLessonsCount}/{totalLessons}</p>
            </div>
          </div>
          <p className="a1-dashboard-final-status" role="status">
            {finalAssessmentPassed
              ? 'Prova final aprovada · A1 concluído'
              : completedLessonsCount === totalLessons
                ? 'Prova final concluída · confira sua aprovação'
                : 'A aula 48 é a prova final; aprove-a para concluir o A1.'}
          </p>
        </div>
      </div>

      <div className="learning-path">
        <div className="learning-path-header">
          <h2 className="learning-path-title">Trilha de Aprendizagem</h2>
          <p className="learning-path-description">Complete as aulas para desbloquear novos desafios.</p>
        </div>
        <div className="learning-path-content">
          {displayCourses.map((course) => (
            <div key={course.slug} className="mb-4">
              <button
                onClick={() => !course.isLocked && toggleLevel(course.slug)}
                disabled={course.isLocked}
                className={`level-button ${course.isLocked ? 'opacity-70 cursor-not-allowed' : ''}`}
                aria-expanded={expandedLevels.includes(course.slug)}
              >
                {expandedLevels.includes(course.slug) ? (
                  <ChevronDown className="h-5 w-5 text-primary" />
                ) : (
                  <ChevronRight className="h-5 w-5 text-primary" />
                )}
                <div className="level-icon">{course.level}</div>
                <span className="level-title">{course.title}</span>
                {course.isLocked ? <Lock className="h-4 w-4 text-gray-400 ml-auto" /> : null}
              </button>

              {expandedLevels.includes(course.slug) && !course.isLocked && (
                <div className="lessons-grid">
                  {course.lessons.map((lesson, index) => {
                    const status = getLessonStatus(lesson);
                    const lessonNumber = index + 1;
                    const evaluation = course.evaluations.find((item) => item.requiredLesson === lessonNumber);
                    const isFinalEvaluation = evaluation?.isFinal ?? (
                      course.slug === 'a1' && lessonNumber === course.lessons.length
                    );
                    const isFinalAssessmentLesson = Boolean(lesson.isFinalAssessmentLesson);
                    const startsUnit = Boolean(lesson.unitNumber)
                      && (index === 0 || course.lessons[index - 1].unitNumber !== lesson.unitNumber);

                    const lessonComponent = status.isLocked ? (
                      <div key={lesson.slug} className={`lesson-card lesson-locked ${isFinalAssessmentLesson ? 'lesson-card--final-assessment' : ''}`}>
                        <div className="lesson-content">
                          {status.icon}
                          <div className="flex-1">
                            <p className="lesson-title">{lesson.title}</p>
                            <p className="lesson-status">{status.label}</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <Link key={lesson.slug} to={`/lessons/${lesson.slug}`} className={`lesson-card ${isFinalAssessmentLesson ? 'lesson-card--final-assessment' : ''}`}>
                        <div className="lesson-content">
                          {status.icon}
                          <div className="flex-1">
                            <p className="lesson-title">{lesson.title}</p>
                            <p className="lesson-status">{status.label}</p>
                          </div>
                        </div>
                      </Link>
                    );

                    const evaluationCard = evaluation ? (
                      course.slug === 'a1' || course.slug === 'a2' || course.slug === 'b1' || course.slug === 'b2' ? (
                        <Link key={`eval-${lesson.slug}`} to="/evaluacoes" className={`evaluation-card ${isFinalEvaluation ? 'evaluation-card--final' : 'evaluation-card--module'}`}>
                          <div className="evaluation-content">
                            <div className="evaluation-icon-bg">
                              <ClipboardCheck className="h-5 w-5" />
                            </div>
                            <div className="flex-1">
                              <p className="evaluation-title">
                                {course.slug === 'a1'
                                  ? isFinalEvaluation
                                    ? `Prova final ${course.level}`
                                    : `Avaliação ${course.evaluations.indexOf(evaluation) + 1}`
                                  : evaluation.title}
                              </p>
                              <p className="evaluation-status">
                                {course.slug === 'a1' && isFinalEvaluation
                                  ? (finalAssessmentPassed
                                    ? 'Aprovada'
                                    : completedLessonsCount === totalLessons
                                      ? 'Concluir nível'
                                      : `Após as ${course.lessons.length} aulas`)
                                  : course.slug === 'a2' && evaluation.isFinal
                                    ? (getA2FinalAssessmentResult()?.passed
                                      ? 'Aprovada'
                                      : getCourseCompletedCount(course) >= evaluation.requiredLesson
                                        ? 'Concluir nível'
                                        : `Após as ${evaluation.requiredLesson} aulas`)
                                    : course.slug === 'a2'
                                      ? `Revisão após a aula ${evaluation.requiredLesson}`
                                    : course.slug === 'b1' && evaluation.isFinal
                                      ? (getB1FinalAssessmentResult()?.passed
                                        ? 'Aprobada'
                                        : getCourseCompletedCount(course) >= evaluation.requiredLesson
                                          ? 'Disponível'
                                          : `Após a aula ${evaluation.requiredLesson}`)
                                      : course.slug === 'b1'
                                        ? `Revisão após a aula ${evaluation.requiredLesson}`
                                        : course.slug === 'b2'
                                          ? `Revisão após a aula ${evaluation.requiredLesson}`
                                      : 'Testar Conhecimento'}
                              </p>
                            </div>
                          </div>
                        </Link>
                      ) : (
                        <div
                          key={`eval-${lesson.slug}`}
                          className={`evaluation-card evaluation-card--upcoming ${isFinalEvaluation ? 'evaluation-card--final' : 'evaluation-card--module'}`}
                          aria-label={`${evaluation.title} em preparação`}
                        >
                          <div className="evaluation-content">
                            <div className="evaluation-icon-bg">
                              <ClipboardCheck className="h-5 w-5" />
                            </div>
                            <div className="flex-1">
                              <p className="evaluation-title">{evaluation.title}</p>
                              <p className="evaluation-status">
                                Conteúdo em preparação
                              </p>
                            </div>
                          </div>
                        </div>
                      )
                    ) : null;

                    return (
                      <Fragment key={lesson.slug}>
                        {startsUnit && (
                          <div className="lesson-unit-heading">
                            <span>Unidade {String(lesson.unitNumber).padStart(2, '0')}</span>
                            <h3>{lesson.unitTitle}</h3>
                          </div>
                        )}
                        {lessonComponent}
                        {evaluationCard}
                      </Fragment>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
