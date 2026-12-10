import { a1LessonPlans } from './a1LessonPlans';

export const A1_FINAL_ASSESSMENT_KEY = 'a1_lesson_48_final_assessment';
export const A1_FINAL_ASSESSMENT_PASS_PERCENTAGE = 70;
export const A1_FINAL_ASSESSMENT_QUESTION_COUNT = 15;

export const getA1FinalAssessmentResult = () => {
  const savedResult = localStorage.getItem(A1_FINAL_ASSESSMENT_KEY);
  if (!savedResult) return null;

  try {
    const result = JSON.parse(savedResult);
    return typeof result?.passed === 'boolean' ? result : null;
  } catch (error) {
    console.warn('Could not restore A1 final assessment result', error);
    return null;
  }
};

export const getA1CourseProgress = (completedLessonIds, a1Lessons) => {
  const a1LessonIds = new Set(a1Lessons.map((lesson) => lesson.id));
  const completedIds = new Set(completedLessonIds.filter((lessonId) => a1LessonIds.has(lessonId)));
  const completedCount = completedIds.size;
  const finalAssessmentResult = getA1FinalAssessmentResult();
  const finalAssessmentPassed = completedCount === a1Lessons.length && finalAssessmentResult?.passed === true;
  const percentage = finalAssessmentPassed
    ? 100
    : Math.min(99, Math.round((completedCount / a1Lessons.length) * 100));

  return {
    completedCount,
    totalCount: a1Lessons.length,
    percentage,
    finalAssessmentPassed,
    finalAssessmentResult,
  };
};

export const getA1FinalAssessmentQuestions = () => {
  const questionCount = Math.min(A1_FINAL_ASSESSMENT_QUESTION_COUNT, a1LessonPlans.length);
  const lastLessonIndex = a1LessonPlans.length - 1;

  return Array.from({ length: questionCount }, (_, questionIndex) => {
    const lessonIndex = questionCount === 1
      ? 0
      : Math.round((questionIndex * lastLessonIndex) / (questionCount - 1));
    const lessonPlan = a1LessonPlans[lessonIndex];
    const question = lessonPlan.quiz[questionIndex % lessonPlan.quiz.length];

    return {
      id: `a1-final-${lessonIndex + 1}-${questionIndex + 1}`,
      lessonTitle: lessonPlan.objectivePt,
      question: question.prompt,
      options: question.options,
      correctAnswer: question.options[question.correctIndex],
    };
  });
};

export const saveA1FinalAssessmentResult = (score, total) => {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const previousResult = getA1FinalAssessmentResult();
  const result = {
    passed: previousResult?.passed || percentage >= A1_FINAL_ASSESSMENT_PASS_PERCENTAGE,
    score,
    total,
    percentage,
    completedAt: new Date().toISOString(),
  };

  localStorage.setItem(A1_FINAL_ASSESSMENT_KEY, JSON.stringify(result));
  if (result.passed) {
    localStorage.setItem('user_progress_percentage', '100');
  }
  return result;
};
