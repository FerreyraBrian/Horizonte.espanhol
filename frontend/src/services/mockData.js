import { createA1LessonContent } from './a1LessonPlans';
import {
  A1_FINAL_ASSESSMENT_KEY,
  getA1CourseProgress,
} from './a1Progress';
import { A2_FINAL_ASSESSMENT_KEY, a2LessonPlans, createA2LessonContent } from './a2LessonPlans';
import { B1_FINAL_ASSESSMENT_KEY, b1LessonPlans, b1Units, createB1LessonContent } from './b1LessonPlans';
import {
  b2LessonPlans,
  createB2LessonContent,
} from './b2LessonPlans';

const createId = (() => {
  let count = 0;
  return (prefix = 'id') => `${prefix}-${++count}`;
})();

let lessonIdCounter = 0;

const adultQuestionBank = [
  {
    question: "Qual a tradução de 'Hola'?",
    options: ['Tchau', 'Oi', 'Obrigado', 'Por favor'],
    correctAnswer: 'Oi',
    correct: 'Exato!',
    incorrect: "Quase! É 'Oi'.",
  },
  {
    question: "O verbo 'ser' é usado para:",
    options: ['Temporário', 'Permanente', 'Ações', 'Desejos'],
    correctAnswer: 'Permanente',
    correct: 'Isso mesmo!',
    incorrect: 'É para características permanentes.',
  },
  {
    question: "'Estar' expressa principalmente:",
    options: ['Profissão', 'Localização', 'Nacionalidade', 'Idade'],
    correctAnswer: 'Localização',
    correct: 'Perfeito!',
    incorrect: 'Estar é utilizado para indicar localização e estado temporário.',
  },
];

const kidsQuestionBank = [
  {
    question: 'Como se diz "sim" em espanhol?',
    options: ['Sí', 'No', 'Hola'],
    correctAnswer: 'Sí',
    correct: 'Muito bem!',
    incorrect: 'Tente novamente. A resposta certa é "Sí".',
  },
];

const createQuestion = ({ question, options, correctAnswer, correct, incorrect }) => ({
  id: createId('q'),
  question,
  options,
  correctAnswer,
  correct,
  incorrect,
  feedback: { correct, incorrect },
  correctFeedback: correct,
  incorrectFeedback: incorrect,
});

const generateQuizQuestions = (count, audience = 'adult') => {
  const bank = audience === 'kids' ? kidsQuestionBank : adultQuestionBank;
  return Array.from({ length: count }, (_, index) => createQuestion(bank[index % bank.length]));
};

const buildListeningExercise = (audience = 'adult') => {
  if (audience === 'kids') {
    return {
      audioUrl: '#',
      questions: [],
    };
  }
  return {
    audioUrl: 'https://placehold.co/audio.mp3',
    questions: [
      createQuestion({
        question: '¿Qué se dijo en el audio?',
        options: ['Saludo', 'Despedida', 'Pregunta'],
        correctAnswer: 'Saludo',
        correct: '¡Buena escucha!',
        incorrect: 'Escucha una vez más e intenta de nuevo.',
      }),
      createQuestion({
        question: '¿Cuál es el tono principal de la conversación?',
        options: ['Formal', 'Casual', 'Urgente'],
        correctAnswer: 'Casual',
        correct: '¡Excelente percepción!',
        incorrect: 'Escucha nuevamente prestando atención al tono.',
      }),
      createQuestion({
        question: '¿Cuántas personas están hablando?',
        options: ['Una', 'Dos', 'Tres'],
        correctAnswer: 'Dos',
        correct: '¡Perfecto!',
        incorrect: 'Intenta contar las voces nuevamente.',
      }),
      createQuestion({
        question: '¿Qué está haciendo el hablante principal?',
        options: ['Saludando', 'Despidiéndose', 'Preguntando'],
        correctAnswer: 'Despidiéndose',
        correct: '¡Excelente comprensión!',
        incorrect: 'Concéntrate en el final del diálogo.',
      }),
      createQuestion({
        question: '¿Qué expresión se usó en el audio?',
        options: ['¡Hola!', '¡Adiós!', '¿Cómo estás?'],
        correctAnswer: '¡Adiós!',
        correct: '¡Eres un excelente oyente!',
        incorrect: 'Escucha la despedida con más atención.',
      }),
      createQuestion({
        question: '¿Cuál es el contexto de esta conversación?',
        options: ['Reunión de trabajo', 'Encuentro casual', 'Entrevista'],
        correctAnswer: 'Encuentro casual',
        correct: '¡Muy bien!',
        incorrect: 'Piensa dónde ocurre la conversación.',
      }),
    ],
  };
};

const getModuleId = (index, total) => Math.min(5, Math.floor(index / Math.ceil(total / 6)));

const lessonContentByLevel = {
  a1: {
    objectives: ['Reconhecer o alfabeto e a pronúncia inicial.', 'Praticar vocabulário básico.', 'Aplicar estruturas simples em frases curtas.'],
    vocabulary: ['Hola', 'Buenos días', 'Amigo', 'Escuela'],
    grammarFocus: 'Presente simples e frases básicas de identificação.',
  },
  a2: {
    objectives: ['Descrever rotinas e preferências.', 'Falar sobre passado recente.', 'Expressar planos simples.'],
    vocabulary: ['Siempre', 'A veces', 'Porque', 'Viajar'],
    grammarFocus: 'Presente, pretérito próximo e conectores básicos.',
  },
  b1: {
    objectives: ['Argumentar ideias com clareza.', 'Narrar experiências com mais detalhe.', 'Expressar opinião e contraste.'],
    vocabulary: ['Sin embargo', 'Por un lado', 'Aunque', 'Consejo'],
    grammarFocus: 'Conectores discursivos, pretérito e subjuntivo introdutório.',
  },
  b2: {
    objectives: ['Debater temas abstratos.', 'Organizar argumentos com coesão.', 'Usar registro mais formal.'],
    vocabulary: ['Asimismo', 'Por consiguiente', 'Aun así', 'Perspectiva'],
    grammarFocus: 'Subjuntivo, estruturas condicionais e discurso formal.',
  },
  c1: {
    objectives: ['Produzir textos ricos e precisos.', 'Adaptar o registro conforme o contexto.', 'Interpretar nuances e implicações.'],
    vocabulary: ['En efecto', 'Por ende', 'Matizar', 'Perspicaz'],
    grammarFocus: 'Registros, nuance e estruturas complexas.',
  },
  c2: {
    objectives: ['Comunicar com naturalidade e precisão.', 'Usar expressão idiomática e refinada.', 'Sustentar opiniões com sofisticação.'],
    vocabulary: ['Sutileza', 'Matiz', 'Esbozar', 'Refinar'],
    grammarFocus: 'Estilo, precisão léxica e produção fluida.',
  },
};

const buildLessonContent = (levelSlug, lessonNum) => {
  const levelKey = levelSlug.toLowerCase();
  const base = lessonContentByLevel[levelKey] || lessonContentByLevel.a1;
  const titleSuffix = lessonNum % 2 === 0 ? 'Prática guiada' : 'Exploração ativa';
  return {
    objectives: base.objectives,
    vocabulary: base.vocabulary.slice(0, 3).concat([`Tema ${lessonNum}`]),
    grammarFocus: `${base.grammarFocus} — ${titleSuffix}`,
  };
};

const createLessonTemplate = ({ levelSlug, lessonNum, lessonMeta = [], index = 0, audience = 'adult' }) => {
  const levelLabel = levelSlug.toUpperCase();
  const meta = lessonMeta[index] ?? {
    slug: `${levelSlug}-l${lessonNum}`,
    title: `Aula ${lessonNum}: Fundamentos`,
  };
  const a1Content = levelSlug === 'a1' && audience === 'adult'
    ? createA1LessonContent(index, createQuestion)
    : null;
  const a2Content = levelSlug === 'a2' && audience === 'adult'
    ? createA2LessonContent(index, createQuestion)
    : null;
  const b1Content = levelSlug === 'b1' && audience === 'adult'
    ? createB1LessonContent(index, createQuestion)
    : null;
  const b2Content = levelSlug === 'b2' && audience === 'adult'
    ? createB2LessonContent(index, createQuestion)
    : null;
  const content = a1Content || a2Content || b1Content || b2Content || buildLessonContent(levelSlug, lessonNum);
  const isGuidedCourseLesson = Boolean(a1Content || a2Content || b1Content || b2Content);

  return {
    id: 0,
    slug: meta.slug,
    title: ['a1', 'a2', 'b1', 'b2'].includes(levelSlug) ? `${lessonNum}. ${meta.title}` : meta.title,
    shortSummary: a1Content?.objectivePt || a2Content?.objectivePt || b1Content?.objectivePt || b2Content?.objectivePt || `Introdução ao tópico ${lessonNum} do nível ${levelLabel}.`,
    fullSummary: a1Content?.explanationPt || a2Content?.explanationPt || b1Content?.explanationPt || b2Content?.explanationPt || `Resumo da aula ${lessonNum} do nível ${levelLabel}. Estude os conceitos e pratique o vocabulário.`,
    image: 'https://placehold.co/600x400',
    videoUrl: isGuidedCourseLesson ? null : audience === 'kids'
      ? 'https://www.youtube.com/embed/6kgJ66n_mB4'
      : 'https://www.youtube.com/embed/hjDbeP-4h5Y',
    slides: a1Content?.slides || a2Content?.slides || b1Content?.slides || b2Content?.slides || (audience === 'kids'
      ? [{ title: 'Slide', content: 'Infantil' }]
      : [
          { title: 'Slide 1', content: `Visão geral da aula ${lessonNum}.` },
          { title: 'Vocabulário', content: `Palavras-chave e expressões úteis para a aula ${lessonNum}.` },
          { title: 'Prática', content: 'Atividade guiada para fixação e uso contextual.' },
        ]),
    resources: isGuidedCourseLesson ? [] : audience === 'kids'
      ? [{ name: 'Colorir', url: '#' }]
      : [{ name: `PDF da Aula ${lessonNum}`, url: '#' }],
    quiz: a1Content?.quiz || a2Content?.quiz || b1Content?.quiz || b2Content?.quiz || {
      title: audience === 'kids' ? 'Jogos' : `Quiz ${levelLabel}`,
      questions: generateQuizQuestions(audience === 'kids' ? 1 : 3, audience),
    },
    listeningExercise: a1Content?.listeningExercise || a2Content?.listeningExercise || b1Content?.listeningExercise || b2Content?.listeningExercise || buildListeningExercise(audience),
    objectives: content.objectives || [content.objectivePt],
    vocabulary: content.vocabulary || content.vocabularyPairs?.map(([spanish, portuguese]) => `${spanish} — ${portuguese}`) || [],
    grammarFocus: content.grammarFocus,
    isFree: levelSlug === 'a1' && lessonNum <= 5,
    moduleId: getModuleId(index, levelSlug === 'a2'
      ? a2LessonPlans.length
      : levelSlug === 'b1'
        ? b1LessonPlans.length
        : levelSlug === 'b2'
          ? b2LessonPlans.length
          : 32),
    orderIndex: lessonNum,
    level: levelLabel,
    courseSlug: levelSlug,
    audience,
    isGuidedCourseLesson,
    ...(meta.unitNumber ? {
      unitNumber: meta.unitNumber,
      unitTitle: meta.unitTitle,
    } : {}),
    ...(a1Content || a2Content || b1Content || b2Content || {}),
  };
};

const a1LessonMeta = [
  {
    unitNumber: 1,
    unitTitle: 'Primer Encuentro',
    lessons: [
      ['alfabeto-espanol', 'El alfabeto español'],
      ['vocales-pronunciacion', 'Vocales y pronunciación'],
      ['digrafos-espanol', 'Dígrafos: CH, LL y RR'],
      ['ortografia-sonidos', 'Ortografía y sonidos del español'],
      ['saludos-trabalenguas', 'Saludos y trabalenguas'],
    ],
  },
  {
    unitNumber: 2,
    unitTitle: 'El Viaje Comienza',
    lessons: [
      ['sustantivos-clasificacion', 'Los sustantivos: qué nombran'],
      ['genero-sustantivos', 'Género: masculino y femenino'],
      ['terminaciones-genero', 'Pistas para reconocer el género'],
      ['excepciones-genero', 'Excepciones y falsos amigos de género'],
      ['plural-sustantivos', 'El plural y la práctica de sustantivos'],
    ],
  },
  {
    unitNumber: 3,
    unitTitle: 'Mi Gente',
    lessons: [
      ['pronombres-personales', 'Pronombres personales'],
      ['tu-usted-vos', 'Tú, usted y vos'],
      ['tratamientos-contexto', 'Elegir el tratamiento adecuado'],
      ['acentuacion-diacritica', 'Acentuación: tú/tu y él/el'],
      ['voseo-hispanoamerica', 'El voseo en Hispanoamérica'],
    ],
  },
  {
    unitNumber: 4,
    unitTitle: 'Lo Que Me Mueve',
    lessons: [
      ['verbos-infinitivo', 'Verbos en infinitivo: -AR, -ER e -IR'],
      ['presente-verbos-ar', 'Presente regular: verbos en -AR'],
      ['presente-verbos-er-ir', 'Presente regular: verbos en -ER e -IR'],
      ['rutinas-diarias', 'Rutinas y verbos reflexivos'],
      ['habitos-presente', 'Hábitos y acciones en presente'],
    ],
  },
  {
    unitNumber: 5,
    unitTitle: 'Rutas y Destinos',
    lessons: [
      ['verbo-ser', 'El verbo SER: formas y usos'],
      ['identidad-origen', 'Identidad, nacionalidad y origen'],
      ['profesiones-ser', 'Profesiones y ocupaciones'],
      ['ser-estar-diferencias', 'SER y ESTAR: cómo distinguirlos'],
      ['describir-con-ser', 'Describir personas y lugares con SER'],
    ],
  },
  {
    unitNumber: 6,
    unitTitle: 'Mi Día a Día',
    lessons: [
      ['verbo-estar', 'El verbo ESTAR: formas y usos'],
      ['ubicacion-estar', 'Ubicación y lugares'],
      ['estados-expresiones-estar', 'Estados, emociones y expresiones con ESTAR'],
      ['estar-gerundio', 'Estar + gerundio: acciones en curso'],
      ['presente-perfecto', 'Presente perfecto: experiencias recientes'],
    ],
  },
  {
    unitNumber: 7,
    unitTitle: 'Plan en Marcha',
    lessons: [
      ['articulos-definidos', 'Artículos definidos: el, la, los, las'],
      ['articulos-indefinidos', 'Artículos indefinidos: un, una, unos, unas'],
      ['articulo-neutro-lo', 'El artículo neutro LO'],
      ['futuro-ir-a', 'Planes: IR + A + INFINITIVO'],
      ['emails-imperativo', 'Emails, peticiones e imperativo'],
    ],
  },
  {
    unitNumber: 8,
    unitTitle: 'Colores del Mundo',
    lessons: [
      ['colores-adjetivos', 'Colores y concordancia'],
      ['muy-mucho', 'MUY y MUCHO'],
      ['comparaciones-basicas', 'Comparaciones y excepciones'],
      ['clima-estaciones', 'El clima y las estaciones'],
      ['ropa-compras', 'Ropa, colores y compras'],
    ],
  },
  {
    unitNumber: 9,
    unitTitle: 'Mi Lugar',
    lessons: [
      ['adverbios-tiempo', 'Adverbios de tiempo'],
      ['adverbios-lugar', 'Adverbios de lugar'],
      ['adverbios-modo', 'Adverbios de modo'],
      ['adverbios-cantidad', 'Adverbios de cantidad'],
    ],
  },
  {
    unitNumber: 10,
    unitTitle: 'Sin Fronteras',
    lessons: [
      ['presente-subjuntivo', 'Deseos y recomendaciones: presente de subjuntivo'],
      ['variantes-espanol', 'El español y sus variantes'],
      ['anti-portuñol', 'Decálogo para evitar el portuñol'],
      ['proyecto-final-a1', 'Prova final A1'],
    ],
  },
].flatMap((unit) => unit.lessons.map(([slug, title]) => ({
  slug: `a1-${slug}`,
  title,
  unitNumber: unit.unitNumber,
  unitTitle: unit.unitTitle,
})));

const a2LessonMeta = a2LessonPlans.map((lesson, index) => {
  const lessonNumber = String(index + 11).padStart(2, '0');
  const slugTitle = index === a2LessonPlans.length - 1
    ? 'presentar-y-responder-preguntas'
    : lesson.title
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

  return {
    slug: `a2-${lessonNumber}-${slugTitle}`,
    title: lesson.title,
    unitNumber: lesson.unitNumber,
    unitTitle: lesson.unitTitle,
  };
});

const b1LessonMeta = b1LessonPlans.map((lesson, index) => {
  const lessonNumber = String(index + 1).padStart(2, '0');
  const slugTitle = index === b1LessonPlans.length - 1
    ? 'preparacion-integral-para-el-examen-b1'
    : lesson.title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return {
    slug: `b1-${lessonNumber}-${slugTitle}`,
    title: lesson.title,
    unitNumber: lesson.unitNumber,
    unitTitle: lesson.unitTitle,
  };
});

const b2LessonMeta = b2LessonPlans.map((plan, index) => ({
  slug: `b2-${String(index + 1).padStart(2, '0')}-${plan.title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')}`,
  title: plan.title,
  unitNumber: plan.unitNumber,
  unitTitle: plan.unitTitle,
}));

const c1LessonMeta = [
  { slug: 'c1-01-precisión', title: 'Precisión Léxica' },
  { slug: 'c1-02-variacion', title: 'Variación Estilística' },
  { slug: 'c1-03-profundidad', title: 'Profundidad de Pensamiento' },
  { slug: 'c1-04-complejidad', title: 'Complejidad Sintáctica' },
  { slug: 'c1-05-filosofia', title: 'Filosofía del Lenguaje' },
  { slug: 'c1-06-semantica', title: 'Semántica Avanzada' },
  { slug: 'c1-07-etimologia', title: 'Etimología y Evolución' },
  { slug: 'c1-08-neologismos', title: 'Neologismos y Tecnicismos' },
  { slug: 'c1-09-literatura-clasica', title: 'Literatura Clásica' },
  { slug: 'c1-10-literatura-moderna', title: 'Literatura Moderna' },
  { slug: 'c1-11-critica-literaria', title: 'Crítica Literaria Especializada' },
  { slug: 'c1-12-hermeneutica', title: 'Hermenéutica y Interpretación' },
  { slug: 'c1-13-retórica', title: 'Retórica Clásica' },
  { slug: 'c1-14-oratoria-clasica', title: 'Oratoria Clásica' },
  { slug: 'c1-15-sociolinguistica', title: 'Sociolingüística Avanzada' },
  { slug: 'c1-16-dialectologia', title: 'Dialectología Hispánica' },
  { slug: 'c1-17-variantes', title: 'Variantes Geográficas' },
  { slug: 'c1-18-registro-especializado', title: 'Registro Especializado' },
  { slug: 'c1-19-historia-idioma', title: 'Historia del Idioma' },
  { slug: 'c1-20-cambios-linguisticos', title: 'Cambios Lingüísticos' },
  { slug: 'c1-21-investigacion-avanzada', title: 'Investigación Avanzada' },
  { slug: 'c1-22-metodologia', title: 'Metodología de Análisis' },
  { slug: 'c1-23-conferencia', title: 'Conferencias Especializadas' },
  { slug: 'c1-24-seminario', title: 'Seminarios Avanzados' },
  { slug: 'c1-25-matices-culturales', title: 'Matices Culturales' },
  { slug: 'c1-26-identidad', title: 'Identidad y Pertenencia' },
  { slug: 'c1-27-perspectiva-global', title: 'Perspectiva Global' },
  { slug: 'c1-28-complejidad-cultural', title: 'Complejidad Cultural' },
  { slug: 'c1-29-producción-experta', title: 'Producción de Texto Experto' },
  { slug: 'c1-30-análisis-crítico', title: 'Análisis Crítico Profundo' },
  { slug: 'c1-31-síntesis', title: 'Síntesis Sofisticada' },
  { slug: 'c1-32-proyecto-final', title: 'Proyecto Final C1' },
];

const c2LessonMeta = [
  { slug: 'c2-01-dominio', title: 'Dominio Absoluto del Lenguaje' },
  { slug: 'c2-02-sutileza-maxima', title: 'Sutileza Máxima' },
  { slug: 'c2-03-elegancia', title: 'Elegancia Lingüística' },
  { slug: 'c2-04-virtuosismo', title: 'Virtuosismo Expresivo' },
  { slug: 'c2-05-creacion-literaria', title: 'Creación Literaria Propia' },
  { slug: 'c2-06-estilo-personal', title: 'Desarrollo de Estilo Personal' },
  { slug: 'c2-07-maestria', title: 'Maestría en Escritura' },
  { slug: 'c2-08-perfeccion', title: 'Perfección Estilística' },
  { slug: 'c2-09-literatura-canonica', title: 'Literatura Canónica Hispana' },
  { slug: 'c2-10-obras-maestras', title: 'Obras Maestras Analizadas' },
  { slug: 'c2-11-movimientos-literarios', title: 'Movimientos Literarios' },
  { slug: 'c2-12-vanguardias', title: 'Vanguardias Hispanoamericanas' },
  { slug: 'c2-13-teoria-literaria', title: 'Teoría Literaria Avanzada' },
  { slug: 'c2-14-deconstruccion', title: 'Deconstrucción Textual' },
  { slug: 'c2-15-estetica', title: 'Estética y Belleza' },
  { slug: 'c2-16-filosofia-lenguaje', title: 'Filosofía del Lenguaje' },
  { slug: 'c2-17-fenomenologia', title: 'Fenomenología Lingüística' },
  { slug: 'c2-18-ontologia-palabra', title: 'Ontología de la Palabra' },
  { slug: 'c2-19-verdad-lenguaje', title: 'Verdad y Lenguaje' },
  { slug: 'c2-20-poder-discurso', title: 'Poder del Discurso' },
  { slug: 'c2-21-etica-comunicacion', title: 'Ética de la Comunicación' },
  { slug: 'c2-22-responsabilidad', title: 'Responsabilidad del Hablante' },
  { slug: 'c2-23-compromiso', title: 'Compromiso Social' },
  { slug: 'c2-24-humanismo', title: 'Humanismo Lingüístico' },
  { slug: 'c2-25-innovacion', title: 'Innovación Expresiva' },
  { slug: 'c2-26-experimentacion', title: 'Experimentación Lingüística' },
  { slug: 'c2-27-creacion-libre', title: 'Creación Libre' },
  { slug: 'c2-28-legado', title: 'Legado y Tradición' },
  { slug: 'c2-29-transformacion', title: 'Transformación del Lenguaje' },
  { slug: 'c2-30-futuro-idioma', title: 'Futuro del Idioma' },
  { slug: 'c2-31-produccion-final', title: 'Producción Lingüística Final' },
  { slug: 'c2-32-proyecto-final', title: 'Proyecto Final C2' },
];

const generateLessons = (levelSlug, count, lessonMeta = []) => {
  return Array.from({ length: count }, (_, index) => {
    const lessonNum = index + 1;
    const template = createLessonTemplate({
      levelSlug,
      lessonNum,
      lessonMeta,
      index,
      audience: 'adult',
    });

    return {
      ...template,
      id: ++lessonIdCounter,
      ...(lessonMeta[index] && ['a1', 'a2', 'b1', 'b2'].includes(levelSlug) ? {
        title: `${lessonNum}. ${lessonMeta[index].title}`,
      } : {}),
      moduleId: getModuleId(index, count),
    };
  });
};

const buildEvaluations = (courseSlug, lessonCount) => [
  {
    title: 'Avaliação de Módulo 1 (Aula 9)',
    status: 'Liberada',
    slug: `${courseSlug}-eval1`,
    requiredLesson: Math.min(9, lessonCount),
  },
  {
    title: `Avaliação de Módulo 2 (Aula ${Math.min(18, lessonCount)})`,
    status: 'Bloqueada',
    slug: `${courseSlug}-eval2`,
    requiredLesson: Math.min(18, lessonCount),
  },
  {
    title: `Prova final ${courseSlug.toUpperCase()} · Aula ${lessonCount}`,
    status: 'Bloqueada',
    slug: `${courseSlug}-eval3`,
    requiredLesson: lessonCount,
    isFinal: true,
  },
];

const buildModuleEvaluations = (courseSlug, lessonCount) => (
  buildEvaluations(courseSlug, lessonCount).slice(0, 2)
);

const a1Lessons = generateLessons('a1', a1LessonMeta.length, a1LessonMeta);
const a2Lessons = generateLessons('a2', a2LessonMeta.length, a2LessonMeta)
  .map((lesson, index) => ({
    ...lesson,
    id: a1Lessons.length + 11 + index,
  }));
lessonIdCounter = a2Lessons[a2Lessons.length - 1].id;

export const courses = [
  { level: 'A1', slug: 'a1', title: 'Iniciante', lessons: a1Lessons },
  { level: 'A2', slug: 'a2', title: 'Básico', lessons: a2Lessons },
  { level: 'B1', slug: 'b1', title: 'Intermediário', lessons: generateLessons('b1', b1LessonMeta.length, b1LessonMeta) },
  { level: 'B2', slug: 'b2', title: 'Int. Avançado', lessons: generateLessons('b2', b2LessonPlans.length, b2LessonMeta) },
  { level: 'C1', slug: 'c1', title: 'Avançado', lessons: generateLessons('c1', 32, c1LessonMeta) },
  { level: 'C2', slug: 'c2', title: 'Fluente', lessons: generateLessons('c2', 32, c2LessonMeta) },
].map((course) => ({
  ...course,
  evaluations: ['a1', 'a2', 'b1', 'b2'].includes(course.slug)
    ? buildModuleEvaluations(course.slug, course.lessons.length)
    : buildEvaluations(course.slug, course.lessons.length),
}));

const generateKidsLessons = (levelSlug, count) => {
  return Array.from({ length: count }, (_, index) => {
    const lessonNum = index + 1;
    const template = createLessonTemplate({
      levelSlug,
      lessonNum,
      index,
      audience: 'kids',
    });

    return {
      ...template,
      id: ++lessonIdCounter,
      slug: `${levelSlug}-l${lessonNum}`,
      title: `Aventura ${lessonNum}`,
      shortSummary: `Uma aventura divertida ${lessonNum}.`,
      fullSummary: 'Vamos brincar e aprender espanhol!',
      isFree: true,
      moduleId: getModuleId(index, count),
      level: levelSlug.replace('kids-', ''),
      courseSlug: levelSlug,
      audience: 'kids',
    };
  });
};

export const kidsCourses = [
  { level: '1', slug: 'kids-1', title: 'Aventura 1', lessons: generateKidsLessons('kids-1', 29) },
  { level: '2', slug: 'kids-2', title: 'Aventura 2', lessons: generateKidsLessons('kids-2', 29) },
  { level: '3', slug: 'kids-3', title: 'Aventura 3', lessons: generateKidsLessons('kids-3', 29) },
];

export const lessons = courses.flatMap((course) => course.lessons);
export const allLessons = [...lessons, ...kidsCourses.flatMap((course) => course.lessons)];

export const defaultUserProgress = {
  completedLessons: [],
  currentLesson: lessons[0]?.id ?? 1,
};

// ============================================
// FUNÇÕES ADICIONADAS PARA GERENCIAMENTO DE PROGRESSO
// ============================================

export const getUserProgress = () => {
  const saved = localStorage.getItem('completed_lessons');
  const completedLessons = saved ? JSON.parse(saved) : [...defaultUserProgress.completedLessons];
  
  // Determinar lição atual (primeira não completada)
  const currentLesson = lessons.find(lesson => !completedLessons.includes(lesson.id))?.id ?? lessons[0]?.id ?? 1;
  const a1Progress = getA1CourseProgress(completedLessons, courses.find((course) => course.slug === 'a1').lessons);
  const progress = a1Progress.percentage;
  
  return {
    completedLessons,
    currentLesson,
    progress,
    a1Progress,
  };
};

export const saveCompletedLesson = (lessonId) => {
  const completed = JSON.parse(localStorage.getItem('completed_lessons') || '[]');
  if (!completed.includes(lessonId)) {
    completed.push(lessonId);
    localStorage.setItem('completed_lessons', JSON.stringify(completed));
    
    const a1Progress = getA1CourseProgress(completed, courses.find((course) => course.slug === 'a1').lessons);
    localStorage.setItem('user_progress_percentage', a1Progress.percentage.toString());
  }
  return completed;
};

export const updateUserProgress = () => {
  const completed = JSON.parse(localStorage.getItem('completed_lessons') || '[]');
  const a1Progress = getA1CourseProgress(completed, courses.find((course) => course.slug === 'a1').lessons);
  const progress = a1Progress.percentage;
  const currentLesson = lessons.find(lesson => !completed.includes(lesson.id))?.id ?? lessons[0]?.id ?? 1;
  
  localStorage.setItem('user_progress_percentage', progress.toString());
  
  return { 
    completedLessons: completed, 
    currentLesson,
    progress,
    a1Progress,
  };
};

export const resetUserProgress = () => {
  localStorage.removeItem('completed_lessons');
  localStorage.removeItem('user_progress_percentage');
  localStorage.removeItem(A1_FINAL_ASSESSMENT_KEY);
  localStorage.removeItem(A2_FINAL_ASSESSMENT_KEY);
  localStorage.removeItem(B1_FINAL_ASSESSMENT_KEY);
  for (let unitNumber = 1; unitNumber <= 10; unitNumber += 1) {
    localStorage.removeItem(`a2_assessment_unit_${unitNumber}`);
  }
  return getUserProgress();
};

// Função para obter estatísticas do usuário
export const getUserStats = () => {
  const { completedLessons, progress, a1Progress } = getUserProgress();
  const a1Lessons = courses.find((course) => course.slug === 'a1').lessons;
  const totalLessons = a1Lessons.length;
  const remainingLessons = totalLessons - a1Progress.completedCount;
  
  // Calcular tempo total estimado de estudo (25 min por lição)
  const estimatedStudyTime = a1Progress.completedCount * 25;
  
  return {
    totalLessons,
    completedLessons: a1Progress.completedCount,
    remainingLessons,
    progress,
    a1Progress,
    estimatedStudyTime,
    currentLevel: getCurrentLevel(completedLessons)
  };
};

// Função auxiliar para determinar nível atual baseado no progresso
const getCurrentLevel = (completedLessons) => {
  const levelThresholds = [
    { level: 'C2', required: 208 },
    { level: 'C1', required: 176 },
    { level: 'B2', required: 144 },
    { level: 'B1', required: 112 },
    { level: 'A2', required: 80 },
    { level: 'A1', required: 48 },
    { level: 'Iniciante', required: 0 }
  ];
  
  for (const threshold of levelThresholds) {
    if (completedLessons.length >= threshold.required) {
      return threshold.level;
    }
  }
  return 'A1';
};

// Exportação padrão com todos os serviços
export default {
  courses,
  kidsCourses,
  lessons,
  allLessons,
  defaultUserProgress,
  getUserProgress,
  saveCompletedLesson,
  updateUserProgress,
  resetUserProgress,
  getUserStats
};