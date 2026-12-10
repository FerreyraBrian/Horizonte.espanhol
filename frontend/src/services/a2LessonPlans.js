const q = (prompt, options, correctIndex, feedback) => ({
  prompt,
  options,
  correctIndex,
  feedback,
});

const a2GuideContent = [
  {
    title: 'Vínculos y afinidades',
    summary: 'Presentaciones complejas, descripción de la personalidad, contraste de gustos y recomendaciones para socializar con naturalidad en contextos latinoamericanos.',
    focus: 'Uso de gustar, costar, pronombres de objeto indirecto y recomendaciones con hay que, es conveniente y te recomiendo.',
    contrast: 'En español se usa me gusta viajar y me cuesta hablar en público; no se dice me gusta de viajar ni para mi es difícil. La diferencia clave está en la estructura sintáctica.',
    culturalTip: 'En toda América Latina se usa ustedes en plural y se prioriza un léxico regional como carro, mesero y computadora, en lugar de vocabulario peninsular.',
    examples: [
      'Me gusta la música latinoamericana.',
      'Me cuestan las matemáticas.',
      'Te recomiendo intentar eso.',
    ],
  },
  {
    title: 'Mi espacio y mis viajes',
    summary: 'Rutinas diarias, narración de viajes y uso de marcadores temporales para hablar del día a día y de desplazamientos urbanos.',
    focus: 'Presente habitual, adverbios de frecuencia, conectores de secuencia y vocabulario de transporte, horario y movimientos.',
    contrast: 'Para hablar de frecuencia y duración, el español usa desde hace, a menudo y cada semana; evita trasladar literalmente estructuras del portugués.',
    culturalTip: 'Las ciudades latinoamericanas suelen describirse con un fuerte sentido de recorrido y comunidad; es muy natural hablar de barrio, calles, colectivos y caminatas.',
    examples: [
      'Salgo temprano y después tomo el autobús.',
      'Vivo aquí desde hace tres años.',
      'Voy al centro cada semana.',
    ],
  },
  {
    title: 'El alma de los objetos',
    summary: 'Descripciones funcionales y formales de objetos, conectores discursivos y construcciones impersonales para hablar de cosas con precisión.',
    focus: 'Artículos y concordancia, frases impersonales con se, expresiones de finalidad y observación de objetos cotidianos.',
    contrast: 'La explicación del objeto no debe depender de la traducción literal del portugués; la estructura se orienta por la función del objeto en el contexto.',
    culturalTip: 'En español es habitual describir objetos con su uso, material y lugar: esta mochila sirve para estudiar, está muy resistente y es práctica.',
    examples: [
      'Se usa para guardar documentos.',
      'Este cuaderno es muy útil para estudiar.',
      'En este barrio hay muchas tiendas pequeñas.',
    ],
  },
  {
    title: 'Tiempo libre y encuentros',
    summary: 'Planes de ocio, acciones en desarrollo con estar + gerundio, invitaciones y vida nocturna.',
    focus: 'Estar + gerundio, expresiones de ocio, invitación y respuesta informal con matices de cortesía.',
    contrast: 'La forma estar + gerundio se usa para acciones en curso; no se deben mezclar estructuras de hábito, deseo o plan con la acción que está desarrollándose ahora.',
    culturalTip: 'La vida social en Latinoamérica suele ser muy activa y comunitaria: planes, reuniones, cafés, conciertos y calles con mucha conversación.',
    examples: [
      'Estoy estudiando y escuchando música.',
      '¿Te apetece salir esta noche?',
      'Me gusta reunirme con amigos en el parque.',
    ],
  },
  {
    title: 'Historias de vida',
    summary: 'Biografías, pretérito indefinido, marcadores temporales y acentuación ortográfica para narrar experiencias relevantes.',
    focus: 'Pretérito indefinido para hechos terminados, marcadores temporales y uso de la acentuación diacrítica.',
    contrast: 'El indefinido marca hechos puntuales o cerrados; el imperfecto describe contexto o hábitos pasados. La elección depende del tipo de narración.',
    culturalTip: 'Las historias personales suelen enlazarse con recuerdos de infancia, barrio, familia y cambios importantes en la vida.',
    examples: [
      'Ayer visité a mis primos.',
      'Cuando era pequeño, jugaba mucho en la calle.',
      'El año pasado fuimos a la costa.',
    ],
  },
  {
    title: 'Sabores de nuestra tierra',
    summary: 'Gastronomía latinoamericana, cuantificadores, imperativo afirmativo y valoración gastronómica.',
    focus: 'Cuantificadores, imperativo afirmativo, adjetivos culinarios y vocabulario de comida, sabores y tradición.',
    contrast: 'Para describir cantidades, el español usa mucho, bastante, poco, varios; para dar instrucciones, se emplea el imperativo con cortesía o familiaridad según el contexto.',
    culturalTip: 'La comida es una puerta cultural muy activa: platos típicos, mercados, recetas familiares y comidas compartidas.',
    examples: [
      '¿Cuánto cuesta este plato?',
      'Prueba los frijoles, están muy sabrosos.',
      'Trae la salsa y pon la mesa.',
    ],
  },
  {
    title: 'Mercado y estilo',
    summary: 'Interacciones comerciales, pronombres de objeto indirecto y estructuras comparativas para negociar, describir y elegir con soltura.',
    focus: 'Pronombres de objeto indirecto, comparativos y vocabulario de compras, precio, estilo y elección.',
    contrast: 'El objeto indirecto responde a quién o para quién, mientras que el directo se refiere a lo que se compra o se recibe. No se mezclan a la fuerza.',
    culturalTip: 'En mercados y comercios, la negociación es habitual y la cortesía abre el diálogo; se usan expresiones de cortesía frecuentes y tono amable.',
    examples: [
      'Le recomiendo este color.',
      'Me dieron un descuento excelente.',
      'Este es más elegante que el otro.',
    ],
  },
  {
    title: 'Tiempos pasados',
    summary: 'Pretérito imperfecto, hábitos de la infancia, contraste de pasados y combinación de pronombres de objeto.',
    focus: 'Imperfecto para contextos habituales y descriptivos, indefinido para eventos puntuales y combinación de pronombres.',
    contrast: 'El imperfecto describe lo que ocurría; el indefinido cuenta lo que ocurrió. Mejorar la narración es distinguir el fondo y el hecho.',
    culturalTip: 'La memoria de la infancia y la vida familiar suele ser un eje muy rico de conversación; recordar hábitos cotidianos crea conexiones.',
    examples: [
      'Cuando era niño, jugaba con mis vecinos.',
      'Un día conocí a una persona increíble.',
      'Te lo conté el otro día.',
    ],
  },
  {
    title: 'Salud y bienestar',
    summary: 'Partes del cuerpo, dolencias físicas, remedios tradicionales y perífrasis verbales de fase para hablar del bienestar.',
    focus: 'Partes del cuerpo, dolor y salud, remedios caseros, perífrasis de fase y expresiones de cuidado.',
    contrast: 'Las autoridades médicas o familiares suelen explicar síntomas con frases cortas y concretas; hay que distinguir verbo de estado y verbos de acción.',
    culturalTip: 'Las recomendaciones de bienestar mezclan medicina, costumbres familiares y prácticas tradicionales muy presentes en la vida cotidiana.',
    examples: [
      'Me duele la cabeza.',
      'Estoy empezando a sentirme mejor.',
      'Hay que descansar y beber agua.',
    ],
  },
  {
    title: 'Vida en comunidad y culturas',
    summary: 'El barrio, los servicios públicos, el artículo neutro lo y fórmulas de convivencia en contextos cotidianos y culturales.',
    focus: 'Artículo neutro lo, expresiones de comunidad, servicios públicos, normas sociales y convivencia.',
    contrast: 'Lo neutro se usa para abstraer ideas y conceptos generales; en portugués no siempre hay una equivalencia directa. Su uso ayuda a formular opiniones.',
    culturalTip: 'Una buena convivencia incluye respeto, conversación cívica y manejo de diferencias entre barrios, ciudades y comunidades.',
    examples: [
      'Lo importante es respetar a la gente.',
      'En mi barrio hay una biblioteca cercana.',
      'Lo mejor es hablar con calma.',
    ],
  },
];

const createGuideLesson = (guide, index) => {
  const examples = Array.isArray(guide.examples) && guide.examples.length > 0 ? guide.examples : ['Me gusta aprender español.'];
  const example = examples[0];
  const normalizedExample = example.replace(/[.,!?]/g, '').trim();
  const firstWords = normalizedExample.split(/\s+/).slice(0, 3).filter(Boolean);
  const wordPairs = firstWords.length >= 3
    ? [
        [firstWords[0], firstWords[0]],
        [firstWords[1], firstWords[1]],
        [firstWords[2], firstWords[2]],
      ]
    : [
        ['aprender', 'aprender'],
        ['expresar', 'expressar'],
        ['contexto', 'contexto'],
      ];

  return {
    title: guide.title,
    goal: guide.summary,
    focus: guide.focus,
    words: wordPairs,
    example,
    contrast: guide.contrast,
    writing: `Escribe un párrafo breve sobre ${guide.title.toLowerCase()} usando dos ideas del tema y un ejemplo concreto.`,
    speaking: `Explica ${guide.title.toLowerCase()} con dos frases claras y añade una recomendación personal.`,
    prompt: `¿Qué idea resume mejor este tema de A2?`,
    options: [guide.summary, 'Una pregunta de matemáticas sin relación', 'Una instrucción técnica sin contexto'],
    correct: 0,
    culturePt: guide.culturalTip,
  };
};

const units = [
  {
    title: 'Volver a encontrarnos',
    culturePt: 'As formas de tratamento variam entre comunidades: tú é comum em muitos contextos informais, usted pode marcar distância ou cortesia, e vos é habitual em regiões como partes da Argentina e da América Central. Observe o uso local em vez de tratar uma forma como universal.',
    lessons: [
      {
        title: 'Mi vida ahora',
        goal: 'compartir información personal actual y retomar una conversación',
        focus: 'Revisión del presente regular e irregular para hablar de ocupación, residencia y actividades actuales.',
        words: [['trabajo', 'trabalho'], ['vivo', 'moro'], ['estudio', 'estudo'], ['últimamente', 'ultimamente']],
        example: 'Últimamente trabajo en casa y estudio español por la noche.',
        contrast: 'En español se dice trabajar en casa. Evita trasladar literalmente preposiciones del portugués cuando cambian con el verbo.',
        prompt: 'Completa: «Últimamente ___ en casa y estudio por la noche.»',
        options: ['trabajo', 'trabajando', 'trabajé'],
        correct: 0,
        writing: 'Escreva quatro frases sobre sua vida atual: trabalho, estudos, cidade e uma atividade recente.',
        speaking: 'Apresente sua rotina atual e faça duas perguntas para conhecer a rotina de outra pessoa.',
      },
      {
        title: 'Lo que me gusta y me interesa',
        goal: 'expresar gustos, intereses y preferencias con más precisión',
        focus: 'Verbos como gustar, encantar e interesar: el verbo concuerda con lo que gusta, no con la persona.',
        words: [['me encanta', 'adoro'], ['me interesa', 'me interessa'], ['me gustan', 'gosto de'], ['prefiero', 'prefiro']],
        example: 'Me interesan las películas históricas, pero prefiero las comedias.',
        contrast: 'Gustar no funciona como gostar seguido directamente de la persona: en español el objeto que agrada determina gustan o gusta.',
        prompt: 'Completa: «A mis amigos ___ las películas de aventura.»',
        options: ['les gustan', 'les gusta', 'los gustan'],
        correct: 0,
        writing: 'Liste três coisas que lhe agradam e duas que prefere. Explique pelo menos uma preferência.',
        speaking: 'Converse sobre música, filmes ou atividades. Pergunte «¿Qué tipo de… te gusta?» e reaja à resposta.',
      },
      {
        title: '¿Desde cuándo?',
        goal: 'describir duración y frecuencia en la vida cotidiana',
        focus: 'Expresiones de frecuencia y desde hace para indicar cuánto tiempo dura una situación que continúa.',
        words: [['desde hace', 'há / faz'], ['a menudo', 'com frequência'], ['casi nunca', 'quase nunca'], ['cada semana', 'toda semana']],
        example: 'Vivo en esta ciudad desde hace tres años y voy al centro cada semana.',
        contrast: 'Para una duración que llega hasta el presente, usa desde hace + período: desde hace tres años. No traduzcas há três anos como por tres años.',
        prompt: 'Elige la expresión correcta: «Vivo aquí ___ cinco años.»',
        options: ['desde hace', 'hace desde', 'durante'],
        correct: 0,
        writing: 'Descreva três hábitos e há quanto tempo você mora, trabalha ou estuda em algum lugar.',
        speaking: 'Compare hábitos com outra pessoa usando siempre, a menudo, a veces y casi nunca.',
      },
      {
        title: 'Ser, estar y parecer en contexto',
        goal: 'describir personas y estados sin traducir automáticamente del portugués',
        focus: 'Contraste funcional de ser y estar y uso de parecer para características, ubicación y estados.',
        words: [['ser amable', 'ser gentil'], ['estar cansado/a', 'estar cansado/a'], ['parecer', 'parecer'], ['se encuentra', 'encontra-se / está']],
        example: 'La nueva compañera parece tranquila, pero hoy está un poco nerviosa.',
        contrast: 'Una condición puede expresarse con estar aunque el portugués use ser: está cansada hoy. El contexto decide el verbo.',
        prompt: 'Completa: «Hoy Marta ___ nerviosa, pero normalmente ___ muy tranquila.»',
        options: ['está / es', 'es / está', 'está / está'],
        correct: 0,
        writing: 'Descreva uma pessoa em geral e explique como ela está hoje em uma situação específica.',
        speaking: 'Escolha uma pessoa conhecida e contraste duas características habituais com um estado de hoje.',
      },
      {
        title: 'Contar lo que hago cada día',
        goal: 'narrar hábitos y organizar una rutina con conectores sencillos',
        focus: 'Presente habitual, marcadores de frecuencia y conectores primero, después, luego y al final.',
        words: [['primero', 'primeiro'], ['después', 'depois'], ['luego', 'em seguida'], ['al final', 'no final']],
        example: 'Primero preparo el desayuno; después reviso mis mensajes y luego salgo.',
        contrast: 'Luego e después indicam sequência. Luego não é o mesmo que logo no sentido de em breve em todos os contextos.',
        prompt: 'Completa: «___ preparo el desayuno y después salgo de casa.»',
        options: ['Primero', 'Ayer', 'Todavía'],
        correct: 0,
        writing: 'Organize sua manhã em cinco etapas usando primeiro, depois, em seguida e no final.',
        speaking: 'Explique uma rotina diária sem ler. Use conectores para que a sequência fique clara.',
      },
    ],
  },
  {
    title: 'Personas y convivencia',
    culturePt: 'Descrições e elogios dependem do contexto e da relação entre as pessoas. Observe como a escolha entre tú, vos e usted muda de região para região e pratique descrições respeitosas, sem reduzir alguém a uma característica.',
    lessons: [
      {
        title: 'Describir el carácter y el aspecto',
        goal: 'describir físicamente a alguien y hablar de su personalidad',
        focus: 'Adjetivos descriptivos y concordancia de género y número con el sustantivo.',
        words: [['pelirrojo/a', 'ruivo/a'], ['simpático/a', 'simpático/a'], ['trabajador/a', 'trabalhador/a'], ['de estatura media', 'de estatura mediana']],
        example: 'Mis vecinos son muy amables y tienen dos hijos pequeños.',
        contrast: 'Los adjetivos deben concordar con el nombre: personas amables, vecino amable. No todos los adjetivos añaden -o para el femenino.',
        prompt: 'Elige la opción correcta: «Mis compañeras son muy ___.»',
        options: ['trabajadoras', 'trabajador', 'trabajadores'],
        correct: 0,
        writing: 'Descreva uma pessoa importante para você em cinco frases, incluindo aparência e personalidade.',
        speaking: 'Descreva alguém sem dizer o nome e deixe seu interlocutor adivinhar quem é.',
      },
      {
        title: 'Comparar personas y lugares',
        goal: 'comparar personas, objetos y lugares conocidos',
        focus: 'Comparativos de superioridad, inferioridad e igualdad: más/menos… que y tan… como.',
        words: [['más… que', 'mais… que'], ['menos… que', 'menos… que'], ['tan… como', 'tão… quanto'], ['mejor', 'melhor']],
        example: 'El barrio nuevo es más tranquilo que el centro y tan cómodo como el anterior.',
        contrast: 'Mejor e peor são formas irregulares. Usa tan + adjetivo + como, não tan de grande como.',
        prompt: 'Completa: «Mi calle es ___ tranquila ___ la avenida.»',
        options: ['más / que', 'tan / de', 'muy / como'],
        correct: 0,
        writing: 'Compare duas cidades, casas ou atividades usando três estruturas comparativas diferentes.',
        speaking: 'Compare sua cidade atual com outra que conhece. Inclua uma semelhança e uma diferença.',
      },
      {
        title: 'El más práctico del grupo',
        goal: 'destacar una persona o cosa dentro de un grupo',
        focus: 'Superlativos relativos con el/la más o menos + adjetivo + de y formas frecuentes como el mejor.',
        words: [['el más cercano', 'o mais próximo'], ['la menos ruidosa', 'a menos barulhenta'], ['el mejor', 'o melhor'], ['la peor', 'a pior']],
        example: 'Esta es la cafetería más tranquila de la zona y el café es de los mejores.',
        contrast: 'Para comparar dentro de um grupo, indique o grupo com de: la más grande de la familia.',
        prompt: 'Completa: «Es el restaurante ___ barato del barrio.»',
        options: ['más', 'muy', 'tan'],
        correct: 0,
        writing: 'Escolha um grupo (amigos, filmes ou lugares) e descreva quem ou o que é o mais/menos…',
        speaking: 'Recomende o melhor lugar de sua região e explique por que se destaca.',
      },
      {
        title: '¿Cuál prefieres?',
        goal: 'identificar y elegir entre personas y objetos',
        focus: 'Demostrativos este/ese/aquel y sus plurales según la distancia física o discursiva.',
        words: [['este', 'este'], ['esa', 'essa'], ['aquellos', 'aqueles'], ['¿cuál?', 'qual?']],
        example: 'Este abrigo es cómodo, pero prefiero aquella chaqueta azul.',
        contrast: 'Español también usa acentos diacríticos en pronombres solo si la norma y el contexto los justifican; este libro va sin tilde.',
        prompt: 'Completa señalando una silla que está cerca: «___ silla es más cómoda.»',
        options: ['Esta', 'Aquella', 'Esas'],
        correct: 0,
        writing: 'Descreva três objetos próximos, distantes e muito distantes usando demonstrativos.',
        speaking: 'Imagine uma vitrine e pergunte qual objeto a outra pessoa prefere: este, ese o aquel.',
      },
      {
        title: 'Lo mío, lo tuyo y lo nuestro',
        goal: 'hablar de pertenencias y relaciones con claridad',
        focus: 'Posesivos tónicos y átonos: mi casa / la casa mía, su familia / la familia de ellos.',
        words: [['mi propio', 'meu próprio'], ['la suya', 'a dela / a dele'], ['nuestros planes', 'nossos planos'], ['pertenecer a', 'pertencer a']],
        example: 'Nuestra habitación es pequeña; la suya tiene más luz y un balcón.',
        contrast: 'Su pode significar dele, dela ou deles. Se houver ambiguidade, esclareça com de + pessoa.',
        prompt: 'Completa: «Esa mochila no es mía; es ___.»',
        options: ['suya', 'suyo', 'sus'],
        correct: 0,
        writing: 'Compare seu espaço com o de outra pessoa usando pelo menos quatro possessivos.',
        speaking: 'Mostre ou imagine objetos de duas pessoas e explique de quem é cada um.',
      },
    ],
  },
  {
    title: 'Rutinas, bienestar y consejos',
    culturePt: 'Horários, refeições e rotinas mudam entre famílias, cidades e países. Ao conversar, pergunte sobre a rotina concreta da pessoa em vez de pressupor um único costume para todo o mundo hispânico.',
    lessons: [
      {
        title: 'Levantarse, prepararse y salir',
        goal: 'explicar acciones de la rutina personal en orden',
        focus: 'Verbos reflexivos frecuentes en presente y posición del pronombre antes del verbo conjugado.',
        words: [['despertarse', 'acordar-se'], ['ducharse', 'tomar banho'], ['vestirse', 'vestir-se'], ['acostarse', 'deitar-se']],
        example: 'Me despierto temprano, me visto rápido y salgo a las ocho.',
        contrast: 'Os verbos reflexivos em espanhol exigem o pronome correspondente: me levanto. Não omita o me por influência do português coloquial.',
        prompt: 'Completa: «Yo ___ despierto a las siete.»',
        options: ['me', 'se', 'te'],
        correct: 0,
        writing: 'Descreva sua rotina desde que acorda até sair de casa, usando cinco verbos reflexivos.',
        speaking: 'Conte sua rotina de manhã e compare com uma rotina de fim de semana.',
      },
      {
        title: 'Lo que está pasando ahora',
        goal: 'describir acciones en curso y diferenciarlas de hábitos',
        focus: 'Estar + gerundio para acciones en progreso frente al presente simple para rutinas y hechos generales.',
        words: [['está cocinando', 'está cozinhando'], ['están esperando', 'estão esperando'], ['ahora mismo', 'agora mesmo'], ['normalmente', 'normalmente']],
        example: 'Ahora mismo estamos preparando la cena; normalmente cenamos a las ocho.',
        contrast: 'O gerúndio espanhol termina em -ando ou -iendo; não forme *comiendo como no português.',
        prompt: 'Completa: «Ahora mis compañeros están ___ (leer).»',
        options: ['leyendo', 'leiendo', 'leían'],
        correct: 0,
        writing: 'Escreva três ações que estão acontecendo agora e três hábitos que você tem normalmente.',
        speaking: 'Observe o ambiente e diga o que as pessoas estão fazendo; depois compare com o que costumam fazer.',
      },
      {
        title: '¿Qué te duele?',
        goal: 'explicar molestias comunes y pedir ayuda básica',
        focus: 'Doler como gustar: me duele + singular / me duelen + plural, con vocabulario del cuerpo.',
        words: [['me duele la cabeza', 'estou com dor de cabeça'], ['me duelen los pies', 'meus pés doem'], ['la garganta', 'a garganta'], ['tener fiebre', 'estar com febre']],
        example: 'Me duele la garganta y también me duelen los oídos.',
        contrast: 'En español el dolor se expresa con doler: me duele la cabeza. Não use *tengo dolor de la cabeza.',
        prompt: 'Completa: «A Julia ___ los hombros después del entrenamiento.»',
        options: ['le duelen', 'le duele', 'la duelen'],
        correct: 0,
        writing: 'Escreva um diálogo curto para explicar dois sintomas e responder com uma recomendação simples.',
        speaking: 'Faça o papel de paciente e explique quando começou a dor e como se sente.',
      },
      {
        title: 'Dar recomendaciones saludables',
        goal: 'dar consejos sencillos para situaciones cotidianas',
        focus: 'Tener que, deber y hay que + infinitivo para expresar obligación o recomendación con distintos grados.',
        words: [['deberías descansar', 'você deveria descansar'], ['tienes que beber', 'você tem que beber'], ['hay que dormir', 'é preciso dormir'], ['conviene', 'convém']],
        example: 'Si te duele la cabeza, deberías descansar y beber agua.',
        contrast: 'Hay que é impessoal; tener que concorda com a pessoa: tengo que descansar, hay que descansar.',
        prompt: 'Elige un consejo natural: «Estás muy cansado; ___ dormir más.»',
        options: ['deberías', 'tienes', 'hay'],
        correct: 0,
        writing: 'Crie quatro recomendações para alguém que quer dormir melhor e se movimentar mais.',
        speaking: 'Dê conselhos para uma pessoa com pouco tempo, muito cansaço ou uma rotina corrida.',
      },
      {
        title: 'Pedir que alguien haga algo',
        goal: 'hacer peticiones e instrucciones informales con cortesía',
        focus: 'Imperativo afirmativo regular de tú y formas de uso frecuente para pedir acciones simples.',
        words: [['mira', 'olhe'], ['abre', 'abra'], ['escribe', 'escreva'], ['ven', 'venha']],
        example: 'Abre la ventana, por favor, y mira si ya llegó el autobús.',
        contrast: 'O imperativo muda conforme o tratamento e a intenção. Use por favor para suavizar um pedido direto.',
        prompt: 'Completa el pedido informal: «___ la puerta, por favor.» (abrir)',
        options: ['Abre', 'Abrís', 'Abres'],
        correct: 0,
        writing: 'Escreva instruções simples para preparar uma mesa ou organizar uma pequena atividade.',
        speaking: 'Dê três instruções a um colega e peça que ele faça uma tarefa passo a passo.',
      },
    ],
  },
  {
    title: 'Moverse por la ciudad',
    culturePt: 'O transporte urbano tem nomes diferentes conforme o lugar: ônibus pode ser autobús, colectivo ou guagua, entre outras opções regionais. Confirme qual palavra se usa no destino e acompanhe as instruções locais.',
    lessons: [
      {
        title: '¿Dónde queda?',
        goal: 'preguntar y explicar dónde están lugares de la ciudad',
        focus: 'Estar y quedar para localizar lugares; expresiones delante de, detrás de, al lado de y entre.',
        words: [['queda cerca', 'fica perto'], ['enfrente de', 'em frente a'], ['a la derecha', 'à direita'], ['entre… y…', 'entre… e…']],
        example: 'La farmacia queda enfrente del banco, entre la plaza y el mercado.',
        contrast: 'Para localizar, usa estar o quedar según el contexto. Em espanhol, enfrente de não leva a antes do lugar.',
        prompt: 'Completa: «La parada está ___ la farmacia y el banco.»',
        options: ['entre', 'desde', 'hacia'],
        correct: 0,
        writing: 'Descreva como encontrar dois lugares a partir de um ponto conhecido.',
        speaking: 'Pergunte onde fica um serviço e confirme a resposta repetindo a localização.',
      },
      {
        title: 'Seguir instrucciones',
        goal: 'entender y dar indicaciones para llegar a un destino',
        focus: 'Imperativos frecuentes de movimiento y conectores espaciales para orientar a un visitante.',
        words: [['sigue recto', 'siga em frente'], ['gira', 'vire'], ['cruza', ' atravesse'], ['la esquina', 'a esquina']],
        example: 'Sigue recto hasta la esquina, gira a la izquierda y cruza la avenida.',
        contrast: 'A esquina em português pode ser a esquina; o espanhol usa la esquina, mas en la esquina para indicar o local.',
        prompt: 'Completa: «___ la calle y verás el museo a la derecha.» (cruzar)',
        options: ['Cruza', 'Cruzas', 'Cruce'],
        correct: 0,
        writing: 'Dê instruções para ir de sua casa até um local conhecido, usando três comandos.',
        speaking: 'Explique um caminho em um mapa imaginário e verifique se a pessoa entendeu.',
      },
      {
        title: 'En autobús y en metro',
        goal: 'usar transporte público e compreender informações básicas de viagem',
        focus: 'Preguntar por líneas, paradas, transbordos y duración; uso de tomar, bajar y cambiar.',
        words: [['hacer transbordo', 'fazer baldeação'], ['bajarse en', 'descer em'], ['la parada', 'o ponto'], ['el billete', 'a passagem']],
        example: 'Toma la línea dos y bájate en la tercera parada; allí haces transbordo.',
        contrast: 'Billete e boleto variam por região; conhece variantes sem assumir que uma única palavra é universal.',
        prompt: 'Completa: «Para llegar al centro, tienes que ___ en la estación principal.»',
        options: ['bajarte', 'subirte de', 'salirte a'],
        correct: 0,
        writing: 'Planeje uma viagem curta de ônibus ou metrô indicando linha, parada e duração.',
        speaking: 'Pergunte a alguém qual linha deve pegar e em que parada precisa descer.',
      },
      {
        title: 'Preguntar con cortesía',
        goal: 'pedir información y aclaraciones de manera cordial',
        focus: 'Poder + infinitivo en preguntas corteses y expresiones para pedir repetición o confirmar.',
        words: [['¿podría decirme…?', 'poderia me dizer…?'], ['¿me puede ayudar?', 'pode me ajudar?'], ['¿cómo llego?', 'como chego?'], ['¿puede repetir?', 'pode repetir?']],
        example: 'Disculpe, ¿podría decirme cómo llego a la estación?',
        contrast: 'O pronome me pode aparecer antes do verbo conjugado: ¿me puede ayudar? ou unido ao infinitivo: ¿puede ayudarme?',
        prompt: 'Elige la petición más cortés para una persona desconocida.',
        options: ['¿Podría indicarme el camino?', 'Dime el camino ahora.', '¿Tú sabe camino?'],
        correct: 0,
        writing: 'Escreva três perguntas educadas para pedir uma direção, um horário e uma repetição.',
        speaking: 'Peça informações a um funcionário e confirme o caminho com uma pergunta de checagem.',
      },
      {
        title: 'Un día de excursión',
        goal: 'combinar horarios, desplazamientos y actividades en una salida',
        focus: 'Expresiones de tiempo y secuenciadores para organizar un itinerario sencillo.',
        words: [['a primera hora', 'bem cedo'], ['a mediodía', 'ao meio-dia'], ['por la tarde', 'à tarde'], ['antes de volver', 'antes de voltar']],
        example: 'Salimos a primera hora, visitamos el museo y volvemos antes de que anochezca.',
        contrast: 'Salimos (presente) pode expressar um plano próximo quando há horário ou contexto; não é necessário usar futuro em toda previsão.',
        prompt: 'Completa: «Visitamos el mercado por la mañana y ___ vamos al museo.»',
        options: ['por la tarde', 'desde la tarde', 'durante la tarde de'],
        correct: 0,
        writing: 'Monte um itinerário de um dia com horários aproximados, transporte e três atividades.',
        speaking: 'Convide alguém para uma excursão, combine o horário e proponha uma alternativa.',
      },
    ],
  },
  {
    title: 'Historias de ayer',
    culturePt: 'Memórias pessoais podem ser contadas com diferentes graus de detalhe e referências familiares. Use os tempos do passado para situar a história, mas deixe que cada pessoa escolha quais lembranças quer compartilhar.',
    lessons: [
      {
        title: 'Ayer hice muchas cosas',
        goal: 'relatar acciones terminadas en un momento pasado',
        focus: 'Pretérito indefinido regular de verbos -ar, -er e -ir e marcadores como ayer y la semana pasada.',
        words: [['ayer', 'ontem'], ['el sábado pasado', 'sábado passado'], ['visité', 'visitei'], ['comimos', 'comemos']],
        example: 'Ayer visité a mis primos, comimos juntos y volvimos tarde.',
        contrast: 'A forma comimos pode ser presente ou passado; o marcador de tempo e o contexto tornam o significado claro.',
        prompt: 'Completa: «El domingo pasado nosotros ___ en casa.» (comer)',
        options: ['comimos', 'comemos', 'comíamos'],
        correct: 0,
        writing: 'Conte em seis frases o que fez ontem usando verbos regulares no passado.',
        speaking: 'Conte uma atividade concluída no último fim de semana e pergunte pela experiência da outra pessoa.',
      },
      {
        title: 'Un viaje inolvidable',
        goal: 'contar una secuencia de viaje terminada',
        focus: 'Pretérito indefinido de ir y ser: fui, fuiste, fue, fuimos, fueron.',
        words: [['fui a', 'fui a'], ['estuvimos', 'estivemos'], ['llegamos', 'chegamos'], ['de regreso', 'na volta']],
        example: 'Fuimos a la costa, estuvimos tres días y regresamos el lunes.',
        contrast: 'Fui pode ser forma de ir ou ser; o complemento resolve o sentido: fui a Lima / fui estudiante.',
        prompt: 'Completa: «El año pasado mis amigas ___ a Chile.»',
        options: ['fueron', 'iban', 'van'],
        correct: 0,
        writing: 'Descreva uma viagem real ou imaginária com destino, duração e três momentos.',
        speaking: 'Conte para onde foi, com quem viajou e o que mais gostou de fazer.',
      },
      {
        title: 'Lo que pasó primero',
        goal: 'narrar hechos pasados y conectar una secuencia',
        focus: 'Marcadores de secuencia y pretérito indefinido de hacer, tener y estar.',
        words: [['primero', 'primeiro'], ['de repente', 'de repente'], ['entonces', 'então'], ['por fin', 'finalmente']],
        example: 'Primero tuvimos un problema con el mapa; entonces preguntamos y por fin llegamos.',
        contrast: 'Então pode significar então/nesse caso ou naquele momento; use entonces conforme a relação entre as ideias.',
        prompt: 'Completa: «No encontrábamos la dirección; ___ preguntamos a una vecina.»',
        options: ['entonces', 'todavía', 'mientras'],
        correct: 0,
        writing: 'Escreva uma história curta com um problema inesperado e use quatro marcadores de sequência.',
        speaking: 'Conte um imprevisto e explique o que aconteceu primeiro, depois e finalmente.',
      },
      {
        title: 'Cuando era pequeño',
        goal: 'describir personas, lugares y costumbres en el pasado',
        focus: 'Pretérito imperfecto regular para hábitos y descripciones; contraste inicial con hechos terminados.',
        words: [['de niño/a', 'quando criança'], ['solía', 'costumava'], ['cada verano', 'todo verão'], ['había', 'havia']],
        example: 'Cuando era pequeña, vivía cerca del mar y jugaba allí cada verano.',
        contrast: 'O imperfeito descreve contexto ou hábito passado; o indefinido apresenta um acontecimento fechado.',
        prompt: 'Completa: «Cuando ___ niño, visitaba a mis abuelos.»',
        options: ['era', 'fui', 'soy'],
        correct: 0,
        writing: 'Descreva sua infância com duas características, um lugar e um hábito que tinha.',
        speaking: 'Compare uma brincadeira ou hábito de infância com o que faz hoje.',
      },
      {
        title: 'Una historia con contexto',
        goal: 'combinar contexto y acontecimiento en una narración breve',
        focus: 'Imperfecto para el fondo de la historia e indefinido para el hecho que interrumpe o avanza la acción.',
        words: [['mientras', 'enquanto'], ['de pronto', 'de repente'], ['sonó', 'tocou'], ['estaba lloviendo', 'estava chovendo']],
        example: 'Mientras caminábamos por la plaza, empezó a llover y entramos en una cafetería.',
        contrast: 'Enquanto uma ação estava em curso, outra pode interrompê-la: caminábamos cuando empezó a llover.',
        prompt: 'Completa: «Mientras ___, sonó el teléfono.»',
        options: ['cenábamos', 'cenamos ayer', 'cenaremos'],
        correct: 0,
        writing: 'Crie uma narrativa curta usando enquanto para o contexto e um fato que aconteceu de repente.',
        speaking: 'Conte uma lembrança usando «estaba… cuando…» para ligar contexto e acontecimento.',
      },
    ],
  },
  {
    title: 'Experiencias y recuerdos',
    culturePt: 'O pretérito perfecto e o indefinido podem distribuir-se de modo diferente entre variedades do espanhol. Em uma conversa real, observe os marcadores temporais e o uso da comunidade com que você está falando.',
    lessons: [
      {
        title: 'Un cambio importante',
        goal: 'describir un cambio personal y comparar el antes con el ahora',
        focus: 'Antes, ahora, ya no y todavía para explicar cambios y situaciones que evolucionan.',
        words: [['antes', 'antes'], ['ahora', 'agora'], ['ya no', 'já não'], ['todavía', 'ainda']],
        example: 'Antes vivía lejos del trabajo; ahora vivo cerca y ya no tomo dos autobuses.',
        contrast: 'Ya no comunica que uma situação deixou de acontecer; todavía indica que continua ou permanece.',
        prompt: 'Completa: «Antes tomaba café por la noche; ___ lo tomo porque no duermo bien.»',
        options: ['ya no', 'todavía', 'alguna vez'],
        correct: 0,
        writing: 'Compare sua rotina ou sua casa de antes com a situação atual usando antes, ahora, ya no e todavía.',
        speaking: 'Explique uma mudança importante e diga o que continua igual.',
      },
      {
        title: '¿Alguna vez has…?',
        goal: 'preguntar y responder sobre experiencias de la vida',
        focus: 'Pretérito perfecto con haber + participio para experiencias conectadas con el presente.',
        words: [['¿alguna vez?', 'alguma vez?'], ['he probado', 'experimentei'], ['nunca he visto', 'nunca vi'], ['ya he estado', 'já estive']],
        example: '¿Alguna vez has probado comida mexicana? Sí, la he probado dos veces.',
        contrast: 'O uso do pretérito perfeito varia entre regiões. A situação comunicativa e a variedade local influenciam a escolha.',
        prompt: 'Completa: «¿___ visitado alguna vez Madrid?»',
        options: ['Has', 'Has de', 'Estás'],
        correct: 0,
        writing: 'Escreva três perguntas sobre experiências e responda duas com he/has + particípio.',
        speaking: 'Faça uma entrevista de experiências usando alguma vez, nunca, ya e todavía no.',
      },
      {
        title: 'Ya, todavía no y alguna vez',
        goal: 'indicar si una experiencia ya ocurrió o sigue pendiente',
        focus: 'Posición y uso de ya y todavía no con el pretérito perfecto.',
        words: [['ya', 'já'], ['todavía no', 'ainda não'], ['alguna vez', 'alguma vez'], ['recientemente', 'recentemente']],
        example: 'Ya he reservado el hotel, pero todavía no he comprado los billetes.',
        contrast: 'Todavía no costuma aparecer com sentido negativo antes do particípio: todavía no he terminado.',
        prompt: 'Completa: «El tren sale en una hora y ___ no hemos preparado las maletas.»',
        options: ['todavía', 'ya de', 'alguna'],
        correct: 0,
        writing: 'Liste tarefas já feitas e tarefas que ainda não fez para preparar uma viagem.',
        speaking: 'Pergunte o que uma pessoa já fez hoje e o que ainda não terminou.',
      },
      {
        title: 'Participios que no siguen la regla',
        goal: 'reconocer participios frecuentes en experiencias y noticias personales',
        focus: 'Participios irregulares de abrir, decir, escribir, hacer, poner, ver y volver.',
        words: [['hecho', 'feito'], ['escrito', 'escrito'], ['abierto', 'aberto'], ['visto', 'visto']],
        example: 'He escrito a mi amiga, he abierto el correo y he visto sus fotos.',
        contrast: 'Dizer é decir; seu particípio é dicho. Evita formas inventadas como *decido no sentido de dito.',
        prompt: 'Elige el participio correcto: «¿Has ___ la puerta?» (abrir)',
        options: ['abierto', 'abrido', 'abrando'],
        correct: 0,
        writing: 'Escreva quatro frases sobre coisas que já fez usando quatro particípios irregulares.',
        speaking: 'Conte uma experiência recente e inclua pelo menos dois particípios irregulares.',
      },
      {
        title: '¿Qué hiciste el fin de semana?',
        goal: 'elegir el pasado según el periodo y la variedad de español',
        focus: 'Contraste introductorio entre pretérito perfecto e indefinido con marcadores temporales explícitos.',
        words: [['esta semana', 'esta semana'], ['el año pasado', 'no ano passado'], ['hoy', 'hoje'], ['en 2022', 'em 2022']],
        example: 'Esta semana he trabajado mucho; el sábado pasado descansé con mis amigos.',
        contrast: 'Hoy ou esta semana podem favorecer o perfeito em algumas variedades; ontem ou em 2022 pedem normalmente o indefinido.',
        prompt: 'Completa: «En 2022 ___ en Buenos Aires.»',
        options: ['viví', 'he vivido', 'vivo'],
        correct: 0,
        writing: 'Relate uma experiência recente e outra em um período passado já encerrado.',
        speaking: 'Conte algo que fez hoje e algo marcante que aconteceu em um ano passado.',
      },
    ],
  },
  {
    title: 'Comer, comprar y resolver',
    culturePt: 'Em mercados e restaurantes, fórmulas de cortesia e práticas de atendimento variam por região e estabelecimento. Observe a situação, cumprimente, faça o pedido com clareza e adapte o tratamento ao interlocutor.',
    lessons: [
      {
        title: 'En el mercado',
        goal: 'comprar alimentos y preguntar cantidades y precios',
        focus: 'Cuantificadores y medidas: algo de, un kilo de, una botella de, bastante y demasiado.',
        words: [['medio kilo', 'meio quilo'], ['una docena', 'uma dúzia'], ['un poco de', 'um pouco de'], ['¿cuánto cuesta?', 'quanto custa?']],
        example: 'Quisiera medio kilo de tomates y una botella de aceite, por favor.',
        contrast: 'Use de depois da quantidade: un kilo de manzanas. Não omita a preposição por influência do português.',
        prompt: 'Completa: «Necesito una botella ___ agua.»',
        options: ['de', 'a', 'por'],
        correct: 0,
        writing: 'Faça uma lista de compras com quantidades e escreva um diálogo com o vendedor.',
        speaking: 'Compre ingredientes para uma refeição, confirme o preço e peça uma quantidade diferente.',
      },
      {
        title: 'Pedir en un restaurante',
        goal: 'elegir un plato, pedir con cortesía y solicitar la cuenta',
        focus: 'Quisiera, para mí y ¿me trae…? como fórmulas corteses para pedir comida.',
        words: [['de primero', 'como entrada'], ['de segundo', 'como prato principal'], ['sin cebolla', 'sem cebola'], ['la cuenta', 'a conta']],
        example: 'Para mí, la sopa de verduras, por favor. ¿Me trae agua sin gas?',
        contrast: 'Quisiera soa cortês e natural para pedidos. Quiero é possível, mas pode soar mais direto conforme a situação.',
        prompt: 'Elige el pedido más cortés en un restaurante.',
        options: ['Quisiera la sopa, por favor.', 'Dame sopa ya.', 'Yo quiero de la sopa.'],
        correct: 0,
        writing: 'Escreva seu pedido completo: entrada ou prato, bebida, uma preferência e a conta.',
        speaking: 'Simule uma conversa entre cliente e garçom; pergunte ingredientes e peça a conta.',
      },
      {
        title: '¿Cuánto vale?',
        goal: 'preguntar, entender y comparar precios',
        focus: 'Cuánto/cuánta/cuántos/cuántas y expresiones con costar y valer.',
        words: [['¿cuánto vale?', 'quanto custa?'], ['cuesta veinte', 'custa vinte'], ['más barato', 'mais barato'], ['la oferta', 'a oferta']],
        example: '¿Cuánto cuestan estas botas? Cuestan menos que las negras.',
        contrast: 'Cuánto concorda com o substantivo: cuánto dinero, cuánta agua, cuántos libros, cuántas ofertas.',
        prompt: 'Completa: «¿___ cuestan las entradas?»',
        options: ['Cuánto', 'Cuántas', 'Cuántos'],
        correct: 2,
        writing: 'Compare preços de três produtos e escolha o melhor custo para uma situação.',
        speaking: 'Pergunte o preço, confirme uma promoção e compare dois itens.',
      },
      {
        title: 'Tallas, colores y devoluciones',
        goal: 'resolver una compra de ropa y explicar un problema sencillo',
        focus: 'Demostrativos, concordancia de adjetivos y frases útiles para probar o devolver una prenda.',
        words: [['¿me lo puedo probar?', 'posso experimentar?'], ['me queda grande', 'fica grande em mim'], ['la talla', 'o tamanho'], ['devolver', 'devolver']],
        example: 'La chaqueta me queda grande; ¿puedo probarme una talla más pequeña?',
        contrast: 'Quedar bien/mal significa servir ou vestir bem. Ficar roupa em português não se traduz sempre por ficar.',
        prompt: 'Completa: «Estos zapatos me ___ pequeños; necesito otra talla.»',
        options: ['quedan', 'queda', 'quedo'],
        correct: 0,
        writing: 'Escreva uma troca de mensagens para pedir outra numeração e explicar uma devolução.',
        speaking: 'Peça para experimentar uma peça e explique ao vendedor como ficou.',
      },
      {
        title: 'Resolver un problema cotidiano',
        goal: 'explicar un inconveniente y solicitar una solución',
        focus: 'Pretérito perfecto e indefinido en reclamos sencillos; poder y necesitar para proponer soluciones.',
        words: [['se ha roto', 'quebrou'], ['no funciona', 'não funciona'], ['necesito cambiarlo', 'preciso trocá-lo'], ['el recibo', 'o recibo']],
        example: 'El aparato no funciona; lo compré ayer y necesito cambiarlo.',
        contrast: 'Objeto direto masculino: lo compré. O pronome vem antes do verbo conjugado ou unido ao infinitivo: necesito cambiarlo.',
        prompt: 'Completa: «La cafetera no funciona; ___ compré ayer.»',
        options: ['la', 'lo', 'le'],
        correct: 0,
        writing: 'Descreva um problema com uma compra e proponha uma solução educada.',
        speaking: 'Explique um defeito e pergunte se pode trocar, reparar ou receber reembolso.',
      },
    ],
  },
  {
    title: 'Planes y celebraciones',
    culturePt: 'As estações acontecem em épocas opostas nos dois hemisférios, e o clima local influencia festas e planos. Ao combinar uma atividade, especifique o mês ou a data para evitar ambiguidades.',
    lessons: [
      {
        title: 'Hacer planes según la estación',
        goal: 'proponer actividades y planes adecuados para distintas épocas del año',
        focus: 'Estaciones, meses y expresiones de tiempo para situar planes próximos.',
        words: [['en primavera', 'na primavera'], ['el mes que viene', 'mês que vem'], ['durante las vacaciones', 'durante as férias'], ['a principios de', 'no começo de']],
        example: 'El mes que viene vamos a viajar; en primavera preferimos hacer excursiones.',
        contrast: 'Las estaciones no suelen llevar mayúscula en español: primavera, verano, otoño e invierno.',
        prompt: 'Completa: «___ invierno suele hacer más frío en esta región.»',
        options: ['En', 'A', 'Por el de'],
        correct: 0,
        writing: 'Planeje uma atividade para cada estação e indique em que mês poderia acontecer.',
        speaking: 'Sugira um passeio para a próxima estação e explique por que o escolheu.',
      },
      {
        title: 'Planes para este fin de semana',
        goal: 'hablar de intenciones y planes próximos',
        focus: 'Ir a + infinitivo y marcadores de futuro próximo.',
        words: [['voy a visitar', 'vou visitar'], ['este fin de semana', 'neste fim de semana'], ['el próximo', 'no próximo'], ['pensar en', 'pensar em']],
        example: 'Este fin de semana voy a visitar a mi hermana y vamos a cocinar juntos.',
        contrast: 'Depois de ir a, use infinitivo: voy a salir. Não use *voy salir nem *voy a salgo.',
        prompt: 'Completa: «Mañana nosotros ___ a conocer el centro.»',
        options: ['vamos', 'vamos de', 'iremos a'],
        correct: 0,
        writing: 'Planeje seu fim de semana em quatro frases usando ir a + infinitivo.',
        speaking: 'Conte seus planos e pergunte o que seus amigos vão fazer.',
      },
      {
        title: 'Invitar, aceptar y proponer otra fecha',
        goal: 'invitar a alguien y responder con cortesía',
        focus: '¿Te apetece…?, ¿quieres…? y respuestas para aceptar, rechazar o proponer alternativa.',
        words: [['¿te apetece?', 'você está a fim?'], ['me encantaría', 'adoraria'], ['lo siento', 'sinto muito'], ['¿qué tal el sábado?', 'que tal sábado?']],
        example: '¿Te apetece cenar el viernes? Me encantaría, pero el sábado me viene mejor.',
        contrast: 'Me viene bien significa que um horário é conveniente; não se traduz literalmente como vem bem.',
        prompt: 'Elige una respuesta amable para rechazar una invitación.',
        options: ['Lo siento, no puedo; ¿te parece el sábado?', 'No. No insistas.', 'Yo no gustar viernes.'],
        correct: 0,
        writing: 'Convide alguém para uma atividade, aceite ou recuse e proponha outro horário.',
        speaking: 'Faça um convite e negocie uma data que funcione para as duas pessoas.',
      },
      {
        title: 'El tiempo y lo que vamos a hacer',
        goal: 'describir el tiempo y ajustar planes sencillos',
        focus: 'Hacer, estar y haber en expresiones meteorológicas; futuro próximo para cambiar un plan.',
        words: [['hace buen tiempo', 'faz bom tempo'], ['está nublado', 'está nublado'], ['hay tormenta', 'há tempestade'], ['llevar un paraguas', 'levar um guarda-chuva']],
        example: 'Está nublado y va a llover, así que vamos a llevar paraguas.',
        contrast: 'Use hace frío/calor, está nublado e hay viento según a expressão. Evite generalizar estar para todo clima.',
        prompt: 'Completa: «Hoy ___ mucho frío; ponte un abrigo.»',
        options: ['hace', 'está', 'hay de'],
        correct: 0,
        writing: 'Consulte um clima imaginário para dois dias e proponha atividades adequadas.',
        speaking: 'Descreva a previsão e mude um plano ao descobrir que vai chover.',
      },
      {
        title: 'Una fiesta en casa',
        goal: 'organizar una reunión y repartir tareas',
        focus: 'Tener que y poder para coordinar tareas, cantidades y preparativos.',
        words: [['poner la mesa', 'arrumar a mesa'], ['traer algo', 'trazer algo'], ['encargarse de', 'ficar responsável por'], ['los invitados', 'os convidados']],
        example: 'Yo voy a poner la mesa y tú puedes traer algo para beber.',
        contrast: 'Traer é trazer para onde está quem fala; llevar é levar para outro lugar. Observe o ponto de referência.',
        prompt: 'Completa: «Yo llevo el postre y tú ___ las bebidas.»',
        options: ['traes', 'llevas a', 'traiga'],
        correct: 0,
        writing: 'Organize uma festa pequena e distribua pelo menos quatro tarefas entre amigos.',
        speaking: 'Combine quem traz comida, quem prepara o espaço e a que horas chegam os convidados.',
      },
    ],
  },
  {
    title: 'Contar, conectar y comprender',
    culturePt: 'O uso de pronomes de objeto pode variar entre regiões e registros; por exemplo, o leísmo é característico de algumas variedades. Aprenda primeiro a estrutura geral e reconheça as formas locais sem presumir que todos falam igual.',
    lessons: [
      {
        title: '¿Por qué y para qué?',
        goal: 'explicar causas sencillas y expresar objetivos',
        focus: 'Contraste entre por (causa, motivo o intercambio) y para (finalidad o destinatario).',
        words: [['por eso', 'por isso'], ['para aprender', 'para aprender'], ['por la mañana', 'de manhã'], ['para ti', 'para você']],
        example: 'Estudio español para viajar y practico cada día porque quiero hablar con más confianza.',
        contrast: 'Para geralmente aponta a finalidade ou o destino; por pode indicar causa ou meio. A escolha depende da relação de sentido.',
        prompt: 'Completa: «Ahorro dinero ___ viajar en verano.»',
        options: ['para', 'por', 'desde'],
        correct: 0,
        writing: 'Explique por que estuda espanhol e para que pretende usá-lo.',
        speaking: 'Conte uma decisão e distinga seu motivo do objetivo que quer alcançar.',
      },
      {
        title: 'Lo, la, los y las en conversación',
        goal: 'evitar repetir nombres ya conocidos en una conversación',
        focus: 'Pronombres de objeto directo lo, la, los, las delante del verbo conjugado o unidos al infinitivo.',
        words: [['lo compré', 'comprei-o'], ['la conozco', 'conheço-a'], ['los invité', 'convidei-os'], ['quiero probarla', 'quero experimentá-la']],
        example: '¿Tienes la guía? Sí, la compré ayer y quiero leerla esta noche.',
        contrast: 'La substitui guía, feminino singular; lo substitui un libro. Escolha o pronome pelo objeto, não pela pessoa.',
        prompt: 'Sustituye «las entradas»: «¿Compraste las entradas?» «Sí, ___ compré.»',
        options: ['las', 'lo', 'les'],
        correct: 0,
        writing: 'Reescreva cinco frases substituindo o objeto repetido por lo, la, los ou las.',
        speaking: 'Descreva compras ou tarefas recentes evitando repetir o nome do objeto em cada frase.',
      },
      {
        title: 'Contar una anécdota con pronombres',
        goal: 'narrar una experiencia breve manteniendo claro quién recibe algo',
        focus: 'Pronombres de objeto indirecto me, te, le, nos, les y estructuras frecuentes dar/decir/enviar algo a alguien.',
        words: [['le conté', 'contei a ele/ela'], ['me mandó', 'me enviou'], ['les dimos', 'demos a eles/elas'], ['a mi amiga', 'à minha amiga']],
        example: 'Le mandé una foto a mi amiga y ella me respondió enseguida.',
        contrast: 'O objeto indireto marca quem recebe: le mandé una foto. É possível repetir a pessoa para dar clareza.',
        prompt: 'Completa: «A mis padres ___ envié las fotos del viaje.»',
        options: ['les', 'los', 'las'],
        correct: 0,
        writing: 'Conte uma troca de mensagens ou um presente usando quatro pronomes de objeto indireto.',
        speaking: 'Relate a quem contou uma novidade, o que enviou e como a pessoa respondeu.',
      },
      {
        title: 'Un lugar que recomiendo',
        goal: 'describir y recomendar lugares con información conectada',
        focus: 'Que como relativo sencillo para añadir información a una persona, cosa o lugar.',
        words: [['un lugar que', 'um lugar que'], ['la calle donde', 'a rua onde'], ['que tiene', 'que tem'], ['recomendar', 'recomendar']],
        example: 'Te recomiendo una cafetería que tiene una terraza y está cerca del parque.',
        contrast: 'Que não leva acento quando conecta uma descrição: un lugar que conozco. Qué com acento aparece em perguntas ou exclamações.',
        prompt: 'Completa: «Es un barrio ___ tiene muchos parques.»',
        options: ['que', 'quien', 'donde que'],
        correct: 0,
        writing: 'Recomende um lugar usando que para descrever pelo menos dois detalhes.',
        speaking: 'Apresente um lugar que conhece e explique para quem e por que o recomenda.',
      },
    ],
  },
  {
    title: 'Proyecto: una experiencia en español',
    culturePt: 'Neste projeto, escolha uma experiência de uma comunidade concreta e apresente-a sem generalizar para todos os países hispanofalantes. Diferencie o que você viveu, o que pesquisou e o que ainda quer perguntar.',
    lessons: [
      {
        title: 'Preparar una historia personal',
        goal: 'seleccionar hechos y organizar una narración personal comprensible',
        focus: 'Revisión de indefinido para hechos terminados e imperfecto para contexto y hábitos.',
        words: [['al principio', 'no começo'], ['en aquella época', 'naquela época'], ['un día', 'um dia'], ['desde entonces', 'desde então']],
        example: 'En aquella época vivía en Recife; un día conocí a una viajera y desde entonces somos amigas.',
        contrast: 'Use o imperfeito para o cenário ou hábito e o indefinido para o evento que faz a história avançar.',
        prompt: 'Completa: «Cuando ___ en Recife, conocí a mis mejores amigos.»',
        options: ['vivía', 'viví ayer', 'vivo'],
        correct: 0,
        writing: 'Planeje uma história pessoal com cenário, acontecimento e resultado, sem escrever a versão final ainda.',
        speaking: 'Conte o plano da sua história em três partes: contexto, acontecimento e consequência.',
      },
      {
        title: 'Describir una experiencia inolvidable',
        goal: 'explicar una experiencia pasada con detalles y reacciones',
        focus: 'Conectores temporales, adjetivos y contraste de pasados para elaborar una experiencia.',
        words: [['me sorprendió', 'me surpreendeu'], ['lo pasé bien', 'me diverti'], ['fue emocionante', 'foi emocionante'], ['recuerdo que', 'lembro que']],
        example: 'Lo pasé muy bien en el festival; llovía, pero la música continuó toda la noche.',
        contrast: 'Lo pasé bien significa que me diverti. Não confunda pasar com passar em todos os usos do português.',
        prompt: 'Elige la frase que combina contexto y evento pasado correctamente.',
        options: ['Llovía cuando empezó el concierto.', 'Llovió cada día cuando era niño siempre.', 'Llover estaba cuando empezó.'],
        correct: 0,
        writing: 'Escreva um parágrafo sobre uma experiência marcante e inclua sentimentos e detalhes.',
        speaking: 'Conte uma experiência e diga o que a tornou especial ou inesperada.',
      },
      {
        title: 'Revisar y mejorar un texto',
        goal: 'revisar un texto breve para que sea más claro y correcto',
        focus: 'Concordancia, marcadores de secuencia, pronombres de objeto y revisión de falsos cognados frecuentes.',
        words: [['sin embargo', 'no entanto'], ['por eso', 'por isso'], ['revisar', 'revisar'], ['el éxito', 'o sucesso']],
        example: 'Revisé el texto, corregí los acentos y, por eso, ahora se entiende mejor.',
        contrast: 'Éxito significa sucesso; esquisito se traduce normalmente como raro o extraño, no como exquisito.',
        prompt: '¿Qué opción usa «éxito» con el significado correcto?',
        options: ['La película fue un éxito.', 'La sopa es un éxito de sabor.', 'Estoy éxito en casa.'],
        correct: 0,
        writing: 'Revise seu texto: marque verbos, conectores, concordância e palavras que parecem iguais ao português.',
        speaking: 'Explique uma mudança que fez para tornar seu texto mais claro.',
      },
      {
        title: 'Presentar y responder preguntas',
        goal: 'presentar una experiencia breve y responder preguntas sencillas',
        focus: 'Organización de una presentación corta y expresiones para pedir aclaración o reformular.',
        words: [['en primer lugar', 'em primeiro lugar'], ['por ejemplo', 'por exemplo'], ['en resumen', 'em resumo'], ['¿puedes aclarar?', 'pode esclarecer?']],
        example: 'En primer lugar, voy a explicar el viaje; después voy a contar qué aprendí y, para terminar, voy a decir por qué lo recomiendo.',
        contrast: 'Em espanhol, resumen se escreve com um único m. Evite a grafia influenciada por resumo.',
        prompt: 'Elige una expresión para introducir un ejemplo.',
        options: ['Por ejemplo', 'A pesar que', 'En primer lugar de'],
        correct: 0,
        writing: 'Prepare uma apresentação de um minuto com abertura, dois detalhes e uma conclusão.',
        speaking: 'Apresente sua experiência e responda a uma pergunta pedindo repetição se necessário.',
      },
    ],
  },
];

const curriculumUnits = units;

export const a2Units = curriculumUnits.map((unit, index) => ({
  unitNumber: index + 1,
  unitTitle: unit.title,
  lessonCount: unit.lessons.length,
}));

export const A2_FINAL_ASSESSMENT_KEY = 'a2_final_assessment';
export const A2_FINAL_ASSESSMENT_PASS_PERCENTAGE = 70;
export const A2_FINAL_ASSESSMENT_QUESTION_COUNT = 15;
const A2_LESSON_COUNT = curriculumUnits.reduce((total, unit) => total + unit.lessons.length, 0);

export const a2LessonPlans = curriculumUnits.flatMap((unit, unitIndex) => unit.lessons.map((lesson) => ({
  ...lesson,
  unitNumber: unitIndex + 1,
  unitTitle: unit.title,
  culturePt: unit.culturePt,
}))).map((lesson, index, lessons) => {
  const plan = index === lessons.length - 1
    ? {
        ...lesson,
        title: 'Prova final A2',
        goal: 'Demonstrar os conhecimentos adquiridos ao longo das 48 aulas do A2.',
        focus: 'Prova final com questões de compreensão e uso do espanhol. É necessário obter pelo menos 70% de acertos.',
        contrast: 'Leia cada enunciado com atenção e escolha a resposta que melhor corresponde ao contexto e à gramática do espanhol.',
        prompt: 'Elige la respuesta que completa correctamente: «Cuando ___ la evaluación, leeré todas las consignas con calma».',
        options: ['empiece', 'empezará', 'empezar'],
        correct: 0,
        example: 'En primer lugar, voy a explicar el viaje; después contaré qué aprendí y, para terminar, diré por qué lo recomiendo.',
        writing: 'Prova final: responda às questões de compreensão e uso do espanhol.',
        speaking: 'A prova final é composta por questões objetivas nesta aula.',
      }
    : lesson;

  return {
    ...plan,
    ...(index === A2_LESSON_COUNT - 1 ? { isFinalAssessmentLesson: true } : {}),
    quiz: [
      q(plan.prompt, plan.options, plan.correct, plan.focus),
      q(
        `¿Qué significa «${plan.words[0][0]}» en portugués?`,
        [plan.words[0][1], plan.words[1][1], plan.words[2][1]],
        0,
        `«${plan.words[0][0]}» significa «${plan.words[0][1]}».`
      ),
      q(
        `¿Qué ejemplo aplica mejor el contenido de «${plan.title}»?`,
        [plan.example, 'La estructura y el contexto no corresponden al tema de esta lección.', 'La frase usa una forma que no aparece en este contenido.'],
        0,
        `El ejemplo contextualizado es «${plan.example}».`
      ),
    ],
  };
});

const toQuestion = (item, createQuestion) => createQuestion({
  question: item.prompt,
  options: item.options,
  correctAnswer: item.options[item.correctIndex],
  correct: `¡Muy bien! ${item.feedback}`,
  incorrect: `Revisa esta pista: ${item.feedback}`,
});

export const createA2LessonContent = (index, createQuestion) => {
  const plan = a2LessonPlans[index];
  if (!plan) {
    throw new RangeError(`No existe contenido A2 para la lección ${index + 1}.`);
  }

  const exampleVocabulary = plan.words.find(([term]) => (
    plan.example.toLocaleLowerCase().includes(term.toLocaleLowerCase())
  )) || plan.words[0];
  const otherVocabulary = plan.words.filter(([term]) => term !== exampleVocabulary[0]);
  const exampleDistractors = a2LessonPlans
    .filter((candidate) => candidate.unitNumber === plan.unitNumber && candidate.title !== plan.title)
    .slice(0, 2)
    .map((candidate) => candidate.example);
  const dialogue = [
    ['Ana', '¿Cómo usarías esta expresión en una situación real?'],
    ['Rafa', `Por ejemplo: ${plan.example}`],
    ['Ana', '¿Qué palabra o estructura te ayuda a expresarlo?'],
    ['Rafa', `La expresión «${exampleVocabulary[0]}» me ayuda a explicar la situación.`],
  ];
  const listeningScript = `${dialogue[0][1]} ${dialogue[1][1]} ${dialogue[2][1]} ${dialogue[3][1]}`;
  const listeningQuestions = [
    {
      prompt: '¿Qué expresión menciona Rafa al responder?',
      options: [exampleVocabulary[0], otherVocabulary[0][0], otherVocabulary[1][0]],
      correctIndex: 0,
      feedback: `Rafa menciona «${exampleVocabulary[0]}».`,
    },
    {
      prompt: '¿Qué ejemplo menciona Rafa?',
      options: [plan.example, ...exampleDistractors],
      correctIndex: 0,
      feedback: `Rafa da este ejemplo: «${plan.example}».`,
    },
  ];

  return {
    objectivePt: plan.goal,
    explanationPt: plan.focus,
    contrastPt: plan.contrast,
    vocabularyPairs: plan.words,
    vocabulary: plan.words.map(([spanish, portuguese]) => `${spanish} — ${portuguese}`),
    exampleEs: plan.example,
    dialogue,
    listeningScript,
    writingPromptPt: plan.writing,
    speakingPromptPt: plan.speaking,
    culturePt: plan.culturePt,
    visualTokens: plan.words.slice(0, 3).map(([spanish]) => spanish),
    objectives: [plan.goal],
    grammarFocus: plan.focus,
    slides: plan.isFinalAssessmentLesson
      ? [{
          title: 'Prova final · Aula 48 de 48',
          content: 'Responda às 15 questões. É necessário obter pelo menos 70% de acertos para concluir o A2.',
        }]
      : [
          { title: 'En contexto · En contexto', content: plan.example },
          { title: 'Contraste PT–ES', content: plan.contrast },
          { title: 'Pista gramatical', content: plan.focus },
        ],
    quiz: {
      title: plan.isFinalAssessmentLesson ? 'Prova final A2 · Aula 48 de 48' : 'Práctica de la lección',
      questions: plan.isFinalAssessmentLesson
        ? getA2FinalAssessmentQuestions().map((question) => createQuestion(question))
        : plan.quiz.map((item) => toQuestion(item, createQuestion)),
    },
    listeningExercise: {
      audioUrl: '#',
      transcript: listeningScript,
      questions: listeningQuestions.map((item) => createQuestion({
        question: item.prompt,
        options: item.options,
        correctAnswer: item.options[item.correctIndex],
        correct: `¡Escucha bien! ${item.feedback}`,
        incorrect: `Vuelve a escuchar: ${item.feedback}`,
      })),
    },
    isGuidedCourseLesson: true,
    isFinalAssessmentLesson: Boolean(plan.isFinalAssessmentLesson),
  };
};

export const getA2FinalAssessmentQuestions = () => {
  const questionCount = Math.min(A2_FINAL_ASSESSMENT_QUESTION_COUNT, a2LessonPlans.length);
  const lastLessonIndex = a2LessonPlans.length - 1;

  return Array.from({ length: questionCount }, (_, questionIndex) => {
    const lessonIndex = questionCount === 1
      ? 0
      : Math.round((questionIndex * lastLessonIndex) / (questionCount - 1));
    const lesson = a2LessonPlans[lessonIndex];
    const question = lesson.quiz[0];

    return {
      id: `a2-final-${lessonIndex + 1}-${questionIndex + 1}`,
      lessonTitle: lesson.title,
      question: question.prompt,
      options: question.options,
      correctAnswer: question.options[question.correctIndex],
      correct: `¡Muy bien! ${question.feedback}`,
      incorrect: `Revisa «${lesson.title}»: ${question.feedback}`,
    };
  });
};

export const getA2FinalAssessmentResult = () => {
  const savedResult = localStorage.getItem(A2_FINAL_ASSESSMENT_KEY);
  if (!savedResult) return null;

  try {
    const result = JSON.parse(savedResult);
    return typeof result?.passed === 'boolean' ? result : null;
  } catch (error) {
    console.warn('Could not restore A2 final assessment result', error);
    return null;
  }
};

export const saveA2FinalAssessmentResult = (score, total) => {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const previousResult = getA2FinalAssessmentResult();
  const result = {
    passed: previousResult?.passed || percentage >= A2_FINAL_ASSESSMENT_PASS_PERCENTAGE,
    score,
    total,
    percentage,
    completedAt: new Date().toISOString(),
  };
  localStorage.setItem(A2_FINAL_ASSESSMENT_KEY, JSON.stringify(result));
  return result;
};
