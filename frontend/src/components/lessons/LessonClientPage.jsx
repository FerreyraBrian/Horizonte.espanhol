import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  BookOpenText,
  PlayCircle,
  Download,
  ClipboardCheck,
  Headphones,
  CheckCircle2,
  Mic,
  MicOff,
  PenTool,
  Sparkles,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Bot,
  Circle,
  GraduationCap,
  XCircle,
  ArrowRight,
  Volume2,
  Eye,
  EyeOff,
} from 'lucide-react';
import '../../styles/lesson-client.css';
import '../../styles/buttons.css';
import '../../styles/gamification.css';
import gamificationService, { XP_REWARDS } from '../../services/gamificationService';
import { A1_FINAL_ASSESSMENT_PASS_PERCENTAGE, saveA1FinalAssessmentResult } from '../../services/a1Progress';
import { A2_FINAL_ASSESSMENT_PASS_PERCENTAGE, saveA2FinalAssessmentResult } from '../../services/a2LessonPlans';
import { B1_FINAL_ASSESSMENT_PASS_PERCENTAGE, saveB1FinalAssessmentResult } from '../../services/b1LessonPlans';
import {
  B2_FINAL_ASSESSMENT_PASS_PERCENTAGE,
  saveB2FinalAssessmentResult,
} from '../../services/b2LessonPlans';
import {
  triggerConfetti,
  showXPPopup,
  playSound,
  triggerVibration,
  shakeElement,
  triggerParabensEffect,
  triggerErrorEffect,
  createCheckmarkEffect,
  createBurstEffect,
  triggerRewindEffect,
} from '../../services/visualEffectsService';

const VOICE_SAMPLE_RATE = 16000;
const MAX_NETLIFY_RECORDING_BYTES = 7 * 1024 * 1024;

const createWavBlob = (chunks, inputSampleRate) => {
  const totalInputSamples = chunks.reduce((total, chunk) => total + chunk.length, 0);
  const sampleRatio = inputSampleRate / VOICE_SAMPLE_RATE;
  const outputSampleCount = Math.floor(totalInputSamples / sampleRatio);
  const wavBuffer = new ArrayBuffer(44 + outputSampleCount * 2);
  const view = new DataView(wavBuffer);
  const writeText = (offset, text) => {
    [...text].forEach((character, index) => view.setUint8(offset + index, character.charCodeAt(0)));
  };

  writeText(0, 'RIFF');
  view.setUint32(4, 36 + outputSampleCount * 2, true);
  writeText(8, 'WAVE');
  writeText(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, VOICE_SAMPLE_RATE, true);
  view.setUint32(28, VOICE_SAMPLE_RATE * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeText(36, 'data');
  view.setUint32(40, outputSampleCount * 2, true);

  let chunkIndex = 0;
  let chunkOffset = 0;
  for (let outputIndex = 0; outputIndex < outputSampleCount; outputIndex += 1) {
    const inputStart = Math.floor(outputIndex * sampleRatio);
    const inputEnd = Math.min(totalInputSamples, Math.floor((outputIndex + 1) * sampleRatio));
    let sum = 0;

    for (let inputIndex = inputStart; inputIndex < inputEnd; inputIndex += 1) {
      while (chunkIndex < chunks.length && chunkOffset >= chunks[chunkIndex].length) {
        chunkIndex += 1;
        chunkOffset = 0;
      }
      sum += chunks[chunkIndex]?.[chunkOffset] || 0;
      chunkOffset += 1;
    }

    const sample = Math.max(-1, Math.min(1, sum / Math.max(inputEnd - inputStart, 1)));
    view.setInt16(44 + outputIndex * 2, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
  }

  return new Blob([wavBuffer], { type: 'audio/wav' });
};

const LessonClientPage = ({
  lesson,
  courseProgress,
  isLessonAlreadyCompleted = false,
  onComplete,
  onPrev,
  onNext,
}) => {
  const { user } = useAuth();
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizResults, setQuizResults] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [restoredStorageKey, setRestoredStorageKey] = useState(null);
  const [optionRefsKey, setOptionRefsKey] = useState(0); // Para re-animar opciones
  const [listeningAnswers, setListeningAnswers] = useState({});
  const [listeningResults, setListeningResults] = useState({});
  const [listeningSubmitted, setListeningSubmitted] = useState(false);
  const [currentListeningSlide, setCurrentListeningSlide] = useState(0);
  const [showListeningCompletion, setShowListeningCompletion] = useState(true);
  const [writingText, setWritingText] = useState('');
  const [writingSubmitted, setWritingSubmitted] = useState(false);
  const [speakingSubmitted, setSpeakingSubmitted] = useState(false);
  const [isSubmittingVoice, setIsSubmittingVoice] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [voiceCountdown, setVoiceCountdown] = useState(null);
  const [voiceUrl, setVoiceUrl] = useState('');
  const [voicePlaybackUrl, setVoicePlaybackUrl] = useState('');
  const [voiceDuration, setVoiceDuration] = useState(0);
  const [voiceError, setVoiceError] = useState('');
  const [waveformBars, setWaveformBars] = useState(Array.from({ length: 28 }, () => 18));
  const [toast, setToast] = useState(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [transcriptVisible, setTranscriptVisible] = useState(false);
  const [isReadingTranscript, setIsReadingTranscript] = useState(false);
  
  // Gamification states
  const [gamStats, setGamStats] = useState({});
  const [sessionStartTime] = useState(Date.now());
  
  const lessonContainerRef = useRef(null);
  const audioSourceRef = useRef(null);
  const audioProcessorRef = useRef(null);
  const silentGainRef = useRef(null);
  const pcmChunksRef = useRef([]);
  const recordingSampleRateRef = useRef(VOICE_SAMPLE_RATE);
  const recordingStartRef = useRef(0);
  const recordingTimerRef = useRef(null);
  const countdownTimerRef = useRef(null);
  const voiceSubmissionInFlightRef = useRef(false);
  const animationFrameRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const microphoneStreamRef = useRef(null);

  const storageKey = useMemo(() => `lesson_state_${lesson?.slug || 'unknown'}`, [lesson?.slug]);

  useEffect(() => {
    if (!voiceUrl) {
      setVoicePlaybackUrl('');
      return undefined;
    }

    let isCurrent = true;
    let playbackUrl = '';
    setVoicePlaybackUrl('');

    fetch(voiceUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Could not load local recording: ${response.status}`);
        }
        return response.blob();
      })
      .then((blob) => {
        if (!blob.size) {
          throw new Error('The local recording is empty.');
        }
        if (!isCurrent) return;

        playbackUrl = URL.createObjectURL(blob);
        setVoicePlaybackUrl(playbackUrl);
        setVoiceError('');
      })
      .catch((error) => {
        if (!isCurrent) return;
        console.error('Could not prepare recorded audio for playback', error);
        setVoiceError('Não foi possível preparar o áudio para reprodução. Grave novamente.');
      });

    return () => {
      isCurrent = false;
      if (playbackUrl) URL.revokeObjectURL(playbackUrl);
    };
  }, [voiceUrl]);

  useEffect(() => {
    if (!lesson?.slug) return;

    const stopAudioVisuals = () => {
      if (recordingTimerRef.current) {
        window.clearInterval(recordingTimerRef.current);
        recordingTimerRef.current = null;
      }
      if (countdownTimerRef.current) {
        window.clearTimeout(countdownTimerRef.current);
        countdownTimerRef.current = null;
      }
      if (animationFrameRef.current) {
        window.cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      if (audioProcessorRef.current) {
        audioProcessorRef.current.onaudioprocess = null;
        audioProcessorRef.current.disconnect();
        audioProcessorRef.current = null;
      }
      audioSourceRef.current?.disconnect();
      audioSourceRef.current = null;
      silentGainRef.current?.disconnect();
      silentGainRef.current = null;
      microphoneStreamRef.current?.getTracks().forEach((track) => track.stop());
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
      analyserRef.current = null;
      microphoneStreamRef.current = null;
    };

    return () => stopAudioVisuals();
  }, [lesson?.slug]);

  useEffect(() => {
    if (!lesson?.slug) return;

    setRestoredStorageKey(null);
    const savedState = localStorage.getItem(storageKey);
    if (!savedState) {
      setQuizAnswers({});
      setQuizResults({});
      setQuizSubmitted(false);
      setListeningAnswers({});
      setListeningResults({});
      setListeningSubmitted(false);
      setCurrentListeningSlide(0);
      setWritingText('');
      setWritingSubmitted(false);
      setVoiceUrl('');
      setVoiceDuration(0);
      setSpeakingSubmitted(false);
      setIsCompleted(!lesson?.isFinalAssessmentLesson && isLessonAlreadyCompleted);
      setRestoredStorageKey(storageKey);
      return;
    }

    try {
      const parsed = JSON.parse(savedState);
      setQuizAnswers(parsed.quizAnswers || {});
      setQuizResults(parsed.quizResults || {});
      setQuizSubmitted(Boolean(parsed.quizSubmitted));
      setListeningAnswers(parsed.listeningAnswers || {});
      setListeningResults(parsed.listeningResults || {});
      setListeningSubmitted(Boolean(parsed.listeningSubmitted));
      setCurrentListeningSlide(parsed.currentListeningSlide || 0);
      setWritingText(parsed.writingText || '');
      setWritingSubmitted(Boolean(parsed.writingSubmitted));
      const savedVoiceUrl = typeof parsed.voiceUrl === 'string' ? parsed.voiceUrl : '';
      setVoiceUrl(savedVoiceUrl);
      setVoiceDuration(Number(parsed.voiceDuration) || 0);
      const netlifyVoiceSubmissionConfirmed = Boolean(parsed.netlifyVoiceSubmissionConfirmed);
      setSpeakingSubmitted(netlifyVoiceSubmissionConfirmed);
      const quizScore = Object.values(parsed.quizResults || {}).filter(Boolean).length;
      const passPercentage = lesson?.courseSlug === 'a2'
        ? A2_FINAL_ASSESSMENT_PASS_PERCENTAGE
        : lesson?.courseSlug === 'b1'
          ? B1_FINAL_ASSESSMENT_PASS_PERCENTAGE
          : lesson?.courseSlug === 'b2'
            ? B2_FINAL_ASSESSMENT_PASS_PERCENTAGE
            : A1_FINAL_ASSESSMENT_PASS_PERCENTAGE;
      const finalAssessmentPassed = lesson?.isFinalAssessmentLesson
        && Boolean(parsed.quizSubmitted)
        && quizScore >= Math.ceil((lesson.quiz?.questions?.length || 0) * passPercentage / 100);
      const allGuidedActivitiesComplete = lesson?.isFinalAssessmentLesson
        ? Boolean(finalAssessmentPassed)
        : Boolean(parsed.quizSubmitted)
          && Boolean(parsed.writingSubmitted)
          && netlifyVoiceSubmissionConfirmed
          && (!hasListeningActivity || Boolean(parsed.listeningSubmitted));
      setIsCompleted(Boolean(parsed.isCompleted) && (!lesson?.isGuidedCourseLesson || allGuidedActivitiesComplete));
    } catch (error) {
      console.warn('Could not restore lesson state', error);
      setQuizAnswers({});
      setQuizResults({});
      setQuizSubmitted(false);
      setListeningAnswers({});
      setListeningResults({});
      setListeningSubmitted(false);
      setCurrentListeningSlide(0);
      setWritingText('');
      setWritingSubmitted(false);
      setVoiceUrl('');
      setVoiceDuration(0);
      setSpeakingSubmitted(false);
      setIsCompleted(!lesson?.isFinalAssessmentLesson && isLessonAlreadyCompleted);
    } finally {
      setRestoredStorageKey(storageKey);
    }
  }, [lesson?.slug, storageKey, isLessonAlreadyCompleted]);

  const quizQuestions = Array.isArray(lesson?.quiz?.questions) ? lesson.quiz.questions : [];
  const listeningQuestions = Array.isArray(lesson?.listeningExercise?.questions) ? lesson.listeningExercise.questions : [];
  const slides = Array.isArray(lesson?.slides) && lesson.slides.length > 0 ? lesson.slides : [];
  const resources = Array.isArray(lesson?.resources) && lesson.resources.length > 0 ? lesson.resources : [];
  const objectives = Array.isArray(lesson?.objectives) && lesson.objectives.length > 0
    ? lesson.objectives
    : [
        'Entender o tema principal da aula',
        'Praticar o vocabulário novo',
        'Aplicar a estrutura gramatical em contextos reais',
      ];
  const vocabulary = Array.isArray(lesson?.vocabulary) && lesson.vocabulary.length > 0
    ? lesson.vocabulary
    : ['Saudações', 'Vocabulário básico', 'Expressões úteis'];
  const grammarFocus = lesson?.grammarFocus || 'Estrutura gramatical do tema da aula';
  const hasAudio = Boolean(lesson?.listeningExercise?.audioUrl && lesson.listeningExercise.audioUrl !== '#');
  const isA1Lesson = lesson?.courseSlug === 'a1' && Boolean(lesson?.dialogue?.length);
  const isA2Lesson = lesson?.courseSlug === 'a2' && Boolean(lesson?.dialogue?.length);
  const isB1Lesson = lesson?.courseSlug === 'b1' && Boolean(lesson?.dialogue?.length);
  const isB2Lesson = lesson?.courseSlug === 'b2' && Boolean(lesson?.dialogue?.length);
  const isGuidedLesson = isA1Lesson || isA2Lesson || isB1Lesson || isB2Lesson;
  const isFinalAssessmentLesson = Boolean(lesson?.isFinalAssessmentLesson);
  const finalAssessmentPassPercentage = lesson?.courseSlug === 'a2'
    ? A2_FINAL_ASSESSMENT_PASS_PERCENTAGE
    : lesson?.courseSlug === 'b1'
      ? B1_FINAL_ASSESSMENT_PASS_PERCENTAGE
      : lesson?.courseSlug === 'b2'
        ? B2_FINAL_ASSESSMENT_PASS_PERCENTAGE
        : A1_FINAL_ASSESSMENT_PASS_PERCENTAGE;
  const hasListeningActivity = !isFinalAssessmentLesson && listeningQuestions.length > 0 && (isGuidedLesson || hasAudio);
  const quizScore = Object.values(quizResults).filter(Boolean).length;
  const finalAssessmentPassed = isFinalAssessmentLesson
    && quizSubmitted
    && quizQuestions.length > 0
    && quizScore >= Math.ceil(quizQuestions.length * finalAssessmentPassPercentage / 100);
  const courseCompletedCount = courseProgress?.completedCount ?? gamStats.completedLessons ?? 0;
  const courseTotalCount = courseProgress?.totalCount ?? 32;
  const courseProgressPercentage = courseProgress?.percentage ?? 0;
  const completedActivities = [
    isFinalAssessmentLesson ? finalAssessmentPassed : quizSubmitted,
    writingSubmitted,
    speakingSubmitted,
    !isFinalAssessmentLesson && isGuidedLesson && listeningSubmitted,
  ].filter(Boolean).length;
  const requiredActivities = isFinalAssessmentLesson ? 1 : isGuidedLesson ? 4 : 3;
  const progressPercent = Math.round((completedActivities / requiredActivities) * 100);
  const isLessonComplete = completedActivities === requiredActivities;
  const completedSteps = [
    quizSubmitted ? 'quiz' : null,
    writingSubmitted ? 'writing' : null,
    speakingSubmitted ? 'voice' : null,
    listeningSubmitted && hasListeningActivity ? 'listening' : null,
  ].filter(Boolean);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setHasEntered(true));
    
    // Load gamification stats
    setGamStats(gamificationService.getStats());
    playSound('click');
    
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const container = lessonContainerRef.current;
    if (!container) return undefined;

    const revealTargets = container.querySelectorAll(
      '.lesson-navigation, .lesson-activity-card, .lesson-section-card'
    );
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach((target) => target.classList.add('lesson-motion-visible'));
      return undefined;
    }

    revealTargets.forEach((target, index) => {
      target.classList.add('lesson-motion-target');
      target.style.setProperty('--lesson-motion-delay', `${Math.min(index, 5) * 55}ms`);
    });
    container.classList.add('lesson-motion-ready');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('lesson-motion-visible');
        observer.unobserve(entry.target);
      });
    }, {
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.08,
    });

    revealTargets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      container.classList.remove('lesson-motion-ready');
      revealTargets.forEach((target) => {
        target.classList.remove('lesson-motion-target', 'lesson-motion-visible');
        target.style.removeProperty('--lesson-motion-delay');
      });
    };
  }, [lesson?.slug]);

  useEffect(() => {
    const cover = lessonContainerRef.current?.querySelector('.a1-lesson-cover');
    if (!cover || window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || !window.matchMedia('(pointer: fine)').matches) {
      return undefined;
    }

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const updateParallax = () => {
      const bounds = cover.getBoundingClientRect();
      const normalizedX = (pointerX - bounds.left) / bounds.width - 0.5;
      const normalizedY = (pointerY - bounds.top) / bounds.height - 0.5;
      cover.style.setProperty('--cover-shift-x', `${normalizedX * 8}px`);
      cover.style.setProperty('--cover-shift-y', `${normalizedY * 8}px`);
      frame = 0;
    };

    const handlePointerMove = (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(updateParallax);
    };

    const resetParallax = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      cover.style.setProperty('--cover-shift-x', '0px');
      cover.style.setProperty('--cover-shift-y', '0px');
    };

    cover.addEventListener('pointermove', handlePointerMove);
    cover.addEventListener('pointerleave', resetParallax);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      cover.removeEventListener('pointermove', handlePointerMove);
      cover.removeEventListener('pointerleave', resetParallax);
      cover.style.removeProperty('--cover-shift-x');
      cover.style.removeProperty('--cover-shift-y');
    };
  }, [lesson?.slug]);

  useEffect(() => {
    if (!lesson?.slug) return;

    if (restoredStorageKey !== storageKey) return;

    const payload = {
      quizAnswers,
      quizResults,
      quizSubmitted,
      listeningAnswers,
      listeningResults,
      listeningSubmitted,
      currentListeningSlide,
      writingText,
      writingSubmitted,
      netlifyVoiceSubmissionConfirmed: speakingSubmitted,
      voiceUrl,
      voiceDuration,
      isCompleted,
    };

    try {
      localStorage.setItem(storageKey, JSON.stringify(payload));
    } catch (error) {
      console.error('Could not save lesson progress on this device', error);
      if (voiceUrl) {
        setVoiceError('O armazenamento local do dispositivo está cheio. Remova dados antigos e tente novamente.');
      }
    }
  }, [
    quizAnswers,
    quizResults,
    quizSubmitted,
    listeningAnswers,
    listeningResults,
    listeningSubmitted,
    currentListeningSlide,
    writingText,
    writingSubmitted,
    speakingSubmitted,
    voiceUrl,
    voiceDuration,
    isCompleted,
    restoredStorageKey,
    lesson?.slug,
    storageKey,
  ]);

  useEffect(() => {
    if (!toast) return;

    const timeout = window.setTimeout(() => {
      setToast(null);
    }, 2400);

    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    let frame;
    const startValue = animatedProgress;
    const target = progressPercent;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAnimatedProgress(target);
      return undefined;
    }

    const duration = 450;
    const startTime = window.performance.now();

    const step = (time) => {
      const progress = Math.min(1, (time - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedProgress(Math.round(startValue + (target - startValue) * eased));

      if (progress < 1) {
        frame = window.requestAnimationFrame(step);
      }
    };

    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [progressPercent]);

  // Animar opciones correctas e incorrectas cuando se muestran los resultados
  useEffect(() => {
    if (!quizSubmitted || Object.keys(quizResults).length === 0) return;

    const quizContainers = lessonContainerRef.current?.querySelectorAll('[data-quiz-container]');
    const quizContainer = quizContainers?.[quizContainers.length - 1];
    if (!quizContainer) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeout = window.setTimeout(() => {
      quizQuestions.forEach((question, questionIndex) => {
        const optionButtons = quizContainer.querySelectorAll(
          `.question-block:nth-child(${questionIndex + 1}) .option-button`
        );
        
        optionButtons.forEach((button, optionIndex) => {
          const isCorrect = quizResults[questionIndex] === true;
          const isWrong = quizResults[questionIndex] === false;
          
          if (!reducedMotion && isCorrect && button.classList.contains('option-correct')) {
            const delay = optionIndex * 100;
            setTimeout(() => {
              createCheckmarkEffect(button);
              if (!isGuidedLesson) {
                createBurstEffect(
                  button.getBoundingClientRect().left + button.offsetWidth / 2,
                  button.getBoundingClientRect().top + button.offsetHeight / 2,
                  15
                );
              }
            }, delay);
          } else if (!reducedMotion && !isGuidedLesson && isWrong && button.classList.contains('option-wrong')) {
            setTimeout(() => {
              shakeElement(button);
            }, questionIndex * 150);
          }
        });
      });
    }, 250);

    return () => window.clearTimeout(timeout);
  }, [isGuidedLesson, quizSubmitted, quizResults, quizQuestions]);

  // A completed listening carousel grants one fixed reward per lesson, even after retries.
  useEffect(() => {
    const isListeningComplete = hasListeningActivity &&
                               listeningQuestions.every((_, idx) => idx in listeningAnswers);
    const hasAllResults = listeningQuestions.length > 0
      && listeningQuestions.every((_, idx) => idx in listeningResults);

    if (!isListeningComplete || !hasAllResults || listeningSubmitted) return;

    setListeningSubmitted(true);
    const correctCount = Object.values(listeningResults).filter(Boolean).length;
    const reward = gamificationService.completeListening(lesson.slug, correctCount, listeningQuestions.length);
    setGamStats(gamificationService.getStats());
    if (reward.awarded) {
      showToast('Escuta concluída', `Você ganhou +${reward.xpAdded} XP. Essa recompensa é única nesta aula.`, 'success');
      showXPPopup(reward.xpAdded, window.innerWidth / 2, window.innerHeight / 2);
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    playSound('success');
    if (!reduceMotion) triggerVibration([30, 15, 30]);

    const completionTimeout = window.setTimeout(() => {
      setShowListeningCompletion(false);
    }, 30000);

    return () => window.clearTimeout(completionTimeout);
  }, [hasListeningActivity, lesson?.slug, listeningAnswers, listeningQuestions, listeningResults, listeningSubmitted]);

  if (!lesson) {
    return (
      <div className="lesson-container">
        <div className="lesson-activity-card">
          <p className="text-secondary">Lição não encontrada.</p>
        </div>
      </div>
    );
  }

  const showToast = (title, description, tone = 'info') => {
    setToast({ title, description, tone });
  };

  const handleTranscriptPlayback = () => {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      showToast('Áudio indisponível', 'Este navegador não oferece leitura de texto em voz alta.', 'warning');
      return;
    }

    if (isReadingTranscript) {
      window.speechSynthesis.cancel();
      setIsReadingTranscript(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(lesson.listeningExercise.transcript);
    utterance.lang = 'es-ES';
    utterance.rate = 0.88;
    utterance.onend = () => setIsReadingTranscript(false);
    utterance.onerror = () => {
      setIsReadingTranscript(false);
      showToast('Não foi possível reproduzir', 'Tente novamente ou leia a transcrição.', 'warning');
    };
    setIsReadingTranscript(true);
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [lesson?.slug]);

  const handleQuizSelect = (questionIndex, option, optionIndex) => {
    setQuizAnswers((prev) => ({ ...prev, [questionIndex]: option }));
    // Reproducir sonido musical por opción seleccionada
    playSound(`select${optionIndex}`);
    triggerVibration([20]);
  };

  const handleQuizSubmit = () => {
    const missingAnswers = quizQuestions.some((_, index) => !quizAnswers[index]);

    if (missingAnswers) {
      showToast('Complete o quiz', 'Escolha uma resposta para cada pergunta antes de conferir.', 'warning');
      playSound('error');
      return;
    }

    const nextResults = {};
    quizQuestions.forEach((question, index) => {
      const selected = quizAnswers[index];
      nextResults[index] = selected === question.correctAnswer;
    });
    setQuizResults(nextResults);
    setQuizSubmitted(true);
    const score = Object.values(nextResults).filter(Boolean).length;
    let finalAssessmentResult = null;
    if (isFinalAssessmentLesson) {
      if (lesson.courseSlug === 'a1') {
        finalAssessmentResult = saveA1FinalAssessmentResult(score, quizQuestions.length);
      } else if (lesson.courseSlug === 'a2') {
        finalAssessmentResult = saveA2FinalAssessmentResult(score, quizQuestions.length);
      } else if (lesson.courseSlug === 'b1') {
        finalAssessmentResult = saveB1FinalAssessmentResult(score, quizQuestions.length);
      } else if (lesson.courseSlug === 'b2') {
        finalAssessmentResult = saveB2FinalAssessmentResult(score, quizQuestions.length);
      }
    }
    
    // Gamification
    const result = gamificationService.completeQuiz(lesson.slug, score, quizQuestions.length);
    const newStats = gamificationService.getStats();
    
    if (isGuidedLesson) {
      playSound(score > 0 ? 'success' : 'error');
    } else if (score === quizQuestions.length) {
      // PERFECTO - Efectos épicos celebratorios
      setTimeout(() => {
        triggerParabensEffect(window.innerWidth / 2, window.innerHeight / 2);
      }, 200);
      
      setTimeout(() => {
        showToast('¡PARABÉNS! 🎉', '¡Respondiste TODAS las preguntas correctamente! ¡Eres increíble! 🏆', 'success');
      }, 400);
    } else if (score > quizQuestions.length / 2) {
      // BIEN - Efectos positivos moderados
      setTimeout(() => {
        createBurstEffect(window.innerWidth / 2, window.innerHeight / 2, 20);
      }, 200);
      playSound('success');
      triggerVibration([30, 10, 30, 10, 30]);
      showToast('¡Bien hecho! 👍', `Acertaste ${score} de ${quizQuestions.length}. ¡Vamos a mejorar! 💪`, 'success');
    } else {
      // NECESITA MEJORAR - Efectos de motivación
      setTimeout(() => {
        triggerErrorEffect(document.querySelector('[data-quiz-container]'));
      }, 200);
      
      showToast('Sigue intentando 💭', `Acertaste ${score} de ${quizQuestions.length}. ¡Repasa y vuelve a intentarlo! 🔄`, 'warning');
    }
    
    setGamStats(newStats);
    showToast(
      isFinalAssessmentLesson
        ? finalAssessmentResult?.passed ? 'Prova final aprovada' : 'Prova final não aprovada'
        : result.awarded ? 'Quiz concluído' : 'Quiz já recompensado',
      isFinalAssessmentLesson
        ? `Você acertou ${score} de ${quizQuestions.length} questões. ${finalAssessmentResult?.passed
          ? 'Aula 48 concluída: nível aprovado.'
          : 'É necessário obter pelo menos 70%. Revise o conteúdo e tente novamente.'}`
        : result.awarded
          ? `Você acertou ${score} de ${quizQuestions.length} perguntas. +${XP_REWARDS.quiz} XP. Recompensa única nesta aula.`
          : `Você acertou ${score} de ${quizQuestions.length} perguntas. O XP deste quiz já foi recebido.`,
      isFinalAssessmentLesson && !finalAssessmentResult?.passed ? 'warning' : 'success'
    );
    if (result.awarded) showXPPopup(XP_REWARDS.quiz, window.innerWidth / 2, window.innerHeight / 2);
  };

  const handleQuizReset = () => {
    setQuizAnswers({});
    setQuizResults({});
    setQuizSubmitted(false);
    
    // Efecto de retroceso/rewind
    triggerRewindEffect();
    
    showToast('Quiz reiniciado', 'Você pode tentar novamente.', 'info');
  };

  const handleWritingSubmit = () => {
    if (!writingText.trim()) {
      showToast('Escreva algo', 'Adicione uma resposta curta para enviar a tarefa.', 'warning');
      playSound('error');
      return;
    }
    setWritingSubmitted(true);
    
    // Gamification
    const result = gamificationService.submitWriting(lesson.slug);
    const newStats = gamificationService.getStats();
    setGamStats(newStats);
    
    playSound('success');
    triggerVibration([30, 10, 30]);
    showToast(
      'Texto enviado',
      result.awarded
        ? `Sua resposta foi salva para revisão. +${XP_REWARDS.writing} XP. Recompensa única nesta aula.`
        : 'Sua resposta foi salva para revisão. O XP desta atividade já foi recebido.',
      'success'
    );
    if (result.awarded) showXPPopup(XP_REWARDS.writing, window.innerWidth / 2, window.innerHeight / 2);
  };

  const handleWritingReset = () => {
    setWritingText('');
    setWritingSubmitted(false);
    showToast('Texto reiniciado', 'Você pode reescrever sua resposta.', 'info');
  };

  // ========== LISTENING EXERCISE HANDLERS (CAROUSEL MODE) ==========
  const handleListeningSelect = (questionIndex, option, optionIndex) => {
    // Si ya respondió, permitir cambiar la respuesta (reintentar)
    const alreadyAnswered = questionIndex in listeningResults;
    
    const question = listeningQuestions[questionIndex];
    const isCorrect = option === question.correctAnswer;
    
    // Guardar respuesta
    setListeningAnswers((prev) => ({ ...prev, [questionIndex]: option }));
    
    // Reproducir sonido por opción
    playSound(`select${optionIndex}`);
    triggerVibration([20]);
    
    // Establecer resultado después de delay
    setTimeout(() => {
      setListeningResults((prev) => ({ ...prev, [questionIndex]: isCorrect }));
      
      if (isCorrect) {
          playSound('success');
          triggerVibration(isGuidedLesson ? [20] : [30, 10, 30, 10, 30]);
        
        // Efectos visuales
        if (!isGuidedLesson) {
          setTimeout(() => {
            const btn = document.querySelector(`[data-listening-q="${questionIndex}"] .option-correct`);
            if (btn) {
              createCheckmarkEffect(btn);
              createBurstEffect(
                btn.getBoundingClientRect().left + btn.offsetWidth / 2,
                btn.getBoundingClientRect().top + btn.offsetHeight / 2,
                15
              );
            }
          }, 100);
        }
        
        // Auto-advance después de 1500ms
        setTimeout(() => {
          if (currentListeningSlide < listeningQuestions.length - 1) {
            setCurrentListeningSlide(currentListeningSlide + 1);
          }
        }, 1500);
      } else {
        // RESPUESTA INCORRECTA - Efectos de error pero NO deshabilitar
        playSound('error');
        triggerVibration(isGuidedLesson ? [20] : [50, 50, 50]);
        
        // Efecto de vibración en el botón
        setTimeout(() => {
          const btn = document.querySelector(`[data-listening-q="${questionIndex}"] .option-wrong`);
          if (btn) {
            shakeElement(btn);
          }
        }, 100);
      }
    }, 100);
  };

  const handleListeningPrevSlide = () => {
    if (currentListeningSlide > 0) {
      setCurrentListeningSlide(currentListeningSlide - 1);
    }
  };

  const handleListeningNextSlide = () => {
    if (currentListeningSlide < listeningQuestions.length - 1) {
      setCurrentListeningSlide(currentListeningSlide + 1);
    }
  };

  const animateWaveform = () => {
    if (!analyserRef.current || !microphoneStreamRef.current) {
      return;
    }

    const analyser = analyserRef.current;
    const dataArray = new Uint8Array(analyser.fftSize);

    const tick = () => {
      analyser.getByteFrequencyData(dataArray);
      const nextBars = Array.from({ length: 28 }, (_, index) => {
        const start = Math.floor((index / 28) * dataArray.length);
        const end = Math.floor(((index + 1) / 28) * dataArray.length);
        const slice = dataArray.slice(start, end);
        const avg = slice.reduce((sum, value) => sum + value, 0) / Math.max(slice.length, 1);
        return Math.max(12, Math.min(88, avg / 2.5));
      });
      setWaveformBars(nextBars);
      animationFrameRef.current = window.requestAnimationFrame(tick);
    };

    animationFrameRef.current = window.requestAnimationFrame(tick);
  };

  const startRecording = async () => {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!navigator.mediaDevices?.getUserMedia || !AudioContextConstructor) {
      setVoiceError('Gravação de voz não está disponível neste navegador.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      microphoneStreamRef.current = stream;

      const audioContext = new AudioContextConstructor();
      audioContextRef.current = audioContext;
      await audioContext.resume();
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.85;
      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);
      const processor = audioContext.createScriptProcessor(4096, 1, 1);
      const silentGain = audioContext.createGain();
      silentGain.gain.value = 0;
      source.connect(processor);
      analyser.connect(silentGain);
      processor.connect(silentGain);
      silentGain.connect(audioContext.destination);
      analyserRef.current = analyser;
      audioSourceRef.current = source;
      audioProcessorRef.current = processor;
      silentGainRef.current = silentGain;
      pcmChunksRef.current = [];
      recordingSampleRateRef.current = audioContext.sampleRate;
      setVoiceDuration(0);
      setWaveformBars(Array.from({ length: 28 }, () => 18));
      setVoiceError('');
      setVoiceCountdown(3);
      animateWaveform();

      const beginCapture = () => {
        countdownTimerRef.current = null;
        if (!audioContextRef.current || !audioProcessorRef.current) return;

        setVoiceCountdown(null);
        audioProcessorRef.current.onaudioprocess = (event) => {
          pcmChunksRef.current.push(new Float32Array(event.inputBuffer.getChannelData(0)));
        };
        recordingStartRef.current = Date.now();
        setVoiceDuration(0);
        setIsRecording(true);
        showToast('Gravação iniciada', 'Fale com calma e clique em parar quando terminar.', 'info');
        recordingTimerRef.current = window.setInterval(() => {
          const elapsedSeconds = Math.max(0, Math.round((Date.now() - recordingStartRef.current) / 1000));
          setVoiceDuration(elapsedSeconds);
        }, 250);
      };

      const advanceCountdown = (remaining) => {
        countdownTimerRef.current = window.setTimeout(() => {
          if (remaining > 1) {
            const nextCount = remaining - 1;
            setVoiceCountdown(nextCount);
            advanceCountdown(nextCount);
            return;
          }

          setVoiceCountdown('REC');
          countdownTimerRef.current = window.setTimeout(beginCapture, 700);
        }, 1000);
      };
      advanceCountdown(3);
    } catch (error) {
      if (countdownTimerRef.current) {
        window.clearTimeout(countdownTimerRef.current);
        countdownTimerRef.current = null;
      }
      setVoiceCountdown(null);
      microphoneStreamRef.current?.getTracks().forEach((track) => track.stop());
      microphoneStreamRef.current = null;
      if (audioContextRef.current) {
        await audioContextRef.current.close();
        audioContextRef.current = null;
      }
      analyserRef.current = null;
      audioSourceRef.current = null;
      audioProcessorRef.current = null;
      silentGainRef.current = null;
      setVoiceError('Não foi possível acessar o microfone.');
      showToast('Microfone indisponível', 'Permita o acesso ao microfone e tente novamente.', 'warning');
    }
  };

  const stopRecording = () => {
    if (audioContextRef.current && isRecording) {
      const durationSeconds = Math.max(1, Math.round((Date.now() - recordingStartRef.current) / 1000));
      const wavBlob = createWavBlob(pcmChunksRef.current, recordingSampleRateRef.current);
      pcmChunksRef.current = [];
      setIsRecording(false);
      if (recordingTimerRef.current) {
        window.clearInterval(recordingTimerRef.current);
        recordingTimerRef.current = null;
      }
      if (animationFrameRef.current) {
        window.cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }

      if (audioProcessorRef.current) {
        audioProcessorRef.current.onaudioprocess = null;
        audioProcessorRef.current.disconnect();
        audioProcessorRef.current = null;
      }
      audioSourceRef.current?.disconnect();
      audioSourceRef.current = null;
      silentGainRef.current?.disconnect();
      silentGainRef.current = null;
      microphoneStreamRef.current?.getTracks().forEach((track) => track.stop());
      microphoneStreamRef.current = null;
      audioContextRef.current.close();
      audioContextRef.current = null;
      analyserRef.current = null;

      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result !== 'string') {
          setVoiceError('Não foi possível salvar a gravação neste dispositivo.');
          return;
        }
        setVoiceUrl(reader.result);
        setVoiceDuration(durationSeconds);
        setVoiceError('');
      };
      reader.onerror = () => {
        setVoiceError('Não foi possível salvar a gravação neste dispositivo.');
        showToast('Falha ao salvar', 'Tente gravar novamente.', 'warning');
      };
      reader.readAsDataURL(wavBlob);

      playSound('success');
      triggerVibration([30, 10, 30]);
      showToast(
        'Gravação pronta',
        'Escute sua resposta, grave novamente se quiser ou envie quando estiver seguro.',
        'info'
      );
    }
  };

  const cancelRecordingCountdown = () => {
    if (countdownTimerRef.current) {
      window.clearTimeout(countdownTimerRef.current);
      countdownTimerRef.current = null;
    }
    if (animationFrameRef.current) {
      window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (audioProcessorRef.current) {
      audioProcessorRef.current.onaudioprocess = null;
      audioProcessorRef.current.disconnect();
      audioProcessorRef.current = null;
    }
    audioSourceRef.current?.disconnect();
    audioSourceRef.current = null;
    silentGainRef.current?.disconnect();
    silentGainRef.current = null;
    microphoneStreamRef.current?.getTracks().forEach((track) => track.stop());
    microphoneStreamRef.current = null;
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    analyserRef.current = null;
    setVoiceCountdown(null);
    setWaveformBars(Array.from({ length: 28 }, () => 18));
    showToast('Gravação cancelada', 'Você pode começar quando estiver pronto.', 'info');
  };

  const handleVoiceSubmit = async () => {
    if (!voiceUrl || !voicePlaybackUrl) {
      showToast('Áudio indisponível', 'Aguarde a gravação ficar pronta para reprodução antes de enviar.', 'warning');
      return;
    }
    if (voiceSubmissionInFlightRef.current) return;

    voiceSubmissionInFlightRef.current = true;
    setIsSubmittingVoice(true);
    setVoiceError('');

    try {
      if (import.meta.env.DEV || ['localhost', '127.0.0.1'].includes(window.location.hostname)) {
        throw new Error('As entregas de áudio só podem ser recebidas em um deploy com Netlify Forms habilitado.');
      }

      const recordingResponse = await fetch(voiceUrl);
      if (!recordingResponse.ok) {
        throw new Error(`Could not read local voice recording: ${recordingResponse.status}`);
      }
      const recordingBlob = await recordingResponse.blob();

      if (!recordingBlob.size) {
        throw new Error('The local voice recording is empty.');
      }
      if (recordingBlob.size > MAX_NETLIFY_RECORDING_BYTES) {
        throw new Error('A gravação ultrapassa o limite de envio de 7 MB do Netlify Forms.');
      }

      const formData = new FormData();
      formData.append('form-name', 'speaking-submissions');
      formData.append('studentName', user?.name || 'Aluno');
      formData.append('studentEmail', user?.email || '');
      formData.append('lessonSlug', lesson.slug);
      formData.append('lessonTitle', lesson.title || lesson.slug);
      formData.append('recordingDurationSeconds', String(voiceDuration));
      formData.append('_subject', `Entrega oral: ${lesson.title || lesson.slug}`);
      formData.append('recording', recordingBlob, `${lesson.slug}-resposta.wav`);
      formData.append('bot-field', '');

      const response = await fetch('/', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Netlify Forms rejected the audio submission: ${response.status}`);
      }

      setSpeakingSubmitted(true);

      const reward = gamificationService.recordVoice(lesson.slug);
      setGamStats(gamificationService.getStats());

      playSound('success');
      triggerVibration([30, 10, 30]);
      showToast(
        'Entrega enviada',
        reward.awarded
          ? `Sua gravação foi enviada ao Netlify para avaliação. +${XP_REWARDS.speaking} XP.`
          : 'Sua gravação foi enviada ao Netlify para avaliação. O XP desta atividade já foi recebido.',
        'success'
      );
      if (reward.awarded) showXPPopup(XP_REWARDS.speaking, window.innerWidth / 2, window.innerHeight / 2);
    } catch (error) {
      console.error('Could not submit speaking recording to Netlify Forms', error);
      const errorMessage = error instanceof Error
        ? error.message
        : 'Não foi possível enviar a gravação. Ela continua salva neste dispositivo.';
      setVoiceError(errorMessage);
      showToast(
        'Envio não concluído',
        `${errorMessage} A gravação continua salva neste dispositivo.`,
        'warning'
      );
    } finally {
      voiceSubmissionInFlightRef.current = false;
      setIsSubmittingVoice(false);
    }
  };

  const handleVoiceReset = () => {
    try {
      const savedState = JSON.parse(localStorage.getItem(storageKey) || '{}');
      localStorage.setItem(storageKey, JSON.stringify({
        ...savedState,
        voiceUrl: '',
        voiceDuration: 0,
        speakingSubmitted: false,
      }));
    } catch (error) {
      console.error('Could not remove the previous voice recording from this device', error);
      setVoiceError('Não foi possível remover a gravação anterior do armazenamento local. Tente novamente.');
      showToast('Gravação não removida', 'A gravação atual continua salva neste dispositivo.', 'warning');
      return;
    }

    setVoiceUrl('');
    setVoiceDuration(0);
    setVoiceError('');
    setSpeakingSubmitted(false);
    setWaveformBars(Array.from({ length: 28 }, () => 18));
    showToast('Gravação descartada', 'A gravação anterior foi apagada. Iniciando uma nova gravação.', 'info');
    startRecording();
  };

  const handleCompleteToggle = () => {
    if (isCompleted) return;
    if (isGuidedLesson && !isLessonComplete) {
      showToast('Complete as atividades', `Conclua as ${requiredActivities} atividades para receber o bônus de +${XP_REWARDS.lesson} XP.`, 'warning');
      return;
    }

    const duration = Date.now() - sessionStartTime;
    const quizScore = Object.values(quizResults).filter(Boolean).length;
    const quizTotal = quizQuestions.length;

    const reward = gamificationService.completeLessonSession(lesson.slug, duration, quizScore, quizTotal);
    setGamStats(gamificationService.getStats());
    setIsCompleted(true);

    triggerConfetti('normal');
    playSound('success');
    triggerVibration([50, 30, 50]);

    onComplete?.(lesson.id);
    showToast(
      'Aula concluída',
      isFinalAssessmentLesson
        ? `Prova final aprovada: aula 48 de 48 concluída. ${reward.awarded ? `+${XP_REWARDS.lesson} XP de conclusão.` : ''}`
        : isA1Lesson
        ? `Parabéns! Você concluiu as atividades. ${reward.awarded ? `+${XP_REWARDS.lesson} XP de bônus por completar a aula.` : 'O bônus desta aula já foi recebido.'} Aprove a prova final da aula 48 para concluir o nível.`
        : 'Parabéns! Aula concluída. Continue avançando 🚀',
      'success'
    );
    if (reward.awarded) showXPPopup(XP_REWARDS.lesson, window.innerWidth / 2, window.innerHeight / 2);
  };

  return (
    <div
      className={`lesson-container ${isFinalAssessmentLesson ? 'final-assessment-mode' : ''}`}
      ref={lessonContainerRef}
    >
      {/* --- Gamification Header --- */}
      <div className="gamification-header">
        <div className="stat-card">
          <span className="stat-icon">✨</span>
          <span className="stat-value">{gamStats.totalXP || 0}</span>
          <span className="stat-label">{isGuidedLesson ? 'Experiência ganha' : 'XP Total'}</span>
        </div>

        <div className="stat-card">
          <span className="stat-icon">📚</span>
          <span className="stat-value">{courseCompletedCount}/{courseTotalCount}</span>
          <span className="stat-label">{isGuidedLesson ? 'Aulas concluídas' : 'Clases Completadas'}</span>
        </div>

        <div className="level-badge-container">
          <div
            className="level-badge"
            style={{ '--progress': isGuidedLesson ? courseProgressPercentage : ((courseCompletedCount / courseTotalCount) * 100) }}
          >
            <div className="level-number">
              {isGuidedLesson ? courseProgressPercentage : Math.round((courseCompletedCount / courseTotalCount) * 100)}%
            </div>
          </div>
          <div className="progress-label">{isGuidedLesson ? 'Progresso' : 'Progreso'}</div>
        </div>
      </div>

      {/* --- Navegación entre lições --- */}
      <div className="lesson-navigation flex flex-wrap items-center justify-between gap-3 py-4 border-b border-slate-200/50 dark:border-slate-800/50 mb-6">
        <div className="lesson-navigation-links flex items-center gap-2">
          <button
            type="button"
            onClick={onPrev}
            className="btn-horizonte btn-secondary btn-sm"
            disabled={!onPrev}
          >
            <ChevronLeft size={16} className="btn-icon" />
            Anterior
          </button>
          <button
            type="button"
            onClick={onNext}
            className="btn-horizonte btn-secondary btn-sm"
            disabled={!onNext}
          >
            {isGuidedLesson ? 'Próxima' : 'Siguiente'}
            <ChevronRight size={16} className="btn-icon btn-icon-right" />
          </button>
        </div>

        <div className="lesson-navigation-actions flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full">
            <CheckCircle2 size={16} className="text-emerald-500" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {completedActivities}/{requiredActivities}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCompleteToggle}
            disabled={isCompleted || (isGuidedLesson && !isLessonComplete)}
            className={`btn-horizonte ${isCompleted ? 'btn-secondary' : 'btn-primary'} btn-sm ${isGuidedLesson ? 'a1-completion-btn' : ''}`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 size={16} className="btn-icon" />
                Completado
              </>
            ) : (
              <>
                <Circle size={16} className="btn-icon" />
                {isA1Lesson
                  ? `Concluir aula · +${XP_REWARDS.lesson} XP`
                  : isA2Lesson
                    ? 'Concluir aula'
                    : 'Marcar como Completado'}
              </>
            )}
          </button>

          <button
            type="button"
            className="btn-horizonte btn-accent btn-sm relative"
            onClick={() => showToast('Asistente AI', 'Pronto para ayudar con tus dudas.', 'info')}
          >
            <Bot size={16} className="btn-icon" />
            Asistente
            <span className="btn-badge">3</span>
          </button>
        </div>
      </div>

      {/* --- Hero de la Lección con XP Progress --- */}
      <section className={`lesson-activity-card ${isGuidedLesson ? 'a1-lesson-cover' : ''} ${isFinalAssessmentLesson ? 'final-assessment-hero' : ''} ${hasEntered ? 'is-visible' : ''}`}>
        {isGuidedLesson && (
          <>
            <div className="a1-cover-brand">
              <img src="/images/logo-horizonte.png" alt="Horizonte Espanhol" />
              <span>Horizonte Espanhol <small>APRENDER · VIVER · COMUNICAR</small></span>
            </div>
            <div className="a1-cover-art" aria-hidden="true">
              <svg viewBox="0 0 240 240" focusable="false">
                <circle cx="120" cy="120" r="92" />
                <circle cx="120" cy="120" r="68" />
                <circle cx="120" cy="120" r="44" />
                <path d="M120 120c0-30 44-30 44 0s-44 30-44 0 68-68 68 0-92 92-92 0 116-116 116 0" />
              </svg>
              <div className="a1-cover-tokens">
                {(lesson.visualTokens || []).map((token) => <span key={token}>{token}</span>)}
              </div>
            </div>
          </>
        )}
        <div className="lesson-header">
          {isGuidedLesson ? (
            <span className="a1-unit-label">UNIDAD {lesson.unitNumber} · {lesson.unitTitle}</span>
          ) : (
            <span className="badge badge-blue">{lesson.level || 'Aula'}</span>
          )}
          <div className="lesson-progress-pill">
            {isGuidedLesson ? `Progresso ${lesson.courseSlug.toUpperCase()}: ${courseProgressPercentage}%` : `Progresso: ${animatedProgress}%`}
          </div>
        </div>

        {isFinalAssessmentLesson && (
          <div className="final-assessment-hero__signal">
            <span>GRAN FINAL · NÍVEL {lesson.level}</span>
            <strong>48 <i>/ 48</i></strong>
          </div>
        )}

        <h1 className={`heading-lg ${isGuidedLesson ? 'a1-cover-title' : ''}`}>{lesson.title}</h1>
        <p className="lesson-summary">
          {isFinalAssessmentLesson
            ? `Chegaste ao final da tua jornada. Responde às ${quizQuestions.length} questões e celebra tudo o que aprendeste.`
            : lesson.fullSummary}
        </p>

        {/* XP Progress Bar */}
        <div style={{ marginTop: '20px' }}>
          <div className={isGuidedLesson ? 'a1-xp-label' : ''} style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '8px' }}>
            {isGuidedLesson ? 'Experiência' : 'Experiencia'}: {gamStats.totalXP || 0} XP
          </div>
          <div className="xp-progress-bar">
            <div
              className="xp-progress-fill"
              style={{ width: (gamStats.progressPercent || 0) + '%' }}
            />
          </div>
        </div>

        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${isGuidedLesson ? courseProgressPercentage : animatedProgress}%` }}
          />
        </div>

        <div className="steps-container">
          {(isFinalAssessmentLesson
            ? ['quiz']
            : isGuidedLesson
              ? ['listening', 'quiz', 'writing', 'voice']
              : ['quiz', 'writing', 'voice']).map((step) => {
            const isDone = completedSteps.includes(step);
            const label = step === 'listening'
              ? 'Escuta'
              : step === 'quiz'
              ? isFinalAssessmentLesson ? 'Prova final' : 'Quiz'
                : step === 'writing'
                  ? 'Escrita'
                  : 'Fala';
            return (
              <div
                key={step}
                className={`step-badge ${isDone ? 'completed' : ''}`}
              >
                <span className="mr-2">{isDone ? '✓' : '•'}</span>
                {label}
              </div>
            );
          })}
        </div>

        {isLessonComplete ? (
          <div className="completion-message">
            {isA1Lesson
              ? `🎉 Ótimo trabalho! Você concluiu as 4 atividades. Bônus de conclusão: +${XP_REWARDS.lesson} XP.`
              : isA2Lesson
                ? '🎉 Ótimo trabalho! Você concluiu as 4 atividades desta aula.'
                : '🎉 Ótimo trabalho! Você concluiu os principais passos desta lição.'}
          </div>
        ) : null}

        <div className="grid-3-cols">
          <div className={`info-card ${isGuidedLesson ? 'a1-hero-info-card' : ''}`}>
            <p className="info-card-title">Objetivos</p>
            <ul className="info-card-list">
              {objectives.map((item) => (
                <li key={item} className="info-card-item">
                  <Sparkles className="info-card-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`info-card ${isGuidedLesson ? 'a1-hero-info-card' : ''}`}>
            <p className="info-card-title">Vocabulário</p>
            <div className="vocab-tags">
              {vocabulary.map((word) => (
                <span key={word} className="vocab-tag">
                  {word}
                </span>
              ))}
            </div>
          </div>
          <div className={`info-card ${isGuidedLesson ? 'a1-hero-info-card' : ''}`}>
            <p className="info-card-title">Foco gramatical</p>
            <p className="text-muted">{grammarFocus}</p>
          </div>
        </div>
      </section>

      {isA1Lesson && (
        <>
          <article className={`lesson-section-card a1-learning-card ${hasEntered ? 'is-visible' : ''}`}>
            <div className="a1-section-kicker">RECOMPENSAS · XP</div>
            <div className="article-header">
              <Sparkles className="article-header-icon" />
              <h2 className="article-header-title">Recompensas transparentes</h2>
            </div>
            <p lang="pt-BR">Cada atividade concluída rende XP uma única vez nesta aula. Tentar novamente ajuda a aprender, mas não repete a recompensa.</p>
            <ul className="a1-reward-list" lang="pt-BR">
              <li><span>Prática de escuta</span><strong>+{XP_REWARDS.listening} XP</strong></li>
              <li><span>Quiz</span><strong>+{XP_REWARDS.quiz} XP</strong></li>
              <li><span>Escrita guiada</span><strong>+{XP_REWARDS.writing} XP</strong></li>
              <li><span>Prática de fala</span><strong>+{XP_REWARDS.speaking} XP</strong></li>
              <li><span>Conclusão das 4 atividades</span><strong>+{XP_REWARDS.lesson} XP</strong></li>
            </ul>
            <p lang="pt-BR">Conquistas e sequências de estudo podem conceder XP extra; elas são bônus separados das recompensas por atividade.</p>
          </article>
        </>
      )}

      {isGuidedLesson && (
        <>
          <article className={`lesson-section-card a1-learning-card ${hasEntered ? 'is-visible' : ''}`}>
            <div className="a1-section-kicker">LEIA · ESCUTE · FALE</div>
            <div className="article-header">
              <MessageSquare className="article-header-icon" />
              <h2 className="article-header-title">Diálogo em espanhol</h2>
            </div>
            <div className="a1-dialogue">
              {lesson.dialogue.map(([speaker, text], index) => (
                <div className={`a1-dialogue-turn ${index % 2 === 0 ? 'a1-dialogue-turn--blue' : 'a1-dialogue-turn--gold'}`} key={`${speaker}-${index}`}>
                  <span>{speaker}</span>
                  <p lang="es">{text}</p>
                </div>
              ))}
            </div>
            <p className="a1-example-line" lang="es">{lesson.exampleEs}</p>
          </article>

          <article className={`lesson-section-card a1-learning-card ${hasEntered ? 'is-visible' : ''}`}>
            <div className="a1-section-kicker">GRAMÁTICA EM CONTEXTO</div>
            <div className="article-header">
              <BookOpenText className="article-header-icon" />
              <h2 className="article-header-title">Observe as diferenças</h2>
            </div>
            <p className="a1-explanation" lang="pt-BR">{lesson.explanationPt}</p>
            <div className="a1-contrast">
              <strong>PORTUGUÊS × ESPANHOL</strong>
              <p lang="pt-BR">{lesson.contrastPt}</p>
            </div>
            <div className="a1-vocabulary-wrap">
              <h3>Vocabulário da lição</h3>
              <div className="a1-table-scroll" role="region" aria-label="Vocabulário em espanhol e português" tabIndex="0">
                <table className="a1-vocabulary-table">
                  <thead>
                    <tr><th scope="col">ESPAÑOL</th><th scope="col">PORTUGUÊS</th></tr>
                  </thead>
                  <tbody>
                    {(lesson.vocabularyPairs || []).map(([spanish, portuguese]) => (
                      <tr key={spanish}><td lang="es">{spanish}</td><td lang="pt-BR">{portuguese}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </article>

          <article className={`lesson-section-card a1-culture-feature ${hasEntered ? 'is-visible' : ''}`}>
            <span className="a1-culture-mark" aria-hidden="true">H</span>
            <div className="a1-section-kicker">CULTURA EM FOCO · UNIDAD {lesson.unitNumber}</div>
            <h2>Uma língua, muitas vozes</h2>
            <p lang="pt-BR">{lesson.culturePt}</p>
          </article>
        </>
      )}

      {/* --- Vídeo --- */}
      {!isGuidedLesson && <section className={`lesson-section-card ${hasEntered ? 'is-visible' : ''}`}>
        <div className="article-header">
          <PlayCircle className="article-header-icon" />
          <h2 className="article-header-title">Vídeo da aula</h2>
        </div>
        <div className="video-container">
          <iframe
            width="100%"
            height={420}
            src={lesson.videoUrl}
            title={lesson.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>}

      {/* --- Slides e Pontos-Chave --- */}
      {!isGuidedLesson && <article className={`lesson-section-card ${hasEntered ? 'is-visible' : ''}`}>
        <div className="article-header">
          <BookOpenText className="article-header-icon" />
          <h2 className="article-header-title">Slides e pontos-chave</h2>
        </div>
        <div className="slides-container">
          {slides.length > 0 ? (
            slides.map((slide, index) => (
              <div key={`${slide.title}-${index}`} className="slide-item">
                <h3 className="slide-title">{slide.title}</h3>
                <p className="slide-content">{slide.content}</p>
              </div>
            ))
          ) : (
            <p className="text-muted">Os slides da aula serão adicionados em breve.</p>
          )}
        </div>
      </article>}

      {/* --- Materiais de Apoio --- */}
      {!isGuidedLesson && <article className={`lesson-section-card ${hasEntered ? 'is-visible' : ''}`}>
        <div className="article-header">
          <Download className="article-header-icon" />
          <h2 className="article-header-title">Materiais de apoio</h2>
        </div>
        <div className="resources-container">
          {resources.length > 0 ? (
            resources.map((resource, index) => (
              <a
                key={`${resource.name}-${index}`}
                href={resource.url}
                target="_blank"
                rel="noreferrer"
                className="resource-link"
              >
                <Download className="resource-link-icon" />
                {resource.name}
              </a>
            ))
          ) : (
            <p className="text-muted">Nenhum material complementar disponível ainda.</p>
          )}
        </div>
      </article>}

      {/* --- Exercício de Escuta GAMING --- */}
      {!isFinalAssessmentLesson && (
      <article className={`lesson-section-card ${isGuidedLesson ? 'a1-practice-card' : ''} ${hasEntered ? 'is-visible' : ''}`}>
        <div className="article-header">
          <Headphones className="article-header-icon" />
          <h2 className="article-header-title">{isGuidedLesson ? 'Prática de escuta' : '🎧 Juego de Escucha'}</h2>
        </div>

        {hasAudio ? (
          <div className="audio-game-container">
            <div className="audio-player-wrapper">
              <div className="audio-label">🔊 Escucha el audio:</div>
              <audio controls className="audio-player" style={{ width: '100%' }}>
                <source src={lesson.listeningExercise.audioUrl} />
                Seu navegador não suporta reprodução de áudio.
              </audio>
            </div>
          </div>
        ) : isGuidedLesson ? (
          <div className="a1-listening-script">
            <p>Escute o diálogo em espanhol e responda às perguntas. A voz sintetizada depende dos recursos do seu navegador.</p>
            <div className="a1-listening-actions">
              <button type="button" className="btn-horizonte btn-primary" onClick={handleTranscriptPlayback}>
                <Volume2 size={16} className="btn-icon" />
                {isReadingTranscript ? 'Parar leitura' : 'Ouvir diálogo'}
              </button>
              <button type="button" className="btn-horizonte btn-secondary" onClick={() => setTranscriptVisible((visible) => !visible)}>
                {transcriptVisible ? <EyeOff size={16} className="btn-icon" /> : <Eye size={16} className="btn-icon" />}
                {transcriptVisible ? 'Ocultar transcrição' : 'Mostrar transcrição'}
              </button>
            </div>
            {transcriptVisible && (
              <blockquote lang="es" className="a1-transcript">{lesson.listeningExercise.transcript}</blockquote>
            )}
          </div>
        ) : (
          <p className="listening-message">
            Este módulo não precisa de áudio separado — a prática está integrada ao vídeo e às atividades.
          </p>
        )}

        {listeningQuestions.length > 0 && (hasAudio || isGuidedLesson) ? (
          <div className={`listening-carousel-container quiz-container ${listeningSubmitted ? 'is-complete' : ''}`} data-quiz-container>
            {/* Current Slide */}
            {(() => {
              const question = listeningQuestions[currentListeningSlide];
              const isAnswered = currentListeningSlide in listeningAnswers;
              const isCorrect = listeningResults[currentListeningSlide] === true;
              
              return (
                <div className="carousel-slide-wrapper question-block" data-listening-q={currentListeningSlide}>
                  {/* Slide Number */}
                  <div className="carousel-slide-number" style={{ textAlign: 'center', marginBottom: '1rem', color: '#6b7280', fontSize: '0.875rem', fontWeight: '500' }}>
                    {isGuidedLesson ? 'Pergunta' : 'Pregunta'} {currentListeningSlide + 1} de {listeningQuestions.length}
                  </div>
                  
                  {/* Question */}
                  <p className="question-text" style={{ fontSize: '1.125rem' }}>
                    {question.question}
                  </p>
                  
                  {/* Options */}
                  <div className="options-list">
                    {question.options.map((option, optionIndex) => {
                      const isSelected = listeningAnswers[currentListeningSlide] === option;
                      const qIsCorrect = listeningResults[currentListeningSlide] === true && option === question.correctAnswer;
                      const qIsWrong = listeningResults[currentListeningSlide] === false && isSelected && option !== question.correctAnswer;

                      let statusClass = '';
                      if (qIsCorrect) statusClass = 'option-correct';
                      else if (qIsWrong) statusClass = 'option-wrong';
                      else if (isSelected) statusClass = 'option-selected';

                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleListeningSelect(currentListeningSlide, option, optionIndex)}
                          onMouseEnter={() => !isAnswered && playSound('hover')}
                          className={`option-button option-${optionIndex} ${statusClass}`}
                          disabled={isAnswered && isCorrect}
                          aria-pressed={isSelected}
                        >
                          <span className="option-text">
                            {qIsCorrect && <CheckCircle2 size={16} className="option-icon" />}
                            {qIsWrong && <XCircle size={16} className="option-icon" />}
                            {option}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback Message */}
                  {isAnswered && (
                    <div className="carousel-feedback" style={{ marginTop: '1rem', padding: '0.75rem', borderRadius: '0.5rem', backgroundColor: isCorrect ? '#ecfdf5' : '#fef2f2', color: isCorrect ? '#065f46' : '#7f1d1d', fontSize: '0.875rem', fontWeight: '500', textAlign: 'center' }}>
                      {isCorrect ? question.correct : question.incorrect}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Navigation Buttons */}
            <div className="carousel-navigation" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', gap: '1rem' }}>
              <button
                onClick={() => { playSound('select0'); handleListeningPrevSlide(); }}
                disabled={currentListeningSlide === 0}
                className="btn-horizonte btn-secondary"
                style={{ minWidth: 'auto', padding: '0.5rem 1rem' }}
              >
                ← Anterior
              </button>

              {/* Progress Bar */}
              <div style={{ flex: 1, height: '8px', backgroundColor: '#e5e7eb', borderRadius: '999px', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    backgroundColor: '#10b981',
                    width: `${((currentListeningSlide + 1) / listeningQuestions.length) * 100}%`,
                    transition: 'width 0.3s ease'
                  }}
                />
              </div>

              <button
                onClick={() => { playSound('select1'); handleListeningNextSlide(); }}
                disabled={currentListeningSlide === listeningQuestions.length - 1}
                className="btn-horizonte btn-secondary"
                style={{ minWidth: 'auto', padding: '0.5rem 1rem' }}
              >
                Siguiente →
              </button>
            </div>

            {/* Completion Message */}
            {listeningQuestions.every((_, idx) => idx in listeningAnswers) && showListeningCompletion && (
              isA1Lesson ? (
                <div className="a1-listening-completion" role="status" aria-live="polite">
                  <CheckCircle2 size={22} aria-hidden="true" />
                  <div>
                    <strong>Prática de escuta concluída</strong>
                    <span>
                      {Object.values(listeningResults).filter(Boolean).length} de {listeningQuestions.length} respostas corretas
                      {' · '}+{XP_REWARDS.listening} XP contabilizados uma única vez nesta aula
                    </span>
                  </div>
                </div>
              ) : (
                <div className="completion-message mt-4">
                  <strong>¡Completaste el carrusel de escucha!</strong>
                  <span>
                    {Object.values(listeningResults).filter(Boolean).length} de {listeningQuestions.length} respuestas correctas
                  </span>
                </div>
              )
            )}
          </div>
        ) : (
          <p className="text-muted">Nenhuma pergunta de escucha nesta lição.</p>
        )}
      </article>
      )}

      {/* --- Quiz Interativo --- */}
      <article className={`lesson-section-card ${isGuidedLesson ? 'a1-practice-card' : ''} ${isFinalAssessmentLesson ? 'final-assessment-card' : ''} ${hasEntered ? 'is-visible' : ''}`}>
        {isFinalAssessmentLesson && (
          <div className="final-assessment-card__masthead">
            <div className="final-assessment-card__seal" aria-hidden="true">
              <GraduationCap size={24} />
            </div>
            <div>
              <span className="final-assessment-card__eyebrow">HORIZONTE · AVALIAÇÃO FINAL</span>
              <h2>Prova final {lesson.level}</h2>
              <p>15 questões <span aria-hidden="true">·</span> aprovação com 70% ou mais</p>
            </div>
            <span className="final-assessment-card__index">48<span>/48</span></span>
          </div>
        )}
        <div className="article-header">
          <ClipboardCheck className="article-header-icon" />
          <h2 className="article-header-title">{isFinalAssessmentLesson ? 'Caderno de questões' : isGuidedLesson ? 'Prática de gramática' : 'Quiz interativo'}</h2>
        </div>

        {quizQuestions.length > 0 ? (
          <div className={`quiz-container ${quizSubmitted ? 'is-complete' : ''}`} data-quiz-container>
            {quizQuestions.map((question, index) => (
              <div key={`${question.question}-${index}`} className="question-block">
                <p className="question-text">{question.question}</p>
                <div className="options-list">
                  {question.options.map((option, optionIndex) => {
                    const isSelected = quizAnswers[index] === option;
                    const isCorrect = quizResults[index] === true && option === question.correctAnswer;
                    const isWrong = quizResults[index] === false && isSelected && option !== question.correctAnswer;

                    let statusClass = '';
                    if (isCorrect) statusClass = 'option-correct';
                    else if (isWrong) statusClass = 'option-wrong';
                    else if (isSelected) statusClass = 'option-selected';

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleQuizSelect(index, option, optionIndex)}
                        onMouseEnter={() => !quizSubmitted && playSound('hover')}
                        className={`option-button option-${optionIndex} ${statusClass}`}
                        disabled={quizSubmitted}
                        aria-pressed={isSelected}
                      >
                        <span className="option-text">
                          {isCorrect && <CheckCircle2 size={16} className="option-icon" />}
                          {isWrong && <XCircle size={16} className="option-icon" />}
                          {option}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="flex flex-wrap gap-3 mt-4">
              <button
                type="button"
                onClick={() => {
                  playSound('submit');
                  triggerVibration([30, 10, 30]);
                  handleQuizSubmit();
                }}
                className="btn-horizonte btn-primary"
                disabled={quizSubmitted}
              >
                <CheckCircle2 size={16} className="btn-icon" />
                {isFinalAssessmentLesson ? 'Finalizar prova' : isGuidedLesson ? 'Conferir respostas' : 'Verificar respuestas'}
              </button>
              {quizSubmitted && (
                <button
                  type="button"
                  onClick={handleQuizReset}
                  className="btn-horizonte btn-secondary"
                >
                  <ArrowRight size={16} className="btn-icon" />
                  {isGuidedLesson ? 'Tentar novamente' : 'Reintentar'}
                </button>
              )}
            </div>

            {quizSubmitted ? (
              isFinalAssessmentLesson ? (
                <div className={`final-assessment-result ${finalAssessmentPassed ? 'is-passed' : 'needs-retry'}`} role="status">
                  <span className="final-assessment-result__mark" aria-hidden="true">
                    {finalAssessmentPassed ? '✓' : '↻'}
                  </span>
                  <div>
                    <strong>{finalAssessmentPassed ? 'Nível concluído. Parabéns!' : 'Ainda não foi desta vez.'}</strong>
                    <p>
                      Resultado: {quizScore}/{quizQuestions.length} · {Math.round((quizScore / quizQuestions.length) * 100)}%
                      {finalAssessmentPassed
                        ? ' · A prova final foi aprovada.'
                        : ' · Precisas de pelo menos 70%. Revê o conteúdo e tenta novamente.'}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="completion-message mt-4">
                  ✅ Você acertou {Object.values(quizResults).filter(Boolean).length} de {quizQuestions.length} perguntas.
                </div>
              )
            ) : null}
          </div>
        ) : (
          <p className="text-muted">O quiz desta aula será publicado em breve.</p>
        )}
      </article>

      {/* --- Escrita Guiada --- */}
      {!isFinalAssessmentLesson && (
      <article className={`lesson-section-card ${isGuidedLesson ? 'a1-practice-card' : ''} ${hasEntered ? 'is-visible' : ''}`}>
        <div className="article-header">
          <PenTool className="article-header-icon" />
          <h2 className="article-header-title">Escrita guiada</h2>
        </div>
        <p className="writing-description" lang={isGuidedLesson ? 'pt-BR' : undefined}>
          {lesson.writingPromptPt || 'Escreva uma frase ou um pequeno parágrafo usando o conteúdo da aula. Sua resposta ficará salva para revisão posterior.'}
        </p>
        <textarea
          value={writingText}
          onChange={(event) => setWritingText(event.target.value)}
          rows={6}
          placeholder={isGuidedLesson ? 'Escreva sua resposta em espanhol…' : 'Ex.: Hola, me llamo Ana y estudio español todos los días.'}
          className="lesson-writing-area"
          disabled={writingSubmitted}
        />
        <div className="flex flex-wrap gap-3 mt-3">
          <button
            type="button"
            onClick={handleWritingSubmit}
            className="btn-horizonte btn-accent"
            disabled={writingSubmitted}
          >
            <MessageSquare size={16} className="btn-icon" />
            Enviar para revisão
          </button>
          {writingSubmitted && (
            <button
              type="button"
              onClick={handleWritingReset}
              className="btn-horizonte btn-secondary"
            >
              <ArrowRight size={16} className="btn-icon" />
              Reescrever
            </button>
          )}
        </div>
        {writingSubmitted ? (
          <p className="writing-submitted-message mt-3">
            ✅ Resposta salva. O professor poderá corrigir o texto após a entrega.
          </p>
        ) : null}
      </article>
      )}

      {/* --- Prática de Fala --- */}
      {!isFinalAssessmentLesson && (
      <article className={`lesson-section-card ${isGuidedLesson ? 'a1-practice-card' : ''} ${hasEntered ? 'is-visible' : ''}`}>
        <div className="article-header">
          <Mic className="article-header-icon" />
          <h2 className="article-header-title">Prática de fala</h2>
        </div>
        <p className="voice-description">
          {lesson.speakingPromptPt || 'Grave uma resposta curta para praticar pronúncia e entonação.'}
        </p>

        <div className="voice-actions voice-actions--capture">
          {!isRecording && voiceCountdown === null && !voiceUrl && !speakingSubmitted ? (
            <button
              type="button"
              onClick={startRecording}
              className="btn-horizonte voice-action-btn voice-action-btn--record"
            >
              <span className="voice-action-icon"><Mic size={20} aria-hidden="true" /></span>
              <span className="voice-action-copy">
                <strong>Gravar resposta</strong>
                <span>Prepare sua fala</span>
              </span>
            </button>
          ) : null}

          {isRecording ? (
            <button
              type="button"
              onClick={stopRecording}
              className="btn-horizonte voice-action-btn voice-action-btn--stop"
            >
              <span className="voice-action-icon"><MicOff size={20} aria-hidden="true" /></span>
              <span className="voice-action-copy">
                <strong>Finalizar gravação</strong>
                <span>Salvar para escutar</span>
              </span>
            </button>
          ) : null}

          {voiceCountdown !== null ? (
            <button
              type="button"
              onClick={cancelRecordingCountdown}
              className="btn-horizonte voice-action-btn voice-action-btn--cancel"
            >
              <span className="voice-action-icon"><XCircle size={18} aria-hidden="true" /></span>
              <span className="voice-action-copy">
                <strong>Cancelar</strong>
                <span>Voltar sem gravar</span>
              </span>
            </button>
          ) : null}
        </div>

        {voiceCountdown !== null ? (
          <div className="voice-countdown-panel" role="status" aria-live="assertive">
            <span className="voice-countdown-kicker">Iniciando gravação</span>
            {voiceCountdown === 'REC' ? (
              <div className="voice-countdown-rec" key="rec">
                <span className="voice-countdown-rec-dot" aria-hidden="true" />
                <span>REC</span>
              </div>
            ) : (
              <span className="voice-countdown-number" key={voiceCountdown}>
                {voiceCountdown}
              </span>
            )}
            <span className="voice-countdown-hint">Prepare-se para falar</span>
          </div>
        ) : null}

        {isRecording && (
          <div className="voice-waveform-panel">
            <div className="voice-waveform-header">
              <span className="voice-recording-dot" />
              <span>Gravando...</span>
              <strong>{voiceDuration}s</strong>
            </div>
            <div className="voice-waveform" aria-label="Visualizador de áudio em tempo real">
              {waveformBars.map((height, index) => (
                <span
                  key={index}
                  className="voice-waveform-bar"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
        )}

        {voiceError ? <p className="voice-error">{voiceError}</p> : null}

        {voiceUrl ? (
          <div className="audio-preview mt-4">
            <div className="audio-meta-row">
              <span className="audio-duration-label">
                {speakingSubmitted ? 'Recebida no Netlify para avaliação' : 'Escute sua resposta antes de escolher'}
              </span>
              <strong>{voiceDuration}s</strong>
            </div>
            {voicePlaybackUrl ? (
              <audio
                controls
                src={voicePlaybackUrl}
                className="audio-player"
                onError={() => setVoiceError('Não foi possível reproduzir esta gravação. Tente gravar novamente.')}
              />
            ) : (
              <p className="audio-preview-message" role="status">Preparando sua gravação para reprodução...</p>
            )}
            <p className="audio-preview-message">
              {!speakingSubmitted
                ? 'Ouça o áudio. Se quiser, grave outra resposta; se estiver satisfeito, envie para avaliação.'
                : '✅ Sua gravação foi enviada ao Netlify e está aguardando avaliação.'}
            </p>
            {!speakingSubmitted ? (
              <div className="voice-actions voice-actions--review mt-3">
                <button
                  type="button"
                  onClick={handleVoiceReset}
                  className="btn-horizonte voice-action-btn voice-action-btn--replace"
                  disabled={isSubmittingVoice || isRecording}
                >
                  <span className="voice-action-icon"><Mic size={20} aria-hidden="true" /></span>
                  <span className="voice-action-copy">
                    <strong>Gravar outra resposta</strong>
                    <span>Apaga esta gravação</span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleVoiceSubmit}
                  className="btn-horizonte voice-action-btn voice-action-btn--submit"
                  disabled={!voicePlaybackUrl || isSubmittingVoice}
                >
                  <span className="voice-action-icon"><CheckCircle2 size={20} aria-hidden="true" /></span>
                  <span className="voice-action-copy">
                    <strong>{isSubmittingVoice ? 'Enviando resposta...' : 'Enviar para avaliação'}</strong>
                    <span>{isSubmittingVoice ? 'Aguarde a confirmação' : 'Confirmar esta gravação'}</span>
                  </span>
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </article>
      )}

      {/* --- Toast Notifications --- */}
      {toast ? (
        <div className={`lesson-toast lesson-toast--${toast.tone}`}>
          <p className="lesson-toast-title">{toast.title}</p>
          <p className="lesson-toast-message">{toast.description}</p>
        </div>
      ) : null}
    </div>
  );
};

export default LessonClientPage;
