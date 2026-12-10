const q = (prompt, options, correctIndex, feedback) => ({
  prompt,
  options,
  correctIndex,
  feedback,
});

const lesson = (title, objectivePt, explanationPt, prompt, options, correctIndex, feedback, exampleEs) => ({
  title,
  objectivePt,
  explanationPt,
  exampleEs,
  quiz: [q(prompt, options, correctIndex, feedback)],
});

const units = [
  {
    title: 'Trayectorias y huellas personales',
    culture: 'Referentes latinoamericanos de las artes y las ciencias: narrar trayectorias personales con precisión y contexto.',
    vocabulary: [['huella', 'marca'], ['trayectoria', 'percurso'], ['al cabo de', 'depois de']],
    lessons: [
      lesson('Relatar acciones anteriores', 'Narrar experiencias y ordenar hechos pasados.', 'Combina los tiempos del pasado: el pluscuamperfecto expresa una acción anterior a otra pasada.', 'Cuando llegó la investigadora, el equipo ya ___ los datos.', ['había analizado', 'analizó', 'ha analizado'], 0, 'El análisis ocurrió antes de que ella llegara.', 'Cuando llegó la investigadora, el equipo ya había analizado los datos.'),
      lesson('El infinitivo compuesto', 'Expresar anterioridad en relatos y valoraciones.', 'Haber + participio expresa una acción concluida antes de otra; también aparece tras preposición.', 'Tras ___ el archivo, publicó sus conclusiones.', ['haber revisado', 'haber revisa', 'tener revisado'], 0, 'Tras exige infinitivo; la forma compuesta se construye con haber + participio.', 'Tras haber revisado el archivo, publicó sus conclusiones.'),
      lesson('Clíticos con haber', 'Ubicar correctamente los pronombres en formas compuestas.', 'En el infinitivo compuesto, el pronombre se une al infinitivo: haberlo hecho, haberla visto.', 'La científica afirmó ___ sin ayuda.', ['haberlo conseguido', 'lo haber conseguido', 'haber conseguido lo'], 0, 'El clítico se coloca unido al infinitivo haber.', 'La científica afirmó haberlo conseguido sin ayuda.'),
      lesson('Marcadores del relato', 'Dar cohesión y ritmo a relatos biográficos.', 'Marcadores como previamente, resulta que, fíjate que y al cabo de organizan información y registro.', '¿Qué marcador expresa el tiempo transcurrido hasta un hecho?', ['Al cabo de', 'A pesar de que', 'Con tal de que'], 0, 'Al cabo de presenta el tiempo transcurrido antes de un resultado.', 'Al cabo de varios años, publicó su primera novela.'),
      lesson('Taller de biografías', 'Integrar tiempos pasados, marcadores y formas compuestas.', 'En una biografía, combina anterioridad, secuencia y marcadores conversacionales sin calcar el portugués.', 'Elige la opción natural en español.', ['Dijo haber terminado el proyecto.', 'Dijo ter terminado el proyecto.', 'Dijo haber terminado-lo el proyecto.'], 0, 'El auxiliar español es haber y el clítico se integra: haberlo terminado.', 'Fíjate que, tras haber concluido sus estudios, llegó a ser una referente regional.'),
    ],
  },
  {
    title: 'Hipótesis, mitos y realidades',
    culture: 'Lectura crítica de relatos, testimonios y datos sobre mitos e historias de América Latina.',
    vocabulary: [['suposición', 'suposição'], ['indicio', 'indício'], ['verosímil', 'verossímil']],
    lessons: [
      lesson('Probabilidad en el pasado', 'Presentar una conjetura sobre una situación pasada.', 'El condicional simple puede expresar probabilidad o suposición referida al pasado.', 'No contestó; ___ ocupado.', ['estaría', 'estuvo', 'estará'], 0, 'El condicional expresa una conjetura sobre lo que ocurría.', 'No contestó; estaría ocupado.'),
      lesson('Hipótesis sobre hechos concluidos', 'Formular conjeturas sobre acciones pasadas terminadas.', 'El futuro perfecto y el condicional compuesto pueden expresar hipótesis sobre hechos ya concluidos.', 'No encontramos el manuscrito; alguien lo ___ por error.', ['habrá guardado', 'guardaría mañana', 'haya guardado'], 0, 'El futuro perfecto expresa una conjetura sobre una acción pasada.', 'Alguien habrá guardado el manuscrito por error.'),
      lesson('Duda y subjuntivo', 'Distinguir certeza de duda al valorar información.', 'La duda y la incertidumbre enmarcadas en el pasado pueden exigir imperfecto de subjuntivo.', 'Dudábamos que la leyenda ___ respaldada por pruebas.', ['fuera', 'era', 'sería'], 0, 'Dudar que expresa incertidumbre y selecciona subjuntivo.', 'Dudábamos que la leyenda fuera respaldada por pruebas.'),
      lesson('Evitar calcos en hipótesis', 'Reconocer formas verbales españolas frente a interferencias del portugués.', 'Las formas españolas incluyen hablara/hablase y tendría; evita la terminación portuguesa -sse y formas sin la d de tendría.', 'Completa: Si lo ___ antes, lo habría entendido.', ['hubiera sabido', 'hubiese sabo', 'sabía tenido'], 0, 'La forma correcta es hubiera sabido; el participio de saber es sabido.', 'Si hubiera sabido la verdad, habría cambiado de opinión.'),
      lesson('Verificación de mitos', 'Contrastar hipótesis con evidencias y matizar conclusiones.', 'Distingue lo comprobado de lo probable mediante indicativo, subjuntivo y formas de conjetura.', 'Elige la frase que marca incertidumbre.', ['Es posible que el relato fuera exagerado.', 'Es evidente que el relato fuera exagerado.', 'El relato está que exagerado.'], 0, 'Es posible que expresa posibilidad y va seguido de subjuntivo.', 'Es posible que el relato fuera exagerado, aunque no lo sabemos con certeza.'),
    ],
  },
  {
    title: 'Argumentación y proyecciones',
    culture: 'Movilidad urbana, proyectos ambientales y debates públicos en ciudades latinoamericanas.',
    vocabulary: [['por consiguiente', 'por conseguinte'], ['a medida que', 'à medida que'], ['puesto que', 'já que']],
    lessons: [
      lesson('Causas con sustantivo o infinitivo', 'Explicar causas con conectores y régimen correcto.', 'Debido a introduce un sintagma nominal o infinitivo; como causal suele encabezar la oración.', '___ las inconsistencias del informe, se pospuso la firma.', ['Debido a', 'Debido que', 'Como a'], 0, 'Debido a va seguido de un nombre o sintagma nominal.', 'Debido a las inconsistencias del informe, se pospuso la firma.'),
      lesson('Justificar argumentos', 'Relacionar una postura con su causa de forma natural.', 'Ya que, puesto que y dado que introducen una oración causal con verbo conjugado.', 'La propuesta es viable, ___ contamos con apoyo local.', ['puesto que', 'debido a', 'a pesar'], 0, 'Puesto que introduce la oración contamos con apoyo local.', 'La propuesta es viable, puesto que contamos con apoyo local.'),
      lesson('Conectores para organizar ideas', 'Ordenar argumentos, contrastes y consecuencias.', 'Por una parte/por otra parte, en cambio y por consiguiente señalan relaciones distintas entre ideas.', '¿Qué conector introduce una consecuencia?', ['Por consiguiente', 'En cambio', 'Por una parte'], 0, 'Por consiguiente presenta una consecuencia lógica.', 'Se amplió el transporte público; por consiguiente, disminuyó el uso del automóvil.'),
      lesson('Proyecciones y futuro', 'Expresar planes y acciones futuras anteriores a un momento de referencia.', 'El futuro perfecto expresa una acción concluida antes de otra futura; las temporales futuras llevan subjuntivo.', 'Tan pronto como los especialistas ___ los datos, emitirán el informe.', ['analicen', 'analizarán', 'analizar'], 0, 'En una temporal futura introducida por tan pronto como se usa subjuntivo.', 'Tan pronto como los especialistas analicen los datos, emitirán el informe.'),
      lesson('Argumentar sobre el futuro', 'Integrar conectores causales y temporales en una propuesta.', 'Combina una causa bien construida con una temporal futura en subjuntivo y un resultado proyectado.', 'El equipo ___ las estaciones cuando obtenga los recursos.', ['habrá instalado', 'instalaría ayer', 'haya instalado'], 0, 'El futuro perfecto presenta la acción como concluida en el futuro.', 'El equipo habrá instalado las estaciones cuando obtenga los recursos.'),
    ],
  },
  {
    title: 'Opiniones, certezas y valoraciones',
    culture: 'Debate de políticas culturales, educativas y científicas en medios latinoamericanos.',
    vocabulary: [['postura', 'posição'], ['valoración', 'avaliação'], ['contundente', 'categórico']],
    lessons: [
      lesson('Afirmar y sostener opiniones', 'Expresar una postura con claridad y registro adecuado.', 'Verbos de afirmación como sostener, afirmar y considerar suelen introducir indicativo cuando se presenta una idea como cierta.', 'La investigadora sostiene que el archivo ___ auténtico.', ['es', 'sea', 'fuera'], 0, 'Sostener que presenta la afirmación como válida.', 'La investigadora sostiene que el archivo es auténtico.'),
      lesson('Certeza y evidencia', 'Diferenciar hechos comprobados de valoraciones subjetivas.', 'Las expresiones de certeza afirmativa suelen ir con indicativo; negarlas o cuestionarlas puede cambiar el modo.', 'Es indudable que el informe ___ nuevas preguntas.', ['plantea', 'plantee', 'planteara'], 0, 'La certeza afirmativa se construye aquí con indicativo.', 'Es indudable que el informe plantea nuevas preguntas.'),
      lesson('Duda y valoración', 'Matizar valoraciones mediante el subjuntivo.', 'Las valoraciones impersonales y expresiones de duda suelen seleccionar subjuntivo cuando no afirman un hecho.', 'Es poco probable que la medida ___ suficiente.', ['sea', 'es', 'será'], 0, 'La valoración de probabilidad negativa requiere subjuntivo.', 'Es poco probable que la medida sea suficiente.'),
      lesson('Matizar una postura', 'Graduar el compromiso y la intensidad de una opinión.', 'Combina quizá, parece que, resulta evidente y no cabe duda para marcar diferentes grados de certeza.', '¿Cuál expresa menor certeza?', ['Quizá se necesiten más pruebas.', 'No cabe duda de que se necesitan pruebas.', 'Es evidente que faltan pruebas.'], 0, 'Quizá presenta una posibilidad, no una certeza plena.', 'Quizá se necesiten más pruebas para confirmar la hipótesis.'),
      lesson('Taller de valoración crítica', 'Defender una opinión con evidencias y matices.', 'Una valoración B2 separa la evidencia de la interpretación y emplea el modo verbal adecuado.', 'Completa: Es fundamental que el comité ___ los resultados.', ['revise', 'revisa', 'revisará'], 0, 'La valoración es fundamental que exige subjuntivo.', 'Es fundamental que el comité revise los resultados antes de publicar una conclusión.'),
    ],
  },
  {
    title: 'Condiciones e hipótesis imposibles',
    culture: 'Escenarios alternativos sobre decisiones históricas, conservación y planificación urbana.',
    vocabulary: [['condición', 'condição'], ['contrafáctico', 'contrafactual'], ['de haber', 'se tivesse']],
    lessons: [
      lesson('Condiciones irreales en el presente', 'Imaginar consecuencias de una condición poco probable.', 'Si + imperfecto de subjuntivo se combina habitualmente con condicional simple.', 'Si la ciudad ___ más ciclovías, habría menos tráfico.', ['tuviera', 'tendría', 'tiene'], 0, 'La condición irreal lleva imperfecto de subjuntivo.', 'Si la ciudad tuviera más ciclovías, habría menos tráfico.'),
      lesson('Condiciones irreales en el pasado', 'Expresar condiciones que ya no pueden cumplirse.', 'Si + pluscuamperfecto de subjuntivo puede combinarse con condicional compuesto.', 'Si hubieran protegido el sitio, no se ___ el archivo.', ['habría perdido', 'perdería mañana', 'ha perdido'], 0, 'La consecuencia pasada contrafáctica se expresa con condicional compuesto.', 'Si hubieran protegido el sitio, no se habría perdido el archivo.'),
      lesson('La prótasis con si', 'Evitar el futuro y el condicional dentro de la condición introducida por si.', 'En las condiciones hipotéticas, no se usa normalmente el futuro ni el condicional después de si.', 'Si el equipo ___ más tiempo, comprobaría cada dato.', ['tuviera', 'tendría', 'tendrá'], 0, 'Después de si hipotético se usa imperfecto de subjuntivo.', 'Si el equipo tuviera más tiempo, comprobaría cada dato.'),
      lesson('Hipótesis implícitas', 'Construir alternativas con de haber y otras expresiones elípticas.', 'De haber + participio resume una condición pasada no realizada: De haberlo sabido, habría venido.', '___ los riesgos, habríamos elegido otra ruta.', ['De haber conocido', 'De conoceríamos', 'De haber conozco'], 0, 'De haber conocido equivale a si hubiéramos conocido.', 'De haber conocido los riesgos, habríamos elegido otra ruta.'),
      lesson('Taller contrafáctico', 'Relacionar condición, consecuencia y momento temporal.', 'Comprueba que el tiempo de la condición y el de la consecuencia expresen el mismo marco hipotético.', 'Si el comité ___ antes, habría evitado el error.', ['hubiera revisado', 'revisaría', 'había revisado'], 0, 'La condición pasada irreal lleva pluscuamperfecto de subjuntivo.', 'Si el comité hubiera revisado el informe, habría evitado el error.'),
    ],
  },
  {
    title: 'Concesión y contraargumentación',
    culture: 'Debates sobre acceso a la educación, transporte público y preservación del patrimonio.',
    vocabulary: [['concesión', 'concessão'], ['contraargumento', 'contra-argumento'], ['aun así', 'ainda assim']],
    lessons: [
      lesson('Aunque con indicativo', 'Conceder información que se presenta como conocida o cierta.', 'Aunque + indicativo presenta un hecho asumido como real.', 'Aunque ___ poco presupuesto, el proyecto siguió adelante.', ['tenían', 'tuvieran', 'tendrían'], 0, 'El hablante presenta la falta de presupuesto como un hecho conocido.', 'Aunque tenían poco presupuesto, el proyecto siguió adelante.'),
      lesson('Aunque con subjuntivo', 'Conceder una posibilidad sin presentarla como hecho confirmado.', 'Aunque + subjuntivo presenta información hipotética, irrelevante o no confirmada.', 'Aunque ___ nuevas pruebas, el resultado no cambiaría.', ['aparecieran', 'aparecieron', 'aparecerán'], 0, 'La situación es hipotética y va en imperfecto de subjuntivo.', 'Aunque aparecieran nuevas pruebas, el resultado no cambiaría.'),
      lesson('Por más que y pese a que', 'Intensificar concesiones y contrastar expectativas.', 'Por más que y por mucho que pueden llevar subjuntivo cuando la concesión es hipotética o no logra cambiar el resultado.', 'Por más que ___, no consiguió convencer al jurado.', ['insistiera', 'insistió siempre', 'insistirá'], 0, 'La concesión hipotética usa imperfecto de subjuntivo.', 'Por más que insistiera, no consiguió convencer al jurado.'),
      lesson('Contraargumentar con cohesión', 'Contraponer argumentos sin perder claridad.', 'En cambio, sin embargo y aun así enlazan ideas; elige el conector según la relación lógica.', 'La medida reduce emisiones; ___, puede elevar el costo del transporte.', ['sin embargo', 'puesto que', 'por consiguiente'], 0, 'Sin embargo introduce un contraste con la primera idea.', 'La medida reduce emisiones; sin embargo, puede elevar el costo del transporte.'),
      lesson('Debate con concesiones', 'Sostener una postura y responder a una objeción.', 'Una buena contraargumentación reconoce un punto válido y explica por qué no invalida la tesis.', 'Elige la concesión hipotética correcta.', ['Aunque hubiera costos iniciales, la reforma sería beneficiosa.', 'Aunque habría costos iniciales, la reforma sería beneficiosa.', 'Aunque hay costos iniciales, la reforma sería beneficiosa.'], 0, 'El imperfecto de subjuntivo presenta el costo como hipótesis.', 'Aunque hubiera costos iniciales, la reforma sería beneficiosa a largo plazo.'),
    ],
  },
  {
    title: 'Transformaciones, voz pasiva e impersonalidad',
    culture: 'Transformaciones urbanas en Bogotá, Ciudad de México, São Paulo y Buenos Aires; patrimonio y conservación.',
    vocabulary: [['volverse', 'tornar-se'], ['pasiva refleja', 'passiva sintética'], ['patrimonio', 'patrimônio']],
    lessons: [
      lesson('Ponerse y hacerse', 'Expresar cambios de estado, condición o elección.', 'Ponerse suele expresar cambio de estado; hacerse puede expresar cambio gradual, profesión o ideología.', 'Al escuchar el veredicto, la abogada ___ pálida.', ['se puso', 'se hizo', 'se convirtió en'], 0, 'Ponerse expresa un cambio de estado o aspecto.', 'Al escuchar el veredicto, la abogada se puso pálida.'),
      lesson('Volverse y convertirse en', 'Describir cambios de carácter, naturaleza o función.', 'Volverse expresa un cambio de carácter o condición; convertirse en presenta una transformación de naturaleza o función.', 'La antigua fábrica ___ un centro tecnológico.', ['se convirtió en', 'se puso', 'se quedó en'], 0, 'Convertirse en expresa una transformación de una entidad en otra.', 'La antigua fábrica se convirtió en un centro tecnológico.'),
      lesson('Quedarse y llegar a ser', 'Distinguir resultado, pérdida y culminación de un proceso.', 'Quedarse expresa estado resultante o pérdida; llegar a ser presenta una meta o culminación tras un proceso.', 'Tras décadas de trabajo, Manuel ___ rector.', ['llegó a ser', 'se quedó', 'se puso'], 0, 'Llegar a ser expresa la culminación de un proceso largo.', 'Tras décadas de trabajo, llegó a ser rector.'),
      lesson('Pasivas e impersonales', 'Focalizar el proceso o resultado y omitir el agente.', 'Se prefiere la pasiva refleja en muchos contextos: Se firmaron los acuerdos. Ser + participio es más formal; estar + participio expresa estado.', '¿Cuál es la pasiva refleja natural?', ['Se vendieron las casas rápidamente.', 'Las casas fueron vendidas rápidamente por la agencia.', 'Las casas estaban vender rápidamente.'], 0, 'La pasiva refleja suele ser más natural que la perifrástica en este contexto.', 'Se restauraron los monumentos y las puertas quedaron cerradas al público.'),
      lesson('Taller de crónica urbana', 'Integrar verbos de cambio y estructuras pasivas.', 'Describe una transformación urbana con un verbo de cambio, una pasiva refleja y una pasiva de estado.', 'Completa: Durante la reforma, ___ varios edificios históricos.', ['se restauraron', 'fueron restaurado', 'se restauró los'], 0, 'El verbo concuerda con el sujeto plural varios edificios.', 'Durante la reforma, se restauraron varios edificios históricos que ahora están abiertos al público.'),
    ],
  },
  {
    title: 'Discurso indirecto avanzado',
    culture: 'La crónica periodística latinoamericana y la integración de testimonios orales.',
    vocabulary: [['testimonio', 'depoimento'], ['aseverar', 'asseverar'], ['deíctico', 'dêitico']],
    lessons: [
      lesson('Trasladar el presente al pasado', 'Referir declaraciones con concordancia temporal.', 'Con una matriz en pasado, el presente del discurso directo suele pasar a imperfecto.', '«Tengo los informes» → Dijo que ___ los informes.', ['tenía', 'tenga', 'tendré'], 0, 'El presente pasa a imperfecto con el verbo introductor en pasado.', 'Dijo que tenía los informes.'),
      lesson('Referir acciones pasadas', 'Ajustar la anterioridad al cambiar de discurso directo a indirecto.', 'El pretérito puede pasar a pluscuamperfecto cuando se mantiene una matriz en pasado.', '«Llegó ayer» → Aclaró que ___ el día anterior.', ['había llegado', 'llega', 'llegaría'], 0, 'El hecho pasado pasa a pluscuamperfecto y ayer cambia a el día anterior.', 'Aclaró que había llegado el día anterior.'),
      lesson('Referir planes futuros', 'Trasladar planes y promesas al discurso indirecto.', 'El futuro simple suele pasar a condicional cuando el verbo introductor está en pasado.', '«Asistiré a la reunión» → Confirmó que ___ a la reunión.', ['asistiría', 'asista', 'asistió'], 0, 'El futuro pasa a condicional en estilo indirecto con matriz pasada.', 'Confirmó que asistiría a la reunión.'),
      lesson('Órdenes, peticiones y consejos', 'Referir mandatos con que e imperfecto de subjuntivo.', 'Exigir, pedir, recomendar y sugerir llevan que + subjuntivo; con matriz pasada, se usa imperfecto de subjuntivo.', 'El jefe dijo ___ el informe.', ['que entregáramos', 'para nosotros entregar', 'de entregar nosotros'], 0, 'El cambio de sujeto exige que + imperfecto de subjuntivo.', 'El jefe dijo que entregáramos el informe.'),
      lesson('Taller de crónica y testimonios', 'Integrar concordancia temporal, verbos introductorios y deixis.', 'Adapta persona, tiempo y referencias temporales; evita para + infinitivo como calco del portugués.', 'El médico me recomendó que ___ ejercicio.', ['hiciera', 'hacer', 'hago'], 0, 'Recomendar que con matriz pasada exige imperfecto de subjuntivo.', 'El médico me recomendó que hiciera ejercicio al día siguiente.'),
    ],
  },
  {
    title: 'Advertencias, precauciones y clarificación',
    culture: 'Alfabetización mediática y verificación de datos frente a la desinformación digital.',
    vocabulary: [['precaución', 'precaução'], ['fuente fiable', 'fonte confiável'], ['desmentir', 'desmentir']],
    lessons: [
      lesson('Advertir sobre riesgos', 'Dar advertencias claras y contextualizadas.', 'Ojo con + sustantivo/infinitivo, no te fíes de y presta atención a son expresiones frecuentes.', 'Completa: ___ firmar documentos sin revisar los anexos.', ['Ojo con', 'A pesar de', 'Con tal que'], 0, 'Ojo con introduce una advertencia y admite infinitivo.', 'Ojo con firmar documentos sin revisar los anexos.'),
      lesson('Pedir clarificación', 'Reaccionar con asombro y solicitar que se repita información.', 'Las preguntas eco incluyen ¿Que han cancelado qué? y ¿Cómo que la han cancelado?', '¿Qué reacción solicita una aclaración?', ['¿Cómo que la han cancelado?', 'Por consiguiente, la cancelaron.', 'A fin de que la cancelaran.'], 0, 'La pregunta eco expresa sorpresa y pide clarificación.', '¿Cómo que la han cancelado? Eso no estaba acordado.'),
      lesson('Relativos con preposición', 'Mantener el régimen preposicional en oraciones relativas.', 'La preposición debe preceder al relativo: el tema del que hablábamos, la fuente de la que obtuviste los datos. En español, evita calcos como Nossa o Poxa; usa ¡Vaya!, ¡No me digas! o ¡Increíble!.', 'Elige la forma correcta: la fuente ___ obtuve la información.', ['de la que', 'que obtuve de', 'la que obtuve de'], 0, 'La preposición se mantiene delante del relativo.', 'Verifica la fuente de la que obtuviste la información. ¡Increíble que se difundiera sin comprobarla!'),
      lesson('Taller de alerta y verificación', 'Combinar advertencias, reacciones eco y corrección de calcos.', 'En la alfabetización mediática, aclara y verifica antes de difundir. Emplea expresiones españolas de sorpresa y advertencias precisas.', 'Completa: ¡___ van a rescindir el contrato! Eso no estaba acordado.', ['¿Cómo que', 'Nossa que', 'Poxa de que'], 0, '¿Cómo que…? funciona como pregunta eco de sorpresa.', '¿Cómo que van a rescindir el contrato? Ojo con aceptar cambios sin leer la cláusula.'),
    ],
  },
  {
    title: 'Combinaciones léxicas, matices y preparación final',
    culture: 'Riqueza léxica subregional: colectivo, birome, lapicera y asado en el Cono Sur.',
    vocabulary: [['prestar atención', 'prestar atenção'], ['colectivo', 'ônibus urbano'], ['caber', 'caber / ter espaço']],
    lessons: [
      lesson('Colocaciones y régimen preposicional', 'Usar combinaciones fijas y preposiciones requeridas.', 'Aspirar a, consistir en, influir en e incurrir en mantienen su régimen; se dice prestar atención y tomar medidas.', 'El candidato ___ conseguir el cargo.', ['aspira a', 'aspira de', 'aspira en'], 0, 'Aspirar exige la preposición a.', 'El candidato aspira a conseguir el cargo y presta atención a cada detalle.'),
      lesson('Falsos amigos y ortografía', 'Evitar interferencias léxicas y ortográficas del portugués.', 'El español no duplica la s entre vocales y la mayoría de sus palabras terminan en -n. CH, LL, QU, GU y RR son dígrafos, no letras independientes. Colectivo, birome y lapicera varían por región; asado es carne a la parrilla y caber expresa tener espacio.', 'Elige la oración escrita correctamente.', ['Tomamos el colectivo en casa.', 'Tomamos el colectivo en cassa.', 'Tomamos o coletivo en casa.'], 0, 'Casa lleva una sola s y colectivo designa el autobús urbano en varias regiones.', 'Tomamos el colectivo en casa de Juan y luego comimos un asado.'),
      lesson('Práctica integrada para la prueba', 'Repasar los doce ejes del material B2 antes de la evaluación final.', 'Integra narración, hipótesis, conectores, subjuntivo, voz pasiva, discurso indirecto y control de portuñol.', '¿Cuál oración integra una concesión hipotética correctamente?', ['Aunque hubiera dudas, el equipo habría publicado el informe.', 'Aunque habría dudas, el equipo publicaría el informe.', 'Aunque había dudas, el equipo habría publicado el informe.'], 0, 'Aunque + imperfecto de subjuntivo presenta la concesión como hipotética.', 'Aunque hubiera dudas, el equipo habría publicado el informe tras verificar las fuentes.'),
      lesson('Prova final B2', 'Demostrar los conocimientos desarrollados en las 48 clases del nivel B2.', 'La clase 48 es la prueba final: 15 preguntas de opción múltiple; se aprueba con al menos 70% de aciertos.', '¿Qué estructura expresa un mandato referido con un verbo introductor en pasado?', ['Pidió que revisáramos el informe.', 'Pidió para revisar el informe.', 'Pidió de revisáramos el informe.'], 0, 'Los mandatos referidos requieren que + imperfecto de subjuntivo.', 'La prueba integra gramática, conectores, léxico, cultura y control de interferencias.'),
    ],
  },
];

const allLessons = units.flatMap((unit, unitIndex) => unit.lessons.map((plan) => ({
  ...plan,
  unitNumber: unitIndex + 1,
  unitTitle: unit.title,
  culture: unit.culture,
  vocabulary: unit.vocabulary,
})));

if (allLessons.length !== 48) {
  throw new Error(`El plan B2 debe contener exactamente 48 clases; contiene ${allLessons.length}.`);
}

let questionOrder = 0;

const toQuestion = (item, createQuestion) => {
  const options = [...item.options];
  const [correctAnswer] = options.splice(item.correctIndex, 1);
  const correctIndex = questionOrder % item.options.length;
  options.splice(correctIndex, 0, correctAnswer);
  questionOrder += 1;

  return createQuestion({
    question: item.prompt,
    options,
    correctAnswer,
    correct: `¡Muy bien! ${item.feedback}`,
    incorrect: `Revise esta pista: ${item.feedback}`,
  });
};

export const b2LessonPlans = allLessons;
export const B2_FINAL_ASSESSMENT_KEY = 'b2_lesson_48_final_assessment';
export const B2_FINAL_ASSESSMENT_PASS_PERCENTAGE = 70;

export const getB2FinalAssessmentQuestions = (createQuestion) => Array.from({ length: 15 }, (_, questionIndex) => {
  const lessonIndex = Math.round((questionIndex * (b2LessonPlans.length - 2)) / 14);
  const source = b2LessonPlans[lessonIndex].quiz[0];
  return toQuestion(source, createQuestion);
});

export const createB2LessonContent = (index, createQuestion) => {
  const plan = b2LessonPlans[index];
  if (!plan) {
    throw new RangeError(`No existe contenido B2 para la lección ${index + 1}.`);
  }

  const isFinalAssessmentLesson = index === b2LessonPlans.length - 1;
  const dialogue = [
    ['Ana', `¿Qué aspecto de «${plan.unitTitle}» estás practicando?`],
    ['Rafa', `Estoy practicando ${plan.title.toLocaleLowerCase()}. ${plan.exampleEs}`],
    ['Ana', '¿Qué pista te ayuda a expresarlo?'],
    ['Rafa', plan.quiz[0].feedback],
  ];
  const quizQuestions = isFinalAssessmentLesson
    ? getB2FinalAssessmentQuestions(createQuestion)
    : [
        ...plan.quiz.map((item) => toQuestion(item, createQuestion)),
        toQuestion(q(
          `¿Qué significa «${plan.vocabulary[0][0]}» en portugués?`,
          plan.vocabulary.map(([, portuguese]) => portuguese),
          0,
          `«${plan.vocabulary[0][0]}» significa «${plan.vocabulary[0][1]}».`,
        ), createQuestion),
        toQuestion(q(
          '¿Qué conviene comprobar para usar esta estructura de forma natural?',
          ['El contexto, el modo verbal y el régimen.', 'La traducción literal palabra por palabra.', 'Que todas las frases tengan el mismo orden.'],
          0,
          'El contexto, el modo verbal y el régimen ayudan a evitar calcos.',
        ), createQuestion),
      ];

  return {
    ...plan,
    title: `${index + 1}. ${isFinalAssessmentLesson ? 'Prova final B2' : plan.title}`,
    objectivePt: plan.objectivePt,
    objectives: [plan.objectivePt],
    dialogue,
    listeningScript: dialogue.map(([, text]) => text).join(' '),
    vocabularyPairs: plan.vocabulary,
    vocabulary: plan.vocabulary.map(([spanish, portuguese]) => `${spanish} — ${portuguese}`),
    grammarFocus: plan.explanationPt,
    contrast: 'Español latinoamericano para lusohablantes: evita la traducción literal del portugués y comprueba el régimen, el modo y el registro.',
    isFinalAssessmentLesson,
    ...(isFinalAssessmentLesson ? {
      title: '48. Prova final B2',
      objectivePt: 'Demonstrar os conhecimentos adquiridos ao longo das 48 aulas do B2.',
      explanationPt: 'Responda às 15 questões da prova final. É necessário obter pelo menos 70% de acertos.',
      writingPromptPt: 'Prova final: resolva as questões objetivas de compreensão e uso avançado do espanhol.',
      speakingPromptPt: 'A prova final é composta por questões objetivas nesta aula.',
    } : {
      writingPromptPt: `Escreva um parágrafo breve aplicando o foco da aula: ${plan.objectivePt.toLowerCase()}`,
      speakingPromptPt: `Explique oralmente este exemplo e justifique a escolha gramatical: ${plan.exampleEs}`,
    }),
    slides: isFinalAssessmentLesson
      ? [{ title: 'Prova final · Aula 48 de 48', content: 'Responda às 15 questões. É necessário obter pelo menos 70% de acertos para concluir o B2.' }]
      : [
          { title: 'Observe · Observa', content: plan.exampleEs },
          { title: 'Contraste PT–ES', content: 'Compare a estrutura espanhola com o português e evite calcos de sintaxe, léxico e ortografia.' },
          { title: 'Pista gramatical', content: plan.explanationPt },
          { title: `Unidad ${plan.unitNumber} · ${plan.unitTitle}`, content: plan.culture },
        ],
    quiz: {
      title: isFinalAssessmentLesson ? 'Prova final B2 · Aula 48 de 48' : 'Prática da lição',
      questions: quizQuestions,
    },
    listeningExercise: {
      audioUrl: '#',
      transcript: `${plan.exampleEs} ${plan.culture}`,
      questions: [
        toQuestion(q(`Según el ejemplo, ¿qué estructura aparece? ${plan.exampleEs}`, plan.quiz[0].options, plan.quiz[0].correctIndex, plan.quiz[0].feedback), createQuestion),
        toQuestion(q('¿Qué estrategia ayuda a evitar interferencias del portugués?', ['Comprobar el régimen y el contexto.', 'Traducir cada palabra literalmente.', 'Usar siempre la misma estructura.'], 0, 'El contexto y el régimen guían el uso idiomático.'), createQuestion),
      ],
    },
  };
};

export const getB2FinalAssessmentResult = () => {
  const savedResult = localStorage.getItem(B2_FINAL_ASSESSMENT_KEY);
  if (!savedResult) return null;

  try {
    const result = JSON.parse(savedResult);
    return typeof result?.passed === 'boolean' ? result : null;
  } catch (error) {
    console.warn('Could not restore B2 final assessment result', error);
    return null;
  }
};

export const saveB2FinalAssessmentResult = (score, total) => {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const previousResult = getB2FinalAssessmentResult();
  const result = {
    passed: previousResult?.passed || percentage >= B2_FINAL_ASSESSMENT_PASS_PERCENTAGE,
    score,
    total,
    percentage,
    completedAt: new Date().toISOString(),
  };
  localStorage.setItem(B2_FINAL_ASSESSMENT_KEY, JSON.stringify(result));
  return result;
};
