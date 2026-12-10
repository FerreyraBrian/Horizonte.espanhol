const q = (prompt, options, correctIndex, feedback) => ({
  prompt,
  options,
  correctIndex,
  feedback,
});

const units = [
  {
    title: 'Reencuentros y trayectorias',
    culturePt: 'En Hispanoamérica conviven el tuteo, el voseo rioplatense y el tratamiento de usted. La elección depende de la región, el vínculo y la situación; ustedes se usa para el plural.',
    goal: 'Conversar sobre reencuentros, hábitos pasados y experiencias personales con precisión.',
    focus: 'Contraste entre pretérito imperfecto, indefinido y perfecto compuesto; interrogativos con tilde y formas de tratamiento.',
    words: [['alguna vez', 'alguma vez'], ['cuando era niño/a', 'quando era criança'], ['trayectoria', 'trajetória'], ['¿Cuál de…?', 'Qual de…?']],
    example: '¿Has visitado alguna vez Bogotá? Cuando vivía allí, conocí a muchas personas.',
    contrast: 'Em espanhol, os tempos compostos usam haber + particípio (he vivido, había visto), nunca tener como auxiliar. Em muitas variedades latino-americanas, o indefinido também é comum para ações concluídas hoje: Hoy llegué temprano.',
    prompt: 'Completa: «¿___ de estas opciones prefieres para el reencuentro?»',
    options: ['Cuál', 'Qué', 'Que'],
    correct: 0,
    writing: 'Escreva um breve relato de um reencontro. Inclua uma pergunta indireta, uma experiência sem data e uma ação passada concluída.',
    speaking: 'Converse sobre uma pessoa que não vê há muito tempo. Escolha tuteo, voseo ou usted de acordo com o contexto.',
    dialogue: [['Lucía', '¡Cuánto tiempo! ¿Has vuelto a visitar el barrio?'], ['Mateo', 'Sí. Cuando vivía aquí, iba a esa plaza todos los domingos.'], ['Lucía', '¿Qué lugar prefieres ahora?'], ['Mateo', 'La biblioteca nueva, aunque antes me gustaba más el café de la esquina.']],
    quiz: [
      q('Elige el auxiliar correcto: «___ vivido en Lima».', ['He', 'Tengo', 'Soy'], 0, 'Los tiempos compuestos se forman con haber + participio.'),
      q('¿Cuál pregunta pide elegir entre opciones?', ['¿Cuál de estos libros prefieres?', '¿Que libro quieres?', '¿Cualquiera libro quieres?'], 0, 'Cuál selecciona una opción; lleva tilde en preguntas directas e indirectas.'),
      q('Completa: «Cuando ___ niño, visitaba a mis abuelos».', ['era', 'fui', 'soy'], 0, 'El imperfecto describe una etapa o hábito pasado.'),
    ],
  },
  {
    title: 'Historias y leyendas urbanas',
    culturePt: 'A tradição oral latino-americana preserva lendas locais, memórias e explicações comunitárias. Relatos como os da Llorona ou do Muqui ganham versões diferentes de acordo com o lugar.',
    goal: 'Narrar anécdotas y leyendas combinando el contexto con los hechos que hacen avanzar la historia.',
    focus: 'Pretérito imperfecto para descripciones y hábitos, indefinido para acciones concluidas; conectores temporales y narrativos.',
    words: [['de repente', 'de repente'], ['mientras', 'enquanto'], ['al principio', 'no início'], ['al final', 'no final']],
    example: 'Mientras caminábamos por el centro, de repente escuchamos un ruido y entramos en una tienda.',
    contrast: 'A terminação do imperfeito dos verbos em -AR é -aba: caminaba, hablábamos. Evite transferir a grafia portuguesa -ava (*caminava).',
    prompt: 'Completa: «Mientras los vecinos ___, de repente sonó una alarma».',
    options: ['conversaban', 'conversaron', 'conversarán'],
    correct: 0,
    writing: 'Conte uma anedota ou lenda em 8 a 10 linhas. Use três formas do imperfeito, três do indefinido e os conectores «resulta que», «de repente» e «total que».',
    speaking: 'Conte uma lembrança com um cenário, um hábito antigo e um acontecimento inesperado.',
    dialogue: [['Inés', '¿Conoces la historia del callejón antiguo?'], ['Raúl', 'Sí. Dicen que un zapatero trabajaba allí cada noche.'], ['Inés', '¿Y qué pasó?'], ['Raúl', 'Una noche vio una sombra y salió corriendo.']],
    quiz: [
      q('¿Qué tiempo presenta el escenario de una narración?', ['Imperfecto', 'Indefinido', 'Futuro'], 0, 'El imperfecto describe el marco y las acciones en desarrollo.'),
      q('Elige la forma correcta: «La gente ___ por la plaza cuando empezó a llover».', ['caminaba', 'caminava', 'caminó siempre'], 0, 'En español, el imperfecto de -AR termina en -aba.'),
      q('¿Qué conector introduce un giro inesperado?', ['De repente', 'Cada semana', 'Por eso mismo'], 0, 'De repente marca una interrupción o un hecho inesperado.'),
    ],
  },
  {
    title: 'Horizontes y proyecciones',
    culturePt: 'Projetos de energia, transporte e desenvolvimento sustentável ocupam espaço crescente nas conversas sobre as cidades latino-americanas. Apresentar previsões e planos exige distinguir intenção próxima de hipótese ou projeção.',
    goal: 'Formular predicciones, hablar de planes y plantear condiciones realizables.',
    focus: 'Futuro simple, ir a + infinitivo, futuro de probabilidad y estructura «si + presente».',
    words: [['en el futuro', 'no futuro'], ['dentro de unos años', 'daqui a alguns anos'], ['si tenemos tiempo', 'se tivermos tempo'], ['probablemente', 'provavelmente']],
    example: 'Si invertimos en transporte público, la ciudad tendrá menos tráfico.',
    contrast: 'Não regularize as raízes irregulares do futuro: tendré, podré, haré, saldré, pondré e vendré. Use ir a + infinitivo para planos próximos e seguros.',
    prompt: 'Completa: «Si estudiamos con constancia, ___ el examen».',
    options: ['aprobaremos', 'aprobemos', 'aprobábamos'],
    correct: 0,
    writing: 'Descreva um projeto pessoal ou urbano. Inclua duas previsões com futuro, um plano com «ir a» e uma condição real com «si + presente».',
    speaking: 'Faça previsões sobre sua cidade daqui a dez anos e explique o que acontecerá se a comunidade agir.',
    dialogue: [['Eva', '¿Qué cambiará en la ciudad en los próximos años?'], ['Tomás', 'Habrá más ciclovías y el transporte será eléctrico.'], ['Eva', '¿Vas a usar la bicicleta para ir al trabajo?'], ['Tomás', 'Sí, si termino temprano, voy a probar la nueva ruta.']],
    quiz: [
      q('Elige la raíz correcta: «Yo ___ más tiempo para terminarlo». (tener)', ['tendré', 'teneré', 'tenré'], 0, 'Tener tiene la raíz irregular tendr- en futuro.'),
      q('¿Qué estructura expresa un plan próximo?', ['Voy a estudiar esta noche.', 'Estudiaré tal vez algún día.', 'Estudiaba cada noche.'], 0, 'Ir a + infinitivo es habitual para planes e intenciones próximas.'),
      q('Completa: «Si hay menos autos, la calidad del aire ___».', ['mejorará', 'mejore', 'mejoraba'], 0, 'Una condición real puede combinar si + presente con futuro.'),
    ],
  },
  {
    title: 'El mundo laboral y los desafíos profesionales',
    culturePt: 'Nas relações profissionais hispano-americanas, a cortesia e a construção de vínculos pessoais acompanham a comunicação formal. Pedidos mitigados com o condicional soam mais cordiais do que ordens diretas.',
    goal: 'Participar en entrevistas y reuniones profesionales con cortesía y seguridad.',
    focus: 'Condicional simple para cortesía y deseos; indefinidos; apócope de algún/ningún y la estructura «se me da(n)».',
    words: [['¿Podría…?', 'Poderia…?'], ['ningún inconveniente', 'nenhum inconveniente'], ['se me da bien', 'tenho facilidade para'], ['trayectoria profesional', 'trajetória profissional']],
    example: '¿Podría explicarme el horario? No tendría ningún inconveniente con viajar.',
    contrast: 'Use ningún (com til) antes de um substantivo masculino singular: ningún proyecto. Para expressar habilidade, diga «se me da bien»; não traduza literalmente «tenho jeito para».',
    prompt: 'Completa la respuesta: «¿Tienes ___ pregunta sobre el puesto?»',
    options: ['alguna', 'alguien', 'algo'],
    correct: 0,
    writing: 'Prepare uma resposta de entrevista com uma fórmula de cortesia, um indefinido e uma frase com «se me da bien/dan».',
    speaking: 'Simule uma entrevista de trabalho: apresente sua trajetória, uma habilidade e uma pergunta formal.',
    dialogue: [['Entrevistadora', '¿Podría resumir su experiencia profesional?'], ['Gabriel', 'Con mucho gusto. Se me da muy bien resolver problemas.'], ['Entrevistadora', '¿Tendría algún inconveniente con viajar?'], ['Gabriel', 'No tendría ningún inconveniente.']],
    quiz: [
      q('¿Qué fórmula expresa una petición cortés?', ['¿Podría enviarme el informe?', 'Envíame el informe ahora.', '¿Me envías informe tú?'], 0, 'El condicional mitiga la petición en un contexto formal.'),
      q('Completa: «No tengo ___ inconveniente».', ['ningún', 'ninguno', 'ningun'], 0, 'Ningún lleva tilde y aparece ante sustantivo masculino singular.'),
      q('¿Cómo expresas habilidad con la estructura del español?', ['Se me da bien negociar.', 'Tengo bien negociar.', 'Me da de negociar.'], 0, 'La construcción es «se me da bien» + sustantivo o infinitivo.'),
    ],
  },
  {
    title: 'Experiencias de viaje y relatos',
    culturePt: 'Relatar travessias como o Caminho Inca, os itinerários maias ou as rotas da Patagônia permite narrar não só o que aconteceu, mas também o que já havia ocorrido antes de cada etapa.',
    goal: 'Relatar itinerarios y experiencias de viaje, organizando hechos en distintos planos temporales.',
    focus: 'Pretérito pluscuamperfecto y estilo indirecto en pasado; cambios en tiempos y marcadores temporales.',
    words: [['ya había salido', 'já tinha saído'], ['al día siguiente', 'no dia seguinte'], ['dijo que', 'disse que'], ['reservar', 'reservar']],
    example: 'Cuando llegamos a la estación, el tren ya había salido; el guía dijo que volveríamos al día siguiente.',
    contrast: 'O mais-que-perfeito espanhol se forma com había + particípio, nunca tenía + particípio. No discurso indireto, «mañana» pode passar a «al día siguiente».',
    prompt: 'Completa: «Cuando llegamos al aeropuerto, el avión ya ___».',
    options: ['había despegado', 'tenía despegado', 'despegaba mañana'],
    correct: 0,
    writing: 'Relate uma viagem com uma ação que já tinha acontecido quando você chegou e inclua uma informação transmitida por outra pessoa.',
    speaking: 'Conte um imprevisto de viagem usando «ya había…» e reproduza o que alguém explicou.',
    dialogue: [['Valeria', '¿Qué pasó cuando llegaron a Cusco?'], ['Nico', 'El guía dijo que el autobús saldría temprano.'], ['Valeria', '¿Ya habían comprado los boletos?'], ['Nico', 'Sí, los habíamos reservado antes del viaje.']],
    quiz: [
      q('Elige la forma correcta: «El vuelo ya ___ cuando llegamos».', ['había salido', 'tenía salido', 'ha salía'], 0, 'El pluscuamperfecto se forma con haber en imperfecto + participio.'),
      q('«Mañana saldré temprano», dijo Ana. En estilo indirecto: Ana dijo que ___ temprano al día siguiente.', ['saldría', 'saldrá', 'salía ayer'], 0, 'El futuro pasa a condicional cuando el verbo introductor está en pasado.'),
      q('¿Qué marcador suele sustituir a «mañana» en el relato indirecto?', ['al día siguiente', 'hoy mismo', 'esta mañana'], 0, 'El marcador temporal se adapta al nuevo punto de referencia.'),
    ],
  },
  {
    title: 'Espacios urbanos y calidad de vida',
    culturePt: 'A expansão urbana latino-americana traz desafios de mobilidade, acesso a áreas verdes e serviços públicos. Conversar sobre soluções exige distinguir fatos que se afirmam de desejos, exigências ou avaliações.',
    goal: 'Opinar sobre la ciudad, proponer mejoras y comunicar demandas comunitarias.',
    focus: 'Presente de subjuntivo después de deseos, exigencias y opiniones negativas; indicativo con afirmaciones de certeza.',
    words: [['espacio verde', 'área verde'], ['transporte público', 'transporte público'], ['exigir que', 'exigir que'], ['no creo que', 'não acho que']],
    example: 'Los vecinos exigen que el municipio repare la tubería y reduzca el tráfico.',
    contrast: 'Quando há mudança de sujeito após um verbo de desejo, exigência ou opinião negativa, use que + subjuntivo: «No creo que sea…». Com o mesmo sujeito, use infinitivo.',
    prompt: 'Completa: «No creo que esa medida ___ el problema». (resolver)',
    options: ['resuelva', 'resuelve', 'resolver'],
    correct: 0,
    writing: 'Escreva uma proposta para melhorar um bairro. Inclua uma opinião afirmativa, uma opinião negativa e um pedido com subjuntivo.',
    speaking: 'Participe de um debate sobre transporte e áreas verdes, justificando uma proposta para sua cidade.',
    dialogue: [['Marta', '¿Crees que construir otra avenida resolverá el tráfico?'], ['Diego', 'No creo que esa medida sea suficiente.'], ['Marta', '¿Qué proponen los vecinos?'], ['Diego', 'Exigen que el municipio mejore el transporte público.']],
    quiz: [
      q('Completa: «Los vecinos exigen que la empresa ___ la tubería». (reparar)', ['repare', 'repara', 'reparar'], 0, 'Una exigencia con sujeto distinto requiere subjuntivo.'),
      q('¿Qué forma suele seguir a «Creo que la ciudad…» en una afirmación?', ['tiene', 'tenga', 'tener'], 0, 'Una afirmación de certeza con «creo que» suele llevar indicativo.'),
      q('Elige una propuesta correctamente formulada.', ['Espero que construyan más parques.', 'Espero construirán más parques.', 'Espero que construyen más parques.'], 0, 'Después de esperar que, el subjuntivo expresa deseo.'),
    ],
  },
  {
    title: 'Convivencia y vínculos sociales',
    culturePt: 'A solidariedade, a família extensa e a vida de vizinhança são referências fortes em muitas comunidades hispano-americanas. Assembleias de moradores discutem regras comuns, áreas compartilhadas e festas locais.',
    goal: 'Expresar emociones y valorar normas de convivencia cuando las acciones dependen de otras personas.',
    focus: 'Presente de subjuntivo con verbos de emoción y construcciones impersonales de valoración o prohibición.',
    words: [['me alegra que', 'fico feliz que'], ['me molesta que', 'me incomoda que'], ['es necesario que', 'é necessário que'], ['está prohibido', 'é proibido']],
    example: 'Nos alegra que los vecinos participen y es necesario que todos respeten las normas.',
    contrast: 'O infinitivo pessoal do português não se transfere para esse contexto: diga «me molesta que hagas ruido», não *me molesta por tú hacer. Sem mudança de sujeito, o infinitivo é possível: Es necesario respetar las normas.',
    prompt: 'Completa: «Me alegra que ustedes ___ en la reunión». (participar)',
    options: ['participen', 'participan', 'participar'],
    correct: 0,
    writing: 'Descreva uma regra de convivência e reaja a uma situação usando uma expressão de emoção e outra de avaliação impessoal.',
    speaking: 'Converse sobre uma situação comunitária que lhe agrada ou incomoda e proponha uma regra respeitosa.',
    dialogue: [['Sofía', '¿Te molesta que los vecinos hagan ruido por la noche?'], ['Andrés', 'Sí, me molesta que pongan música tan tarde.'], ['Sofía', '¿Qué podríamos proponer?'], ['Andrés', 'Es necesario que acordemos un horario entre todos.']],
    quiz: [
      q('Completa: «Nos alegra que tú ___ una buena relación con tus vecinos».', ['tengas', 'tienes', 'tener'], 0, 'Un verbo de emoción con cambio de sujeto lleva subjuntivo.'),
      q('¿Cuál es la forma correcta?', ['Es importante que respeten las normas.', 'Es importante respetan las normas.', 'Es importante que respetar las normas.'], 0, 'La valoración impersonal con que + sujeto requiere subjuntivo.'),
      q('¿Cuándo es natural usar infinitivo?', ['Es necesario respetar las normas.', 'Es necesario que los vecinos respetan.', 'Me alegra los vecinos participar.'], 0, 'Sin un sujeto subordinado expreso, la construcción general usa infinitivo.'),
    ],
  },
  {
    title: 'Tradición y gastronomía',
    culturePt: 'A culinária hispano-americana combina tradições pré-colombianas, influências hispânicas e contribuições africanas e asiáticas. Mole, asado, empanadas e cebiche mostram como receitas também contam histórias de identidade.',
    goal: 'Explicar recetas, compartir consejos culinarios y expresar distintos grados de certeza.',
    focus: 'Finalidad con para + infinitivo o para que + subjuntivo; indicativo para certeza y subjuntivo para duda.',
    words: [['para preparar', 'para preparar'], ['para que prueben', 'para que provem'], ['estoy seguro de que', 'tenho certeza de que'], ['dudo que', 'duvido que']],
    example: 'Te explico la receta para que prepares el mole; estoy seguro de que te gustará.',
    contrast: 'Use para + infinitivo quando o sujeito é o mesmo e para que + subjuntivo quando os sujeitos são diferentes. Após uma expressão de dúvida, use subjuntivo: Dudo que guste a todos.',
    prompt: 'Completa: «Te paso la receta para que no ___ ningún paso».',
    options: ['olvides', 'olvidas', 'olvidar'],
    correct: 0,
    writing: 'Escreva uma receita tradicional com uma finalidade de mesmo sujeito, outra com sujeitos diferentes, uma expressão de certeza e uma de dúvida.',
    speaking: 'Explique uma receita da sua família e diga que etapa pode surpreender quem nunca provou o prato.',
    dialogue: [['Cocina', '¿Para qué agregas las especias al final?'], ['Chef', 'Para conservar su aroma y para que todos las distingan.'], ['Cocina', '¿Crees que a todos les gustará?'], ['Chef', 'Estoy seguro de que sí, aunque dudo que quieran repetir tan pronto.']],
    quiz: [
      q('Mismo sujeto: «Uso especias ___ dar más sabor».', ['para', 'para que', 'porque que'], 0, 'Con el mismo sujeto se usa para + infinitivo.'),
      q('Sujetos distintos: «Te envío la receta para que la ___».', ['prepares', 'preparas', 'preparar'], 0, 'Para que introduce subjuntivo cuando el sujeto subordinado cambia.'),
      q('¿Qué modo sigue normalmente a «Dudo que…»?', ['Subjuntivo', 'Indicativo', 'Infinitivo personal'], 0, 'La duda o incertidumbre selecciona el subjuntivo.'),
    ],
  },
  {
    title: 'Finanzas, consumo consciente e innovación',
    culturePt: 'Conversar sobre orçamento, porcentagens, consumo responsável e iniciativas digitais permite interpretar informações cotidianas e avaliar propostas de inovação sem recorrer a vocabulário excessivamente técnico.',
    goal: 'Interpretar datos económicos sencillos y valorar productos o iniciativas responsables.',
    focus: 'Oraciones de relativo con indicativo si el referente existe o se conoce, y subjuntivo si es hipotético, desconocido o no específico.',
    words: [['ahorro', 'economia'], ['gasto mensual', 'gasto mensal'], ['un producto que dura', 'um produto que dura'], ['busco una opción que reduzca', 'procuro uma opção que reduza']],
    example: 'Elijo una aplicación que registra mis gastos y busco una opción que reduzca el consumo de energía.',
    contrast: 'Em orações relativas, use indicativo para um antecedente conhecido ou existente: «la tienda que ofrece…». Se o referente é incerto ou procurado, use subjuntivo: «una tienda que ofrezca…».',
    prompt: 'Completa: «Busco una aplicación que ___ mis gastos». (organizar)',
    options: ['organice', 'organiza', 'organizó'],
    correct: 0,
    writing: 'Compare duas opções de compra com dados simples. Inclua um referente conhecido no indicativo e uma opção ainda não identificada no subjuntivo.',
    speaking: 'Explique um hábito de consumo responsável e recomende uma solução para alguém que busca reduzir despesas.',
    dialogue: [['Lina', '¿Conoces una aplicación que registre los gastos?'], ['Pablo', 'Sí, uso una que muestra los pagos del mes.'], ['Lina', 'Busco una que también reduzca compras innecesarias.'], ['Pablo', 'Podrías probar esta; varios compañeros la recomiendan.']],
    quiz: [
      q('Antecedente conocido: «Uso la aplicación que ___ mis gastos».', ['registra', 'registre', 'registrar'], 0, 'Un referente existente y conocido suele ir con indicativo.'),
      q('Antecedente hipotético: «Busco una app que ___ el consumo».', ['reduzca', 'reduce', 'reducir'], 0, 'Un referente buscado o no identificado lleva subjuntivo.'),
      q('¿Qué dato es útil para comparar gastos?', ['El porcentaje del presupuesto mensual.', 'Una impresión sin contexto.', 'Una palabra parecida en portugués.'], 0, 'Un porcentaje con contexto ayuda a interpretar y comparar el consumo.'),
    ],
  },
  {
    title: 'Salud holística y bienestar',
    culturePt: 'O cuidado cotidiano na América Latina pode combinar medicina baseada em evidências e práticas tradicionais, como infusões de ervas. Recomendações de saúde devem ser claras e não substituem orientação médica profissional.',
    goal: 'Dar instrucciones y recomendaciones de bienestar con cortesía y precisión.',
    focus: 'Imperativo afirmativo y negativo, posición de pronombres de objeto y perífrasis de fase.',
    words: [['tómatela', 'tome-a'], ['no se la tome', 'não a tome'], ['dejar de', 'parar de'], ['estar a punto de', 'estar prestes a']],
    example: 'Tómese la infusión después de cenar, pero no se la tome en dosis dobles.',
    contrast: 'No imperativo afirmativo, os pronomes ficam unidos ao verbo: dímelo. No negativo, ficam antes e separados: no me lo digas. As recomendações não substituem consulta médica.',
    prompt: 'Elige la instrucción negativa correcta para «decírselo a ella».',
    options: ['No se lo digas.', 'No digaselo.', 'No lo dices a ella.'],
    correct: 0,
    writing: 'Redija quatro recomendações de rotina usando um imperativo afirmativo, um negativo com pronomes e duas perífrases de fase.',
    speaking: 'Simule uma conversa de bem-estar: descreva um hábito e dê conselhos prudentes, sem substituir uma orientação médica.',
    dialogue: [['Médica', 'Tómese la medicina a la hora indicada.'], ['Paciente', '¿Y si no me siento mejor?'], ['Médica', 'No se preocupe, pero no se la tome dos veces.'], ['Paciente', 'De acuerdo. Voy a dejar de usar el teléfono antes de dormir.']],
    quiz: [
      q('¿Cómo se escribe el mandato afirmativo con pronombres?', ['Dímelo.', 'Me lo di.', 'Di me lo.'], 0, 'En el imperativo afirmativo los pronombres se unen al verbo.'),
      q('¿Cuál es el mandato negativo correcto?', ['No se la tome.', 'No tómese la.', 'No tome-la.'], 0, 'En el imperativo negativo, los pronombres van antes del verbo.'),
      q('¿Qué perífrasis indica que algo ocurrirá pronto?', ['Estar a punto de + infinitivo', 'Dejar de + infinitivo', 'Volver a + infinitivo'], 0, 'Estar a punto de expresa inminencia.'),
    ],
  },
  {
    title: 'Expresiones artísticas y entretenimiento',
    culturePt: 'A produção artística latino-americana reúne literatura, artes visuais, música e cinema. Festivais e narrativas contemporâneas oferecem pontos de partida para recomendar obras e expressar opiniões com respeito.',
    goal: 'Recomendar propuestas culturales y expresar preferencias estéticas con matices.',
    focus: 'Consejos con yo que tú + condicional; recomendar que + subjuntivo y preferencias con imperfecto de subjuntivo.',
    words: [['desde mi punto de vista', 'do meu ponto de vista'], ['yo que tú', 'se eu fosse você'], ['te recomiendo que', 'recomendo que'], ['preferiría que', 'preferiria que']],
    example: 'Yo que tú compraría las entradas; te recomiendo que visites la exposición.',
    contrast: 'Evite traduzir literalmente «na minha opinião me parece que». Prefira «en mi opinión», «desde mi punto de vista» ou «a mi juicio», sem duplicar conectores.',
    prompt: 'Completa: «Te recomiendo que ___ la película antes del debate».',
    options: ['veas', 'ves', 'ver'],
    correct: 0,
    writing: 'Escreva uma resenha curta. Use «desde mi punto de vista», «yo que tú» + condicional, «te recomiendo que» + subjuntivo e uma preferência.',
    speaking: 'Recomende um livro, filme, show ou exposição e explique para quem essa obra pode ser interessante.',
    dialogue: [['Clara', '¿Qué película latinoamericana me recomiendas?'], ['Iván', 'Te recomiendo que veas esta; combina humor e historia.'], ['Clara', '¿Y qué harías tú antes de ir al festival?'], ['Iván', 'Yo que tú reservaría las entradas hoy.']],
    quiz: [
      q('¿Qué modo sigue a «Te recomiendo que…»?', ['Subjuntivo', 'Futuro de subjuntivo', 'Infinitivo personal'], 0, 'Los verbos de recomendación con que llevan subjuntivo.'),
      q('Completa: «Yo que tú ___ las entradas con tiempo».', ['compraría', 'compro', 'compre'], 0, 'Yo que tú suele combinarse con condicional para aconsejar.'),
      q('¿Qué conector de opinión es natural?', ['Desde mi punto de vista', 'En mi opinión me parece que', 'Na mi opinión'], 0, 'La fórmula sobria evita duplicaciones y calcos.'),
    ],
  },
  {
    title: 'Conciencia ecológica y futuro del planeta',
    culturePt: 'A proteção de ecossistemas como a Amazônia, os Andes e a Patagônia envolve comunidades, ciência e políticas públicas. É possível debater medidas concretas reconhecendo acidentes sem atribuir intenções e projetando ações futuras.',
    goal: 'Hablar de sostenibilidad, describir accidentes involuntarios y organizar acciones futuras.',
    focus: 'Construcción accidental «se + pronombre de objeto indirecto + verbo» y presente de subjuntivo en referencias temporales futuras.',
    words: [['se me cayó', 'caiu sem querer'], ['se nos rompieron', 'quebraram-se para nós'], ['cuando llegue', 'quando chegar'], ['proteger los ecosistemas', 'proteger os ecossistemas']],
    example: 'Se nos rompieron los equipos; cuando lleguen los repuestos, reanudaremos el estudio del bosque.',
    contrast: 'Na construção acidental, o verbo concorda com o objeto: «se me cayó el vaso», «se me cayeron las llaves». Para uma ação futura após cuando, use subjuntivo: «cuando llegue», não infinitivo nem futuro.',
    prompt: 'Completa: «Cuando ___ el equipo, empezaremos a medir la calidad del agua». (llegar)',
    options: ['llegue', 'llegará', 'llegar'],
    correct: 0,
    writing: 'Proponha uma ação de conservação. Inclua uma frase de acidente involuntário e outra com «cuando + presente de subjuntivo» para uma ação futura.',
    speaking: 'Apresente uma medida ambiental e explique o que acontecerá quando a comunidade começar a aplicá-la.',
    dialogue: [['Elena', '¿Qué pasó con las muestras del río?'], ['Bruno', 'Se nos rompieron dos frascos durante el traslado.'], ['Elena', '¿Cuándo continuaremos el análisis?'], ['Bruno', 'Cuando lleguen los materiales, retomaremos el trabajo.']],
    quiz: [
      q('Completa: «Se me ___ las llaves».', ['perdieron', 'perdió', 'perdían de mí'], 0, 'El verbo concuerda en plural con «las llaves».'),
      q('Acción futura: «Cuando ___ el informe, lo compartiremos».', ['termine', 'terminará', 'terminar'], 0, 'Las subordinadas temporales futuras usan presente de subjuntivo.'),
      q('¿Qué frase expresa una acción accidental?', ['Se nos rompieron los equipos.', 'Rompimos los equipos a propósito.', 'Nosotros rompemos equipos.'], 0, 'Se + pronombre indirecto presenta el hecho como involuntario.'),
    ],
  },
];

const lessonStagesByUnit = [
  [
    ['Experiencias y trayectorias', 'Relatar experiências pessoais e comparar etapas da vida.', 'Pretérito perfecto para experiências sem data e indefinido para fatos concluídos.', '¿___ visitado alguna vez Bogotá?', ['Has', 'Tienes', 'Eres'], 0, 'As experiências se formam com haber + particípio.', 'He visitado Bogotá dos veces.'],
    ['Hábitos y recuerdos', 'Descrever hábitos e estados de uma época passada.', 'Pretérito imperfecto para hábitos, descrições e contextos.', 'Cuando ___ niño, iba a esa plaza.', ['era', 'fui', 'soy'], 0, 'O imperfecto descreve a situação ou o hábito passado.', 'Cuando era niño, jugaba en la plaza.'],
    ['Preguntas y tratamientos', 'Fazer perguntas claras e escolher o tratamento adequado.', 'Qué, cuál e cuánto com til; tuteo, voseo, usted e ustedes.', '¿___ de estas opciones prefieres?', ['Cuál', 'Que', 'Cualquiera'], 0, 'Cuál leva til quando seleciona uma opção em pergunta.', '¿Cuál de estos recuerdos te gusta más?'],
    ['Práctica integradora: reencuentros', 'Integrar experiências, lembranças e formas de tratamento em uma conversa.', 'Contraste de passados e pergunta indireta em um reencontro.', 'Completa: «Me pregunto ___ has vuelto al barrio».', ['si', 'sí', 'cuál'], 0, 'As perguntas indiretas mantêm a estrutura interrogativa sem sinais externos.', 'Me pregunto si has vuelto al barrio.'],
  ],
  [
    ['Describir el escenario', 'Apresentar pessoas, lugares e hábitos que compõem uma história.', 'Pretérito imperfecto e terminações -aba, -ía.', 'La calle ___ silenciosa cuando empezó la lluvia.', ['estaba', 'estuvo', 'estará'], 0, 'O imperfecto estabelece o cenário de uma narração.', 'La calle estaba vacía y los vecinos dormían.'],
    ['Ordenar los acontecimientos', 'Organizar acontecimentos com conectores temporais.', 'Marcadores de sequência: al principio, mientras, luego, de repente e al final.', 'Mientras caminábamos, ___ escuchamos un ruido.', ['de repente', 'cada semana', 'por eso de'], 0, 'De repente introduz uma mudança inesperada na sequência.', 'Mientras caminábamos, de repente se apagaron las luces.'],
    ['Contar una leyenda', 'Narrar uma lenda breve com contexto e acontecimentos pontuais.', 'Imperfecto para o pano de fundo e indefinido para fazer avançar o relato.', 'De repente, el zapatero ___ una sombra.', ['vio', 'veía cada noche', 'verá'], 0, 'O indefinido apresenta o acontecimento que avança a história.', 'El zapatero vio una sombra y cerró la ventana.'],
    ['Práctica integradora: relatos', 'Produzir um relato compreensível com cenário, sequência e desfecho.', 'Imperfecto, indefinido e conectores narrativos em conjunto.', 'Elige la frase correcta para una narración.', ['Mientras llovía, sonó el teléfono.', 'Mientras llovió, sonaba mañana.', 'Mientras llueve, sonaría ayer.'], 0, 'A frase combina contexto no imperfecto com acontecimento pontual no indefinido.', 'Mientras llovía, sonó el teléfono y todos miraron la puerta.'],
  ],
  [
    ['Planes y predicciones', 'Distinguir planos próximos de previsões e hipóteses.', 'Ir a + infinitivo para intenções próximas e futuro simple para previsões.', 'Este fin de semana ___ visitar a mis primos.', ['voy a', 'iré a de', 'iba a que'], 0, 'Ir a + infinitivo expressa um plano próximo.', 'Voy a visitar a mis primos este fin de semana.'],
    ['Futuro irregular', 'Formular previsões usando raízes irregulares frequentes.', 'Raízes do futuro: tendr-, podr-, har-, saldr-, pondr- e vendr-.', 'El próximo año nosotros ___ más oportunidades.', ['tendremos', 'teneremos', 'tenimos'], 0, 'Tener forma futuro irregular com a raiz tendr-.', 'El próximo año tendremos más oportunidades de viajar.'],
    ['Condiciones realizables', 'Explicar consequências possíveis de uma condição real.', 'Si + presente de indicativo + futuro, presente ou imperativo.', 'Si cuidamos el agua, ___ el consumo.', ['reduciremos', 'reduzcamos', 'reducíamos'], 0, 'A condição real usa si + presente e pode ter futuro na consequência.', 'Si cuidamos el agua, reduciremos el consumo.'],
    ['Práctica integradora: proyecciones', 'Apresentar um cenário futuro e justificar como ele pode acontecer.', 'Futuro, perífrase de plano e condição real em uma apresentação.', 'Completa: «Si hay más ciclovías, más personas ___ en bicicleta».', ['viajarán', 'viajen', 'viajaban'], 0, 'A consequência de uma condição realizável pode aparecer no futuro.', 'Si hay más ciclovías, más personas viajarán en bicicleta.'],
  ],
  [
    ['Trayectoria profesional', 'Apresentar experiência e responsabilidades profissionais.', 'Relato de experiências e vocabulário de trajetória, cargo e responsabilidades.', 'En mi último puesto ___ un equipo de seis personas.', ['coordiné', 'coordinaba mañana', 'coordinaré ayer'], 0, 'O indefinido apresenta uma responsabilidade concluída em um emprego anterior.', 'En mi último puesto coordiné un equipo de seis personas.'],
    ['Peticiones corteses', 'Fazer pedidos e expressar desejos com cortesia no trabalho.', 'Condicional simple para pedidos mitigados: podría, gustaría e tendría.', '¿___ enviarme el informe antes del mediodía?', ['Podría', 'Puede que', 'Pudo'], 0, 'O condicional torna a solicitação mais cortês.', '¿Podría enviarme el informe antes del mediodía?'],
    ['Habilidades e indefinidos', 'Descrever habilidades e responder a perguntas sobre disponibilidade.', 'Se me da/dan bien, alguien, nadie, algo, ningún e apócope de algún.', 'No tengo ___ inconveniente con viajar.', ['ningún', 'ninguno', 'ningun'], 0, 'Ningún, com til, precede um substantivo masculino singular.', 'Se me da bien resolver conflictos y no tengo ningún inconveniente con viajar.'],
    ['Práctica integradora: entrevista', 'Participar de uma entrevista com apresentação, habilidade e pergunta formal.', 'Condicional, indefinidos e fórmulas de habilidade em diálogo profissional.', 'Elige la petición más cortés.', ['¿Podría explicarme el horario?', 'Explíqueme el horario ahora.', 'Me explica horario tú.'], 0, 'O condicional é adequado para uma pergunta cortês em entrevista.', '¿Podría explicarme cómo evalúan el desempeño?'],
  ],
  [
    ['Antes de emprender el viaje', 'Preparar um itinerário e explicar o que já tinha acontecido.', 'Pluscuamperfecto: haber no imperfecto + particípio.', 'Cuando llegamos, el autobús ya ___ salido.', ['había', 'tenía', 'ha'], 0, 'O pluscuamperfecto usa había + particípio, não tenía + particípio.', 'Cuando llegamos a la terminal, el autobús ya había salido.'],
    ['Transmitir mensajes', 'Relatar perguntas, avisos e planos comunicados por outras pessoas.', 'Estilo indirecto: mudanças de tempo verbal e marcadores temporais.', 'Ana dijo: «Mañana saldré». Ana dijo que ___ al día siguiente.', ['saldría', 'saldrá', 'salía ayer'], 0, 'O futuro passa a condicional quando o verbo introdutor está no passado.', 'El guía dijo que saldríamos al día siguiente.'],
    ['Secuenciar una experiencia', 'Contar uma viagem respeitando a ordem dos acontecimentos.', 'Pluscuamperfecto, indefinido e conectores temporais em uma sequência.', 'Primero llegamos al hotel; antes, ya ___ la reserva.', ['habíamos confirmado', 'teníamos confirmado', 'confirmaremos'], 0, 'A ação anterior ao ponto de referência passado vai no pluscuamperfecto.', 'Antes de llegar al hotel, ya habíamos confirmado la reserva.'],
    ['Práctica integradora: relato de viaje', 'Relatar um imprevisto de viagem e incluir informação transmitida por alguém.', 'Discurso indireto e três planos temporais em uma narrativa.', 'Elige la forma correcta: «La recepcionista dijo que el museo ___ cerrado».', ['estaba', 'estará mañana', 'esté'], 0, 'O presente de uma fala original costuma passar a imperfecto no estilo indirecto.', 'La recepcionista dijo que el museo estaba cerrado y que abriría al día siguiente.'],
  ],
  [
    ['Diagnosticar una necesidad urbana', 'Descrever um problema urbano e expressar uma opinião fundamentada.', 'Indicativo em opiniões afirmativas e vocabulário de serviços e espaços urbanos.', 'Creo que el transporte público ___ una mejora.', ['necesita', 'necesite', 'necesitar'], 0, 'A afirmação «creo que» normalmente é seguida de indicativo.', 'Creo que el barrio necesita más transporte público.'],
    ['Expresar duda y deseo', 'Distinguir uma afirmação de uma opinião negativa ou de um desejo.', 'Subjuntivo depois de no creo que, esperar que e querer que.', 'No creo que esa medida ___ el tráfico.', ['resuelva', 'resuelve', 'resolver'], 0, 'A negação de opinião introduz subjuntivo.', 'No creo que construir otra avenida resuelva el tráfico.'],
    ['Formular propuestas', 'Solicitar mudanças a autoridades e organizações comunitárias.', 'Que + subjuntivo com mudança de sujeito após exigir, pedir e proponer.', 'Los vecinos exigen que el municipio ___ la tubería.', ['repare', 'repara', 'reparar'], 0, 'Exigir que, com sujeitos diferentes, é seguido de subjuntivo.', 'Los vecinos exigen que el municipio repare la tubería.'],
    ['Práctica integradora: debate urbano', 'Defender uma proposta de melhoria com opinião, razão e pedido.', 'Indicativo e subjuntivo em um debate sobre qualidade de vida.', 'Completa: «Espero que las autoridades ___ más parques».', ['construyan', 'construyen', 'construir'], 0, 'Depois de esperar que, use o subjuntivo para expressar desejo.', 'Espero que las autoridades construyan más parques y reduzcan el tráfico.'],
  ],
  [
    ['Expresar reacciones', 'Descrever emoções diante de situações e atitudes de outras pessoas.', 'Verbos de emoção com que + subjuntivo quando os sujeitos são diferentes.', 'Me alegra que ustedes ___ a la reunión.', ['vengan', 'vienen', 'venir'], 0, 'Uma reação com mudança de sujeito requer subjuntivo.', 'Me alegra que ustedes vengan a la reunión del barrio.'],
    ['Valorar la convivencia', 'Falar de regras, permissões e proibições coletivas.', 'Estruturas impersonais: es necesario, es normal e está prohibido que.', 'Está prohibido que los visitantes ___ en la acera.', ['estacionen', 'estacionan', 'estacionar'], 0, 'Depois de uma avaliação com sujeito subordinado, use subjuntivo.', 'Está prohibido que los visitantes estacionen en la acera.'],
    ['Resolver desacuerdos', 'Propor acordos respeitosos para conflitos comunitários.', 'Subjuntivo em pedidos, reações e sugestões para resolver conflitos.', 'Nos molesta que algunos vecinos ___ música de madrugada.', ['pongan', 'ponen', 'poner'], 0, 'Molestar que expressa uma reação e seleciona subjuntivo.', 'Nos molesta que algunos vecinos pongan música de madrugada.'],
    ['Práctica integradora: acuerdos vecinales', 'Negociar um acordo e explicar por que ele é importante.', 'Subjuntivo e infinitivo em normas de convivência.', '¿Cuál es la forma general sin sujeto específico?', ['Es necesario respetar las normas.', 'Es necesario que respetan las normas.', 'Es necesario respetan las normas.'], 0, 'Sem um sujeito subordinado expresso, a construção geral usa infinitivo.', 'Es necesario respetar las normas y es importante que todos colaboren.'],
  ],
  [
    ['Explicar una receta', 'Apresentar etapas de uma receita com sequência e finalidade.', 'Para + infinitivo quando o sujeito da ação é o mesmo.', 'Uso especias ___ dar más sabor al plato.', ['para', 'para que', 'porque que'], 0, 'Com o mesmo sujeito, use para + infinitivo.', 'Uso especias frescas para dar más sabor al plato.'],
    ['Dar instrucciones a otra persona', 'Explicar uma etapa para que outra pessoa a realize.', 'Para que + subjuntivo quando há mudança de sujeito.', 'Te escribo la receta para que no ___ ningún paso.', ['olvides', 'olvidas', 'olvidar'], 0, 'Para que exige subjuntivo quando o sujeito muda.', 'Te escribo la receta para que no olvides ningún paso.'],
    ['Expresar certeza y duda', 'Indicar se uma opinião culinária é certa ou incerta.', 'Indicativo com certeza; subjuntivo com dúvida e incerteza.', 'Dudo que el restaurante ___ los lunes.', ['abra', 'abre', 'abrir'], 0, 'Dudar que expressa incerteza e exige subjuntivo.', 'Dudo que el restaurante abra los lunes.'],
    ['Práctica integradora: cocina familiar', 'Transmitir uma receita e opinar sobre sabores e tradições.', 'Finalidade, certeza e dúvida em uma explicação cultural.', 'Completa: «Estoy seguro de que la salsa ___ picante».', ['es', 'sea', 'ser'], 0, 'A certeza afirmativa normalmente leva indicativo.', 'Estoy seguro de que la salsa es picante, aunque dudo que agrade a todos.'],
  ],
  [
    ['Interpretar datos de consumo', 'Descrever gastos, porcentagens e hábitos de compra.', 'Vocabulário para comparar preços, orçamento e consumo responsável.', 'El gasto mensual ___ un diez por ciento este mes.', ['bajó', 'baje', 'bajar'], 0, 'O indefinido relata uma variação concluída em um período fechado.', 'El gasto mensual bajó un diez por ciento este mes.'],
    ['Buscar una opción adecuada', 'Explicar que tipo de produto ou serviço está procurando.', 'Relativas com subjuntivo para referentes desconhecidos ou hipotéticos.', 'Busco una aplicación que ___ mis gastos.', ['organice', 'organiza', 'organizar'], 0, 'O antecedente ainda buscado ou não identificado seleciona subjuntivo.', 'Busco una aplicación que organice mis gastos.'],
    ['Valorar una solución existente', 'Comparar uma iniciativa existente e avaliar seus efeitos.', 'Relativas com indicativo quando o referente é conhecido e existe.', 'Uso una plataforma que ___ los pagos del mes.', ['registra', 'registre', 'registrar'], 0, 'Uma plataforma conhecida e existente pede indicativo.', 'Uso una plataforma que registra los pagos del mes.'],
    ['Práctica integradora: consumo consciente', 'Recomendar uma solução usando dados e qualificando o referente.', 'Relativas no indicativo e no subjuntivo em uma comparação.', 'Elige la frase para una opción todavía no identificada.', ['Busco una tienda que ofrezca productos duraderos.', 'Conozco la tienda que ofrece productos duraderos.', 'La tienda ofreció ayer productos duraderos.'], 0, 'Uma loja procurada, mas ainda não identificada, requer subjuntivo.', 'Busco una tienda que ofrezca productos duraderos y reduzca los envases.'],
  ],
  [
    ['Describir síntomas y hábitos', 'Falar de sintomas e hábitos de bem-estar com clareza.', 'Vocabulário de saúde e perífrases para descrever processos.', 'Estoy ___ de dormir mejor.', ['a punto', 'dejo', 'volví'], 0, 'Estar a punto de + infinitivo expressa iminência.', 'Estoy a punto de empezar una rutina de descanso.'],
    ['Dar recomendaciones', 'Dar instruções e recomendações claras sem tom agressivo.', 'Imperativo afirmativo e negativo com usted e ustedes.', 'A un paciente: «___ la indicación del profesional».', ['Siga', 'No sigue', 'Seguir'], 0, 'O imperativo formal de usted é siga.', 'Siga la indicación del profesional y consulte si tiene dudas.'],
    ['Combinar pronombres', 'Usar pronomes corretamente em recomendações afirmativas e negativas.', 'Enclisis no imperativo afirmativo e proclisis no negativo.', 'Elige el mandato negativo correcto.', ['No se la tome.', 'No tómese la.', 'No tome-la.'], 0, 'No + pronombres + subjuntivo forma o imperativo negativo.', 'No se la tome sin consultar la dosis indicada.'],
    ['Práctica integradora: bienestar', 'Propor uma rotina saudável com recomendações responsáveis.', 'Imperativo, pronombres e perífrases de fase em contexto.', '¿Qué perífrasis indica que un hábito debe interrumpirse?', ['Dejar de + infinitivo', 'Volver a + infinitivo', 'Estar a punto de + infinitivo'], 0, 'Dejar de + infinitivo expressa a interrupção de um hábito.', 'Deje de usar el teléfono antes de dormir y vuelva a evaluar su rutina.'],
  ],
  [
    ['Expresar una opinión cultural', 'Expressar uma opinião estética sem desqualificar outras preferências.', 'Conectores: en mi opinión, desde mi punto de vista e a mi juicio.', 'Elige una fórmula natural para presentar una opinión.', ['Desde mi punto de vista, la película es original.', 'Na mi opinión, me parece que…', 'En mi opinión me parece que opino…'], 0, 'Use um conector de opinião sem repetir a mesma função.', 'Desde mi punto de vista, la película retrata muy bien la vida urbana.'],
    ['Recomendar una obra', 'Recomendar um livro, filme ou espetáculo para um público específico.', 'Recomendar que + presente de subjuntivo.', 'Te recomiendo que ___ la exposición.', ['visites', 'visitas', 'visitar'], 0, 'Recomendar que, com mudança de sujeito, é seguido de subjuntivo.', 'Te recomiendo que visites la exposición este fin de semana.'],
    ['Aconsejar y expresar preferencias', 'Dar um conselho e explicar qual opção prefere.', 'Yo que tú + condicional; preferiría que + imperfecto de subjuntivo.', 'Yo que tú ___ las entradas hoy.', ['reservaría', 'reservaba', 'reserve'], 0, 'Yo que tú combina com o condicional para aconselhar.', 'Yo que tú reservaría las entradas hoy.'],
    ['Práctica integradora: reseña cultural', 'Produzir uma recomendação breve com opinião, conselho e preferência.', 'Integração de conectores, condicional e subjuntivo em uma resenha.', 'Completa: «Preferiría que ___ al cine independiente».', ['fuéramos', 'vamos', 'iremos'], 0, 'Preferiría que introduz uma preferência hipotética com subjuntivo.', 'Preferiría que fuéramos al cine independiente; yo que tú vería la muestra completa.'],
  ],
  [
    ['Hablar de incidentes', 'Descrever um acidente sem atribuir intenção ou culpa indevidamente.', 'Se + pronombre indirecto + verbo concordando com o objeto afectado.', 'Se me ___ las llaves durante la visita.', ['perdieron', 'perdió', 'perdían de mí'], 0, 'O verbo concorda com o sujeito paciente plural: las llaves.', 'Se me perdieron las llaves durante la visita al parque.'],
    ['Planear una acción futura', 'Organizar uma ação ambiental que depende de uma etapa futura.', 'Cuando + presente de subjuntivo para uma referência futura.', 'Cuando ___ los materiales, comenzaremos la limpieza.', ['lleguen', 'llegarán', 'llegar'], 0, 'Quando se refere ao futuro, a oração temporal usa subjuntivo.', 'Cuando lleguen los materiales, comenzaremos la limpieza.'],
    ['Argumentar sobre sostenibilidad', 'Apresentar uma medida de conservação com justificativa.', 'Conectores de causa, consequência e propósito em propostas ambientais.', 'Elige el conector de consecuencia.', ['Por eso, protegeremos la cuenca.', 'Aunque la cuenca.', 'Cuando la cuenca ayer.'], 0, 'Por eso introduz a consequência da ideia anterior.', 'La cuenca abastece a muchas comunidades; por eso, debemos protegerla.'],
    ['Preparación integral para el examen B1', 'Revisar conteúdos do nível e praticar uma resposta integrada antes da prova final.', 'Síntese de passado, futuro, subjuntivo, pronombres y conectores en una tarea B1.', 'Cuando ___ la evaluación, leeré cada consigna con calma.', ['empiece', 'empezará', 'empezar'], 0, 'A oração temporal futura usa presente de subjuntivo.', 'Cuando empiece la evaluación, leeré cada consigna con calma y revisaré mis respuestas.'],
  ],
];

const b1UnitDefinitions = [
  { unitTitle: 'Reencuentros, trayectorias e historias', lessonCount: 5 },
  { unitTitle: 'Historias, memoria y horizontes', lessonCount: 5 },
  { unitTitle: 'Proyecciones y mundo laboral', lessonCount: 5 },
  { unitTitle: 'Desafíos profesionales y viajes', lessonCount: 5 },
  { unitTitle: 'Viajes, ciudad y calidad de vida', lessonCount: 5 },
  { unitTitle: 'Ciudad, convivencia y tradiciones', lessonCount: 5 },
  { unitTitle: 'Convivencia y consumo consciente', lessonCount: 5 },
  { unitTitle: 'Consumo, salud y bienestar', lessonCount: 5 },
  { unitTitle: 'Arte y entretenimiento', lessonCount: 4 },
  { unitTitle: 'Ecología y preparación final', lessonCount: 4 },
];

export const b1Units = b1UnitDefinitions.map((unit, index) => ({
  unitNumber: index + 1,
  ...unit,
}));

export const B1_FINAL_ASSESSMENT_PASS_PERCENTAGE = 70;

const sourceLessonPlans = units.flatMap((unit, unitIndex) => (
  lessonStagesByUnit[unitIndex].map((stage, stageIndex) => ({
    ...unit,
    title: stage[0],
    objectivePt: stage[1],
    focusPt: stage[2],
    prompt: stage[3],
    options: stage[4],
    correctIndex: stage[5],
    feedback: stage[6],
    example: stage[7],
    unitNumber: unitIndex + 1,
    unitTitle: unit.title,
    stageIndex: stageIndex + 1,
  }))
));

export const b1LessonPlans = sourceLessonPlans.map((lesson, index) => {
  let unitEnd = 0;
  const curriculumUnit = b1Units.find((unit) => {
    unitEnd += unit.lessonCount;
    return index < unitEnd;
  });

  return {
    ...lesson,
    ...(index === sourceLessonPlans.length - 1 ? {
      title: 'Prova final B1',
      objectivePt: 'Demonstrar os conhecimentos adquiridos ao longo das 48 aulas do B1.',
      focusPt: 'Prova final com questões de compreensão e uso do espanhol. É necessário obter pelo menos 70% de acertos.',
      contrast: 'Leia cada enunciado com atenção e escolha a resposta que melhor corresponde ao contexto e à gramática do espanhol.',
    } : {}),
    unitNumber: curriculumUnit.unitNumber,
    unitTitle: curriculumUnit.unitTitle,
  };
});

const toQuestion = (item, createQuestion) => createQuestion({
  question: item.prompt,
  options: item.options,
  correctAnswer: item.options[item.correctIndex],
  correct: `¡Muy bien! ${item.feedback}`,
  incorrect: `Revisa esta pista: ${item.feedback}`,
});

export const createB1LessonContent = (index, createQuestion) => {
  const plan = b1LessonPlans[index];
  if (!plan) {
    throw new RangeError(`No existe contenido B1 para la lección ${index + 1}.`);
  }

  const dialogue = [
    ['Ana', `¿Qué aspecto de «${plan.unitTitle}» estás practicando?`],
    ['Rafa', `Estoy practicando ${plan.title.toLocaleLowerCase()}. ${plan.example}`],
    ['Ana', '¿Qué estructura te ayuda a expresarlo?'],
    ['Rafa', `La pista es «${plan.options[plan.correctIndex]}»: ${plan.feedback}`],
  ];
  const listeningScript = dialogue.map(([, text]) => text).join(' ');
  const isFinalAssessmentLesson = index === b1LessonPlans.length - 1;

  return {
    objectivePt: plan.objectivePt,
    explanationPt: plan.focusPt,
    contrastPt: plan.contrast,
    vocabularyPairs: plan.words,
    vocabulary: plan.words.map(([spanish, portuguese]) => `${spanish} — ${portuguese}`),
    exampleEs: plan.example,
    dialogue,
    listeningScript,
    writingPromptPt: isFinalAssessmentLesson
      ? 'Prova final: responda às questões de compreensão e uso do espanhol.'
      : plan.stageIndex === 4
        ? plan.writing
        : `${plan.objectivePt} ${plan.writing}`,
    speakingPromptPt: isFinalAssessmentLesson
      ? 'A prova final é composta por questões objetivas nesta aula.'
      : plan.stageIndex === 4
        ? plan.speaking
        : `${plan.objectivePt} ${plan.speaking}`,
    culturePt: plan.culturePt,
    visualTokens: plan.words.slice(0, 3).map(([spanish]) => spanish),
    objectives: [plan.objectivePt],
    grammarFocus: plan.focusPt,
    slides: [
      { title: 'Funciones comunicativas', content: plan.objectivePt },
      { title: 'Foco gramatical', content: plan.focusPt },
      { title: 'Alerta portuñol', content: plan.contrast },
      { title: 'Contexto cultural', content: plan.culturePt },
      {
        title: isFinalAssessmentLesson ? 'Prova final B1' : 'Taller práctico',
        content: isFinalAssessmentLesson
          ? 'Aula 48 de 48 · Prova final. Responda às 15 questões e obtenha pelo menos 70% de acertos.'
          : plan.stageIndex === 4 ? plan.writing : plan.speaking,
      },
    ],
    quiz: {
      title: isFinalAssessmentLesson ? 'Prova final B1 · Aula 48 de 48' : 'Práctica de la unidad',
      questions: [
        ...(isFinalAssessmentLesson
          ? getB1FinalAssessmentQuestions().map((question) => createQuestion(question))
          : [
              toQuestion({
                prompt: plan.prompt,
                options: plan.options,
                correctIndex: plan.correctIndex,
                feedback: plan.feedback,
              }, createQuestion),
              toQuestion(plan.quiz[(plan.stageIndex - 1) % plan.quiz.length], createQuestion),
              createQuestion({
                question: `¿Qué significa «${plan.words[0][0]}» en portugués?`,
                options: [
                  plan.words[0][1],
                  plan.words[1][1],
                  plan.words[2][1],
                ],
                correctAnswer: plan.words[0][1],
                correct: `«${plan.words[0][0]}» significa «${plan.words[0][1]}».`,
                incorrect: `Revisa el vocabulario: «${plan.words[0][0]}» significa «${plan.words[0][1]}».`,
              }),
            ]),
      ],
    },
    listeningExercise: {
      audioUrl: '#',
      transcript: listeningScript,
      questions: [
        createQuestion({
          question: '¿Qué ejemplo menciona Rafa para practicar el tema?',
          options: [
            plan.example,
            ...b1LessonPlans
              .filter((candidate) => candidate.unitNumber === plan.unitNumber && candidate.title !== plan.title)
              .slice(0, 2)
              .map((candidate) => candidate.example),
          ],
          correctAnswer: plan.example,
          correct: `Rafa practica con este ejemplo: «${plan.example}».`,
          incorrect: `Vuelve a escuchar y localiza el ejemplo: «${plan.example}».`,
        }),
        createQuestion({
          question: '¿Qué pista da Rafa para usar el tema correctamente?',
          options: [plan.feedback, plan.contrast, 'La traducción literal de todas las palabras.'],
          correctAnswer: plan.feedback,
          correct: `Rafa destaca esta pista: ${plan.feedback}`,
          incorrect: `Vuelve a escuchar la pista: ${plan.feedback}`,
        }),
      ],
    },
    isFinalAssessmentLesson,
    isGuidedCourseLesson: true,
  };
};

export const B1_FINAL_ASSESSMENT_KEY = 'b1_lesson_48_final_assessment';
export const B1_FINAL_ASSESSMENT_QUESTION_COUNT = 15;

export const getB1FinalAssessmentQuestions = () => {
  const questionCount = Math.min(B1_FINAL_ASSESSMENT_QUESTION_COUNT, b1LessonPlans.length);
  const lastLessonIndex = b1LessonPlans.length - 1;

  return Array.from({ length: questionCount }, (_, questionIndex) => {
    const lessonIndex = questionCount === 1
      ? 0
      : Math.round((questionIndex * lastLessonIndex) / (questionCount - 1));
    const lesson = b1LessonPlans[lessonIndex];

    return {
      id: `b1-final-${lessonIndex + 1}-${questionIndex + 1}`,
      lessonTitle: lesson.title,
      question: lesson.prompt,
      options: lesson.options,
      correctAnswer: lesson.options[lesson.correctIndex],
      correct: `¡Muy bien! ${lesson.feedback}`,
      incorrect: `Revisa «${lesson.title}»: ${lesson.feedback}`,
    };
  });
};

export const getB1FinalAssessmentResult = () => {
  const savedResult = localStorage.getItem(B1_FINAL_ASSESSMENT_KEY);
  if (!savedResult) return null;

  try {
    const result = JSON.parse(savedResult);
    return typeof result?.passed === 'boolean' ? result : null;
  } catch (error) {
    console.warn('Could not restore B1 final assessment result', error);
    return null;
  }
};

export const saveB1FinalAssessmentResult = (score, total) => {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const previousResult = getB1FinalAssessmentResult();
  const result = {
    passed: previousResult?.passed || percentage >= B1_FINAL_ASSESSMENT_PASS_PERCENTAGE,
    score,
    total,
    percentage,
    completedAt: new Date().toISOString(),
  };
  localStorage.setItem(B1_FINAL_ASSESSMENT_KEY, JSON.stringify(result));
  return result;
};
