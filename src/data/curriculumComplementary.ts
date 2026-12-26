import { ObjetivoCurricular } from '../types/meduca';

// Grado 1.° — MEDUCA Panamá (Actualización 2026, Fase de Validación)
// Religión, Moral y Valores (4), Expresiones Artísticas (4) y Educación Física (6)
export const CURRICULUM_COMPLEMENTARY: Omit<ObjetivoCurricular, 'grado'>[] = [
  // =========================================================================
  // RELIGIÓN, MORAL Y VALORES — 1.º GRADO (2 sesiones/sem · 3 áreas 2026)
  // =========================================================================
  {
    id: 'rel-t1-01',
    codigo: 'REL-1-T1-01',
    asignaturaId: 'religion',
    trimestre: 1,
    area: 'Naturaleza - Dios',
    objetivo:
      'Explicar los principales momentos de la creación según el relato del Génesis y practicar acciones concretas de cuidado y respeto hacia la naturaleza como signo del amor de Dios.',
    competencias: ['Social y ciudadana', 'Conocimiento e interacción con el mundo físico'],
    dfa: [
      'Describe los días de la creación mediante ilustraciones o dibujos.',
      'Participa en acciones sencillas de cuidado ambiental en el aula y la escuela.',
    ],
    contenidos: {
      conceptual:
        'La creación: qué creó Dios, los siete días según Génesis, Dios creó con amor; Acciones para cuidar la creación: reciclaje, reforestación, minijardín ornamental, cualidades de Dios',
      procedimental:
        'Comprensión del relato bíblico de los siete días de la creación; Elaboración de afiches sobre los días de la creación, manualidades creativas con reciclaje para bazar, minijardín en el aula con plantas ornamentales y collage sobre las cualidades de Dios',
      actitudinal:
        'Respeto por los seres vivos, hábitos de conservación y limpieza, y valoración de las cualidades y el amor de Dios',
    },
    indicadores: [
      'Describe los días de la creación mediante ilustraciones o dibujos secuenciados.',
      'Participa en acciones que promueven el cuidado del medioambiente como el reciclaje o la reforestación.',
      'Representa algunas cualidades de Dios mediante símbolos, imágenes o collage.',
    ],
    evaluacion: {
      diagnostica: ['Diálogo: ¿qué regalos de la naturaleza observamos camino a la escuela?'],
      formativa: ['Secuencia ilustrada de los siete días de la creación'],
      sumativa: ['Afiche o manualidad reciclada explicando una acción para cuidar la creación'],
    },
    ejesTransversalesSugeridos: ['Educación ambiental', 'Educación en valores'],
    recursosSugeridos: [
      'Relato adaptado de la creación',
      'Materiales reciclables para manualidad',
      'Láminas y cartulina para afiche',
    ],
    semanaSugerida: {
      inicio: 'Cuento ilustrado de los siete días de la creación y lluvia de gracias por la naturaleza.',
      desarrollo: 'Elaboración de un afiche sencillo de la creación y clasificación de acciones que cuidan o dañan el entorno.',
      cierre: 'Compromiso grupal de cuidado del aula o del minijardín escolar.',
      evidencia: 'Afiche/collage de la creación con una acción concreta de cuidado.',
      criterio: 'Secuencia momentos clave de la creación y propone acciones reales de respeto ambiental.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'rel-t1-02',
    codigo: 'REL-1-T1-02',
    asignaturaId: 'religion',
    trimestre: 1,
    area: 'Persona',
    objetivo:
      'Reconocer la dignidad humana como don divino a imagen y semejanza de Dios, valorando las propias cualidades, talentos y emociones, así como la igualdad esencial entre el hombre y la mujer.',
    competencias: ['Socioemocional', 'Social y ciudadana', 'Autonomía e iniciativa personal'],
    dfa: [
      'Reconoce su nombre, cualidades, talentos y cuerpo como regalo valioso de Dios (1 Cor 6,19).',
      'Valora la dignidad, respeto e igualdad entre el hombre y la mujer (Génesis 1,26-27).',
    ],
    contenidos: {
      conceptual:
        '¿Quién soy yo?: creados a imagen de Dios, mi mente y mi cuerpo son valiosos, el cuerpo como regalo de Dios (1 Cor 6,19); Dignidad humana a imagen de Dios: igualdad y complementariedad del hombre y la mujer (Génesis 1,26-27)',
      procedimental:
        'Descripción oral y gráfica de cualidades, gustos, talentos y emociones (proyecto "Mi Valor Único" con espejo); Elaboración de dibujo y mural colaborativo sobre la igualdad y complementariedad entre hombre y mujer según Génesis 1,26-27',
      actitudinal:
        'Respeto hacia sí mismo y hacia los demás, cooperación y promoción de un trato justo y digno entre niños y niñas',
    },
    indicadores: [
      'Identifica cualidades personales, talentos y emociones como parte de su identidad valiosa.',
      'Reflexiona sobre el respeto hacia su cuerpo y el de los demás como expresión del amor de Dios.',
      'Reconoce la igualdad y dignidad del hombre y la mujer como imagen de Dios en la vida cotidiana.',
    ],
    evaluacion: {
      diagnostica: ['Dinámica del espejo: nombrar algo positivo de sí mismo'],
      formativa: ['Conversatorio sobre respeto mutuo e igualdad entre niños y niñas'],
      sumativa: ['Mural individual "Mi Valor Único" y dibujo colaborativo de igualdad y dignidad'],
    },
    ejesTransversalesSugeridos: ['Derechos humanos', 'Educación en valores'],
    recursosSugeridos: ['Espejo pequeño de aula', 'Cartulina, colores y siluetas de papel', 'Lecturas adaptadas de 1 Cor 6,19 y Génesis 1,26-27'],
    semanaSugerida: {
      inicio: 'Dinámica del espejo para valorar el propio nombre, mente y cuerpo como regalo.',
      desarrollo: 'Creación de ficha "Mi Valor Único" y dibujo de escenas cotidianas de respeto e igualdad niño-niña.',
      cierre: 'Mural colaborativo celebrando los talentos diversos del salón.',
      evidencia: 'Producción gráfica "Mi Valor Único" y aporte al mural de igualdad.',
      criterio: 'Expresa cualidades positivas y demuestra trato respetuoso e igualitario hacia todos.',
      instrumento: 'Escala estimativa de valores',
    },
  },
  {
    id: 'rel-t2-01',
    codigo: 'REL-1-T2-01',
    asignaturaId: 'religion',
    trimestre: 2,
    area: 'Familia, Comunidad, Escuela e Iglesia',
    objetivo:
      'Reconocer los roles de los miembros de la familia a la luz de principios bíblicos y practicar actitudes de respeto, obediencia y gratitud en la vida cotidiana.',
    competencias: ['Social y ciudadana', 'Socioemocional'],
    dfa: [
      'Identifica los miembros principales y extendidos de la familia mediante un árbol genealógico.',
      'Aplica respeto, obediencia y gratitud fundamentados en textos bíblicos sencillos.',
    ],
    contenidos: {
      conceptual:
        'Miembros de la familia: padre, madre e hijos, otros miembros (abuelo, abuela, tío, tía, primos y otros familiares); Fundamento bíblico sobre la familia: Mateo (19,4-5), Efesios (6,1-2), 1 Timoteo (5,4)',
      procedimental:
        'Descripción de una foto o dibujo de los miembros de la familia y sus roles; Representación gráfica del árbol genealógico incluyendo familia extendida (abuelos, tíos y primos); Escucha y paráfrasis sencilla de los textos bíblicos y juego de roles sobre respeto, obediencia y gratitud',
      actitudinal: 'Participación activa en la familia mostrando respeto, obediencia y gratitud hacia sus miembros',
    },
    indicadores: [
      'Identifica los miembros principales y extendidos de su familia (incluidos abuelos, tíos y primos) y reconoce su rol.',
      'Expresa acciones y palabras que demuestran respeto, obediencia y gratitud hacia su familia fundamentados en principios bíblicos.',
    ],
    evaluacion: {
      diagnostica: ['Conversación: ¿cómo agradecemos a quienes nos cuidan en casa?'],
      formativa: ['Ubicación de familiares en el árbol genealógico'],
      sumativa: ['Juego de roles de escenas familiares con acciones de respeto, obediencia y gratitud'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: [
      'Lámina de árbol genealógico',
      'Citas adaptadas de Mateo 19,4-5, Efesios 6,1-2 y 1 Timoteo 5,4',
      'Tarjetas de acciones de gratitud y respeto',
    ],
    semanaSugerida: {
      inicio: 'Descripción compartida de los miembros que cuidan y acompañan en casa.',
      desarrollo: 'Llenado del árbol genealógico y escucha de paráfrasis bíblica sobre honrar y ayudar a la familia.',
      cierre: 'Dramatización breve en equipos de una acción de gratitud o ayuda en el hogar.',
      evidencia: 'Árbol genealógico ilustrado y participación en juego de roles.',
      criterio: 'Reconoce roles familiares y ejemplifica acciones de respeto, obediencia y gratitud.',
      instrumento: 'Lista de cotejo',
    },
  },
  {
    id: 'rel-t3-01',
    codigo: 'REL-1-T3-01',
    asignaturaId: 'religion',
    trimestre: 3,
    area: 'Familia, Comunidad, Escuela e Iglesia',
    objetivo:
      'Valorar la oración como medio de comunicación familiar con Dios, reconociendo el Padre Nuestro y expresando motivos de petición, agradecimiento, perdón y alabanza para fortalecer la unidad espiritual.',
    competencias: ['Social y ciudadana', 'Socioemocional'],
    dfa: [
      'Reconoce la oración como diálogo con Dios para agradecer, pedir, perdonar y alabar.',
      'Aprende y recita con respeto la oración del Padre Nuestro.',
    ],
    contenidos: {
      conceptual:
        'La familia y la comunicación con Dios: la oración familiar (petición, agradecimiento, perdón y alabanza), el Padre Nuestro, importancia para la unidad y la espiritualidad',
      procedimental:
        'Diálogo sobre la importancia de orar en familia; Identificación de formas de oración (petición, agradecimiento, perdón y alabanza); Recitación guiada del Padre Nuestro y elaboración de dibujos y una oración corta de propia autoría',
      actitudinal: 'Expresión sincera de gratitud, respeto y deseo de unión espiritual en la familia',
    },
    indicadores: [
      'Expresa motivos de agradecimiento o petición reconociendo la oración como comunicación con Dios.',
      'Aprende y recita la oración del Padre Nuestro con respeto.',
      'Redacta o dicta una oración corta por su familia.',
    ],
    evaluacion: {
      diagnostica: ['Lluvia de ideas: ¿por qué cosas damos gracias en familia?'],
      formativa: ['Clasificación de dibujos: agradecer, pedir y perdonar'],
      sumativa: ['Tarjeta ilustrada con una oración corta propia por la familia'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: ['Lámina ilustrada del Padre Nuestro', 'Tarjetas de cartulina y colores'],
    semanaSugerida: {
      inicio: 'Diálogo cálido sobre conversar con Dios igual que conversamos con quienes amamos.',
      desarrollo: 'Práctica coral del Padre Nuestro y dibujo de un motivo de agradecimiento o petición.',
      cierre: 'Elaboración de una tarjeta de oración familiar para llevar a casa.',
      evidencia: 'Tarjeta ilustrada con oración corta propia.',
      criterio: 'Identifica tipos de oración y participa respetuosamente en la recitación del Padre Nuestro.',
      instrumento: 'Escala estimativa',
    },
  },

  // =========================================================================
  // EXPRESIONES ARTÍSTICAS — 1.º GRADO (3 sesiones/sem · 3 áreas 2026)
  // =========================================================================
  {
    id: 'art-t1-01',
    codigo: 'ART-1-T1-01',
    asignaturaId: 'artistica',
    trimestre: 1,
    area: 'Creatividad y Artes Visuales',
    objetivo:
      'Desarrollar habilidades creativas y de motricidad fina mediante el dibujo libre y sugerido, la pintura con colores primarios inspirada en Piet Mondrian y manualidades con técnicas de collage, plegado, entorchado y reciclaje.',
    competencias: ['Cultural y artística', 'Conocimiento e interacción con el mundo físico', 'Autonomía e iniciativa personal'],
    dfa: [
      'Aplica dibujo y pintura con crayola, témpera y lápiz de color discriminando colores primarios.',
      'Crea producciones inspiradas en Piet Mondrian y manualidades con materiales reciclados.',
    ],
    contenidos: {
      conceptual:
        'Dibujo: concepto, características, dibujo libre y sugerido, elementos gráficos y creativos; Pintura: técnicas (crayolas, témpera y lápiz de color), normas de aseo en el espacio artístico, colores primarios, referente Piet Mondrian; Manualidades: collage, adornos plegados, entorchado con periódicos, reciclaje y clasificación por material',
      procedimental:
        'Creación de dibujos libres y sugeridos ("el dibujo misterioso y su historia", "el mini mural de tesoros de mi vida"); Proyección de video sobre Piet Mondrian y pintura con colores primarios ("mi tesoro mondrianizado" y "La Entrevista de la Galería"); Recolección en el proyecto "Banco de materiales" y elaboración de collage, adornos plegados y entorchado ("Guardianes del bosque y sus adornos mágicos")',
      actitudinal:
        'Orden y aseo en el espacio artístico, valoración de artistas referentes y entusiasmo por reutilizar materiales para cuidar el ambiente',
    },
    indicadores: [
      'Define el concepto de dibujo, describe sus características y aplica dibujo libre y sugerido con elementos gráficos y creativos.',
      'Aplica procedimientos de pintura discriminando colores primarios y reconoce el estilo geométrico de Piet Mondrian.',
      'Clasifica elementos reciclados por tipo de material y elabora manualidades (collage, plegados y entorchado) con orden y aseo.',
    ],
    evaluacion: {
      diagnostica: ['Exploración de los colores primarios en el aula y dibujo libre'],
      formativa: ['Clasificación del proyecto "Banco de materiales" y práctica de entorchado y plegado'],
      sumativa: ['Galería de aula: composición estilo Piet Mondrian y adorno reciclado'],
    },
    ejesTransversalesSugeridos: ['Educación ambiental', 'Emprendimiento'],
    recursosSugeridos: [
      'Crayolas, témperas, pinceles y lápices de color (primarios)',
      'Láminas de obras de Piet Mondrian',
      'Periódicos, revistas, hojas caídas, goma y tijeras punta roma',
    ],
    semanaSugerida: {
      inicio: 'Apreciación de una obra de Piet Mondrian identificando líneas y colores primarios.',
      desarrollo: 'Taller práctico de pintura con colores primarios y creación de collage/entorchado con papel reciclado.',
      cierre: 'Orden del espacio de trabajo y "Entrevista de la galería" explicando su obra.',
      evidencia: 'Lámina pintada estilo Mondrian y manualidad reciclada.',
      criterio: 'Usa colores primarios con creatividad, aplica técnicas manuales y mantiene orden/aseo.',
      instrumento: 'Rúbrica de artes visuales',
    },
  },
  {
    id: 'art-t2-01',
    codigo: 'ART-1-T2-01',
    asignaturaId: 'artistica',
    trimestre: 2,
    area: 'Lenguaje Musical',
    objetivo:
      'Explorar la expresión vocal, la higiene vocal y la apreciación musical mediante cantos, rondas infantiles, acompañamiento con palmas y juegos musicales con instrumentos creados o reciclados.',
    competencias: ['Cultural y artística', 'Comunicativa', 'Socioemocional'],
    dfa: [
      'Aplica ejercicios de vocalización, higiene vocal y pronunciación clara al cantar.',
      'Construye un instrumento reciclado sencillo y sigue el ritmo en juegos musicales grupales.',
    ],
    contenidos: {
      conceptual:
        'La expresión vocal y el canto: práctica vocal y vocalización, sensibilidad auditiva, higiene vocal y bucal, pronunciación clara; Apreciación musical y el canto: cantos y rondas infantiles; Juego musical con instrumentos creados: materiales reciclados (maracas, tambores y flautas de caña), improvisación y dinámica colectiva',
      procedimental:
        'Ejercicios básicos de respiración y vocalización ("Gimnasia mágica para la voz de artista"); Acompañamiento de sonidos y ritmos con palmas o golpes suaves; Interpretación colectiva de cantos y rondas ("La fiesta de canto y rondas" y "Micrófono mágico"); Fabricación de instrumentos reciclados (maracas, tambores, flautas de caña) e improvisación musical colectiva',
      actitudinal:
        'Cuidado de la voz y la higiene vocal y bucal, disfrute del canto colectivo y respeto por las ideas creativas de los compañeros',
    },
    indicadores: [
      'Realiza ejercicios de vocalización, practica hábitos de higiene vocal y bucal y pronuncia claramente vocales y consonantes al cantar.',
      'Mantiene ritmo y entonación acompañando cantos y rondas con palmas o movimiento.',
      'Construye instrumentos reciclados (maracas, tambores, flautas de caña) y participa en juegos rítmicos e improvisación colectiva.',
    ],
    evaluacion: {
      diagnostica: ['Juego de ecos rítmicos con palmas y sonidos del entorno'],
      formativa: ['Práctica grupal de rondas infantiles, vocalización e improvisación rítmica'],
      sumativa: ['Presentación de una canción grupal acompañada con su instrumento reciclado'],
    },
    ejesTransversalesSugeridos: ['Educación ambiental', 'Educación en valores'],
    recursosSugeridos: [
      'Botellas plásticas, granos/piedritas, tubos de cartón, caña y cinta (maracas, tambores y flautas de caña)',
      'Repertorio de cantos y rondas infantiles',
    ],
    semanaSugerida: {
      inicio: 'Calentamiento vocal lúdico y eco rítmico con palmas.',
      desarrollo: 'Armado de maracas o tambores reciclados y ensayo de una ronda coordinando voz y pulso.',
      cierre: 'Mini presentación musical grupal celebrando el cuidado de la voz y la escucha.',
      evidencia: 'Instrumento musical reciclado y desempeño rítmico vocal.',
      criterio: 'Sigue el pulso, articula con claridad y participa cooperativamente en el juego musical.',
      instrumento: 'Lista de cotejo musical',
    },
  },
  {
    id: 'art-t2-02',
    codigo: 'ART-1-T2-02',
    asignaturaId: 'artistica',
    trimestre: 2,
    area: 'Lenguaje Corporal en la Danza y Expresión Teatral',
    objetivo:
      'Explorar emociones, personajes y situaciones sencillas mediante el uso de la voz, el espacio, el escenario, juegos de imitación, pantomima y juego dramático libre para desarrollar comunicación creativa y confianza.',
    competencias: ['Cultural y artística', 'Comunicativa', 'Socioemocional'],
    dfa: [
      'Expresa emociones, sonidos y personajes usando gestos, voz y espacio escénico.',
      'Participa en pantomimas y pequeñas obras de juego dramático en equipo.',
    ],
    contenidos: {
      conceptual:
        'Expresión corporal básica: uso de la voz, el espacio, el escenario, juego de imitación, juego dramático libre; Expresión teatral y mímica: imitación de sonidos y grupos fónicos, representación pantomímica, dramatización de cuentos e historietas, personajes coloridos',
      procedimental:
        'Rondas de imitación de sonidos y movimientos de animales y naturaleza ("El Arca de Noé", "Sobre el Puente de las Américas"); Asociación de grupos fónicos con sonidos de la naturaleza en la dinámica "Pozo mágico"; Representaciones pantomímicas y dramatización de cuentos e historietas ("Los Superhéroes de la imaginación en Escena")',
      actitudinal:
        'Agrado por imitar y dramatizar, autodominio, confianza escénica y respeto hacia las presentaciones de sus compañeros',
    },
    indicadores: [
      'Reproduce sonidos del entorno y asocia grupos fónicos (sonidos de la voz) con sonidos de la naturaleza.',
      'Representa personajes y emociones por medio de gestos y pantomima.',
      'Interpreta personajes coloridos en dramatizaciones de cuentos, historietas y juegos dramáticos colaborativos.',
    ],
    evaluacion: {
      diagnostica: ['Juego de estatuas expresando alegría, sorpresa, miedo o tristeza'],
      formativa: ['Ronda de imitación de animales y pantomima de oficios'],
      sumativa: ['Escena corta de teatro colaborativo con gestos, voz y espacio definido'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: [
      'Espacio despejado como escenario escolar',
      'Tarjetas de emociones y personajes de la vida diaria',
      'Pañuelos o accesorios simples',
    ],
    semanaSugerida: {
      inicio: 'Calentamiento expresivo imitando sonidos y movimientos de animales.',
      desarrollo: 'Pantomima en parejas y ensayo de una escena teatral corta usando voz y espacio escénico.',
      cierre: 'Muestra teatral ante el grupo y aplauso respetuoso destacando lo que comunicó cada equipo.',
      evidencia: 'Desempeño expresivo en pantomima y escena dramática grupal.',
      criterio: 'Utiliza gestos, voz y espacio para representar personajes con respeto y confianza.',
      instrumento: 'Escala estimativa teatral',
    },
  },
  {
    id: 'art-t3-01',
    codigo: 'ART-1-T3-01',
    asignaturaId: 'artistica',
    trimestre: 3,
    area: 'Lenguaje Corporal en la Danza y Expresión Teatral',
    objetivo:
      'Ejecutar movimientos corporales coordinados (marcha, balanceo y giros) siguiendo ritmo y dirección a través de rondas tradicionales dialogadas, cantadas y autóctonas para fortalecer la conciencia corporal y cultural.',
    competencias: ['Cultural y artística', 'Conocimiento e interacción con el mundo físico', 'Social y ciudadana'],
    dfa: [
      'Coordina marcha, balanceo y giros siguiendo el ritmo y la dirección indicada.',
      'Participa en rondas tradicionales dialogadas, cantadas y autóctonas con respeto.',
    ],
    contenidos: {
      conceptual:
        'Esquema corporal en la danza: marcha, balanceo y giros, ritmo y dirección, posturas, posiciones y flexibilidad; Rondas tradicionales: dialogadas, cantadas y autóctonas',
      procedimental:
        'Adopción de posturas y posiciones básicas para la flexibilidad ("El Río de lava cooperativo" y "La Fiesta de las Estatuas Musicales"); Ejecución grupal de rondas tradicionales dialogadas, cantadas y autóctonas ("La caja de pistas sonoras" y "El gran libro de magia musical")',
      actitudinal:
        'Imitación de posturas para lograr flexibilidad, valoración de las rondas tradicionales, respeto y solidaridad al bailar en grupo',
    },
    indicadores: [
      'Ejecuta posturas, posiciones y desplazamientos (marcha, balanceo y giros) asociando ritmo, espacio y flexibilidad corporal.',
      'Interpreta juegos y rondas tradicionales (dialogadas, cantadas y autóctonas) con respeto y solidaridad.',
    ],
    evaluacion: {
      diagnostica: ['Marcha libre al pulso de palmadas y pausa en postura de equilibrio'],
      formativa: ['Juego "La fiesta de las estatuas musicales" variando ritmo y dirección'],
      sumativa: ['Presentación grupal de una ronda tradicional dialogada o cantada'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: ['Música infantil y tradicional panameña', 'Espacio amplio del aula o patio'],
    semanaSugerida: {
      inicio: 'Movimientos de calentamiento con marcha, balanceo y giros suaves.',
      desarrollo: 'Sincronización en grupo de una ronda tradicional dialogada y cantada cuidando dirección y espacio.',
      cierre: 'Muestra cultural grupal y registro de su ronda favorita en el portafolio.',
      evidencia: 'Ejecución rítmica grupal en ronda tradicional.',
      criterio: 'Coordina marcha, balanceo y giros al compás y colabora con respeto en la ronda.',
      instrumento: 'Lista de cotejo de danza',
    },
  },

  // =========================================================================
  // EDUCACIÓN FÍSICA — 1.º GRADO (2 sesiones/sem · 5 áreas oficiales 2026)
  // =========================================================================
  {
    id: 'edf-t1-01',
    codigo: 'EDF-1-T1-01',
    asignaturaId: 'edfisica',
    trimestre: 1,
    area: 'Educación Corporal y del Movimiento',
    objetivo:
      'Reconocer el cuerpo como unidad funcional y expresiva identificando partes, posturas básicas (izquierda/derecha), espacio personal y ejercicios de orden (en fila, en columna y distanciamientos) en actividades lúdicas seguras.',
    competencias: ['Conocimiento e interacción con el mundo físico', 'Socioemocional'],
    dfa: [
      'Reconoce partes del cuerpo, posturas básicas y nociones de izquierda/derecha, cerca/lejos, dentro/fuera.',
      'Ejecuta ejercicios de orden básicos (fila, columna y distanciamientos) para prevenir accidentes.',
    ],
    contenidos: {
      conceptual:
        'Reconocimiento del cuerpo como unidad funcional y expresiva. Esquema corporal (cabeza, tronco y extremidades). Posturas básicas (de pie, sentado, acostado; izquierda y derecha). Espacio personal (cerca/lejos, dentro/fuera). Ejercicios de orden: en fila, en columna y distanciamientos.',
      procedimental:
        'Desplazamientos en círculos, línea recta y zigzag. Juego "Simón dice" con partes del cuerpo y posturas. Práctica de formaciones en fila, en columna y distanciamientos básicos de brazos en distintos espacios.',
      actitudinal:
        'Disposición para seguir instrucciones, cuidado de su espacio personal y preocupación por mantener distanciamientos para evitar accidentes.',
    },
    indicadores: [
      'Reconoce partes del cuerpo, posturas básicas e izquierda/derecha durante rutinas motrices.',
      'Ejecuta desplazamientos respetando su espacio personal (cerca/lejos, dentro/fuera).',
      'Identifica y aplica formaciones en fila, en columna y distanciamientos básicos con seguridad.',
    ],
    evaluacion: {
      diagnostica: ['Juego rápido "Simón dice" tocando partes del cuerpo'],
      formativa: ['Recorridos en línea recta y zigzag manteniendo distancia segura'],
      sumativa: ['Circuito de posturas, lateralidad y ejercicios de orden (fila, columna, distancia)'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: ['Conos, aros y tizas para demarcar líneas', 'Silbato escolar'],
    semanaSugerida: {
      inicio: 'Calentamiento articular y juego "Simón dice" (cabeza, tronco, extremidades, izquierda/derecha).',
      desarrollo: 'Práctica de formaciones (en fila, en columna y distanciamientos) y desplazamiento cerca/lejos y dentro/fuera de aros.',
      cierre: 'Vuelta a la calma, respiración suave, hidratación y lavado de manos.',
      evidencia: 'Desempeño motor en formaciones y orientación corporal.',
      criterio: 'Reconoce segmentos corporales y ejecuta fila, columna y distanciamiento sin choques.',
      instrumento: 'Lista de cotejo motriz',
    },
  },
  {
    id: 'edf-t1-02',
    codigo: 'EDF-1-T1-02',
    asignaturaId: 'edfisica',
    trimestre: 1,
    area: 'Fisiología e Higiene para la Salud y la Actividad Física',
    objetivo:
      'Fomentar hábitos de salud, higiene, hidratación, reconocimiento de señales corporales durante el esfuerzo, normas de seguridad ante accidentes y desastres, prevención sobre drogas, educación sexual básica y valores morales y sociales.',
    competencias: ['Conocimiento e interacción con el mundo físico', 'Social y ciudadana', 'Socioemocional'],
    dfa: [
      'Aplica higiene personal, hidratación y reconoce respiración y sudoración durante la actividad física.',
      'Identifica normas de seguridad, prevención ante drogas, diferencias/semejanzas niño-niña y valores sociales.',
    ],
    contenidos: {
      conceptual:
        'Salud e higiene (aseo personal, utensilios, alimentación saludable, hidratación, ropa y calzado deportivo). Señales corporales durante el esfuerzo físico (respiración rápida y sudoración). Normas de seguridad ante accidentes o desastres (caídas, sismos, inundaciones, incendios, etc.). Educación sobre las drogas (riesgos de sustancias tóxicas y prevención). Educación sexual básica (diferencias y semejanzas entre niños y niñas). Educación de valores morales y sociales (honestidad, solidaridad, respeto, amistad).',
      procedimental:
        'Práctica guiada de lavado de manos, uso de toalla/botella de agua y pausas de hidratación. Identificación de la sudoración y respiración rápida tras una carrera suave. Simulacros básicos de seguridad y orientación. Conversatorios, murales y dramatizaciones sobre prevención de sustancias tóxicas, respeto a diferencias niño-niña y valores de amistad y solidaridad.',
      actitudinal:
        'Autocuidado del cuerpo, actitud preventiva ante riesgos, respeto hacia las diferencias y convivencia honesta y solidaria.',
    },
    indicadores: [
      'Aplica hábitos de higiene, hidratación y uso adecuado de ropa deportiva, e identifica señales corporales (respiración, sudoración).',
      'Aplica normas básicas de seguridad ante accidentes y emergencias escolares/familiares.',
      'Reconoce riesgos básicos de sustancias tóxicas/drogas, diferencias/semejanzas respetuosas entre niños y niñas, y practica valores morales y sociales.',
    ],
    evaluacion: {
      diagnostica: ['Revisión conversada sobre botella de agua, uniforme y limpieza de manos'],
      formativa: ['Identificación de respiración/sudoración tras trote suave y simulacro escolar'],
      sumativa: ['Dramatización/mural sobre hábitos saludables, seguridad, respeto y valores sociales'],
    },
    ejesTransversalesSugeridos: ['Derechos humanos', 'Educación en valores', 'Educación ambiental'],
    recursosSugeridos: [
      'Botella de agua personal, toalla y jabón',
      'Láminas de seguridad ante desastres y señales preventivas',
      'Cartulina para mural de respeto y valores',
    ],
    semanaSugerida: {
      inicio: 'Chequeo de calzado/hidratación y trote suave para sentir latidos, respiración y sudoración.',
      desarrollo: 'Simulacro breve de seguridad (caídas/sismos) y estación de diálogo visual sobre cuidado del cuerpo, prevención de sustancias tóxicas y respeto niño-niña.',
      cierre: 'Pausa de hidratación, aseo de manos y reflexión de valores (honestidad, solidaridad y respeto).',
      evidencia: 'Cumplimiento de rutina de higiene/hidratación y participación en mural o dramatización.',
      criterio: 'Reconoce señales corporales, sigue normas de seguridad y manifiesta respeto y autocuidado.',
      instrumento: 'Escala estimativa de salud y valores',
    },
  },
  {
    id: 'edf-t2-01',
    codigo: 'EDF-1-T2-01',
    asignaturaId: 'edfisica',
    trimestre: 2,
    area: 'Educación Corporal y del Movimiento',
    objetivo:
      'Desarrollar los movimientos naturales de desplazamiento (caminar, correr y saltar), el equilibrio estático y dinámico y la coordinación básica de movimientos gruesos en circuitos lúdicos seguros.',
    competencias: ['Conocimiento e interacción con el mundo físico', 'Autonomía e iniciativa personal'],
    dfa: [
      'Combina caminar, correr y saltar con equilibrio y coordinación de brazos y piernas.',
    ],
    contenidos: {
      conceptual:
        'Movimientos naturales de desplazamientos (caminar, correr, saltar). Introducción al equilibrio (de pie, en un pie). Coordinación básica de movimientos gruesos (brazos y piernas al ritmo de palmas o canciones).',
      procedimental:
        'Imitación libre de desplazamientos animales. Ejercicios de equilibrio en un pie y sobre líneas marcadas. Circuito motor sencillo: caminar sobre línea recta y saltar dentro y fuera de aros grandes.',
      actitudinal: 'Colaboración con compañeros, entusiasmo por explorar movimientos y respeto por turnos en el circuito.',
    },
    indicadores: [
      'Utiliza movimientos naturales (caminar, correr, saltar) en juegos motrices.',
      'Muestra control básico de equilibrio de pie y en un pie.',
      'Ejecuta coordinación gruesa manteniendo control en circuitos sencillos.',
    ],
    evaluacion: {
      diagnostica: ['Equilibrio libre en un pie contando hasta 5'],
      formativa: ['Juego de imitación de animales desplazándose en el patio'],
      sumativa: ['Circuito motor: línea recta, salto en aros y postura de equilibrio'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: ['Aros grandes', 'Cinta o tiza para línea recta', 'Conos pequeños'],
    semanaSugerida: {
      inicio: 'Calentamiento imitando desplazamientos de animales (saltar como rana, caminar lento como tortuga).',
      desarrollo: 'Circuito de equilibrio en línea recta, salto dentro/fuera de aros y pausa de agua.',
      cierre: 'Estiramientos suaves, respiración y aseo posterior.',
      evidencia: 'Recorrido completo del circuito motor con control corporal.',
      criterio: 'Equilibra sobre línea, salta alternando aros y coordina brazos y piernas con seguridad.',
      instrumento: 'Lista de cotejo de coordinación',
    },
  },
  {
    id: 'edf-t2-02',
    codigo: 'EDF-1-T2-02',
    asignaturaId: 'edfisica',
    trimestre: 2,
    area: 'Educación Deportiva',
    objetivo:
      'Practicar juegos predeportivos adaptados y cooperativos con reglas básicas, asumiendo roles sencillos (lanzador, receptor y defensor) para fomentar el trabajo en equipo y la empatía.',
    competencias: ['Conocimiento e interacción con el mundo físico', 'Social y ciudadana', 'Socioemocional'],
    dfa: [
      'Participa en juegos predeportivos respetando reglas y turnos.',
      'Asume los roles básicos de lanzador, receptor y defensor con actitud cooperativa.',
    ],
    contenidos: {
      conceptual:
        'Juegos predeportivos y actividades lúdicas con distintos enfoques (didácticos y cognitivos). Roles básicos en actividades de grupo: lanzador, receptor y defensor. Básicos del juego en equipo.',
      procedimental:
        'Ejecución de juegos predeportivos con reglas sencillas (lanzar, correr, atrapar). Rotación por roles de lanzador, receptor y defensor. Dinámica "Pase cooperativo" compartiendo materiales deportivos de forma segura.',
      actitudinal: 'Cooperación, respeto de turnos, empatía y uso responsable de los implementos deportivos.',
    },
    indicadores: [
      'Participa en juegos predeportivos respetando normas básicas bajo supervisión.',
      'Aplica y rota en los roles básicos de lanzador, receptor y defensor.',
      'Comparte implementos y colabora con empatía en el trabajo en equipo.',
    ],
    evaluacion: {
      diagnostica: ['Lanzamiento y atrapada suave en parejas con pelota blanda'],
      formativa: ['Estaciones rotativas de lanzador, receptor y defensor'],
      sumativa: ['Juego "Pase cooperativo" observando reglas, roles y respeto de turnos'],
    },
    ejesTransversalesSugeridos: ['Educación en valores', 'Derechos humanos'],
    recursosSugeridos: ['Pelotas blandas de espuma o vinil', 'Conos y aros', 'Silbato'],
    semanaSugerida: {
      inicio: 'Calentamiento con movilidad articular y pases suaves en círculo.',
      desarrollo: 'Juego predeportivo rotando roles de lanzador, receptor y defensor + pausa de hidratación.',
      cierre: 'Círculo de calma y conversación sobre cómo ayudaron a su equipo y respetaron turnos.',
      evidencia: 'Participación activa rotando los 3 roles en el juego cooperativo.',
      criterio: 'Lanza/atrapa con seguridad, cumple el rol asignado y coopera con su equipo.',
      instrumento: 'Rúbrica predeportiva básica',
    },
  },
  {
    id: 'edf-t3-01',
    codigo: 'EDF-1-T3-01',
    asignaturaId: 'edfisica',
    trimestre: 3,
    area: 'Recreación y Desarrollo Motor',
    objetivo:
      'Desarrollar habilidades motrices globales, percepción temporal y espacial mediante juegos recreativos, sensoperceptuales (auditivos y táctiles), juegos imitativos y rondas tradicionales (con canto, sin canto y juego de manos).',
    competencias: ['Conocimiento e interacción con el mundo físico', 'Cultural y artística', 'Social y ciudadana'],
    dfa: [
      'Participa en juegos sensoperceptuales distinguiendo rápido/lento y direcciones espaciales.',
      'Ejecuta rondas tradicionales con canto, sin canto y juego de manos respetando normas.',
    ],
    contenidos: {
      conceptual:
        'Recreación y desarrollo motor (motricidad global y coordinación). Juegos recreativos orientados al equilibrio y la coordinación. Juegos sensoperceptuales: sensoriales, auditivos, táctiles, percepción temporal (rápido o lento) y percepción espacial (arriba, abajo, derecha, izquierda). Juegos imitativos y creativos (juego de roles). Rondas tradicionales: con canto, sin canto y juego de manos.',
      procedimental:
        'Juegos de persecución o relevos con cambios de dirección y velocidad. Dinámicas auditivas y táctiles diferenciando movimientos rápidos y lentos según señales. Participación en rondas tradicionales con canto, sin canto y juego de manos.',
      actitudinal: 'Respeto por las diferencias individuales, disposición para seguir indicaciones y disfrute en el juego compartido.',
    },
    indicadores: [
      'Ejecuta con seguridad carreras, saltos, giros y lanzamientos en juegos de coordinación.',
      'Reconoce estímulos en juegos sensoperceptuales (auditivos, táctiles, rápido/lento y arriba/abajo/derecha/izquierda).',
      'Participa con respeto en rondas tradicionales (con canto, sin canto y juego de manos).',
    ],
    evaluacion: {
      diagnostica: ['Juego de reacción rápida/lenta al sonido de palmadas'],
      formativa: ['Estación sensoperceptual táctil/auditiva y "Simón dice" espacial'],
      sumativa: ['Festival recreativo de relevos y rondas tradicionales con y sin canto'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: ['Instrumento sonoro (pandero/clave)', 'Objetos táctiles seguros', 'Pañuelos'],
    semanaSugerida: {
      inicio: 'Calentamiento auditivo moviéndose rápido o lento según el ritmo del pandero.',
      desarrollo: 'Circuito sensoperceptual (táctil, espacial), relevos sencillos, pausa de agua y ronda de juego de manos.',
      cierre: 'Ronda tradicional cantada en calma, estiramientos e higiene de manos.',
      evidencia: 'Participación observada en juegos sensoperceptuales y rondas.',
      criterio: 'Responde a señales rápido/lento y espaciales, y respeta normas en rondas tradicionales.',
      instrumento: 'Lista de cotejo recreativa',
    },
  },
  {
    id: 'edf-t3-02',
    codigo: 'EDF-1-T3-02',
    asignaturaId: 'edfisica',
    trimestre: 3,
    area: 'Bailes y Danzas Folklóricos',
    objetivo:
      'Ejecutar movimientos rítmicos y pasos básicos de bailes folklóricos panameños (paseo, seguidilla y zapateo) y distinguir los trajes folklóricos de diferentes regiones como parte de la identidad cultural.',
    competencias: ['Cultural y artística', 'Social y ciudadana', 'Conocimiento e interacción con el mundo físico'],
    dfa: [
      'Ejecuta pasos básicos folklóricos (paseo, seguidilla y zapateo) al compás de la música.',
      'Reconoce la importancia y colorido de los trajes folklóricos de diferentes regiones de Panamá.',
    ],
    contenidos: {
      conceptual:
        'Movimientos rítmicos corporales en canciones y juegos musicales folklóricos. Pasos básicos de bailes folklóricos: paseo, seguidilla, zapateo y otros. Trajes folklóricos utilizados en las diferentes regiones del país.',
      procedimental:
        'Práctica gradual del paso de paseo, seguidilla y zapateo en parejas y en grupo al compás de música folklórica. Observación e identificación visual de vestimentas folklóricas regionales y uso de accesorios sencillos (pañuelo/sombrero) en una presentación.',
      actitudinal: 'Interés y respeto por las manifestaciones culturales, los bailes y los trajes folklóricos de Panamá.',
    },
    indicadores: [
      'Identifica elementos básicos del folclor panameño (música, vestuario y movimientos).',
      'Ejecuta los pasos básicos (paseo, seguidilla y zapateo) siguiendo el ritmo musical.',
      'Distingue y valora los trajes folklóricos regionales como parte de su identidad cultural.',
    ],
    evaluacion: {
      diagnostica: ['Escucha de música folklórica panameña marcando el pulso con palmas'],
      formativa: ['Práctica por estaciones de paseo, seguidilla y zapateo'],
      sumativa: ['Presentación grupal con pasos básicos y ficha/diálogo sobre trajes folklóricos regionales'],
    },
    ejesTransversalesSugeridos: ['Educación en valores'],
    recursosSugeridos: [
      'Audio de música folklórica panameña',
      'Láminas de trajes folklóricos regionales (pollera, montuno, congos, gunas, ngäbe, etc.)',
      'Pañuelos o sombreros escolares',
    ],
    semanaSugerida: {
      inicio: 'Calentamiento rítmico marcando pulso de tambor y apreciación de láminas de trajes folklóricos.',
      desarrollo: 'Práctica guiada de paseo, seguidilla y zapateo en parejas con pausa de hidratación.',
      cierre: 'Mini muestra folklórica grupal, vuelta a la calma e higiene personal.',
      evidencia: 'Presentación rítmica de los pasos básicos y reconocimiento oral/pictórico de trajes regionales.',
      criterio: 'Coordina paseo, seguidilla y zapateo al compás y valora los trajes folklóricos.',
      instrumento: 'Rúbrica folklórica',
    },
  },
];
