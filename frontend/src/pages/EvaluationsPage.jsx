import React, { useMemo, useState } from 'react';
import { CheckCircle2, ClipboardCheck, Lock } from 'lucide-react';
import { courses as courseCatalog } from '../services/mockData';
import {
  A1_FINAL_ASSESSMENT_PASS_PERCENTAGE,
  getA1FinalAssessmentQuestions,
  getA1FinalAssessmentResult,
  saveA1FinalAssessmentResult,
} from '../services/a1Progress';
import {
  A2_FINAL_ASSESSMENT_PASS_PERCENTAGE,
  getA2FinalAssessmentQuestions,
  getA2FinalAssessmentResult,
  saveA2FinalAssessmentResult,
} from '../services/a2LessonPlans';
import {
  B1_FINAL_ASSESSMENT_PASS_PERCENTAGE,
  getB1FinalAssessmentQuestions,
  getB1FinalAssessmentResult,
  saveB1FinalAssessmentResult,
} from '../services/b1LessonPlans';

const EvaluationsPage = ({ userProgress, onProgressUpdate }) => {
  const [expandedLevels, setExpandedLevels] = useState(['a1']);
  const [activeEvaluation, setActiveEvaluation] = useState(null);
  const [answers, setAnswers] = useState({});
  const [assessmentResult, setAssessmentResult] = useState(() => getA1FinalAssessmentResult());
  const [a2AssessmentResult, setA2AssessmentResult] = useState(() => getA2FinalAssessmentResult());
  const [b1AssessmentResult, setB1AssessmentResult] = useState(() => getB1FinalAssessmentResult());
  const [latestResult, setLatestResult] = useState(null);
  const assessmentQuestions = useMemo(() => getA1FinalAssessmentQuestions(), []);
  const activeA2Final = activeEvaluation === 'a2-eval3';
  const activeB1Final = activeEvaluation === 'b1-eval3';
  const a2AssessmentQuestions = useMemo(() => getA2FinalAssessmentQuestions(), []);
  const b1AssessmentQuestions = useMemo(() => getB1FinalAssessmentQuestions(), []);
  const activeAssessmentQuestions = useMemo(() => (
    activeA2Final
      ? a2AssessmentQuestions
      : activeB1Final
        ? b1AssessmentQuestions
        : assessmentQuestions
  ), [activeA2Final, activeB1Final, a2AssessmentQuestions, b1AssessmentQuestions, assessmentQuestions]);

  const courses = useMemo(() => {
    return courseCatalog.map((course, index) => ({
      ...course,
      isLocked: index > 3,
    }));
  }, []);

  const toggleLevel = (levelSlug) => {
    setExpandedLevels((prev) =>
      prev.includes(levelSlug)
        ? prev.filter((level) => level !== levelSlug)
        : [...prev, levelSlug]
    );
  };

  const startFinalAssessment = (slug) => {
    setAnswers({});
    setLatestResult(null);
    setActiveEvaluation(slug);
  };

  const submitFinalAssessment = (event) => {
    event.preventDefault();
    const score = activeAssessmentQuestions.reduce((total, question, index) => (
      total + (answers[index] === question.correctAnswer ? 1 : 0)
    ), 0);
    const result = activeA2Final
      ? saveA2FinalAssessmentResult(score, activeAssessmentQuestions.length)
      : activeB1Final
        ? saveB1FinalAssessmentResult(score, activeAssessmentQuestions.length)
        : saveA1FinalAssessmentResult(score, activeAssessmentQuestions.length);
    if (activeA2Final) setA2AssessmentResult(result);
    else if (activeB1Final) setB1AssessmentResult(result);
    else setAssessmentResult(result);
    setLatestResult({
      ...result,
      passPercentage: activeA2Final
        ? A2_FINAL_ASSESSMENT_PASS_PERCENTAGE
        : activeB1Final
          ? B1_FINAL_ASSESSMENT_PASS_PERCENTAGE
          : A1_FINAL_ASSESSMENT_PASS_PERCENTAGE,
    });
    setActiveEvaluation(null);
    onProgressUpdate?.();
  };

  return (
    <div className="evaluations-page space-y-8">
      <div className="evaluations-header">
        <h1>Centro de Avaliações</h1>
        <p className="evaluations-subtitle">
          A1, A2, B1 e B2 têm 48 aulas numeradas. As revisões dos módulos são nas aulas 9 e 18; a aula 48 é a prova final de cada nível.
        </p>
      </div>

      <div className="evaluations-section">
        <div className="evaluations-section-header">
          <h2 className="evaluations-section-title">Suas Provas</h2>
          <p className="evaluations-section-description">Complete as avaliações para avançar na sua trilha.</p>
        </div>

        <div className="evaluations-content">
          {courses.map((course) => {
            const completedForCourse = course.lessons.filter((lesson) => (
              userProgress.completedLessons.includes(lesson.id)
            )).length;

            return (
              <div key={course.slug} className={`evaluations-level-card ${course.isLocked ? 'locked' : ''}`}>
                <button
                  onClick={() => !course.isLocked && toggleLevel(course.slug)}
                  disabled={course.isLocked}
                  className="evaluations-level-button"
                >
                  <div className="evaluations-level-icon">{course.level}</div>
                  <span className="evaluations-level-title">{course.title}</span>
                  {course.isLocked ? <Lock className="evaluations-level-lock" /> : null}
                </button>

                {expandedLevels.includes(course.slug) && !course.isLocked && (
                  <div className="evaluations-evaluations-container">
                    <div className="evaluations-list">
                      {course.evaluations.map((evaluation) => {
                        const isFinalA1Evaluation = course.slug === 'a1' && evaluation.slug === 'a1-eval3';
                        const isA2FinalEvaluation = course.slug === 'a2' && evaluation.slug === 'a2-eval3';
                        const isA2Review = course.slug === 'a2' && !isA2FinalEvaluation;
                        const isB2Review = course.slug === 'b2';
                        const isFinalB1Evaluation = course.slug === 'b1' && evaluation.slug === 'b1-eval3';
                        const isEvalLocked = completedForCourse < evaluation.requiredLesson;
                        const currentResult = isFinalA1Evaluation
                          ? assessmentResult
                          : isA2FinalEvaluation
                            ? a2AssessmentResult
                            : isFinalB1Evaluation
                              ? b1AssessmentResult
                              : null;
                        const hasPassed = Boolean(currentResult?.passed);
                        const isTakingThisEvaluation = activeEvaluation === evaluation.slug;
                        const status = hasPassed
                          ? 'Aprovada'
                          : isEvalLocked
                            ? 'Bloqueada'
                            : isA2Review || isB2Review
                              ? 'Revisão liberada'
                              : 'Liberada';

                        return (
                          <div key={evaluation.slug} className={`evaluations-item ${isEvalLocked ? 'locked' : ''} ${evaluation.isFinal || isFinalA1Evaluation ? 'evaluations-item--final' : 'evaluations-item--unit'}`}>
                            <div className={`evaluations-card ${isEvalLocked ? 'locked' : 'available'}`}>
                              <div className="evaluations-card-content">
                                <div className="evaluations-card-left">
                                  <div className={`evaluations-icon-bg ${isEvalLocked ? 'locked' : 'available'}`}>
                                    {hasPassed
                                      ? <CheckCircle2 className="evaluations-icon available" />
                                      : <ClipboardCheck className={`evaluations-icon ${isEvalLocked ? 'locked' : 'available'}`} />}
                                  </div>
                                  <div className="evaluations-info">
                                    <h3 className={`evaluations-info h3 ${isEvalLocked ? 'locked' : 'available'}`}>
                                      {evaluation.title}
                                    </h3>
                                    <span className={`evaluations-status ${hasPassed ? 'available' : isEvalLocked ? 'locked' : 'available'}`}>
                                      {status}
                                      {isFinalA1Evaluation && !hasPassed
                                        ? ` · ${completedForCourse}/48 aulas · aprovação ${A1_FINAL_ASSESSMENT_PASS_PERCENTAGE}%`
                                        : ''}
                                      {isA2FinalEvaluation && !hasPassed
                                        ? ` · ${completedForCourse}/48 aulas · aprovação ${A2_FINAL_ASSESSMENT_PASS_PERCENTAGE}%`
                                        : ''}
                                      {isFinalB1Evaluation && !hasPassed
                                        ? ` · ${completedForCourse}/48 aulas · aprovação ${B1_FINAL_ASSESSMENT_PASS_PERCENTAGE}%`
                                        : ''}
                                      {currentResult
                                        ? ` · ${currentResult.score}/${currentResult.total} (${currentResult.percentage}%)`
                                        : ''}
                                    </span>
                                  </div>
                                </div>
                                {(isFinalA1Evaluation || isA2FinalEvaluation || isFinalB1Evaluation) && !isEvalLocked && !hasPassed ? (
                                  <button
                                    type="button"
                                    className="evaluations-start-btn"
                                    onClick={() => startFinalAssessment(evaluation.slug)}
                                  >
                                    {isA2FinalEvaluation || isFinalB1Evaluation
                                      ? (currentResult ? 'Tentar novamente' : 'Iniciar avaliação')
                                      : (assessmentResult ? 'Tentar novamente' : 'Iniciar prova final')}
                                  </button>
                                ) : null}
                              </div>
                            </div>

                            {(isFinalA1Evaluation || isA2FinalEvaluation || isFinalB1Evaluation) && isEvalLocked ? (
                              <p className="a1-final-lock-message">
                                {`Conclua as 48 aulas do ${isFinalB1Evaluation ? 'B1' : isA2FinalEvaluation ? 'A2' : 'A1'} para liberar a prova final.`}
                              </p>
                            ) : null}

                            {(isFinalA1Evaluation || isA2FinalEvaluation || isFinalB1Evaluation) && isTakingThisEvaluation ? (
                              <form className="a1-final-assessment" onSubmit={submitFinalAssessment}>
                                <div className="a1-final-assessment-header">
                                  <div>
                                    <h3>{isA2FinalEvaluation || isFinalB1Evaluation ? evaluation.title : 'Prova final A1'}</h3>
                                    <p>
                                      {activeAssessmentQuestions.length} questões · você precisa acertar pelo menos {activeA2Final
                                        ? A2_FINAL_ASSESSMENT_PASS_PERCENTAGE
                                        : activeB1Final
                                          ? B1_FINAL_ASSESSMENT_PASS_PERCENTAGE
                                          : A1_FINAL_ASSESSMENT_PASS_PERCENTAGE}% para aprovar.
                                    </p>
                                  </div>
                                  <span>{Object.keys(answers).length}/{activeAssessmentQuestions.length}</span>
                                </div>

                                {activeAssessmentQuestions.map((question, questionIndex) => (
                                  <fieldset className="a1-final-question" key={question.id}>
                                    <legend>
                                      <span>Questão {questionIndex + 1}</span>
                                      {question.question}
                                    </legend>
                                    <div className="a1-final-options">
                                      {question.options.map((option) => (
                                        <label className="a1-final-option" key={option}>
                                          <input
                                            type="radio"
                                            name={question.id}
                                            value={option}
                                            checked={answers[questionIndex] === option}
                                            onChange={() => setAnswers((current) => ({
                                              ...current,
                                              [questionIndex]: option,
                                            }))}
                                          />
                                          <span>{option}</span>
                                        </label>
                                      ))}
                                    </div>
                                  </fieldset>
                                ))}

                                <button
                                  type="submit"
                                  className="evaluations-start-btn"
                                  disabled={Object.keys(answers).length !== activeAssessmentQuestions.length}
                                >
                                  Finalizar prova
                                </button>
                              </form>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {latestResult && activeEvaluation === null ? (
        <p className={`a1-final-result ${latestResult.passed ? 'is-passed' : 'needs-retry'}`} role="status">
          {latestResult.passed
            ? `¡Aprobada! Resultado: ${latestResult.score}/${latestResult.total} (${latestResult.percentage}%).`
            : `Resultado: ${latestResult.score}/${latestResult.total} (${latestResult.percentage}%). Necesitas ${latestResult.passPercentage}% para aprobar; revisa el contenido y vuelve a intentarlo.`}
        </p>
      ) : null}
    </div>
  );
};

export default EvaluationsPage;
