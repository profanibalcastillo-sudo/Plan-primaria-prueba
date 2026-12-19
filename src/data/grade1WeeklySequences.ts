import { SemanaPlan, SubjectId } from '../types/meduca';

export interface RitmoMinutos {
  inicio: number;
  desarrollo: number;
  cierre: number;
  etiqueta: string;
}

export interface SemanaModeloGrado1 {
  fechaRango: string;
  inicio: string;
  desarrollo: string;
  cierre: string;
  recursos: string;
  evidencia: string;
  tipoEvidencia: 'Conocimiento' | 'Desempeño' | 'Producto';
  criterio: string;
  instrumento: string;
}

export function getDistribucionMinutosReal(
  asignaturaId: SubjectId,
  duracion: 40 | 45
): RitmoMinutos {
  if (asignaturaId === 'edfisica') {
    return duracion === 45
      ? {
          inicio: 8,
          desarrollo: 30,
          cierre: 7,
          etiqueta: "8' Calentamiento · 30' Motriz/Hidrat. · 7' Calma/Aseo",
        }
      : {
          inicio: 7,
          desarrollo: 26,
          cierre: 7,
          etiqueta: "7' Calentamiento · 26' Motriz/Hidrat. · 7' Calma/Aseo",
        };
  }

  if (asignaturaId === 'artistica') {
    return duracion === 45
      ? {
          inicio: 8,
          desarrollo: 29,
          cierre: 8,
          etiqueta: "8' Motivación · 29' Taller práctico · 8' Orden/Muestra",
        }
      : {
          inicio: 7,
          desarrollo: 26,
          cierre: 7,
          etiqueta: "7' Motivación · 26' Taller práctico · 7' Orden/Muestra",
        };
  }

  return duracion === 45
    ? {
        inicio: 10,
        desarrollo: 25,
        cierre: 10,
        etiqueta: "10' Inicio · 25' Desarrollo · 10' Cierre",
      }
    : {
        inicio: 8,
        desarrollo: 24,
        cierre: 8,
        etiqueta: "8' Inicio · 24' Desarrollo · 8' Cierre",
      };
}

export function getDescripcionRitmoSemanal(
  asignaturaId: SubjectId,
  horas: number,
  duracion: 40 | 45
): string {
  const totalMin = horas * duracion;
  if (horas >= 7) {
    return `${horas} sesiones/sem (${totalMin} min reales · 1–2 bloques diarios con pausa activa motriz para 6–7 años)`;
  }
  if (horas === 3) {
    return `3 sesiones/sem (${totalMin} min reales · distribuidas en días alternos con tiempo de orden de materiales)`;
  }
  if (asignaturaId === 'edfisica') {
    return `2 sesiones/sem (${totalMin} min reales · incluye chequeo de seguridad, pausa de agua e higiene posterior)`;
  }
  return `2 sesiones/sem (${totalMin} min reales · diseñadas para ejecutarse en 2 bloques semanales de ${duracion} min)`;
}

export const SECUENCIAS_REALES_GRADO_1: Record<string, SemanaModeloGrado1[]> = {
  // =========================================================================
  // ESPAÑOL (8 h/sem · 9 objetivos oficiales MEDUCA 2026)
  // =========================================================================
  'esp-t1-04': [
    {
      fechaRango: '9 al 13 de marzo',
      inicio:
        'Asamblea de bienvenida con dinámica de presentación y dramatización breve de «palabras poderosas» (buenos días, hasta mañana, gracias, permiso, por favor, lo siento). Conversatorio sobre turnos de palabra y escucha activa.',
      desarrollo:
        'Juegos de integración escolar y reconocimiento del esquema corporal (cabeza: cráneo y cara; tronco: tórax y abdomen; extremidades superiores e inferiores). Dinámica en el patio de motricidad gruesa: correr, saltar, bailar, equilibrio, imitar animales y juegos de persecución y paradas.',
      cierre:
        'Armado de rompecabezas del cuerpo humano y autoevaluación con caritas sobre cómo se sintieron con sus compañeros y el uso de palabras de cortesía.',
      recursos: 'Carteles de palabras poderosas, láminas y rompecabezas del esquema corporal, música infantil, cinta de colores en el piso.',
      evidencia: 'Participación en dramatización de normas de cortesía y silueta del esquema corporal rotulada.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Respeta turnos de escucha, emplea palabras poderosas y señala correctamente las partes principales de su cuerpo.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '16 al 20 de marzo',
      inicio:
        'Pausa activa de dedos («arañita que sube») y revisión del agarre de pinza con lápiz triangular y postura correcta frente al cuaderno.',
      desarrollo:
        'Talleres de motricidad fina y grafomotricidad: rasgado, arrugado de papel de distintas texturas, bolitas de papel, ensartado, enhebrado, recorte de siluetas, moldeado en plastilina y encaje de bloques. Repaso de líneas rectas, onduladas, zigzag y espirales con direccionalidad izquierda–derecha y arriba–abajo.',
      cierre:
        'Laberinto gráfico en hoja delimitada respetando márgenes y coevaluación de agarre cómodo y control del trazo.',
      recursos: 'Papel periódico y de colores, plastilina, cuentas y cordones, tijeras punta roma, fichas de laberintos y trazos, lápices gruesos.',
      evidencia: 'Portafolio de fichas de grafomotricidad (rasgado, recortado y laberintos direccionales).',
      tipoEvidencia: 'Producto',
      criterio: 'Mantiene direccionalidad izquierda–derecha y arriba–abajo con control viso manual y agarre adecuado.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: '23 al 27 de marzo',
      inicio:
        'Juego sensorial «Veo, veo» para observar forma, color, cantidad, tamaño, posición y longitud de objetos del salón; escucha atenta de sonidos del entorno.',
      desarrollo:
        'Discriminación viso manual (parear figuras, encestar pelotas, armar bloques y actividades cotidianas como abotonar o abrir tapas). Discriminación auditiva: tono o altura, timbre, intensidad y duración de sonidos de animales, instrumentos y palabras que riman.',
      cierre:
        'Ronda de imitación de sonidos fuertes/suaves y largos/cortos; reflexión oral sobre los descubrimientos del día.',
      recursos: 'Tarjetas de figuras y rimas, cajas y pelotas suaves, objetos con botones y tapas, grabaciones de sonidos del ambiente e instrumentos sencillos.',
      evidencia: 'Clasificación de objetos por atributos visuales y juego de identificación de timbre, altura, intensidad y duración.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Diferencia atributos visuales en objetos concretos y discrimina rasgos básicos de los sonidos y rimas.',
      instrumento: 'Registro de observación',
    },
    {
      fechaRango: '30 de marzo al 3 de abril',
      inicio:
        'Conversatorio guiado sobre qué hicimos ayer, qué hacemos hoy en el aula y qué haremos mañana, usando imágenes de rutina diaria.',
      desarrollo:
        'Relaciones espaciales vivenciales y gráficas: cerca/lejos, encima/debajo, derecha/izquierda, arriba/abajo, en medio, dentro/afuera, detrás/delante. Secuencia de relaciones de tiempo y espacio (antes/después, primero/último, inicio/final) ordenando escenas de un cuento escuchado y señalando dirección de lectura en un libro.',
      cierre:
        'Línea de tiempo personal ilustrada (ayer, hoy y mañana) y socialización oral de la ubicación de objetos respecto a su propio cuerpo.',
      recursos: 'Láminas de rutinas y secuencias de cuentos, cinta métrica de papel o aros, libros del rincón de lectura, lápices de colores.',
      evidencia: 'Línea de tiempo «Ayer, hoy y mañana» y secuencia ordenada de imágenes (inicio–final, primero–último).',
      tipoEvidencia: 'Producto',
      criterio: 'Ubica objetos según relaciones espaciales básicas y ordena correctamente eventos en secuencia temporal.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'esp-t1-01': [
    {
      fechaRango: '6 al 10 de abril',
      inicio:
        'Juego de rol del «mensaje viajero» para descubrir quién envía el mensaje (emisor), quién lo recibe (receptor) y qué se dice (mensaje).',
      desarrollo:
        'Análisis guiado de ejemplos orales e historietas breves diferenciando comunicación verbal y no verbal (gestos, imágenes, señales, sonidos y colores). Juego de «Charadas» respetando turnos de habla y el espacio verbal de los demás.',
      cierre:
        'Confección en equipos de un cartel con una señal o código no verbal útil para la convivencia en el aula.',
      recursos: 'Tarjetas de historietas mudas, semáforo de turno de palabra, cartulinas, marcadores, señales escolares ilustradas.',
      evidencia: 'Participación en «Charadas» e identificación oral de emisor, receptor y mensaje.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Reconoce emisor, receptor y mensaje en situaciones cotidianas e interpreta códigos no verbales básicos.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '13 al 17 de abril',
      inicio:
        'Dinámica «Adivina qué describo» con objetos dentro de una bolsa misteriosa para activar vocabulario descriptivo.',
      desarrollo:
        'Práctica de descripción oral de personas, objetos y animales con apoyo visual y usando títeres para respetar turnos y entonación. Ensayo de narración oral en secuencia (qué pasó primero, después y al final) a partir de 3 viñetas y anécdotas familiares.',
      cierre:
        'Presentación breve «Mi historia en tres dibujos» ante un grupo pequeño con aplausos de escucha respetuosa.',
      recursos: 'Bolsa misteriosa con objetos cotidianos, títeres de dedo, tarjetas de secuencia narrativa (1–2–3), hojas blancas.',
      evidencia: 'Narración oral secuenciada de una experiencia personal con apoyo de dibujos.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Describe personas, objetos o animales con claridad y narra hechos manteniendo secuencia lógica (inicio, desarrollo y final).',
      instrumento: 'Escala estimativa',
    },
  ],
  'esp-t1-02': [
    {
      fechaRango: '20 al 24 de abril',
      inicio:
        'Canción de las vocales acompañada de gestos y trazado corporal amplio en el aire (a, e, i, o, u).',
      desarrollo:
        'Estudio gradual de las vocales en mayúscula y minúscula, tanto en letra imprenta como en cursiva: conciencia fonológica (conteo, omisión y reconocimiento inicial/final), escritura del nombre propio y reconocimiento de concurrencias vocálicas simples.',
      cierre:
        'Clasificación en dos cofres («mayúsculas» y «minúsculas» / «imprenta» y «cursiva») y dictado corto de vocales en pizarra y cuaderno.',
      recursos: 'Tarjetas de vocales en imprenta y cursiva, bandeja de arena o plastilina, componedor de palabras, cuaderno de caligrafía.',
      evidencia: 'Ficha ilustrada de asociación de vocales (mayúscula/minúscula, imprenta/cursiva) y escritura de su nombre.',
      tipoEvidencia: 'Producto',
      criterio: 'Asocia fonema y grafema vocálico e identifica y traza vocales en imprenta y cursiva.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '27 de abril al 1 de mayo',
      inicio:
        'Presentación fonémica de la consonante /m/ y /p/ con palabras del entorno (mamá, mesa, papá, pato) y palmas por sílabas.',
      desarrollo:
        'Modelado táctil en plastilina, trazo en renglón de mayúscula y minúscula en imprenta y cursiva. Formación de sílabas directas (ma–me–mi–mo–mu, pa–pe–pi–po–pu) y lectura decodificable de palabras cortas en el componedor de palabras.',
      cierre:
        'Lectura en parejas de tarjetas de palabras con m y p, y copia enriquecida con dibujo.',
      recursos: 'Componedor de palabras, tarjetas silábicas en imprenta y cursiva, plastilina, cuaderno de doble raya.',
      evidencia: 'Dictado breve y lectura de sílabas y palabras formadas con m y p.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Decodifica y escribe palabras con m y p respetando direccionalidad en imprenta y cursiva.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: '4 al 8 de mayo',
      inicio:
        'Cuento sonoro de las letras /s/ y /l/ (serpiente y luna) enfatizando la discriminación auditiva del sonido inicial y final.',
      desarrollo:
        'Trazado guiado de s y l (mayúscula/minúscula, imprenta/cursiva). Construcción de sílabas directas y primeras sílabas inversas sencillas (as, es, al, el) en el componedor para leer y escribir frases cortas (mesa, sala, lupa, sol, lima).',
      cierre:
        'Bingo de sonidos con vocales, m, p, s y l; verificación de lectura en voz alta sin deletreo forzado.',
      recursos: 'Cartones de bingo fonémico, fichas de sílabas, componedor, cuaderno de caligrafía, láminas ilustradas.',
      evidencia: 'Lectura de palabras y frases decodificables con vocales y consonantes m, p, s, l.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Reconoce y combina vocales con m, p, s y l en imprenta y cursiva para leer y escribir palabras significativas.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '11 al 15 de mayo',
      inicio:
        'Repaso lúdico de pareo imprenta–cursiva con los fonemas trabajados (vocales, m, p, s, l) mediante tarjetas en el pizarrón.',
      desarrollo:
        'Producción guiada de oraciones sencillas de 3 o más palabras separando espacios correctamente (ej.: «La mesa es lisa», «Mi papá ama a Lola»). Lectura compartida de un minicuento decodificable y dictado breve con autocorrección visual.',
      cierre:
        'Exposición del minilibro «Mis primeras palabras y frases» leído ante el compañero de banco.',
      recursos: 'Minilibro decodificable, tiras de papel con palabras, lápices, cuaderno de trabajo.',
      evidencia: 'Minilibro con palabras y frases ilustradas en imprenta y cursiva usando m, p, s, l.',
      tipoEvidencia: 'Producto',
      criterio: 'Separa palabras al escribir oraciones cortas y mantiene correspondencia sonido–grafía en imprenta y cursiva.',
      instrumento: 'Rúbrica sencilla',
    },
  ],
  'esp-t1-03': [
    {
      fechaRango: '18 al 22 de mayo',
      inicio:
        'Exploración del rincón de lectura: observar portadas de libros y señalar título, autor e imágenes (paratextos) para anticipar de qué tratará cada texto.',
      desarrollo:
        'Lectura dialógica guiada de textos literarios cortos y un texto no literario (invitación escolar). Formulación de preguntas literales: ¿qué ocurrió?, ¿quién participa?, ¿cuándo sucede?, ¿dónde ocurre? e identificación de la idea principal.',
      cierre:
        'Dibujo de respuesta lectora relacionando lo predicho con la portada y lo comprobado al leer.',
      recursos: 'Libros ilustrados del rincón de lectura, modelo de invitación escolar impresa, tarjetas de preguntas (qué, quién, cuándo, dónde).',
      evidencia: 'Ficha de comprensión literal e identificación de paratextos (título, autor, imágenes).',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Anticipa contenido mediante paratextos y responde con exactitud preguntas literales explícitas.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '25 al 29 de mayo',
      inicio:
        'Conversatorio breve sobre una invitación o aviso del mural escolar: ¿para quién es?, ¿qué día?, ¿en qué lugar?',
      desarrollo:
        'Lectura compartida de una fábula o poema breve para subrayar palabras clave, personajes, lugar y acciones en orden. Juego de tarjetas «Verdadero o falso literal» en equipos de tres.',
      cierre:
        'Recuento oral del texto leído apoyado en tres dibujos secuenciados y valoración del gusto por leer.',
      recursos: 'Lecturas breves ilustradas, resaltadores de color, tarjetas de personajes y lugares, cuaderno.',
      evidencia: 'Identificación de personajes, lugar y acciones explícitas mediante preguntas y recuento gráfico.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Localiza información explícita en textos literarios y no literarios y ordena la secuencia de acciones.',
      instrumento: 'Escala estimativa',
    },
  ],
  'esp-t2-01': [
    {
      fechaRango: '8 al 12 de junio',
      inicio:
        'Activación sonora con tarjetas de objetos que inician con /t/ y /d/ (tomate, dado, dedo), diferenciando punto de articulación.',
      desarrollo:
        'Trazo de t y d (mayúscula/minúscula, imprenta/cursiva). Síntesis fonémica (unir sonidos sueltos para descubrir la palabra) y lectura de sílabas directas (CV) e inversas (VC: at, et, ad) en el componedor.',
      cierre:
        'Dictado corto de 5 palabras y 1 oración con t y d; verificación de espacio entre vocablos.',
      recursos: 'Componedor de palabras, espejos pequeños para articulación, tarjetas ilustradas, cuaderno de doble raya.',
      evidencia: 'Ejercicios de síntesis fonémica y dictado de palabras con t y d.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Diferencia fonemas /t/ y /d/ y los representa en imprenta y cursiva formando palabras legibles.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '15 al 19 de junio',
      inicio:
        'Juego de palmadas silábicas y lectura rápida de sílabas conocidas para dar paso a las consonantes /n/ y /r/.',
      desarrollo:
        'Lectura y escritura de n y r (imprenta y cursiva) incluyendo sílabas inversas (an, en, in, on, un, ar, er, ir, or) y mixtas CVC (sol, pan, mar, can). Formación de palabras con rompecabezas de sílabas.',
      cierre:
        'Sustitución de fonema inicial (ej.: nata–rata–pata–lata) y lectura en voz alta de oraciones cortas.',
      recursos: 'Rompecabezas de sílabas, tarjetas CVC, pizarra magnética, cuaderno de trabajo.',
      evidencia: 'Armado y lectura de palabras con sílabas CV, VC y CVC empleando n y r.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Lee y forma palabras con sílabas directas, inversas y mixtas aplicando síntesis fonémica.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: '22 al 26 de junio',
      inicio:
        'Observación de la letra c (ca, co, cu) y b / v en láminas cotidianas (casa, coco, bote, vaca), recordando distinguir su escritura.',
      desarrollo:
        'Trazado de c, b y v (mayúscula/minúscula, imprenta/cursiva). Comparación visual de palabras con b y v en listas ilustradas, lectura de seudopalabras para afianzar la decodificación y construcción de frases en el componedor.',
      cierre:
        'Juego de clasificación «Casa de la b y casa de la v» con tarjetas ilustradas de vocabulario frecuente.',
      recursos: 'Carteles ilustrativos c/b/v, componedor, tarjetas de seudopalabras, cuaderno.',
      evidencia: 'Tabla visual de palabras con c, b y v y lectura de lista decodificable.',
      tipoEvidencia: 'Producto',
      criterio: 'Codifica y decodifica palabras con c, b y v en imprenta y cursiva demostrando avance en fluidez.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '29 de junio al 3 de julio',
      inicio:
        'Presentación del fonema /f/ (foca, foto, café) y lluvia de ideas sobre mensajes escritos de la vida diaria (notas, etiquetas, carteles).',
      desarrollo:
        'Trazado de f en imprenta y cursiva. Integración de todas las consonantes del trimestre (t, d, n, r, c, b, v, f) en la escritura de una nota o mensaje breve para la familia con propósito comunicativo real.',
      cierre:
        'Lectura en círculo de las notas escritas y revisión amigable de claridad y separación de palabras.',
      recursos: 'Ejemplos de notas y etiquetas reales, cartulinas de mensaje, componedor, cuaderno.',
      evidencia: 'Nota breve escrita y leída con propósito comunicativo integrando t, d, n, r, c, b, v, f.',
      tipoEvidencia: 'Producto',
      criterio: 'Comunica ideas sencillas por escrito aplicando correspondencia fonema–grafema en las letras estudiadas.',
      instrumento: 'Rúbrica sencilla',
    },
  ],
  'esp-t2-02': [
    {
      fechaRango: '6 al 10 de julio',
      inicio:
        'Conversatorio a partir de un cartel de reglas del parque o aula: ¿por qué existen reglas?, ¿qué pasa si no las seguimos?',
      desarrollo:
        'Lectura guiada de textos normativos breves: una receta sencilla (título, ingredientes y preparación) y un reglamento (título, reglas y numeración). Identificación de acciones indicadas o prohibidas mediante rompecabezas de partes de la receta.',
      cierre:
        'Clasificación oral de tarjetas con «Sí se puede» y «No se debe» según las normas del salón.',
      recursos: 'Receta ilustrada en papelógrafo, reglamento de aula/parque, rompecabezas de receta en cartulina.',
      evidencia: 'Reconstrucción en equipo de la estructura de una receta (título, ingredientes, preparación).',
      tipoEvidencia: 'Producto',
      criterio: 'Reconoce la función y las partes básicas de una receta y un reglamento escolar.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '13 al 17 de julio',
      inicio:
        'Revisión en plenario de las normas necesarias para convivir mejor en clase y en el recreo.',
      desarrollo:
        'Construcción colaborativa del reglamento del aula en un cartel ilustrado con reglas numeradas y frases cortas claras. Lectura grupal y verificación de compromiso.',
      cierre:
        'Firma con huella o nombre propio al pie del reglamento y exhibición en lugar visible del salón.',
      recursos: 'Cartulina grande, marcadores, recortes o dibujos de convivencia, stickers.',
      evidencia: 'Cartel grupal del reglamento del aula redactado con normas claras y numeradas.',
      tipoEvidencia: 'Producto',
      criterio: 'Propone y lee normas breves comprendiendo su utilidad para la convivencia respetuosa.',
      instrumento: 'Escala estimativa',
    },
  ],
  'esp-t2-03': [
    {
      fechaRango: '20 al 24 de julio',
      inicio:
        'Juego «La caja de nombres» sacando tarjetas de personas, animales, objetos y lugares del entorno panameño.',
      desarrollo:
        'Construcción del concepto de sustantivo y clasificación visual en cuatro columnas (personas, animales, objetos, lugares). Asociación oral y escrita con los artículos definidos «el» y «la» usando apoyo de imágenes para concordancia de género.',
      cierre:
        'Sopa de letras breve de sustantivos y lectura en parejas de sintagmas con artículo («el perro», «la casa»).',
      recursos: 'Tarjetas ilustradas, tablas visuales el/la, sopa de letras impresa, cuaderno.',
      evidencia: 'Clasificación gráfica de sustantivos con su artículo definido correspondiente (el / la).',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Identifica sustantivos (persona, animal, objeto, lugar) y los acompaña adecuadamente con el o la.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '27 al 31 de julio',
      inicio:
        'Dinámica «La pelota preguntona» y juego de mímica de acciones cotidianas (saltar, comer, cantar, saludar, aplaudir).',
      desarrollo:
        'Reconocimiento del verbo como palabra que expresa acción en oraciones sencillas. Memoria de tarjetas de verbos y clasificación intuitiva de acciones en pasado (ayer), presente (hoy) y futuro (mañana).',
      cierre:
        'Escritura e ilustración de tres oraciones cortas (una con ayer, una con hoy y una con mañana) subrayando el verbo.',
      recursos: 'Pelota suave, tarjetas de memoria de verbos ilustrados, cuadro ayer/hoy/mañana, cuaderno.',
      evidencia: 'Tres oraciones ilustradas usando el artículo definido, sustantivo y verbo en pasado, presente y futuro.',
      tipoEvidencia: 'Producto',
      criterio: 'Identifica verbos de acción en oraciones y los ubica en pasado, presente o futuro con apoyo temporal.',
      instrumento: 'Escala estimativa',
    },
  ],
  'esp-t3-01': [
    {
      fechaRango: '14 al 18 de septiembre',
      inicio:
        'Repaso rítmico con palmas para descubrir sílabas complejas CCV (bre, blo, pri, pli, dre, fre, flo, gru, glo, cle, cro) en palabras conocidas.',
      desarrollo:
        'Formación de palabras con dígrafos (rr, ll, ch, qu) y sílabas complejas en el componedor de palabras. Lectura de oraciones breves diferenciando sonidos suaves y fuertes (pero/perro, caro/carro) y uso de que/qui.',
      cierre:
        'Dictado dinámico de 6 palabras con CCV y dígrafos; ilustración de dos de ellas en el cuaderno.',
      recursos: 'Componedor con tarjetas de dígrafos (rr, ll, ch, qu) y sílabas CCV, láminas ilustradas, cuaderno.',
      evidencia: 'Lectura y escritura de palabras y oraciones con dígrafos y sílabas complejas.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Combina y lee con precisión palabras con dígrafos (rr, ll, ch, qu) y sílabas CCV.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '21 al 25 de septiembre',
      inicio:
        'Juego «Detectives de mayúsculas»: buscar letras grandes en carteles y nombres de compañeros, mascotas y comunidades.',
      desarrollo:
        'Reglas básicas de la mayúscula: al inicio de oración, en nombres propios y después de punto. Taller de signos de puntuación con dramatización de pausas: punto y seguido, punto final y coma en enumeraciones (frutas, animales, juguetes).',
      cierre:
        'Rompecabezas de oraciones en parejas colocando tiras de palabras, mayúscula inicial, comas y punto final.',
      recursos: 'Tiras de papel con palabras y signos de puntuación, marcadores de color, tarjetas de fotos.',
      evidencia: 'Oraciones armadas y redactadas con mayúscula inicial, nombres propios, coma enumerativa y punto.',
      tipoEvidencia: 'Producto',
      criterio: 'Aplica correctamente la mayúscula, el punto y seguido/final y la coma en enumeraciones sencillas.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: '28 de septiembre al 2 de octubre',
      inicio:
        'Dinámica auditiva «¿Qué sílaba suena más fuerte?» pronunciando nombres de frutas y animales con palmas más fuertes en la sílaba tónica.',
      desarrollo:
        'Noción intuitiva de acentuación: distinción entre sílaba tónica y sílabas átonas; reconocimiento visual del acento ortográfico (tilde) en palabras frecuentes (mamá, papá, lápiz, árbol, ratón). Clasificación en dos columnas y actividad «¿Qué rima con qué?».',
      cierre:
        'Remarcado con color de vocales tildadas en un texto breve y lectura expresiva respetando las pausas del punto y la coma.',
      recursos: 'Tarjetas de palabras con y sin tilde, canciones rimadas, hoja de trabajo de dos columnas.',
      evidencia: 'Hoja de identificación de sílaba tónica, átona y palabras conocidas con tilde.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Distingue oralmente la sílaba tónica de las átonas y reconoce la tilde en palabras frecuentes.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'esp-t3-02': [
    {
      fechaRango: '5 al 9 de octubre',
      inicio:
        'Festival oral de adivinanzas, chistes cortos, trabalenguas y rondas tradicionales para disfrutar el juego con el lenguaje.',
      desarrollo:
        'Identificación de características de textos lúdicos y exploración de textos poéticos sencillos reconociendo rima, ritmo y emociones. Lectura coral de un poema infantil alusivo a celebraciones escolares o patrias.',
      cierre:
        'Cartelera ilustrada de rimas favoritas del grado y recitación voluntaria con voz clara y gestos.',
      recursos: 'Tarjetas de adivinanzas y trabalenguas, poemas infantiles ilustrados, cartulinas.',
      evidencia: 'Participación en recitación de texto lúdico o poema expresando ritmo y emoción.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Participa en rondas, poemas y juegos verbales reconociendo rima, ritmo y sentido del texto.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: '12 al 16 de octubre',
      inicio:
        'Lectura expresiva de un cuento infantil panameño deteniéndose en preguntas sobre los personajes, el lugar y las acciones.',
      desarrollo:
        'Análisis de los elementos del cuento (personajes, acciones y lugar). Creación de un cuento corto en secuencia de tres o cuatro imágenes con oraciones sencillas e ilustraciones propias para el «Libro de Cuentos Ilustrados» del salón.',
      cierre:
        'Lectura en voz alta ante un compañero y mural colectivo con la escena favorita de cada historia.',
      recursos: 'Cuentos infantiles, secuencias de viñetas, hojas de colores, crayolas, carpeta del libro colectivo.',
      evidencia: 'Cuento corto ilustrado con personajes, lugar y acciones en secuencia.',
      tipoEvidencia: 'Producto',
      criterio: 'Identifica personajes, lugar y acciones en cuentos y redacta una historia breve coherente.',
      instrumento: 'Rúbrica sencilla',
    },
    {
      fechaRango: '19 al 23 de octubre',
      inicio:
        'Conversatorio ilustrado sobre qué es una dramatización y sus elementos: actores, público, vestuario y argumento.',
      desarrollo:
        'Preparación en equipos de una dramatización breve basada en un cuento leído o situación cotidiana (ir al mercado, cuidar un animal). Ensayo de voz, gestos, postura y accesorios simbólicos reciclados.',
      cierre:
        'Presentación frente al grupo como público respetuoso y reflexión sobre el trabajo en equipo.',
      recursos: 'Accesorios y vestuario simbólico (sombreros, pañuelos, carteles), guion gráfico sencillo.',
      evidencia: 'Dramatización grupal representando un cuento o escena cotidiana con roles definidos.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Desempeña su rol integrando voz, gestos y vestuario simbólico e identifica los elementos teatrales.',
      instrumento: 'Lista de cotejo',
    },
  ],

  // =========================================================================
  // MATEMÁTICA (7 h/sem · 8 objetivos oficiales MEDUCA 2026)
  // =========================================================================
  'mat-t1-01': [
    {
      fechaRango: '9 al 13 de marzo',
      inicio:
        'Conteo cantado del 1 al 10 con dedos y saltos en el aula para diagnosticar el dominio inicial número–cantidad.',
      desarrollo:
        'Enfoque CPA: conteo de objetos tangibles (palitos, semillas, tapitas) del 1 al 10; representación pictórica en tarjetas de diez puntos y trazado simbólico de numerales (en arena/harina, plastilina y renglón).',
      cierre:
        'Emparejamiento rápido numeral–cantidad hasta 10 en el tablero magnético y puesta en común.',
      recursos: 'Tapitas, palitos, tarjetas de diez cuadros, plastilina o caja de arena, fichas de numerales 0–10.',
      evidencia: 'Emparejamiento concreto, pictórico y simbólico de cantidades hasta 10.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Cuenta, asocia número–cantidad y escribe correctamente numerales del 0 al 10.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '16 al 20 de marzo',
      inicio:
        'Dinámica de agrupación: ¿cómo podemos contar rápido muchos palitos? Descubrir paquetes de 10 (decenas).',
      desarrollo:
        'Formación de grupos de 10 en 10 con bloques base diez y ligas para construir números hasta el 50 (unidades y decenas). Lectura y escritura de numerales en tabla de valor posicional concreta (D | U).',
      cierre:
        'Reto oral: «Tengo 3 decenas y 4 unidades, ¿qué número formé?» con verificación manipulativa.',
      recursos: 'Bloques base diez (barras y cubitos), palitos con ligas, tablero D|U en cartulina, marcadores.',
      evidencia: 'Composición y descomposición en decenas y unidades con bloques base diez hasta 50.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Agrupa de 10 en 10 y diferencia con precisión el valor de decenas y unidades.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: '23 al 27 de marzo',
      inicio:
        'Caminata saltando sobre una semirrecta numérica dibujada con cinta adhesiva en el piso (de 10 en 10 hasta 100).',
      desarrollo:
        'Extensión de los números naturales hasta 100 (cantidad, numeral y lectura): conteos progresivos y regresivos de 1 en 1 y de 10 en 10 en la semirrecta numérica. Composición y descomposición de números hasta 99.',
      cierre:
        'Juego «Cuando lleguemos a 0 guardamos materiales» (conteo regresivo grupal) y verificación de escritura en el cuaderno.',
      recursos: 'Cinta adhesiva para semirrecta en el piso, recta numérica de cartulina 0–100, bloques base diez.',
      evidencia: 'Registro en semirrecta numérica de conteos progresivos y regresivos hasta 100.',
      tipoEvidencia: 'Producto',
      criterio: 'Ubica y lee números naturales hasta 100 y ejecuta conteos progresivos y regresivos de 1 en 1 y 10 en 10.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '30 de marzo al 3 de abril',
      inicio:
        'Dinámica «El mercado matemático» comparando dos montones de tapitas (¿dónde hay más?, ¿dónde hay menos?, ¿son iguales?).',
      desarrollo:
        'Introducción visual de los símbolos >, < y = comparando primero decenas y luego unidades. Práctica en parejas con cartas numéricas menores de 100 y ordenamiento de secuencias de menor a mayor.',
      cierre:
        'Resolución de 4 comparaciones simbólicas en el pizarrón explicando en voz alta por qué se eligió >, < o =.',
      recursos: 'Tapitas en recipientes transparentes, cartas numéricas 0–99, tarjetas con símbolos >, <, =.',
      evidencia: 'Ficha de comparación y ordenación de números menores de 100 usando >, < y =.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Compara y ordena números menores de 100 utilizando adecuadamente los símbolos >, < y =.',
      instrumento: 'Escala estimativa',
    },
  ],
  'mat-t1-02': [
    {
      fechaRango: '6 al 10 de abril',
      inicio:
        'Fila lúdica en el patio: formar 10 estudiantes y preguntar quién ocupa el 1.º, 2.º, 3.º… hasta el 10.º lugar.',
      desarrollo:
        'Lectura, escritura y uso de los números ordinales hasta 10.º (primero a décimo) ordenando útiles escolares según consignas orales («Pon el borrador en el tercer lugar»). Mini carrera en el patio identificando la posición de llegada.',
      cierre:
        'Hoja ilustrada de carrera de animales coloreando según el orden indicado (1.º al 10.º).',
      recursos: 'Tarjetas ordinales 1.º–10.º, útiles escolares, conos para carrera corta, fichas ilustradas.',
      evidencia: 'Ordenación física de objetos y ficha de lectura/escritura de ordinales hasta 10.º.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Lee, escribe y aplica los números ordinales del 1.º al 10.º en situaciones de fila y rutina.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'mat-t1-03': [
    {
      fechaRango: '13 al 17 de abril',
      inicio:
        'Secuencia sonora de palmadas y chasquidos (palmada–suave–palmada–suave) para que el grupo anticipe el sonido que sigue.',
      desarrollo:
        'Construcción y predicción de patrones repetitivos con figuras geométricas, colores y objetos concretos (AB, AAB, ABC). Reto en parejas: crear un patrón secreto para que el compañero descubra la regla y lo continúe.',
      cierre:
        'Galería de collares o tiras de patrones en el cuaderno y explicación oral del elemento que se repite.',
      recursos: 'Palitos de colores, bloques lógicos, cuentas para ensartar, tiras de papel.',
      evidencia: 'Tira gráfica de patrones repetitivos creada y continuada por el estudiante.',
      tipoEvidencia: 'Producto',
      criterio: 'Reconoce el núcleo de repetición y anticipa el siguiente elemento en patrones de figuras, objetos o sonidos.',
      instrumento: 'Escala estimativa',
    },
  ],
  'mat-t2-01': [
    {
      fechaRango: '8 al 12 de junio',
      inicio:
        'Cuento de unión de conjuntos («En la canasta había 3 mangos y pusimos 4 más») para recordar el significado de sumar y el signo +.',
      desarrollo:
        'Enfoque CPA de la adición con totales menores de 20 usando fichas y tarjetas de diez. Estrategias de conteo hacia adelante en la semirrecta numérica y registro simbólico.',
      cierre:
        'Juego «La tiendita del aula» comprando dos artículos de precios sencillos (5, 10, 15) para calcular el total.',
      recursos: 'Tapitas, tableros de 10 y 20, semirrecta numérica, artículos de tiendita con precios.',
      evidencia: 'Resolución concreta y escrita de sumas sencillas con apoyo manipulativo.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Comprende la suma como unión o agrupación y resuelve adiciones básicas con exactitud.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '15 al 19 de junio',
      inicio:
        'Activación de valor posicional con bloques base diez: ¿cómo sumamos 23 + 14 sin contar de uno en uno?',
      desarrollo:
        'Algoritmo de la suma con números naturales con totales menores de 100 (sin reagrupación), alineando unidades con unidades y decenas con decenas. Resolución de problemas cotidianos escolares y familiares.',
      cierre:
        'Verificación en parejas de 4 sumas usando material base diez y explicación oral del procedimiento.',
      recursos: 'Bloques base diez, plantilla D|U, tarjetas de problemas cotidianos, cuaderno.',
      evidencia: 'Taller resuelto de sumas con totales menores de 100 y problemas contextualizados.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Alinea unidades y decenas y resuelve adiciones con totales menores de 100.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: '22 al 26 de junio',
      inicio:
        'Situación vivencial de quitar («Tenía 9 lápices y presté 3») para identificar el signo – y diferenciarlo visualmente del signo +.',
      desarrollo:
        'Enfoque CPA de la sustracción como quitar, comparar o disminuir con números menores de 100. Juego de cartas: levantar la mano y decir «¡Es una resta!» al detectar el signo –. Práctica concreta con bloques base diez.',
      cierre:
        'Resolución guiada de un problema cotidiano en pizarra («Había 48 manzanas y se vendieron 23»).',
      recursos: 'Bloques base diez, tarjetas con signos + y –, tapitas, cuaderno de trabajo.',
      evidencia: 'Ejercicios concretos y simbólicos de sustracción menores de 100.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Reconoce el signo menos y representa la resta como disminución o diferencia.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '29 de junio al 3 de julio',
      inicio:
        'Tablero gigante de casillas del 0 al 100 para retroceder según el resultado de tarjetas de resta.',
      desarrollo:
        'Consolidación de sumas y restas menores de 100: elegir si un problema se resuelve sumando o restando según la situación. Trabajo en equipos resolviendo retos de la vida escolar.',
      cierre:
        'Socialización de estrategias usadas y autoevaluación con semáforo de confianza (+ y –).',
      recursos: 'Tablero 0–100 con fichas, tarjetas mixtas de suma y resta, cuaderno.',
      evidencia: 'Guía práctica mixta de problemas de adición y sustracción menores de 100.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Distingue cuándo sumar o restar y calcula resultados correctos menores de 100.',
      instrumento: 'Rúbrica sencilla',
    },
  ],
  'mat-t2-02': [
    {
      fechaRango: '6 al 10 de julio',
      inicio:
        'Exploración del aula señalando bordes de la pizarra, cables curvos, escaleras y caminos en zigzag.',
      desarrollo:
        'Clasificación de líneas según su forma (rectas, curvas, quebradas, mixtas, abiertas y cerradas) y líneas rectas según su posición (verticales, horizontales e inclinadas). Representación manipulativa con cuerdas, lana y palitos sobre la mesa.',
      cierre:
        'Trazo guiado siguiendo consignas («3 líneas rectas horizontales, 2 curvas abiertas») y muestra grupal.',
      recursos: 'Cuerdas o lana de colores, palitos de paleta, fichas de clasificación, hojas blancas.',
      evidencia: 'Muestrario con lana/palitos y clasificación gráfica de tipos y posiciones de líneas.',
      tipoEvidencia: 'Producto',
      criterio: 'Clasifica y representa líneas rectas, curvas, quebradas, mixtas, abiertas/cerradas y su posición.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '13 al 17 de julio',
      inicio:
        'Búsqueda del tesoro en el salón: encontrar objetos con forma de triángulo, cuadrado, rectángulo y círculo.',
      desarrollo:
        'Identificación y construcción de figuras bidimensionales (2D) con limpiapipas, palitos y lana. Explicación sencilla de sus atributos (número de lados rectos o línea curva cerrada) y creación de un dibujo geométrico.',
      cierre:
        'Exposición rápida de cada figura construida nombrando cuántos lados o curvas tiene.',
      recursos: 'Limpiapipas, palitos, lana, bloques lógicos 2D, hojas de colores.',
      evidencia: 'Composición artística con figuras 2D identificando triángulo, cuadrado, rectángulo y círculo.',
      tipoEvidencia: 'Producto',
      criterio: 'Distingue y nombra triángulo, cuadrado, rectángulo y círculo señalando sus atributos básicos.',
      instrumento: 'Escala estimativa',
    },
  ],
  'mat-t2-03': [
    {
      fechaRango: '20 al 24 de julio',
      inicio:
        'Mesa sensorial de objetos reales (pelota, dado, lata, gorro de fiesta) para distinguir formas planas de cuerpos con volumen.',
      desarrollo:
        'Reconocimiento y clasificación de cuerpos geométricos tridimensionales (3D): cilindro, cono, esfera y cubo. Modelado en plastilina o construcción con cartulina y diferenciación respecto a las figuras planas (2D).',
      cierre:
        'Juego de clasificación en dos aros («Figuras planas 2D» vs. «Cuerpos 3D») explicando cada decisión.',
      recursos: 'Objetos cotidianos 3D, plastilina, palillos, cartulina, aros o tarjetas de clasificación.',
      evidencia: 'Modelos de cilindro, cono, esfera y cubo elaborados en plastilina y clasificados frente a figuras 2D.',
      tipoEvidencia: 'Producto',
      criterio: 'Identifica y diferencia cilindro, cono, esfera y cubo respecto a las figuras geométricas planas.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'mat-t3-01': [
    {
      fechaRango: '14 al 18 de septiembre',
      inicio:
        'Conversatorio ilustrado sobre los momentos del día: ¿qué haces primero al despertar?, ¿qué ocurre después?',
      desarrollo:
        'Ordenamiento de tarjetas con actividades cotidianas (levantarse, desayunar, ir a la escuela, jugar, dormir) para comprender la secuencia diaria del tiempo y duración intuitiva de eventos del día (sin lectura formal de horas/minutos ni calendario de meses).',
      cierre:
        'Presentación oral de su rutina diaria en secuencia usando expresiones «primero, después, luego y al final».',
      recursos: 'Tarjetas de rutinas diarias, cartulina para friso secuencial, crayolas.',
      evidencia: 'Friso ordenado de actividades cotidianas según su secuencia diaria.',
      tipoEvidencia: 'Producto',
      criterio: 'Organiza coherentemente actividades y eventos diarios en secuencia temporal.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '21 al 25 de septiembre',
      inicio:
        'Observación de réplicas de monedas y billetes panameños (el balboa y el dólar) y presentación del símbolo B/.',
      desarrollo:
        'Clasificación de monedas y billetes por forma, tamaño, valor y denominación. Equivalencias básicas con monedas reales o de juguete (ej.: 5 de B/.0.01 = B/.0.05; 2 de B/.0.10 y 1 de B/.0.05 = B/.0.25). Juego de compras en la tiendita escolar.',
      cierre:
        'Puesta en común mostrando dos maneras distintas de formar B/.0.25 con monedas.',
      recursos: 'Réplicas de monedas y billetes panameños (B/.0.01, B/.0.05, B/.0.10, B/.0.25, B/.0.50, B/.1.00), artículos con etiquetas de precio.',
      evidencia: 'Práctica de equivalencias monetarias y pago en simulación de compra.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Reconoce denominaciones del balboa/dólar, usa el símbolo B/. y forma equivalencias simples entre monedas.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: '28 de septiembre al 2 de octubre',
      inicio:
        'Reto manipulativo: comparar directamente dos lápices y decir cuál es más largo, cuál más corto o si son iguales.',
      desarrollo:
        'Medidas de longitud no convencionales: medir mesas, cuadernos y libros usando lápices, bloques o palmas de la mano (sin regla ni centímetros). Clasificación de objetos según longitud relativa: «más largo que», «más corto que», «igual que».',
      cierre:
        'Comparación colectiva de resultados usando una cinta de papel como referente común.',
      recursos: 'Lápices, bloques iguales, cintas de papel, cuadernos y objetos del aula.',
      evidencia: 'Registro ilustrado de objetos comparados como más largo que, más corto que o igual que.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Compara longitudes de objetos empleando unidades no convencionales (lápices, bloques, palmas) sin instrumentos graduados.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'mat-t3-02': [
    {
      fechaRango: '5 al 9 de octubre',
      inicio:
        'Pregunta rápida al grupo: ¿cuál es nuestra fruta favorita entre manzana, pera y uva? Conteo de manos levantadas.',
      desarrollo:
        'Recolección de datos mediante preguntas sencillas (color o mascota favorita), organización en una tabla pictográfica usando dibujos o pegatinas (1 imagen = 1 voto) e interpretación oral: ¿cuál tiene más?, ¿cuál tiene menos?, ¿hay cantidades iguales?',
      cierre:
        'Mural pictográfico del aula y comunicación de una conclusión sencilla apoyada en las imágenes.',
      recursos: 'Papelógrafo cuadriculado, pegatinas o dibujos recortables, marcadores.',
      evidencia: 'Tabla pictográfica elaborada en grupo e interpretación oral de sus resultados.',
      tipoEvidencia: 'Producto',
      criterio: 'Recolecta, representa datos en pictogramas e identifica mayor, menor e igualdad de cantidades.',
      instrumento: 'Escala estimativa',
    },
  ],

  // =========================================================================
  // CIENCIAS SOCIALES (2 h/sem · 6 objetivos oficiales MEDUCA 2026)
  // =========================================================================
  'soc-t1-01': [
    {
      fechaRango: '16 al 27 de marzo',
      inicio:
        'Diálogo en círculo sobre quiénes viven en casa y cómo nos cuidamos y ayudamos en la familia.',
      desarrollo:
        'Definición sencilla de familia, hogar y comunidad. Reconocimiento respetuoso de los tipos de familia (nuclear, desintegrada y otras) y valores que la fortalecen. Elaboración de un árbol genealógico con fotos o dibujos.',
      cierre:
        'Dibujo «Un momento feliz con mi familia» y narración oral breve valorando la diversidad familiar.',
      recursos: 'Láminas de tipos de familia, cartulina para árbol genealógico, fotos o dibujos, goma y colores.',
      evidencia: 'Árbol genealógico ilustrado y participación oral sobre familia, hogar y comunidad.',
      tipoEvidencia: 'Producto',
      criterio: 'Distingue familia, hogar y comunidad y nombra con respeto tipos de familia y valores que la fortalecen.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'soc-t1-02': [
    {
      fechaRango: '6 al 24 de abril',
      inicio:
        'Observación de imágenes o video corto de distintos tipos de vivienda en Panamá (ciudad, campo, costa y áreas indígenas).',
      desarrollo:
        'Clasificación de viviendas según materiales de construcción (madera, bloque, zinc, palma/penca). Elaboración de un croquis sencillo de la comunidad ubicando la vivienda tomando como referente la escuela. Recreación de medidas de seguridad y protección frente a las inclemencias del tiempo.',
      cierre:
        'Proyecto colaborativo «Así construyo mi vivienda»: muestrario de materiales y exposición de una norma de protección en casa.',
      recursos: 'Videos o láminas de viviendas, muestras/recortes de materiales, papel cuadriculado para croquis, goma.',
      evidencia: 'Miniálbum/muestrario de materiales de vivienda y croquis comunitario escuela–hogar.',
      tipoEvidencia: 'Producto',
      criterio: 'Diferencia viviendas por sus materiales, ubica su casa respecto a la escuela y menciona medidas de seguridad.',
      instrumento: 'Escala estimativa',
    },
  ],
  'soc-t2-01': [
    {
      fechaRango: '8 al 26 de junio',
      inicio:
        'Observación de láminas de personas representativas de grupos originarios, afrodescendientes y otros grupos presentes en Panamá.',
      desarrollo:
        'Valoración de los aportes culturales de los grupos étnicos. Conversatorio sobre el trabajo y ocupaciones de la comunidad (maestra, bombero, agricultor, médico) preparando una «Miniferia del trabajo». Clasificación de medios y vías de transporte (terrestres, acuáticos, aéreos) y circuito vial básico en el patio aplicando normas de seguridad.',
      cierre:
        'Mural grupal de transportes y exposición oral de un oficio comunitario elegido con ayuda de la familia.',
      recursos: 'Tarjetas de grupos étnicos, oficios y transportes, señales de tránsito de cartón, cartulinas.',
      evidencia: 'Participación en «Miniferia del trabajo» y clasificación de medios de transporte con normas viales.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Respeta los grupos étnicos y ocupaciones locales y clasifica transportes respetando normas básicas de seguridad vial.',
      instrumento: 'Rúbrica sencilla',
    },
  ],
  'soc-t2-02': [
    {
      fechaRango: '6 al 24 de julio',
      inicio:
        'Caminata breve por los alrededores de la escuela para observar agua, suelo, flora y fauna cercanos.',
      desarrollo:
        'Identificación de beneficios de los recursos naturales y clasificación en renovables y no renovables junto a medidas de conservación. Reconocimiento de las actividades económicas primarias de la comunidad: agricultura, pesca y ganadería.',
      cierre:
        'Elaboración de un lapbook o friso ilustrativo que relacione recursos naturales con su cuidado y las actividades primarias.',
      recursos: 'Imágenes de recursos naturales y actividades primarias, cartulina doblada tipo lapbook, colores.',
      evidencia: 'Lapbook/friso sobre recursos renovables y no renovables, agricultura, pesca y ganadería.',
      tipoEvidencia: 'Producto',
      criterio: 'Clasifica recursos naturales y actividades primarias (agricultura, pesca, ganadería) proponiendo acciones de cuidado.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'soc-t3-01': [
    {
      fechaRango: '14 de septiembre al 9 de octubre',
      inicio:
        'Proyección o narración ilustrada sobre hechos históricos de Panamá (15 de agosto de 1519, 15 de agosto de 1914 y fiestas de noviembre).',
      desarrollo:
        'Ordenamiento cronológico de tarjetas de hechos históricos: 15 de agosto de 1519, 15 de agosto de 1914, y 3, 5, 10 y 28 de noviembre, además del Día de los Símbolos Patrios (Bandera Nacional, Himno Nacional y Escudo Nacional). Reconocimiento de los elementos representativos de la nacionalidad: Flor del Espíritu Santo, la moneda, la pollera y el montuno, y el águila arpía.',
      cierre:
        'Armado de un lapbook patriótico y participación respetuosa en mini acto cívico escolar.',
      recursos: 'Tarjetas cronológicas ilustradas, láminas de Símbolos Patrios y elementos representativos, cartulina y colores.',
      evidencia: 'Lapbook de hechos históricos, Símbolos Patrios y elementos representativos de la nacionalidad.',
      tipoEvidencia: 'Producto',
      criterio: 'Reconoce los hechos históricos (incluyendo 3, 5, 10 y 28 de noviembre), los Símbolos Patrios y los 4 elementos representativos.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'soc-t3-02': [
    {
      fechaRango: '12 al 30 de octubre',
      inicio:
        'Conversación guiada con fotos del pasado y presente de la comunidad: ¿qué ha cambiado y qué sigue igual?',
      desarrollo:
        'Cuadro comparativo «Antes y ahora» (vivienda, transporte, escuela) e identificación de elementos del folklore (vestidos, bailes, comidas, artesanías, cuentos y leyendas). Clasificación de tarjetas sobre deberes y derechos de los niños en casa, escuela y comunidad mediante sociodramas breves.',
      cierre:
        'Socialización de una entrevista sencilla hecha a padres o abuelos sobre cómo era la comunidad antes.',
      recursos: 'Fotos antiguas/actuales, tarjetas de deberes y derechos, papelógrafo comparativo, crayolas.',
      evidencia: 'Cuadro «Antes y ahora» y clasificación ilustrada de deberes y derechos de la niñez.',
      tipoEvidencia: 'Producto',
      criterio: 'Describe cambios históricos locales, valora el folklore y diferencia deberes y derechos cotidianos.',
      instrumento: 'Escala estimativa',
    },
  ],

  // =========================================================================
  // CIENCIAS NATURALES (2 h/sem · 6 objetivos oficiales MEDUCA 2026)
  // =========================================================================
  'nat-t1-01': [
    {
      fechaRango: '16 al 27 de marzo',
      inicio:
        'Exploración guiada con tarjetas flash de los cinco sentidos (vista, audición, olfato, gusto y tacto) asociándolos con su órgano.',
      desarrollo:
        'Recorrido sensorial seguro por el aula y patio (colores, sonidos, texturas, olores y sabores seguros). Rutina diaria ilustrada de cuidado e higiene de los sentidos (lavarse las manos antes de comer, limpiar oídos con seguridad y proteger ojos del Sol).',
      cierre:
        'Dramatización rápida de una acción de autocuidado para proteger cada sentido.',
      recursos: 'Tarjetas de los cinco sentidos, muestras de texturas y aromas seguros, cartulina para rutina.',
      evidencia: 'Rutina ilustrada de cuidado e higiene de los cinco sentidos.',
      tipoEvidencia: 'Producto',
      criterio: 'Asocia cada sentido con su órgano y propone hábitos concretos de cuidado e higiene.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '6 al 17 de abril',
      inicio:
        'Presentación del plato de la alimentación saludable del Ministerio de Salud y conteo visual de vasos de agua diarios.',
      desarrollo:
        'Clasificación de alimentos según consumo recomendado (mayor, menor u ocasional). Registro gráfico del consumo diario de agua. Reflexión guiada sobre beneficios de la actividad física, higiene (lavado de manos y dientes) y descanso frente al sedentarismo.',
      cierre:
        'Dibujo de «Mi plato saludable» y práctica guiada de lavado de manos en clase.',
      recursos: 'Lámina del plato de la alimentación saludable, recortes de alimentos, cuaderno de registro de agua.',
      evidencia: 'Diseño de plato saludable con registro diario de vasos de agua y hábitos de higiene.',
      tipoEvidencia: 'Producto',
      criterio: 'Clasifica alimentos saludables, reconoce la importancia del agua, la higiene y la actividad física.',
      instrumento: 'Escala estimativa',
    },
  ],
  'nat-t1-02': [
    {
      fechaRango: '20 de abril al 8 de mayo',
      inicio:
        'Recorrido por el entorno escolar observando plantas, animales y objetos para preguntar: ¿cuáles tienen vida y cuáles no?',
      desarrollo:
        'Clasificación de recortes en dos grupos («Vivo» y «No vivo») explicando características observables. Análisis de las necesidades básicas de los seres vivos en su hábitat (agua, aire, alimento y lugar donde habita o refugio) en selva, mar, casa y desierto.',
      cierre:
        'Dibujo de un ser vivo conocido rodeado de los cuatro elementos que necesita para sobrevivir.',
      recursos: 'Recortes de seres vivos y objetos, láminas de hábitats, cartulina, goma y colores.',
      evidencia: 'Clasificación vivo/no vivo y dibujo de un ser vivo con sus necesidades básicas.',
      tipoEvidencia: 'Producto',
      criterio: 'Diferencia seres vivos de no vivos y relaciona hábitat con agua, aire, alimento y refugio.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'nat-t2-01': [
    {
      fechaRango: '8 al 26 de junio',
      inicio:
        'Observación de fotos secuenciales de una planta y un animal desde pequeños hasta adultos.',
      desarrollo:
        'Identificación y ordenamiento de las etapas del ciclo de vida de plantas y animales (nacimiento, crecimiento, reproducción y muerte). Experimento sencillo de germinación de una semilla en algodón húmedo con observación periódica y registro mediante dibujos.',
      cierre:
        'Exposición del diario gráfico de germinación explicando los cambios observados con el paso de los días.',
      recursos: 'Vasos transparentes, algodón, semillas de frijol o maíz, agua, tarjetas secuenciales de ciclos de vida.',
      evidencia: 'Secuencia ordenada del ciclo de vida y registro gráfico de germinación.',
      tipoEvidencia: 'Producto',
      criterio: 'Ordena las etapas del ciclo de vida de plantas y animales y registra cambios de germinación.',
      instrumento: 'Escala estimativa',
    },
  ],
  'nat-t3-01': [
    {
      fechaRango: '14 al 25 de septiembre',
      inicio:
        'Exploración táctil y visual de objetos cotidianos (piedra, esponja, hoja, tapa plástica, moneda) formulando predicciones.',
      desarrollo:
        'Observación guiada de las características físicas de los materiales: brillo (brillante/opaco), textura (liso/rugoso), dureza (duro/suave) y flotabilidad. Experimento en recipiente con agua: predecir primero y luego comprobar qué objetos flotan y cuáles se hunden.',
      cierre:
        'Registro en tabla con dibujos o símbolos de las propiedades comprobadas y orden de los materiales.',
      recursos: 'Recipiente con agua, piedras, esponjas, hojas, tapas plásticas, objetos metálicos/opacos, tabla de registro.',
      evidencia: 'Tabla experimental clasificando brillo, textura, dureza y flotabilidad de materiales.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Predice, comprueba y clasifica materiales según brillo, textura, dureza y flotabilidad.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'nat-t3-03': [
    {
      fechaRango: '28 de septiembre al 9 de octubre',
      inicio:
        'Oscurecer brevemente un rincón del aula para comprobar que la luz es necesaria para ver los objetos.',
      desarrollo:
        'Identificación de fuentes naturales y artificiales de luz (Sol, lámpara, linterna). Prueba frente a linterna con vidrio, papel fino, plástico y cartón para clasificar materiales en transparentes, traslúcidos y opacos. Exploración de formación de sombras cambiando distancia y posición de la fuente de luz.',
      cierre:
        'Conclusión oral: las sombras se forman cuando un objeto bloquea la luz y cambian de tamaño según la distancia.',
      recursos: 'Linternas, láminas de plástico transparente, papel mantequilla o bond, cartón, objetos pequeños.',
      evidencia: 'Demostración práctica de materiales transparentes, traslúcidos y opacos y formación de sombras.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Distingue fuentes de luz, clasifica materiales por paso de luz y explica el cambio de sombra según distancia/posición.',
      instrumento: 'Escala estimativa',
    },
  ],
  'nat-t3-02': [
    {
      fechaRango: '12 al 23 de octubre',
      inicio:
        'Observación del cielo diurno y conversación sobre qué cuerpos celestes vemos de día y cuáles de noche.',
      desarrollo:
        'Identificación de los principales cuerpos celestes: el planeta Tierra, el Sol, la Luna y las estrellas. Asociación de salida y puesta del Sol con amanecer, día, anochecer y noche; comparación de luminosidad y sensación térmica entre día y noche. Construcción de un modelo sencillo.',
      cierre:
        'Dibujo comparativo «Mi cielo de día y de noche» destacando cambios de luz, calor y astros visibles.',
      recursos: 'Esfera o globo terráqueo sencillo, imágenes del cielo diurno/nocturno, cartulina oscura y clara, plastilina.',
      evidencia: 'Modelo o dibujo comparativo de día y noche con los cuerpos celestes (Tierra, Sol, Luna, estrellas).',
      tipoEvidencia: 'Producto',
      criterio: 'Identifica Tierra, Sol, Luna y estrellas y compara día/noche en luminosidad y sensación térmica.',
      instrumento: 'Lista de cotejo',
    },
  ],

  // =========================================================================
  // RELIGIÓN, MORAL Y VALORES (2 h/sem · 4 objetivos oficiales MEDUCA 2026)
  // =========================================================================
  'rel-t1-01': [
    {
      fechaRango: '16 de marzo al 3 de abril',
      inicio:
        'Narración ilustrada del relato de la creación destacando que Dios creó todo con amor y propósito.',
      desarrollo:
        'Secuencia visual de los siete días de la creación mediante afiches grupales. Reflexión y acciones concretas para cuidar la naturaleza (reciclaje, limpieza del aula, preparación de un minijardín con plantas ornamentales) y dibujo sobre cualidades de Dios.',
      cierre:
        'Collage de gratitud por la creación y compromiso semanal de cuidado del entorno.',
      recursos: 'Biblia infantil, láminas de los 7 días de la creación, materiales reciclables, macetas pequeñas, cartulina.',
      evidencia: 'Afiche de los siete días de la creación y acción de cuidado ambiental en el aula.',
      tipoEvidencia: 'Producto',
      criterio: 'Describe la secuencia de la creación y participa en acciones de respeto y cuidado hacia la naturaleza.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'rel-t1-02': [
    {
      fechaRango: '6 al 24 de abril',
      inicio:
        'Dinámica «El espejo único» para reflexionar sobre la pregunta ¿Quién soy yo?, el valor de mi nombre, cuerpo y mente.',
      desarrollo:
        'Proyecto «Mi Valor Único» basado en 1 Cor. 6, 19: describir cualidades, gustos, talentos y emociones en un mural. Lectura adaptada de Génesis 1, 26-27 sobre la dignidad e igualdad esencial entre el hombre y la mujer; elaboración de un dibujo colaborativo de cooperación y respeto.',
      cierre:
        'Exposición del mural y frase oral de agradecimiento por los talentos propios y de los compañeros.',
      recursos: 'Espejo irrompible, cartulina para mural, espejitos de papel, crayolas y recortes.',
      evidencia: 'Mural «Mi Valor Único» y dibujo colaborativo sobre igualdad y dignidad de hombre y mujer.',
      tipoEvidencia: 'Producto',
      criterio: 'Reconoce sus cualidades como don divino y expresa respeto por la igualdad entre niños y niñas.',
      instrumento: 'Escala estimativa',
    },
  ],
  'rel-t2-01': [
    {
      fechaRango: '8 de junio al 3 de julio',
      inicio:
        'Presentación de una fotografía o dibujo familiar describiendo los nombres y roles de padre, madre, hijos y otros parientes.',
      desarrollo:
        'Ubicación de la familia extendida (abuelos, tíos, primos) en un árbol genealógico. Escucha y paráfrasis sencilla de citas bíblicas sobre la familia: Mateo 19,4-5; Efesios 6,1-2 y 1 Timoteo 5,4. Juego de roles de escenas cotidianas que muestren respeto, obediencia y gratitud.',
      cierre:
        'Escritura en el cuaderno de dos acciones concretas para honrar y agradecer a su familia esta semana.',
      recursos: 'Fotos familiares, plantilla de árbol genealógico, tarjetas con citas bíblicas adaptadas, cuaderno.',
      evidencia: 'Árbol genealógico completo y participación en juego de roles de valores familiares.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Identifica miembros de su familia y demuestra respeto, obediencia y gratitud a la luz de los principios bíblicos.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'rel-t3-01': [
    {
      fechaRango: '14 de septiembre al 9 de octubre',
      inicio:
        'Diálogo afectivo sobre cómo nos comunicamos con las personas que amamos y cómo la oración nos une a Dios en familia.',
      desarrollo:
        'Diferenciación de las formas de oración (petición, agradecimiento, perdón y alabanza). Aprendizaje guiado y recitación del Padre Nuestro. Elaboración de dibujos agradeciendo por la comida, un juguete o la familia.',
      cierre:
        'Redacción o dictado breve de una oración personal por la unidad familiar y oración grupal respetuosa.',
      recursos: 'Lámina del Padre Nuestro, tarjetas de motivos de gratitud, hojas de colores y crayolas.',
      evidencia: 'Recitación del Padre Nuestro y oración corta ilustrada dedicada a la familia.',
      tipoEvidencia: 'Producto',
      criterio: 'Reconoce la oración como medio de unión con Dios, recita el Padre Nuestro y expresa motivos de gratitud.',
      instrumento: 'Escala estimativa',
    },
  ],

  // =========================================================================
  // EXPRESIONES ARTÍSTICAS (3 h/sem · 4 objetivos oficiales MEDUCA 2026)
  // =========================================================================
  'art-t1-01': [
    {
      fechaRango: '16 al 27 de marzo',
      inicio:
        'Diálogo «El dibujo misterioso y su historia» y repaso de normas de orden y aseo en el espacio artístico.',
      desarrollo:
        'Práctica de dibujo libre y sugerido sobre cuentos cortos y vivencias familiares usando crayola, lápices de color y témpera. Elaboración del «Mini mural de tesoros de mi vida».',
      cierre:
        'Limpieza ordenada del puesto, lavado de pinceles y paseo de galería comentando qué historia cuenta cada dibujo.',
      recursos: 'Hojas gruesas, crayolas, lápices de color, témperas, pinceles, vasos de agua y paños.',
      evidencia: 'Dibujo «El mini mural de tesoros de mi vida» con manejo ordenado de materiales.',
      tipoEvidencia: 'Producto',
      criterio: 'Expresa vivencias mediante dibujo libre y sugerido cuidando el orden y aseo artístico.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '6 al 17 de abril',
      inicio:
        'Observación de un video o láminas coloridas de Piet Mondrian reconociendo colores primarios (amarillo, azul, rojo) y líneas rectas.',
      desarrollo:
        'Taller de pintura al estilo de Piet Mondrian: trazar cuadrículas negras y rellenar espacios discriminando los colores primarios con crayola o témpera («mi tesoro mondrianizado»).',
      cierre:
        '«La entrevista de la galería»: cada estudiante explica con una frase los colores primarios usados en su obra.',
      recursos: 'Láminas de referencia de Piet Mondrian, cartulina, cinta o marcador negro, témperas o crayolas primarias.',
      evidencia: 'Pintura inspirada en Piet Mondrian aplicando correctamente los colores primarios.',
      tipoEvidencia: 'Producto',
      criterio: 'Identifica los colores primarios y aplica el estilo geométrico de Piet Mondrian con limpieza.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: '20 de abril al 1 de mayo',
      inicio:
        'Clasificación del «Banco de materiales» reciclados (periódicos, revistas, hojas secas, pétalos, tapitas) según su tipo.',
      desarrollo:
        'Taller de manualidades ecológicas: elaboración de collage, adornos, plegados sencillos y entorchado con papel periódico para dar nueva vida a los materiales del entorno.',
      cierre:
        'Muestra «Guardianes del bosque y sus adornos mágicos» y orden final de herramientas y residuos.',
      recursos: 'Periódico, revistas, goma blanca, tijeras punta roma, hojas y pétalos secos, cajas de reciclaje.',
      evidencia: 'Manualidad reciclada aplicando técnicas de collage, plegado o entorchado.',
      tipoEvidencia: 'Producto',
      criterio: 'Clasifica materiales reciclables y aplica técnicas de collage, plegado y entorchado con creatividad.',
      instrumento: 'Rúbrica sencilla',
    },
  ],
  'art-t2-01': [
    {
      fechaRango: '8 al 26 de junio',
      inicio:
        '«Gimnasia mágica para la voz»: respiración suave, bostezo y vocalización lúdica cuidando la higiene vocal.',
      desarrollo:
        'Práctica de pronunciación clara de vocales y consonantes en cantos y rondas infantiles sencillas marcando pulso y ritmo con palmas o golpes suaves. Coordinación grupal de voz y movimiento.',
      cierre:
        'Pequeña presentación «Micrófono mágico» cantando en grupo con entonación cuidada.',
      recursos: 'Reproductor de audio, repertorio de rondas infantiles, cartel de higiene vocal.',
      evidencia: 'Interpretación vocal grupal de un canto o ronda manteniendo ritmo y articulación.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Cuida su higiene vocal, pronuncia con claridad y acompaña cantos infantiles siguiendo el pulso.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '6 al 24 de julio',
      inicio:
        'Exploración sonora de objetos cotidianos del aula: ¿qué suena grave, agudo, suave o fuerte?',
      desarrollo:
        'Construcción guiada de instrumentos musicales sencillos con material reciclado (maracas con botellas y semillas, tambores con latas, palos rítmicos). Ensayo colectivo marcando un ritmo básico en rondas y pieza de improvisación grupal.',
      cierre:
        'Presentación del conjunto rítmico escolar y almacenamiento ordenado de los instrumentos.',
      recursos: 'Botellas plásticas, semillas, latas vacías, cinta adhesiva, papel decorativo, palos lisos.',
      evidencia: 'Instrumento musical reciclado y ejecución rítmica grupal en ronda.',
      tipoEvidencia: 'Producto',
      criterio: 'Construye un instrumento con reciclaje y lo ejecuta coordinando el ritmo con sus compañeros.',
      instrumento: 'Escala estimativa',
    },
  ],
  'art-t2-02': [
    {
      fechaRango: '27 de julio al 14 de agosto',
      inicio:
        'Juego de calentamiento «Estatuas expresivas»: mostrar alegría, sorpresa, miedo o calma usando solo rostro y postura.',
      desarrollo:
        'Expresión corporal básica, uso de la voz y el espacio escénico. Juegos de imitación de sonidos de animales y naturaleza, pantomima y juego dramático libre representando pequeñas escenas de cuentos o historietas («Los superhéroes de la imaginación en escena»).',
      cierre:
        'Muestra de microescenas breves con aplauso de reconocimiento y reflexión sobre respeto y confianza escénica.',
      recursos: 'Espacio despejado, pañuelos o cintas simbólicas, tarjetas de emociones y animales.',
      evidencia: 'Participación en pantomima y dramatización breve integrando gestos, voz y postura.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Utiliza gestos, postura y voz con seguridad para representar emociones y personajes.',
      instrumento: 'Escala estimativa',
    },
  ],
  'art-t3-01': [
    {
      fechaRango: '14 de septiembre al 9 de octubre',
      inicio:
        'Calentamiento al compás de música alegre practicando postura básica y el juego cooperativo «La fiesta de las estatuas musicales».',
      desarrollo:
        'Ejecución de desplazamientos de esquema corporal: marcha, balanceo y giros siguiendo ritmo y dirección en el espacio. Práctica grupal de rondas tradicionales dialogadas, cantadas y autóctonas coordinando brazos, torso y piernas.',
      cierre:
        'Coreografía breve grupal y registro en el portafolio de juegos y rondas infantiles.',
      recursos: 'Música infantil y tradicional panameña, cinta de demarcación en el patio/aula, reproductor.',
      evidencia: 'Ejecución grupal de marcha, balanceo, giros y ronda tradicional al compás musical.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Coordina marcha, balanceo y giros siguiendo ritmo y dirección en rondas tradicionales.',
      instrumento: 'Lista de cotejo',
    },
  ],

  // =========================================================================
  // EDUCACIÓN FÍSICA (2 h/sem · 6 objetivos oficiales MEDUCA 2026)
  // =========================================================================
  'edf-t1-01': [
    {
      fechaRango: '16 de marzo al 3 de abril',
      inicio:
        'Chequeo de calzado y espacio seguro; movilidad articular de cabeza, tronco y extremidades al ritmo de un canto.',
      desarrollo:
        'Reconocimiento del cuerpo como unidad funcional y expresiva (cabeza, tronco, extremidades) y posturas básicas (de pie, sentado, acostado; izquierda/derecha) con «Simón dice». Exploración del espacio personal (cerca/lejos, dentro/fuera) en circuitos de estaciones.',
      cierre:
        'Caminata de respiración lenta, pausa de hidratación e higiene de manos antes de volver al aula.',
      recursos: 'Aros grandes, conos, silbato suave, botella personal de agua, toalla pequeña.',
      evidencia: 'Ejecución de posturas básicas y ubicación espacial en juego «Simón dice».',
      tipoEvidencia: 'Desempeño',
      criterio: 'Identifica segmentos corporales, posturas básicas y respeta su espacio personal al desplazarse.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: '6 al 17 de abril',
      inicio:
        'Calentamiento lúdico con desplazamientos en círculo, línea recta y zigzag observando el control corporal.',
      desarrollo:
        'Ejercicios de orden adaptados a 1.º grado: formaciones básicas en fila y en columna, y distanciamientos de seguridad (brazos al frente o laterales) a través de consignas claras y juegos breves de reacción para prevenir accidentes.',
      cierre:
        'Respiración profunda, verificación de postura relajada, hidratación y lavado de manos.',
      recursos: 'Líneas marcadas en la cancha o conos guía, silbato, agua personal.',
      evidencia: 'Ejecución correcta de formación en fila, columna y distanciamiento básico.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Distingue y adopta formaciones en fila y columna aplicando distanciamientos seguros.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'edf-t1-02': [
    {
      fechaRango: '20 de abril al 15 de mayo',
      inicio:
        'Revisión rápida de uniforme, calzado deportivo, botella de agua y toalla personal; calentamiento dinámico suave.',
      desarrollo:
        'Reconocimiento de señales corporales durante el esfuerzo (respiración rápida y sudoración) con pausa guiada de hidratación. Práctica de normas de seguridad ante accidentes y desastres (caídas, cortaduras, inundaciones, sismos, incendios, deslizamientos, descargas eléctricas, violencia, contaminación y epidemias). Conversatorios breves apropiados a la edad sobre riesgos de drogas/sustancias tóxicas, educación sexual básica (diferencias y semejanzas entre niño y niña) y valores morales y sociales (honestidad, solidaridad, respeto, amistad).',
      cierre:
        'Lavado de manos guiado, secado de sudor, calma y puesta en común de un compromiso de autocuidado.',
      recursos: 'Láminas de seguridad y desastres, tarjetas de hábitos higiénicos, mural de diferencias/semejanzas y valores, agua y jabón.',
      evidencia: 'Simulacro breve de seguridad y juego de roles sobre higiene, hidratación y valores.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Reconoce respiración/sudoración, practica higiene e hidratación y aplica normas básicas de seguridad y convivencia.',
      instrumento: 'Escala estimativa',
    },
  ],
  'edf-t2-01': [
    {
      fechaRango: '8 al 26 de junio',
      inicio:
        'Trote suave imitativo («despertando animales») y movilidad articular guiada.',
      desarrollo:
        'Experimentación de movimientos naturales de desplazamiento (caminar, correr, saltar) en diferentes direcciones. Introducción al equilibrio (mantenerse en un pie, caminar sobre línea recta marcada) y circuito básico de coordinación motriz gruesa (saltar dentro y fuera de aros, lanzar y atrapar pelotas suaves).',
      cierre:
        'Estiramiento en círculo, hidratación escalonada y aseo personal.',
      recursos: 'Aros, cinta para línea en el piso, pelotas de espuma, conos, agua personal.',
      evidencia: 'Recorrido de circuito motor combinando desplazamiento, equilibrio y coordinación gruesa.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Ejecuta desplazamientos naturales, mantiene equilibrio básico y coordina brazos y piernas en el circuito.',
      instrumento: 'Escala estimativa',
    },
  ],
  'edf-t2-02': [
    {
      fechaRango: '6 al 24 de julio',
      inicio:
        'Calentamiento con pases suaves en pareja practicando control del implemento y seguridad.',
      desarrollo:
        'Juegos predeportivos adaptados con reglas sencillas (enfoque didáctico y cognitivo). Experimentación de roles básicos de grupo: lanzador, receptor y defensor, rotando posiciones en el juego «Pase cooperativo» para valorar el trabajo en equipo y el respeto de turnos.',
      cierre:
        'Diálogo de vuelta a la calma sobre empatía y juego limpio; hidratación e higiene.',
      recursos: 'Pelotas blandas, conos delimitadores, petos o cintas de color para diferenciar roles.',
      evidencia: 'Participación en juego predeportivo asumiendo roles de lanzador, receptor y defensor.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Cumple reglas básicas, asume los roles asignados y coopera compartiendo materiales deportivos.',
      instrumento: 'Lista de cotejo',
    },
  ],
  'edf-t3-01': [
    {
      fechaRango: '14 de septiembre al 9 de octubre',
      inicio:
        'Calentamiento con juegos auditivos siguiendo palmadas rápidas y lentas.',
      desarrollo:
        'Juegos de motricidad global y equilibrio junto a actividades sensoperceptuales (sensoriales, auditivas, táctiles y de percepción temporal/espacial: desplazamientos rápido/lento, arriba/abajo, derecha/izquierda, cerca/lejos). Juegos imitativos y rondas tradicionales con canto, sin canto y juego de manos respetando normas.',
      cierre:
        'Juego tranquilo de palmas en círculo, respiración suave, hidratación y lavado de manos.',
      recursos: 'Objetos sonoros (pandereta o claves), pañuelos táctiles, aros, silbato suave.',
      evidencia: 'Participación en desplazamientos sensoperceptuales y rondas tradicionales con/sin canto.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Responde a estímulos auditivos/táctiles ajustando velocidad y dirección, y aplica normas en rondas y juegos de manos.',
      instrumento: 'Escala estimativa',
    },
  ],
  'edf-t3-02': [
    {
      fechaRango: '12 al 30 de octubre',
      inicio:
        'Escucha de música folklórica panameña y calentamiento suave marcando el pulso con palmas.',
      desarrollo:
        'Ejecución guiada de movimientos rítmicos corporales y pasos básicos de bailes folklóricos en parejas y grupo: paseo, seguidilla y zapateo. Reconocimiento mediante láminas o accesorios de los trajes folklóricos utilizados en las diferentes regiones del país.',
      cierre:
        'Pequeña muestra grupal folklórica, vuelta a la calma, hidratación e higiene.',
      recursos: 'Audio de música folklórica panameña, láminas de trajes típicos regionales, sombreros o pañuelos de práctica.',
      evidencia: 'Presentación grupal ejecutando paseo, seguidilla y zapateo y reconocimiento de trajes regionales.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Coordina pasos básicos (paseo, seguidilla y zapateo) al compás musical y valora los trajes folklóricos panameños.',
      instrumento: 'Lista de cotejo',
    },
  ],
};

export function getDuracionSugeridaGrado1(objetivoId: string): number | null {
  const seq = SECUENCIAS_REALES_GRADO_1[objetivoId];
  return seq ? seq.length : null;
}

export function construirSemanasRealesGrado1(
  objetivoId: string,
  horasSemanales: number,
  asignaturaId: SubjectId,
  duracion: 40 | 45
): SemanaPlan[] | null {
  const modelos = SECUENCIAS_REALES_GRADO_1[objetivoId];
  if (!modelos || modelos.length === 0) return null;

  const ritmo = getDistribucionMinutosReal(asignaturaId, duracion);
  const base = Date.now();

  return modelos.map((m, idx) => ({
    id: `sem-g1-${base}-${idx + 1}`,
    semana: idx + 1,
    fechaRango: m.fechaRango,
    sesionesSemana: horasSemanales,
    minutosInicio: ritmo.inicio,
    minutosDesarrollo: ritmo.desarrollo,
    minutosCierre: ritmo.cierre,
    inicio: m.inicio,
    desarrollo: m.desarrollo,
    cierre: m.cierre,
    recursos: m.recursos,
    evidencia: m.evidencia,
    tipoEvidencia: m.tipoEvidencia,
    criterio: m.criterio,
    instrumento: m.instrumento,
  }));
}
