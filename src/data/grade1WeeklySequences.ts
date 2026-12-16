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
  // ===========================================================================
  // ESPAÑOL — 1.º GRADO (8 sesiones/semana)
  // ===========================================================================
  'esp-t1-01': [
    {
      fechaRango: 'Sem. 1 · Escucha activa y normas de cortesía',
      inicio:
        'Sesiones 1–2: Ronda de bienvenida con la pelota preguntona ("Me llamo... y me gusta...") y canción breve de saludo. Sesiones 3–8: Repaso oral de 3 normas visuales del salón (levantar la mano, mirar al que habla, pedir por favor).',
      desarrollo:
        'Sesiones 1–3: Lectura dialogada de láminas de cortesía (buenos días, gracias, permiso) en plenaria corta (10\' atención directa). Sesiones 4–6: Juego de roles en parejas con títeres de mano simulando saludos al llegar a la escuela. Sesiones 7–8: Práctica guiada de escucha en silencio mientras un compañero cuenta algo breve (pausa activa de estiramiento entre bloques).',
      cierre:
        'Cada niño practica una frase amable con su compañero de pupitre; verificación grupal con el semáforo de la escucha ("¿esperamos nuestro turno hoy?").',
      recursos: 'Láminas de normas de cortesía, títeres de mano, pelota suave de tela',
      evidencia: 'Participación en diálogo y juego de roles con títeres usando saludos y turnos.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Utiliza fórmulas de cortesía y espera su turno sin interrumpir.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Narración secuenciada de vivencias',
      inicio:
        'Sesiones 1–2: Observación de una lámina de 3 escenas cotidianas (despertar, desayunar, llegar a la escuela). Sesiones 3–8: Calentamiento bucofacial lúdico (soplar velita, mover lengua) para pronunciar con claridad.',
      desarrollo:
        'Sesiones 1–4: Modelado docente de cómo contar una experiencia en orden (primero, después, al final) con oraciones completas. Sesiones 5–8: Rondas en subgrupos de 5 niños donde cada estudiante relata una vivencia familiar o de su mascota favorita apoyándose en un dibujo hecho previamente.',
      cierre:
        'Puesta en común destacando la pronunciación audible y un aplauso respetuoso tras cada intervención.',
      recursos: 'Tarjetas de secuencia de 3 escenas, hojas de dibujo, crayones',
      evidencia: 'Relato oral breve sobre su familia o mascota apoyado en su dibujo.',
      tipoEvidencia: 'Producto',
      criterio: 'Pronuncia con claridad y expresa ideas en oraciones completas siguiendo orden lógico.',
      instrumento: 'Lista de cotejo',
    },
  ],

  'esp-t1-02': [
    {
      fechaRango: 'Sem. 1 · Aprestamiento y vocales abiertas (a, e, o)',
      inicio:
        'Sesiones 1–2: Canción de las vocales y exploración sensorial de objetos del salón que inician con /a/, /e/, /o/. Sesiones 3–8: Ejercicios cortos de gimnasia de manos y dedos (abrir/cerrar, pinza con plastilina) antes de tomar el lápiz.',
      desarrollo:
        'Sesiones 1–3: Discriminación auditiva con palmadas y trazo amplio en el aire, arena o tablero para a, e, o (mayúscula y minúscula). Sesiones 4–6: Modelado de las tres vocales en plastilina y trazos direccionales en hoja blanca con guía grande. Sesiones 7–8: Transición guiada al renglón doble raya sin fatigar la mano (máximo 10 min continuos de lápiz por sesión).',
      cierre:
        'Búsqueda rápida de a, e, o en tarjetas del nombre propio y lectura coral señalando cada vocal.',
      recursos: 'Plastilina, caja de arena o harina, tarjetas de vocales, cuaderno doble raya',
      evidencia: 'Trazos direccionales de a, e, o y reconocimiento auditivo inicial.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Diferencia sonido y forma de a, e, o siguiendo la dirección correcta del trazo.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Vocales cerradas (i, u) y las 5 vocales',
      inicio:
        'Sesiones 1–2: Repaso lúdico de a, e, o con tarjetas relámpago y presentación auditiva de /i/ y /u/ mediante adivinanzas cortas. Sesiones 3–8: Juego de "pesca la vocal" al entrar al bloque de Español.',
      desarrollo:
        'Sesiones 1–4: Trazo guiado de i, u (cuidando el punto y el bucle sin levantar innecesariamente el lápiz) y asociación con dibujos (iglesia, imán, uvas, uña). Sesiones 5–8: Clasificación de las 5 vocales en mayúsculas y minúsculas e identificación de todas las vocales presentes en su primer nombre y apellido.',
      cierre:
        'Bingo grupal de las 5 vocales y dictado breve de las vocales en orden variado.',
      recursos: 'Tarjetas de nombres propios, láminas ilustradas, bingo de vocales, cuaderno doble raya',
      evidencia: 'Ficha de clasificación de las 5 vocales y dictado corto de vocales.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Identifica y escribe las cinco vocales minúsculas y mayúsculas al escuchar su sonido.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Consonante M / m (sílabas y primeras palabras)',
      inicio:
        'Sesiones 1–2: Cuento sonoro de la vaca o el sonido /mmm/ ("qué rico") buscando palabras con m. Sesiones 3–8: Repaso rápido de las 5 vocales formando la "casita de la M".',
      desarrollo:
        'Sesiones 1–3: Conciencia fonológica (unir /m/ + vocal) y trazo guiado de M/m en doble raya con pausas activas. Sesiones 4–6: Formación manipulativa de sílabas (ma, me, mi, mo, mu) y primeras palabras con alfabeto móvil (mamá, memo, mimo, ama). Sesiones 7–8: Lectura individual de tarjetas silábicas y copia significativa con dibujo.',
      cierre:
        'Lectura compartida de 4 palabras con m en el tablero y comprobación de tilde en mamá.',
      recursos: 'Alfabeto móvil, tarjetas silábicas ma–mu, cuaderno doble raya, láminas',
      evidencia: 'Palabras formadas con alfabeto móvil y dictado ilustrado de 4 palabras con m.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Asocia /m/ con su grafía y lee sílabas y palabras bisílabas con m.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 4 · Consonante P / p y combinación M–P',
      inicio:
        'Sesiones 1–2: Juego de sonidos explosivos /p/ (como palomitas de maíz) y repaso de palabras con m. Sesiones 3–8: Lectura relámpago de tarjetas m y p al inicio de cada día.',
      desarrollo:
        'Sesiones 1–3: Trazo de P mayúscula y p minúscula (cuidando que el palito baje del renglón en doble raya) y unión silábica pa, pe, pi, po, pu. Sesiones 4–6: Armado e intercambio de palabras combinando m y p (papá, mapa, pipa, puma, pomo). Sesiones 7–8: Lectura guiada de primeras frases de 2–3 palabras ("Mi papá me ama", "Amo a mamá").',
      cierre:
        'Dictado ilustrado de 5 palabras con m/p y lectura oral voluntaria de frases cortas.',
      recursos: 'Alfabeto móvil, cuaderno doble raya, tarjetas de palabras m–p',
      evidencia: 'Lectura de tarjetas y escritura en cuaderno de palabras y frase corta con m y p.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Traza correctamente la p minúscula en el renglón y lee palabras combinadas m–p.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 5 · Consonante S / s y noción de plural',
      inicio:
        'Sesiones 1–2: Sonido largo de la serpiente /sss/ identificando palabras iniciales y finales con s. Sesiones 3–8: Repaso diario en tiras de lectura con m, p y s.',
      desarrollo:
        'Sesiones 1–3: Trazo de S/s y lectura de sílabas sa, se, si, so, su; descubrimiento visual del plural agregando -s al final (oso/osos, mesa/mesas, mapa/mapas). Sesiones 4–6: Taller en parejas armando parejas singular-plural con tarjetas e ilustraciones. Sesiones 7–8: Lectura comprensiva de microfrases ("Ese oso pasa", "Susy suma").',
      cierre:
        'Juego de "cazadores de la s" señalando si el sonido va al principio o al final de la palabra.',
      recursos: 'Tarjetas singular/plural, alfabeto móvil, cuaderno doble raya',
      evidencia: 'Clasificación de palabras en singular/plural y dictado corto con m, p, s.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Lee sílabas directas con s y reconoce la -s final al formar plurales sencillos.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: 'Sem. 6 · Consonante L / l e integración M–P–S–L',
      inicio:
        'Sesiones 1–2: Canción o trabalenguas suave con /l/ observando la posición de la lengua. Sesiones 3–8: Activación diaria leyendo una mini-lista de 5 palabras conocidas.',
      desarrollo:
        'Sesiones 1–3: Trazo alto de L/l en doble raya y formación de la, le, li, lo, lu (y uso natural de los artículos el/la). Sesiones 4–6: Combinación de los cuatro fonemas aprendidos (loma, sala, pala, mula, lila, sol) en ruleta silábica y dictado ilustrado. Sesiones 7–8: Lectura individual diagnóstica de fluidez inicial con 6 palabras y 2 oraciones cortas.',
      cierre:
        'Celebración lectora: cada niño lee una tarjeta nueva y la pega en el "Árbol de palabras que ya leo".',
      recursos: 'Ruleta silábica, tarjetas m–p–s–l, cuaderno doble raya, mural árbol lector',
      evidencia: 'Dictado ilustrado de 6 palabras y registro de lectura individual (m, p, s, l).',
      tipoEvidencia: 'Producto',
      criterio: 'Lee y escribe al dictado palabras bisílabas con m, p, s, l sin omitir sílabas.',
      instrumento: 'Rúbrica analítica',
    },
  ],

  'esp-t1-03': [
    {
      fechaRango: 'Sem. 1 · Predicción, personajes y lugar del cuento',
      inicio:
        'Sesiones 1–2: Exploración de la portada, título e ilustraciones de un cuento breve panameño para formular predicciones orales. Sesiones 3–8: Activación breve recordando el título de la historia leída.',
      desarrollo:
        'Sesiones 1–4: Lectura expresiva en voz alta por el docente con cambios de voz y pausas de 2 minutos para comprobar hipótesis. Sesiones 5–8: Identificación oral y gráfica del personaje principal, secundarios y el lugar donde ocurre la historia, cuidando el rincón de lectura.',
      cierre:
        'Dibujo del personaje favorito y presentación oral de una oración explicando qué hizo.',
      recursos: 'Cuentos ilustrados panameños, rincón de lectura, hojas blancas',
      evidencia: 'Dibujo comentado del personaje principal y lugar del cuento.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Nombra al personaje principal y el escenario donde ocurre el relato.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Rimas y adivinanzas infantiles',
      inicio:
        'Sesiones 1–2: Juego auditivo de palabras que terminan igual (luna/cuna, gato/pato). Sesiones 3–8: Adivinanza corta diaria al comenzar el bloque.',
      desarrollo:
        'Sesiones 1–4: Recitación coral con palmadas de rimas y retahílas panameñas tradicionales destacando sonidos finales. Sesiones 5–8: Juego de adivinanzas ilustradas en tarjetas donde los niños justifican qué pista les dio la respuesta.',
      cierre:
        'Creación colectiva de una rima de 2 versos con el nombre de animales conocidos.',
      recursos: 'Tarjetas de rimas ilustradas, tarjetero de adivinanzas infantiles',
      evidencia: 'Emparejamiento gráfico de palabras que riman y resolución oral de adivinanzas.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Identifica parejas que riman por su sonido final e infiere respuestas de adivinanzas.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Secuencia narrativa (inicio, desarrollo, final)',
      inicio:
        'Sesiones 1–2: Observación de 3 láminas desordenadas de un cuento conocido para debatir qué pasó primero. Sesiones 3–8: Repaso de conectores orales (al principio, luego, al final).',
      desarrollo:
        'Sesiones 1–4: Lectura en voz alta de un cuento corto nuevo y reconstrucción colectiva paso a paso en el tablero. Sesiones 5–8: Trabajo en mesa recortando o numerando 3 escenas en orden cronológico y recuento oral en parejas.',
      cierre:
        'Evaluación oral individual con la ficha de secuencia de 3 escenas.',
      recursos: 'Láminas de 3 escenas, tijera punta roma, goma, cuentos del aula',
      evidencia: 'Ficha gráfica de secuenciación de 3 escenas con explicación oral.',
      tipoEvidencia: 'Producto',
      criterio: 'Ordena correctamente inicio, desarrollo y final y responde preguntas literales.',
      instrumento: 'Escala estimativa',
    },
  ],

  // ================= ESPAÑOL TRIMESTRE 2 =================
  'esp-t2-01': [
    {
      fechaRango: 'Sem. 1 · Consonantes T / t y D / d',
      inicio:
        'Sesiones 1–2: Repaso rápido del banco de palabras del I Trimestre (m, p, s, l) y juego de discriminación /t/ vs /d/. Sesiones 3–8: Trabalenguas corto con t y d al inicio de cada jornada.',
      desarrollo:
        'Sesiones 1–4: Presentación de T/t (ta–tu) y D/d (da–du), trazo cuidadoso diferenciando la d de otras letras y armado de palabras (tapa, tomate, dado, dedo, nido). Sesiones 5–8: Lectura en tiras de papel de frases cortas combinando las nuevas consonantes con m, p, s, l.',
      cierre:
        'Dictado breve de 5 palabras y autocorrección visual comparando con el tablero.',
      recursos: 'Tarjetas silábicas t/d, alfabeto móvil, cuaderno doble raya',
      evidencia: 'Lectura y escritura de palabras con t y d en cuaderno.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Distingue auditiva y gráficamente t y d en sílabas y palabras conocidas.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Consonantes N / n y R / r',
      inicio:
        'Sesiones 1–2: Sonido nasal /n/ y sonido vibrante /r/ (moto suave y moto fuerte al inicio de palabra). Sesiones 3–8: Lectura coral rápida de sílabas acumuladas.',
      desarrollo:
        'Sesiones 1–4: Trabajo con N/n (na–nu y sílaba inversa simple un/en/in) y R/r en posición inicial (rosa, rana, risa) y suave intervocálica (loro, pera, mariposa). Sesiones 5–8: Juego de clasificación de tarjetas ("r suave en medio" vs "r fuerte al principio") y escritura guiada.',
      cierre:
        'Lectura en parejas de un listado breve cuidando la pronunciación de r suave y fuerte.',
      recursos: 'Tarjetas de palabras con r inicial y medial, cuaderno doble raya',
      evidencia: 'Tabla ilustrada con palabras de n, r inicial y r intervocálica.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Lee correctamente r fuerte al inicio y r suave entre vocales.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Consonante C (ca, co, cu) y separación de palabras',
      inicio:
        'Sesiones 1–2: Presentación de la casa de la C (ca, co, cu) con imágenes cotidianas (casa, coco, cuna). Sesiones 3–8: Palmadas para contar cuántas palabras tiene una oración hablada.',
      desarrollo:
        'Sesiones 1–4: Lectura y copia de palabras con ca, co, cu combinadas con letras previas (camisa, comida, saco, pico). Sesiones 5–8: Taller práctico de "oraciones con dedito separador": recortar y pegar tiras de palabras dejando un espacio visible entre palabra y palabra.',
      cierre:
        'Revisión guiada con lápiz de color marcando los espacios en blanco entre palabras.',
      recursos: 'Tiras de palabras recortables, cuaderno doble raya, tarjetas ca–co–cu',
      evidencia: 'Oraciones armadas y copiadas respetando la separación entre palabras.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Separa de forma clara las palabras al escribir oraciones de 3 a 5 palabras.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 4 · Consonantes B / b y V / v',
      inicio:
        'Sesiones 1–2: Observación visual de láminas para b (bota, bote, nube) y v (vaca, vaso, vela). Sesiones 3–8: Repaso diario en bingo visual de palabras con b y v.',
      desarrollo:
        'Sesiones 1–4: Trazo diferenciado de b (línea vertical primero y pancita derecha) para prevenir confusiones con d, más lectura de ba–bu y va–vu. Sesiones 5–8: Memoria visual de palabras frecuentes con b y v mediante tarjetas imagen-palabra y redacción guiada de frases.',
      cierre:
        'Lectura oral en grupos pequeños y dictado ilustrado de 4 palabras frecuentes con b/v.',
      recursos: 'Tarjetas visuales b/v, lotería de palabras, cuaderno doble raya',
      evidencia: 'Ficha de asociación imagen-palabra y frases escritas con b y v.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Traza b sin invertirla con d y lee vocabulario básico con b y v.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: 'Sem. 5 · Consonante F / f y construcción de oraciones',
      inicio:
        'Sesiones 1–2: Sonido suave del viento /fff/ y exploración de palabras con f (foco, fila, foto, familia). Sesiones 3–8: Juego de completar oraciones orales con sentido.',
      desarrollo:
        'Sesiones 1–4: Trazo y lectura de fa, fe, fi, fo, fu integrando las consonantes del II Trimestre. Sesiones 5–8: Producción guiada de oraciones simples de 4 a 6 palabras a partir de una lámina ("La familia come sopa", "El bote navega rápido").',
      cierre:
        'Lectura en voz alta ante un compañero verificando que la oración tenga sentido completo.',
      recursos: 'Tarjetas de f, láminas de escenas cotidianas, cuaderno',
      evidencia: 'Tres oraciones simples ilustradas de 4 a 6 palabras.',
      tipoEvidencia: 'Producto',
      criterio: 'Construye y lee oraciones coherentes integrando las consonantes aprendidas.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 6 · Consolidación de lectura fluida y dictado de oraciones',
      inicio:
        'Sesiones 1–2: Dinámica de lectura coral de un párrafo breve y agradable acorde a 1.º grado. Sesiones 3–8: Calentamiento lector con tarjetas de palabras de uso frecuente.',
      desarrollo:
        'Sesiones 1–4: Práctica diferenciada de lectura en parejas (lectura eco con el docente para quienes aún silabean y lectura fluida en voz alta para quienes avanzan). Sesiones 5–8: Dictado sumativo de 3 oraciones cortas y lectura individual de un párrafo de 20–25 palabras.',
      cierre:
        'Retroalimentación positiva destacando avances individuales desde el I Trimestre.',
      recursos: 'Lecturas breves niveladas de 1.º grado, cuaderno de caligrafía',
      evidencia: 'Dictado de 3 oraciones y registro individual de lectura oral.',
      tipoEvidencia: 'Producto',
      criterio: 'Lee oraciones de 4 a 6 palabras con fluidez creciente y separa las palabras al escribir.',
      instrumento: 'Rúbrica analítica',
    },
  ],

  'esp-t2-02': [
    {
      fechaRango: 'Sem. 1 · Textos funcionales: la lista cotidiana',
      inicio:
        'Sesiones 1–2: Conversación sobre listas que usan mamá y papá (compras del mercado, útiles escolares). Sesiones 3–8: Lectura rápida de palabras cotidianas de frutas o útiles.',
      desarrollo:
        'Sesiones 1–4: Lectura guiada de dos listas breves (lonchera saludable y mochila escolar) identificando para qué sirven. Sesiones 5–8: Elaboración de una lista ilustrada de 5 elementos reales cuidando escribir un ítem debajo de otro.',
      cierre:
        'Verificación en parejas leyendo en voz alta los elementos de su lista.',
      recursos: 'Ejemplos reales de listas de compras, papel rayado, lápices',
      evidencia: 'Lista funcional ilustrada de 5 elementos de su entorno.',
      tipoEvidencia: 'Producto',
      criterio: 'Reconoce la función de una lista y lee sus elementos básicos.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Seguimiento de instrucciones escritas simples',
      inicio:
        'Sesiones 1–2: Lectura sorpresa de 2 instrucciones en el tablero ("1. Ponte de pie. 2. Toca tu cabeza."). Sesiones 3–8: Repaso de verbos de acción frecuentes (dibuja, pinta, encierra, recorta).',
      desarrollo:
        'Sesiones 1–4: Estaciones con tarjetas de retos escritos de 2 pasos cortos para leer y ejecutar de verdad (p. ej. doblar un barquito simple o armar un patrón). Sesiones 5–8: Lectura comprensiva de una receta fría sencilla (ensalada de frutas o limonada) identificando ingredientes y pasos.',
      cierre:
        'Comprobación grupal: ¿Logramos completar todos los pasos en el orden indicado?',
      recursos: 'Tarjetas de instrucciones breves, receta ilustrada en papelógrafo',
      evidencia: 'Ejecución correcta de tarjetas de instrucción de 2 y 3 pasos.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Lee por sí mismo instrucciones breves y ejecuta las acciones en orden.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 3 · El recado escolar y su propósito comunicativo',
      inicio:
        'Sesiones 1–2: Lectura de un recado gigante dejado en la puerta del salón ("Querido 1.º grado: ..."). Sesiones 3–8: Identificación oral de quién envía y quién recibe el mensaje.',
      desarrollo:
        'Sesiones 1–4: Análisis de las 3 partes básicas de un recado (saludo/destinatario, mensaje claro y firma). Sesiones 5–8: Redacción guiada de un recado real de 2 líneas para llevar a casa (ej. recordar traer un material o mensaje de cariño).',
      cierre:
        'Intercambio y lectura de recados entre compañeros antes de guardarlos en el cuaderno.',
      recursos: 'Modelos de recados grandes, plantillas de papel decorado',
      evidencia: 'Recado escrito con destinatario, mensaje claro y firma.',
      tipoEvidencia: 'Producto',
      criterio: 'Identifica remitente/destinatario y redacta un recado breve comprensible.',
      instrumento: 'Lista de cotejo',
    },
  ],

  // ================= ESPAÑOL TRIMESTRE 3 =================
  'esp-t3-01': [
    {
      fechaRango: 'Sem. 1 · Dígrafos Ch / ch y Ll / ll',
      inicio:
        'Sesiones 1–2: Lectura de una retahíla sobre tradiciones panameñas destacando palabras con ch y ll (chicha, mochila, lluvia, llave). Sesiones 3–8: Repaso lúdico de tarjetas con ch y ll.',
      desarrollo:
        'Sesiones 1–4: Comprensión de que dos letras forman un solo sonido; lectura y escritura de cha–chu y lla–llu con apoyo de imágenes. Sesiones 5–8: Caza de palabras con ch y ll en revistas/cuentos del aula y redacción de oraciones cortas.',
      cierre:
        'Lectura en voz alta y dictado corto de 5 palabras con ch y ll.',
      recursos: 'Fichas de dígrafos ch/ll, revistas escolares, tijeras, cuaderno',
      evidencia: 'Banco recortado de palabras con ch y ll y dictado breve.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Lee sin separar las letras de los dígrafos ch y ll.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Dígrafo rr y sílabas inversas (al, el, as, es, un)',
      inicio:
        'Sesiones 1–2: Juego de comparación sonora: "pero" vs "perro", "caro" vs "carro". Sesiones 3–8: Lectura relámpago de sílabas inversas frecuentes en palabras del salón (árbol, pasto, isla, escoba).',
      desarrollo:
        'Sesiones 1–4: Regla práctica visual de rr solo en medio entre dos vocales (perro, carreta, arroz). Sesiones 5–8: Lectura guiada de sílabas inversas (vocal antes que consonante: al, el, il, ol, ul / as, es, is, os, us / an, en, in, on, un) sin invertir el orden de los sonidos.',
      cierre:
        'Juego en pizarra completando palabras con r o rr según su sonido e imagen.',
      recursos: 'Tarjetas comparativas r/rr, tarjetas de sílabas inversas, cuaderno',
      evidencia: 'Ficha de discriminación r/rr y lectura de palabras con inversas.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Distingue el uso de rr intervocálica y decodifica sílabas inversas sin omitir consonantes.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Sílabas trabadas básicas (bl, br, pl, pr, tr)',
      inicio:
        'Sesiones 1–2: Pronunciación lúdica "juntando dos consonantes amigas" (blusa, brazo, plato, premio, tren). Sesiones 3–8: Ejercicios de segmentación silábica con palmadas.',
      desarrollo:
        'Sesiones 1–4: Práctica progresiva primero con grupos con l (bl, pl, cl) y luego con r (br, pr, tr) mediante tarjetas móviles donde la segunda letra se desliza. Sesiones 5–8: Lectura de frases divertidas con grupos trabados ("Pablo limpia el plato blanco", "El tren trae frutas").',
      cierre:
        'Lectura compartida por parejas ayudándose cuando aparece una sílaba trabada.',
      recursos: 'Tarjetas deslizables de sílabas trabadas, cuaderno doble raya',
      evidencia: 'Lectura guiada y escritura de palabras frecuentes con bl, br, pl, pr, tr.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Pronuncia y escribe los grupos consonánticos sin suprimir la l o la r intermedia.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: 'Sem. 4 · Mayúscula inicial y punto final',
      inicio:
        'Sesiones 1–2: Juego de clasificación "Nombres propios de compañeros y provincias de Panamá vs objetos comunes". Sesiones 3–8: Uso del lápiz rojo como "lupa ortográfica".',
      desarrollo:
        'Sesiones 1–4: Reglas prácticas: mayúscula al iniciar cualquier oración y en nombres de personas, mascotas y lugares; punto final para indicar que la idea terminó. Sesiones 5–8: Corrección lúdica de oraciones escritas por el docente "con errores despistados" para que los niños pongan mayúsculas y puntos con rojo.',
      cierre:
        'Verificación en sus propios cuadernos resaltando mayúsculas iniciales y puntos finales.',
      recursos: 'Lápiz bicolor o rojo, tarjetas de nombres propios, tiras de oraciones',
      evidencia: 'Oraciones corregidas y redactadas con mayúscula inicial y punto final.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Aplica mayúscula en nombres propios e inicio de oración y coloca punto final.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 5 · Consolidación ortográfica y lectura comprensiva final',
      inicio:
        'Sesiones 1–2: Lectura comentada de un texto corto alusivo a las tradiciones panameñas. Sesiones 3–8: Repaso breve de dígrafos, trabadas y signos básicos.',
      desarrollo:
        'Sesiones 1–4: Taller de comprensión lectora individual con 3 preguntas escritas breves sobre el texto. Sesiones 5–8: Prueba corta de dictado de 4 oraciones integrando ch/ll/rr, trabadas, mayúscula inicial y punto final, más lectura oral individual.',
      cierre:
        'Celebración del progreso lector de 1.º grado con diploma simbólico o sello de logro.',
      recursos: 'Texto breve impreso, cuaderno, ficha de evaluación final',
      evidencia: 'Prueba corta de lectura comprensiva y 4 oraciones al dictado.',
      tipoEvidencia: 'Producto',
      criterio: 'Lee textos breves con fluidez inicial y aplica mayúscula inicial y punto final.',
      instrumento: 'Rúbrica analítica',
    },
  ],

  'esp-t3-02': [
    {
      fechaRango: 'Sem. 1 · Planificación oral del minicuento',
      inicio:
        'Sesiones 1–2: Observación de 2 minilibros elaborados anteriormente y lluvia de ideas de animales o paisajes de Panamá. Sesiones 3–8: Diálogo guiado en parejas sobre su historia.',
      desarrollo:
        'Sesiones 1–4: Elección del personaje, lugar y problema sencillo usando un organizador gráfico de 3 cuadros (inicio, qué pasa, final). Sesiones 5–8: Dibujo preliminar de las 3 escenas y listado de palabras de apoyo en pizarra para evitar bloqueos al escribir.',
      cierre:
        'Cada estudiante cuenta oralmente su historia mirando sus 3 dibujos.',
      recursos: 'Organizador gráfico de 3 escenas, banco de palabras en tablero, lápices',
      evidencia: 'Plan gráfico de 3 escenas con título elegido.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Organiza una idea narrativa coherente con inicio, desarrollo y final.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Borrador escrito e ilustración del minilibro',
      inicio:
        'Sesiones 1–2: Recordatorio amable de separar palabras, usar mayúscula inicial y punto final. Sesiones 3–8: Pausa activa de dedos antes de redactar.',
      desarrollo:
        'Sesiones 1–5: Redacción guiada de al menos tres oraciones cortas (una por escena) con acompañamiento cercano del docente circulando mesa por mesa. Sesiones 6–8: Armado del minilibro con hojas dobladas, portada con título y nombre del autor, e ilustración detallada.',
      cierre:
        'Revisión conjunta docente-estudiante para celebrar ideas y ajustar algún trazo o punto.',
      recursos: 'Hojas blancas dobladas tipo libro, grapadora docente, colores, lápiz rojo',
      evidencia: 'Borrador revisado y minilibro ilustrado.',
      tipoEvidencia: 'Producto',
      criterio: 'Escribe al menos tres oraciones legibles con relación directa con sus ilustraciones.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Edición final y galería de lectura',
      inicio:
        'Sesiones 1–2: Ensayo de lectura en voz audible en parejas cuidando mostrar las ilustraciones al público. Sesiones 3–8: Montaje del rincón "Autores de 1.º grado".',
      desarrollo:
        'Sesiones 1–6: Galería y lectura por turnos donde cada estudiante presenta su minilibro ante compañeros (4–5 presentaciones por sesión para mantener la atención del grupo). Sesiones 7–8: Intercambio respetuoso de comentarios positivos ("Lo que más me gustó de tu cuento fue...").',
      cierre:
        'Integración de los minilibros al rincón de lectura del salón o portafolio de evidencias.',
      recursos: 'Mural o mesa de exposición, tarjetas de felicitación entre pares',
      evidencia: 'Minilibro terminado y presentación oral ante el grupo.',
      tipoEvidencia: 'Producto',
      criterio: 'Lee su propia producción con voz audible y coherencia texto-imagen.',
      instrumento: 'Portafolio de evidencias',
    },
  ],

  // ===========================================================================
  // MATEMÁTICA — 1.º GRADO (7 sesiones/semana)
  // ===========================================================================
  'mat-t1-01': [
    {
      fechaRango: 'Sem. 1 · Números del 0 al 9 y conteo concreto 1 a 1',
      inicio:
        'Sesiones 1–2: Canción de los números y conteo real de niños, sillas y ventanas del aula. Sesiones 3–7: Conteo rápido al inicio con dedos y tapitas.',
      desarrollo:
        'Sesiones 1–4: Correspondencia uno a uno (tocar un objeto por cada número dicho), noción de cero (conjunto vacío) y trazado direccional de 0 al 9 en aire y cuadrícula grande. Sesiones 5–7: Asociación cantidad-símbolo mediante tarjetas de puntos, dominós y comparación básica ("donde hay más / menos").',
      cierre:
        'Dictado gráfico de números del 0 al 9 y conteo ascendente y descendente en la recta del salón.',
      recursos: 'Tapitas plásticas, dominós grandes, tarjetas numéricas 0–9, cuaderno cuadriculado',
      evidencia: 'Trazo y correspondencia cantidad-número del 0 al 9 en cuadrícula.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Cuenta objetos uno a uno sin saltar y escribe correctamente dígitos del 0 al 9.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · El 10 (la decena) y familia del 11 al 19',
      inicio:
        'Sesiones 1–2: Reto concreto: contar 10 palitos de paleta y amarrarlos con una liguita ("¡Aquí nació una decena!"). Sesiones 3–7: Conteo diario hasta 19 en voz alta.',
      desarrollo:
        'Sesiones 1–4: Construcción concreta de los números del 11 al 19 como "1 decena amarrada + unidades sueltas" y registro en la caja de valores (D y U). Sesiones 5–7: Ubicación en la recta numérica de mesa y lectura/escritura cuidando no invertir los dígitos (ej. 12 vs 21).',
      cierre:
        'Juego en parejas: uno muestra paquetes y palitos y el otro escribe el número en su pizarrita.',
      recursos: 'Palitos de paleta con ligas, caja de valores D–U, recta numérica 0–20',
      evidencia: 'Representación concreta y en caja de valores de números del 10 al 19.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Agrupa 10 unidades como 1 decena y ubica correctamente D y U hasta 19.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Familia del 20 al 39 y uso del ábaco',
      inicio:
        'Sesiones 1–2: Conteo de 10 en 10 (10, 20, 30) con decenas completas de palitos o ábaco vertical. Sesiones 3–7: Juego "Adivina el número" en la tabla numérica.',
      desarrollo:
        'Sesiones 1–4: Formación de 20 a 39 en ábaco vertical y material multibase sencillo (2 o 3 decenas + unidades). Sesiones 5–7: Lectura, escritura en cuadrícula, conteo hacia adelante y hacia atrás desde cualquier número hasta 39.',
      cierre:
        'Dictado de 6 números entre 10 y 39 representándolos en la caja de valores.',
      recursos: 'Ábaco vertical, paquetes de decenas, tabla del 100 tapada hasta 40',
      evidencia: 'Ejercicios de ábaco y descomposición en D y U hasta 39.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Identifica cuántas decenas y unidades forman números del 20 al 39.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: 'Sem. 4 · Números del 40 al 59 y tabla numérica',
      inicio:
        'Sesiones 1–2: Exploración de filas completas en la tabla numérica observando que todas las columnas terminan igual. Sesiones 3–7: Conteo rápido saltando de 10 en 10.',
      desarrollo:
        'Sesiones 1–4: Lectura y escritura de los números del 40 al 59, identificación de antecesor ("antes de") y sucesor ("después de"). Sesiones 5–7: Completado de fragmentos de tabla numérica ("el rompecabezas de la tabla hasta el 59").',
      cierre:
        'Verificación colectiva en pizarra explicando cómo cambia la decena al pasar del 49 al 50.',
      recursos: 'Tabla numérica gigante, rompecabezas de filas numéricas, cuaderno',
      evidencia: 'Fragmentos de tabla numérica y ejercicio de antecesor/sucesor hasta 59.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Completa secuencias progresivas y regresivas hasta 59 sin omitir decenas.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 5 · Números del 60 al 99 y la centena (100)',
      inicio:
        'Sesiones 1–2: Conteo oral de 10 en 10 hasta 100 con aplausos. Sesiones 3–7: Búsqueda de números mayores en el tablero del 100.',
      desarrollo:
        'Sesiones 1–4: Construcción y escritura de las familias del 60, 70, 80 y 90 con material concreto o ábaco hasta llegar al 99 y descubrir el 100 (10 decenas). Sesiones 5–7: Práctica de conteo regresivo por tramos (ej. de 85 a 75) y dictado de números hasta 99.',
      cierre:
        'Reto grupal completando la tabla del 100 con tarjetas magnéticas o adhesivas.',
      recursos: 'Tabla completa del 100, ábaco, tarjetas numéricas hasta 100',
      evidencia: 'Tabla del 100 completada y dictado numérico hasta 99.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Lee, escribe y cuenta progresiva y regresivamente hasta 100 con apoyo.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 6 · Comparación de cantidades (>, <, =) y cierre',
      inicio:
        'Sesiones 1–2: Cuento corto del "cocodrilo comelón" que siempre abre la boca hacia la cantidad más grande. Sesiones 3–7: Comparación rápida de dos tarjetas numéricas en parejas.',
      desarrollo:
        'Sesiones 1–4: Estrategia paso a paso para comparar dos números de dos cifras: primero mirar las decenas y, si son iguales, comparar las unidades. Sesiones 5–7: Prueba práctica ilustrada combinando dictado de números, representación D–U y uso de signos >, < e =.',
      cierre:
        'Revisión guiada y refuerzo individual con material concreto para quienes requieran consolidar.',
      recursos: 'Tarjetas de signos >, <, =, tapitas y palitos de decenas, ficha evaluativa',
      evidencia: 'Prueba práctica de valor posicional D–U y comparación hasta 99.',
      tipoEvidencia: 'Producto',
      criterio: 'Determina con precisión cuál número es mayor, menor o igual comparando decenas y unidades.',
      instrumento: 'Rúbrica analítica',
    },
  ],

  'mat-t1-02': [
    {
      fechaRango: 'Sem. 1 · Números ordinales del 1.º al 6.º',
      inicio:
        'Sesiones 1–2: Formación en el patio o pasillo preguntando quién va primero, segundo... hasta sexto. Sesiones 3–7: Lectura de tarjetas ordinales 1.º al 6.º.',
      desarrollo:
        'Sesiones 1–4: Carrera de carritos o animalitos de juguete registrando el orden de llegada y diferenciando el número cardinal ("cuántos hay") del ordinal ("qué lugar ocupa"). Sesiones 5–7: Asociación entre el símbolo (1.º–6.º) y su nombre oral, cuidando siempre el punto de partida (izquierda o meta).',
      cierre:
        'Ejercicio gráfico coloreando el 2.º, 4.º o 6.º elemento de una fila ilustrada.',
      recursos: 'Tarjetas ordinales 1.º–6.º, juguetes pequeños, pista de papel',
      evidencia: 'Ficha gráfica de ubicación ordinal del 1.º al 6.º.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Ubica posiciones del 1.º al 6.º respetando el punto de inicio señalado.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Números ordinales del 7.º al 12.º en contexto real',
      inicio:
        'Sesiones 1–2: Revisión del calendario anual identificando que enero es el 1.º mes y diciembre el 12.º mes. Sesiones 3–7: Repaso dinámico de fila de 12 objetos.',
      desarrollo:
        'Sesiones 1–4: Ampliación del 7.º (séptimo) al 12.º (duodécimo) ordenando las rutinas del día escolar o vagones de un tren de 12 piezas. Sesiones 5–7: Resolución de ficha evaluada coloreando o encerrando posiciones del 1.º al 12.º.',
      cierre:
        'Puesta en común destacando la importancia de respetar el orden y los turnos en la escuela.',
      recursos: 'Tarjetas ordinales 1.º–12.º, tren ilustrado de 12 vagones, ficha evaluativa',
      evidencia: 'Ficha evaluada completa de posiciones ordinales del 1.º al 12.º.',
      tipoEvidencia: 'Producto',
      criterio: 'Lee, escribe el símbolo ordinal y ubica posiciones exactas del 1.º al 12.º.',
      instrumento: 'Escala estimativa',
    },
  ],

  'mat-t1-03': [
    {
      fechaRango: 'Sem. 1 · Patrones de repetición simples (AB y AAB)',
      inicio:
        'Sesiones 1–2: Juego rítmico con el cuerpo (palmada–chasquido / palmada–rodilla) para descubrir la regla que se repite. Sesiones 3–7: Búsqueda de patrones en baldosas o uniformes.',
      desarrollo:
        'Sesiones 1–4: Manipulación concreta de bloques lógicos y tapitas de dos colores formando trenes que continúan un patrón AB o AAB. Sesiones 5–7: Ensartado de cuentas o copia en papel cuadriculado identificando qué figura sigue después de 3 ciclos.',
      cierre:
        'Verificación en parejas leyendo el patrón en voz alta ("rojo, azul, rojo, azul...").',
      recursos: 'Bloques lógicos, tapitas de colores, cuentas de ensartar, cuaderno',
      evidencia: 'Secuencias físicas y gráficas completadas con patrón AB y AAB.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Descubre la regla de repetición y continúa correctamente la secuencia.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Patrones de 3 atributos (ABC) y creación propia',
      inicio:
        'Sesiones 1–2: Observación de series de forma y tamaño (grande, mediano, pequeño) o numéricas (+1, +2). Sesiones 3–7: Reto relámpago de completar el elemento faltante en el centro de una serie.',
      desarrollo:
        'Sesiones 1–4: Trabajo con patrones de 3 atributos (ABC) y secuencias numéricas crecientes sencillas hasta 20 con fichas. Sesiones 5–7: Diseño individual de una cenefa artística en tira de cartulina inspirada en grecas o colores del aula, explicando oralmente su regla.',
      cierre:
        'Exposición breve de cenefas en los bordes del tablero.',
      recursos: 'Tiras de cartulina, figuras adhesivas o crayones, bloques lógicos',
      evidencia: 'Cenefa decorativa propia con al menos tres ciclos completos y explicación.',
      tipoEvidencia: 'Producto',
      criterio: 'Crea y explica un patrón propio manteniendo constante su regla de formación.',
      instrumento: 'Lista de cotejo',
    },
  ],

  // ================= MATEMÁTICA TRIMESTRE 2 =================
  'mat-t2-01': [
    {
      fechaRango: 'Sem. 1 · Noción de adición hasta 10 (concreto y recta)',
      inicio:
        'Sesiones 1–2: Situación real del salón ("Tengo 3 lápices y me regalan 2, ¿cuántos tengo ahora?"). Sesiones 3–7: Juego rápido de juntar dedos de ambas manos.',
      desarrollo:
        'Sesiones 1–4: Comprensión de la suma como juntar o agregar usando tapitas y conociendo los signos + e =. Sesiones 5–7: Uso de la recta numérica dando saltos hacia la derecha y registro horizontal (ej. 4 + 3 = 7) en cuadrícula.',
      cierre:
        'Verificación en pares comprobando cada suma con tapitas.',
      recursos: 'Tapitas de colores, recta numérica de mesa 0–10, tarjetas de signos + e =',
      evidencia: 'Ejercicios de suma hasta 10 resueltos con dibujo o recta numérica.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Representa acciones de juntar y calcula sumas exactas hasta 10.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Noción de sustracción hasta 10 (quitar y comparar)',
      inicio:
        'Sesiones 1–2: Historia concreta ("Había 7 galletas y se comieron 3, ¿cuántas quedan?"). Sesiones 3–7: Saltos hacia atrás en la recta numérica del piso.',
      desarrollo:
        'Sesiones 1–4: Comprensión de la resta con el signo − quitando fichas y tachando dibujos en la libreta. Sesiones 5–7: Comparación sencilla ("¿cuántos más tiene Ana que Luis?") alineando dos filas de cubos o tapitas uno a uno.',
      cierre:
        'Juego relámpago oral alternando una suma y una resta sencilla hasta 10.',
      recursos: 'Tapitas, recta numérica 0–10, fichas de tachado ilustrado',
      evidencia: 'Práctica ilustrada de sustracción hasta 10.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Usa correctamente el signo − y resuelve restas básicas sin confundirlas con suma.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Adición y sustracción hasta 19',
      inicio:
        'Sesiones 1–2: Descomposición de la "casita del 10" (p. ej. 6 + 4, 7 + 3, 8 + 2). Sesiones 3–7: Cálculo mental rápido sumando o restando 1 o 2.',
      desarrollo:
        'Sesiones 1–4: Estrategia concreta de "contar desde el número mayor" (ej. 12 + 4: pongo 12 en la cabeza y avanzo 4) y restas hasta 19 en la recta numérica. Sesiones 5–7: Juego de la tiendita con precios de 1¢ a 19¢ calculando totales sencillos.',
      cierre:
        'Puesta en común compartiendo trucos fáciles para sumar y restar sin perder la cuenta.',
      recursos: 'Recta numérica 0–20, cajas de 10 (ten frames), fichas de precios',
      evidencia: 'Hoja de práctica de sumas y restas hasta 19.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Resuelve sumas y restas hasta 19 con agilidad y apoyo de recta o material.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: 'Sem. 4 · Algoritmo vertical de dos cifras (D–U) sin reagrupar',
      inicio:
        'Sesiones 1–2: Reto con decenas de palitos: sumar 23 + 14 juntando primero los palitos sueltos (U) y luego los paquetes de 10 (D). Sesiones 3–7: Repaso de alineación en cuadrícula.',
      desarrollo:
        'Sesiones 1–4: Paso del material concreto a la tabla posicional D–U en suma vertical sin llevar, respetando la regla de oro ("siempre empezamos por las unidades"). Sesiones 5–7: Sustracción vertical de dos cifras sin pedir (ej. 48 − 23) comprobando con los palitos.',
      cierre:
        'Paso al tablero por turnos resolviendo una operación y explicando por qué se inicia en U.',
      recursos: 'Paquetes de decenas y unidades, tablero posicional D–U, cuaderno cuadriculado',
      evidencia: 'Operaciones verticales de dos cifras (U y D) alineadas en cuadrícula.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Alinea unidades bajo unidades y decenas bajo decenas y calcula sin errores.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 5 · Problemas cotidianos y evaluación sumativa',
      inicio:
        'Sesiones 1–2: Lectura guiada de un problema corto identificando la pregunta clave ("en total" vs "quedan"). Sesiones 3–7: Dramatización de problemas de compra y reparto en el aula.',
      desarrollo:
        'Sesiones 1–4: Resolución en 3 pasos amigables (1. Dibujo/datos, 2. Operación +, −, 3. Respuesta completa) con situaciones reales de meriendas, lápices y libros. Sesiones 5–7: Prueba escrita ilustrada con 6 operaciones verticales sin reagrupar y 2 problemas breves.',
      cierre:
        'Corrección formativa valorando tanto el planteamiento correcto como el resultado.',
      recursos: 'Tarjetas de problemas ilustrados, monedas o fichas, prueba escrita',
      evidencia: 'Prueba escrita ilustrada con operaciones y problemas verbales.',
      tipoEvidencia: 'Producto',
      criterio: 'Elige la operación adecuada (suma o resta) y resuelve problemas de su entorno.',
      instrumento: 'Prueba escrita ilustrada',
    },
  ],

  'mat-t2-02': [
    {
      fechaRango: 'Sem. 1 · Líneas rectas, curvas, abiertas y cerradas',
      inicio:
        'Sesiones 1–2: Caminata en el patio siguiendo líneas rectas y curvas trazadas con tiza o cuerdas. Sesiones 3–7: Observación de bordes rectos y curvos en objetos del aula.',
      desarrollo:
        'Sesiones 1–4: Experimentación táctil con lana o limpiapipas formando líneas rectas, curvas, abiertas y cerradas ("cercas donde la oveja puede salir vs donde está protegida"). Sesiones 5–7: Trazado de líneas rectas con regla corta y curvas a mano alzada en el cuaderno.',
      cierre:
        'Clasificación rápida de dibujos en el tablero según tipo de línea.',
      recursos: 'Lana o cuerdas, limpiapipas, regla corta, cuaderno',
      evidencia: 'Muestrario con lana o trazos de líneas rectas, curvas, abiertas y cerradas.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Diferencia líneas rectas de curvas y figuras abiertas de cerradas.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Figuras planas: círculo, cuadrado, triángulo y rectángulo',
      inicio:
        'Sesiones 1–2: "Veo, veo" en el salón buscando formas (el reloj circular, la puerta rectangular, la escuadra triangular). Sesiones 3–7: Bolsa misteriosa para adivinar la figura solo tocando sus lados y esquinas.',
      desarrollo:
        'Sesiones 1–4: Exploración concreta contando lados y vértices (esquinas) de bloques lógicos y comparando cuadrado vs rectángulo (todos los lados iguales vs dos largos y dos cortos). Sesiones 5–7: Armado de figuras en geoplano o tangram básico.',
      cierre:
        'Tabla colectiva anotando el nombre de cada figura y su número de lados rectos o curvos.',
      recursos: 'Bloques lógicos, geoplano o tangram, bolsa de tela opaca',
      evidencia: 'Ficha de conteo de lados y vértices de las 4 figuras básicas.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Nombra las cuatro figuras planas y distingue cuadrado de rectángulo por sus lados.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Formas en señales viales y collage geométrico',
      inicio:
        'Sesiones 1–2: Observación de señales viales cercanas a la escuela (círculo, triángulo de prevención, rectángulo informativo). Sesiones 3–7: Planificación de un robot, casa o paisaje con formas.',
      desarrollo:
        'Sesiones 1–5: Recorte seguro o pegado de figuras geométricas de papel construcción para construir un collage creativo y etiquetar cuántas figuras usaron de cada tipo. Sesiones 6–7: Conteo y registro de figuras en una lámina compleja.',
      cierre:
        'Exposición breve de collages explicando las figuras empleadas.',
      recursos: 'Papel construcción recortado, goma, tijera punta roma, láminas viales',
      evidencia: 'Collage geométrico etiquetado con conteo de figuras.',
      tipoEvidencia: 'Producto',
      criterio: 'Identifica, clasifica y cuenta correctamente las figuras planas en composiciones.',
      instrumento: 'Escala estimativa',
    },
  ],

  // ================= MATEMÁTICA TRIMESTRE 3 =================
  'mat-t3-01': [
    {
      fechaRango: 'Sem. 1 · Medición de longitud (palmo, pie y centímetro)',
      inicio:
        'Sesiones 1–2: Reto de clase: "¿Cuántos palmos mide tu pupitre y por qué a unos niños les da distinto?". Sesiones 3–7: Comparación directa largo/corto y alto/bajo.',
      desarrollo:
        'Sesiones 1–4: Medición práctica con unidades no convencionales (clips, palitos, palmo, pie) descubriendo la necesidad de una regla estándar. Sesiones 5–7: Introducción a la regla corta colocando correctamente el 0 en el borde para medir lápices, borradores y cuadernos en centímetros.',
      cierre:
        'Registro comparativo de estimación vs medida real en centímetros.',
      recursos: 'Clips, palitos, regla escolar de 15–30 cm, útiles del aula',
      evidencia: 'Tabla de mediciones en palmos, clips y centímetros.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Coloca el 0 de la regla en el inicio del objeto y lee centímetros exactos.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Calendario y lectura de la hora en punto',
      inicio:
        'Sesiones 1–2: Canción de los días de la semana y revisión de la fecha de hoy en el calendario del aula. Sesiones 3–7: Exploración de los 12 meses y cumpleaños del grupo.',
      desarrollo:
        'Sesiones 1–4: Ordenamiento de días (ayer, hoy, mañana) y meses del año en tarjetas. Sesiones 5–7: Construcción o uso del reloj didáctico diferenciando la manecilla corta (horario) y larga (minutero) para leer y marcar horas en punto (7:00, 9:00, 12:00).',
      cierre:
        'Juego "Qué hora es" relacionando horas en punto con rutinas (entrada, recreo, almuerzo).',
      recursos: 'Calendario escolar grande, relojes didácticos de cartón con manecillas móviles',
      evidencia: 'Reloj didáctico manipulado y ficha de horas en punto y días/meses.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Ordena días/meses y lee sin confundir las manecillas la hora en punto.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · La media hora y puntualidad cotidiana',
      inicio:
        'Sesiones 1–2: Repaso rápido de horas en punto en relojes de mesa. Sesiones 3–7: Observación de cómo la manecilla larga recorre medio círculo hasta el 6.',
      desarrollo:
        'Sesiones 1–4: Práctica guiada en el reloj de manecillas leyendo medias horas (7:30, 9:30, 1:30) y relacionándolas con el horario real escolar (recreo 9:15–9:45, salida 12:00/12:30). Sesiones 5–7: Ejercicios en pares donde un niño dicta una hora (en punto o y media) y el otro la coloca.',
      cierre:
        'Diálogo breve sobre la puntualidad en la escuela y el hogar.',
      recursos: 'Relojes didácticos individuales, tarjetas de rutinas diarias',
      evidencia: 'Ficha práctica de lectura y trazado de manecillas (en punto y media hora).',
      tipoEvidencia: 'Desempeño',
      criterio: 'Lee y representa con precisión horas en punto y medias horas.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: 'Sem. 4 · Moneda nacional de Panamá (Balboa y centésimos)',
      inicio:
        'Sesiones 1–2: Exploración con lupa de monedas reales o didácticas panameñas (1¢, 5¢, 10¢, 25¢, 50¢ y B/. 1.00 — "el Martinelli"). Sesiones 3–7: Diálogo sobre el ahorro.',
      desarrollo:
        'Sesiones 1–4: Reconocimiento del valor de cada moneda y equivalencias simples con conteo de 5 en 5 y 10 en 10 (dos de 5¢ = 10¢; cuatro de 25¢ = B/. 1.00). Sesiones 5–7: Mercadito escolar de 1.º grado donde los estudiantes combinan monedas para pagar artículos exactos hasta B/. 1.00.',
      cierre:
        'Evaluación práctica registrando dos maneras diferentes de pagar un mismo precio (ej. 35¢).',
      recursos: 'Monedas didácticas panameñas, envases con etiquetas de precios, alcancía modelo',
      evidencia: 'Ficha de combinaciones de monedas panameñas hasta B/. 1.00.',
      tipoEvidencia: 'Producto',
      criterio: 'Reconoce el valor de las monedas de Panamá y suma valores hasta B/. 1.00.',
      instrumento: 'Escala estimativa',
    },
  ],

  'mat-t3-02': [
    {
      fechaRango: 'Sem. 1 · Encuesta escolar y tablas con marcas de conteo',
      inicio:
        'Sesiones 1–2: Pregunta motivadora al grupo ("¿Cuál es la fruta panameña favorita de 1.º grado: mango, guineo, piña o naranja?"). Sesiones 3–7: Revisión del conteo agrupado de 5 en 5.',
      desarrollo:
        'Sesiones 1–4: Enseñanza concreta del conteo con palotes (4 rayitas verticales y la 5.ª cruzada formando un paquete de cinco). Sesiones 5–7: Realización de una encuesta breve entre compañeros y registro fiel de votos en tabla de conteo sin alterar respuestas.',
      cierre:
        'Verificación sumando los palotes para comprobar que coincida con el total de niños presentes.',
      recursos: 'Papelógrafo de encuesta, tarjetas de frutas panameñas, ficha de tabla',
      evidencia: 'Tabla de conteo completada con marcas agrupadas de 5 en 5.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Registra datos reales mediante marcas de conteo y determina los totales.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Construcción e interpretación de pictogramas',
      inicio:
        'Sesiones 1–2: Observación de un pictograma sencillo donde cada dibujo vale 1 voto. Sesiones 3–7: Repaso de términos "más votada", "menos votada" y "diferencia".',
      desarrollo:
        'Sesiones 1–4: Construcción colectiva del pictograma del aula pegando figuras alineadas desde la misma base según la tabla de la Semana 1. Sesiones 5–7: Interpretación individual de un pictograma nuevo (medios de transporte o mascotas) respondiendo 3 preguntas cortas.',
      cierre:
        'Puesta en común destacando qué nos enseña el gráfico sobre nuestro salón.',
      recursos: 'Papelógrafo cuadriculado, figuras adhesivas, ficha de interpretación',
      evidencia: 'Pictograma grupal y respuestas individuales a 3 preguntas de análisis.',
      tipoEvidencia: 'Producto',
      criterio: 'Identifica frecuencias mayor, menor y totales en un pictograma simple.',
      instrumento: 'Lista de cotejo',
    },
  ],

  // ===========================================================================
  // CIENCIAS SOCIALES — 1.º GRADO (2 sesiones reales de 45 min por semana)
  // ===========================================================================
  'soc-t1-01': [
    {
      fechaRango: 'Sem. 1 · Mi identidad personal (2 sesiones)',
      inicio:
        'Sesión 1: Cuento breve sobre por qué cada niño es único e irrepetible. Sesión 2: Juego oral recordando su nombre completo y edad.',
      desarrollo:
        'Sesión 1: Diálogo guiado sobre el nombre propio, fecha de cumpleaños y cosas favoritas. Sesión 2: Elaboración de una tarjeta ilustrada "Así soy yo" con su autorretrato y nombre escrito.',
      cierre:
        'Socialización voluntaria en círculo escuchando con respeto a los compañeros.',
      recursos: 'Hojas de ficha personal, espejito seguro, lápices de colores',
      evidencia: 'Tarjeta ilustrada de identidad personal.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Expresa su nombre completo, edad y características personales.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Mi familia y sus integrantes (2 sesiones)',
      inicio:
        'Sesión 1: Ronda oral "¿Quiénes viven en mi casa?" valorando los distintos tipos de familia. Sesión 2: Canción corta de la familia.',
      desarrollo:
        'Sesión 1: Conversación sobre el cariño y rol de padres, abuelos, hermanos o acudientes. Sesión 2: Dibujo guiado de su familia o árbol genealógico sencillo con los nombres de quienes lo cuidan.',
      cierre:
        'Exposición breve en mesa compartiendo una actividad feliz que hacen en familia.',
      recursos: 'Plantilla de árbol familiar sencillo, cartulina, crayones',
      evidencia: 'Dibujo o árbol familiar sencillo con integrantes nombrados.',
      tipoEvidencia: 'Producto',
      criterio: 'Identifica a los miembros de su núcleo familiar y el afecto que los une.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Derechos, deberes y cooperación (2 sesiones)',
      inicio:
        'Sesión 1: Láminas ilustradas sobre derechos del niño (nombre, educación, salud, juego). Sesión 2: Pregunta breve: "¿Cómo ayudo yo en casa?"',
      desarrollo:
        'Sesión 1: Asociación de cada derecho con un deber cotidiano adecuado a su edad (recoger juguetes, cuidar cuadernos, saludar). Sesión 2: Armado del mini-álbum final uniendo las fichas de las semanas 1, 2 y 3.',
      cierre:
        'Compromiso verbal de una tarea colaborativa para practicar en casa esta semana.',
      recursos: 'Láminas de derechos del niño, grapadora docente, portafolio de hojas',
      evidencia: 'Mini-álbum de identidad, familia, derechos y deberes.',
      tipoEvidencia: 'Producto',
      criterio: 'Nombra datos básicos familiares y al menos dos deberes de cooperación en el hogar.',
      instrumento: 'Lista de cotejo',
    },
  ],

  'soc-t1-02': [
    {
      fechaRango: 'Sem. 1 · Mi escuela y orientación espacial (2 sesiones)',
      inicio:
        'Sesión 1: Pregunta generadora "¿Cómo se llama nuestra escuela y quién nos recibe en la puerta?". Sesión 2: Juego rápido de izquierda-derecha y cerca-lejos dentro del aula.',
      desarrollo:
        'Sesión 1: Reconocimiento del nombre completo del centro educativo y su maestra(o). Sesión 2: Dibujo sencillo de su salón ubicando qué hay delante, detrás, a la izquierda y a la derecha de su pupitre.',
      cierre:
        'Repaso coral del nombre completo de la escuela.',
      recursos: 'Rótulo con nombre del plantel, croquis sencillo en tablero',
      evidencia: 'Croquis básico del salón con nociones cerca/lejos, izquierda/derecha.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Dice el nombre de su escuela y ubica elementos cercanos en el aula.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Dependencias y personal del plantel (2 sesiones)',
      inicio:
        'Sesión 1: Normas para caminar en fila ordenada y silencio por los pasillos. Sesión 2: Adivinanzas cortas sobre los trabajadores de la escuela.',
      desarrollo:
        'Sesión 1: Recorrido guiado por dirección, biblioteca, comedor, enfermería/sanitarios y áreas de juego, saludando al personal. Sesión 2: Ficha ilustrada asociando cada dependencia escolar con la persona que labora allí.',
      cierre:
        'Conversación sobre cómo mostrar gratitud a quienes limpian, cuidan y dirigen la escuela.',
      recursos: 'Láminas de servidores escolares, ficha de asociación',
      evidencia: 'Ficha de asociación dependencia–servidor escolar.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Reconoce al menos 4 espacios del centro educativo y la función de su personal.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 3 · Seguridad, aseo y acuerdos del aula (2 sesiones)',
      inicio:
        'Sesión 1: Identificación de rutas seguras de salida y zonas donde no se debe correr. Sesión 2: Revisión de acuerdos de convivencia necesarios para el aula.',
      desarrollo:
        'Sesión 1: Práctica ordenada de desplazamiento hacia el punto de encuentro seguro en caso de emergencia. Sesión 2: Elaboración del cartel de 4 acuerdos del salón decorado y firmado con la huella dactilar de cada estudiante.',
      cierre:
        'Lectura colectiva de los acuerdos colocando el cartel en un lugar visible.',
      recursos: 'Papel manila, pintura lavable para huellas, señales de seguridad escolar',
      evidencia: 'Cartel de acuerdos de convivencia y práctica de ruta segura.',
      tipoEvidencia: 'Producto',
      criterio: 'Expresa normas claras de aseo y seguridad escolar y las practica en el recorrido.',
      instrumento: 'Lista de cotejo',
    },
  ],

  'soc-t2-01': [
    {
      fechaRango: 'Sem. 1 · Mi comunidad / corregimiento (2 sesiones)',
      inicio:
        'Sesión 1: Diálogo sobre cómo se llama el barrio o corregimiento donde viven. Sesión 2: Observación de láminas con lugares clave (centro de salud, parque, tienda, iglesia).',
      desarrollo:
        'Sesión 1: Conversación sobre los servicios básicos que usamos todos (agua potable, luz eléctrica, recolección de basura). Sesión 2: Dibujo del recorrido cotidiano desde su casa hasta la escuela señalando un lugar de referencia.',
      cierre:
        'Intercambio breve en parejas comparando lugares cercanos de su comunidad.',
      recursos: 'Láminas de la comunidad, hojas blancas, crayones',
      evidencia: 'Dibujo comentado de lugares de su comunidad.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Nombra su comunidad e identifica al menos tres instituciones o servicios locales.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Oficios y profesiones comunitarias (2 sesiones)',
      inicio:
        'Sesión 1: Adivinanzas divertidas de oficios (bombero, enfermera, agricultor, policía, pescador). Sesión 2: Preparación rápida de gestos de cada oficio.',
      desarrollo:
        'Sesión 1: Diálogo valorando todos los trabajos honestos que sostienen a la comunidad. Sesión 2: Juego de mímica y dramatización sencilla en equipos mostrando cómo ayuda cada trabajador a los vecinos.',
      cierre:
        'Reflexión grupal: "¿Qué pasaría si faltara el trabajo del agricultor o de quien recoge la basura?"',
      recursos: 'Tarjetas de oficios y profesiones de Panamá',
      evidencia: 'Participación en dramatización de oficios comunitarios.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Explica el servicio útil de al menos tres oficios de su comunidad.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: 'Sem. 3 · Medios de transporte, comunicación y seguridad vial (2 sesiones)',
      inicio:
        'Sesión 1: "¿En qué llegamos hoy a la escuela?" Lluvia de ideas. Sesión 2: Presentación del semáforo didáctico (rojo, amarillo, verde).',
      desarrollo:
        'Sesión 1: Clasificación de recortes en mural triple: transportes terrestres (bus, metro, bici), acuáticos (bote, barco) y aéreos (avión) junto a medios de comunicación (teléfono, radio). Sesión 2: Práctica simulada de cruzar la calle de la mano de un adulto mirando a ambos lados.',
      cierre:
        'Repaso de los 3 colores del semáforo peatonal y vehicular.',
      recursos: 'Revistas para recortar, mural de 3 vías, semáforo de cartón',
      evidencia: 'Mural clasificado de transportes y práctica de norma peatonal.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Clasifica correctamente transportes terrestres, acuáticos y aéreos y reconoce el semáforo.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 4 · Exposición "Quiero servir a mi comunidad" (2 sesiones)',
      inicio:
        'Sesión 1: Elección personal de un oficio o profesión que admiren. Sesión 2: Organización de turnos breves para presentar.',
      desarrollo:
        'Sesión 1: Dibujo detallado de sí mismos ejerciendo esa labor y sus herramientas. Sesión 2: Mini exposición oral (2–3 oraciones por niño) explicando cómo ayudarán a su corregimiento.',
      cierre:
        'Mural de talentos y aplauso valorativo para todo el salón.',
      recursos: 'Cartulinas de dibujo, crayones',
      evidencia: 'Dibujo y exposición breve sobre un servicio comunitario.',
      tipoEvidencia: 'Producto',
      criterio: 'Comunica con claridad la labor del oficio elegido con actitud respetuosa.',
      instrumento: 'Escala estimativa',
    },
  ],

  'soc-t3-01': [
    {
      fechaRango: 'Sem. 1 · La Bandera Nacional de Panamá (2 sesiones)',
      inicio:
        'Sesión 1: Observación respetuosa de la Bandera Nacional en el aula. Sesión 2: Repaso de los tres colores y dos estrellas.',
      desarrollo:
        'Sesión 1: Explicación sencilla para 1.º grado del significado de blanco (paz), azul (pureza/mares) y rojo (fuerza/valor) y las estrellas. Sesión 2: Confección guiada de la Bandera Nacional con papel construcción ubicando sin error cada cuadrante y estrella.',
      cierre:
        'Exhibición ordenada de banderas en el salón cuidando que ninguna toque el suelo.',
      recursos: 'Bandera Nacional real, papel construcción blanco, azul y rojo, goma',
      evidencia: 'Bandera Nacional confeccionada respetando cuadrantes y estrellas.',
      tipoEvidencia: 'Producto',
      criterio: 'Ubica correctamente los cuatro cuadrantes y explica el significado básico de sus colores.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Himno Nacional y Escudo Nacional (2 sesiones)',
      inicio:
        'Sesión 1: Práctica de postura cívica firme y respetuosa antes de escuchar el Himno. Sesión 2: Observación de una lámina grande del Escudo Nacional.',
      desarrollo:
        'Sesión 1: Audición y canto guiado del coro y primeras estrofas del Himno Nacional aclarando palabras clave de paz y trabajo. Sesión 2: Reconocimiento visual de elementos básicos del Escudo (águila arpía, istmo, cornucopia, herramientas de trabajo).',
      cierre:
        'Práctica breve de respeto al finalizar el acto cívico escolar.',
      recursos: 'Audio oficial del Himno Nacional, lámina grande del Escudo Nacional',
      evidencia: 'Postura cívica y ficha de identificación de elementos del Escudo.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Mantiene postura de respeto durante el Himno e identifica símbolos principales del Escudo.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 3 · Símbolos representativos de la Nación (2 sesiones)',
      inicio:
        'Sesión 1: Adivinanza visual con la Flor del Espíritu Santo y el Águila Arpía. Sesión 2: Conversación sobre la Pollera y el sombrero pintao.',
      desarrollo:
        'Sesión 1: Observación de imágenes reales de nuestra fauna y flora nacional representativa (Flor del Espíritu Santo, Águila Arpía, rana dorada). Sesión 2: Coloreado y rotulado de tarjetas ilustradas con los elementos típicos panameños.',
      cierre:
        'Juego de memoria emparejando el símbolo representativo con su nombre.',
      recursos: 'Láminas a color de fauna, flora y vestuario típico panameño',
      evidencia: 'Tarjetas ilustradas de elementos representativos de Panamá.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Nombra al menos tres símbolos o elementos representativos de la identidad panameña.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 4 · Fechas patrias de noviembre y acto cívico (2 sesiones)',
      inicio:
        'Sesión 1: Calendario gigante del mes de noviembre destacando los días festivos en rojo. Sesión 2: Repaso de las fechas de noviembre en línea de tiempo visual.',
      desarrollo:
        'Sesión 1: Relato breve y adaptado a 6–7 años sobre el 3, 4, 5, 10 y 28 de noviembre (Separación, Símbolos Patrios, Colón, Primer Grito e Independencia). Sesión 2: Muestra cívica del salón combinando línea de tiempo ilustrada y canto respetuoso del Himno.',
      cierre:
        'Celebración de orgullo panameño compartiendo qué símbolo o fecha recuerdan más.',
      recursos: 'Línea de tiempo ilustrada de noviembre, banderitas confeccionadas',
      evidencia: 'Línea de tiempo ilustrada de noviembre y participación cívica.',
      tipoEvidencia: 'Producto',
      criterio: 'Asocia los días patrios de noviembre con sus hechos históricos de forma sencilla.',
      instrumento: 'Escala estimativa',
    },
  ],

  // ===========================================================================
  // CIENCIAS NATURALES — 1.º GRADO (2 sesiones reales de 45 min por semana)
  // ===========================================================================
  'nat-t1-01': [
    {
      fechaRango: 'Sem. 1 · Partes externas del cuerpo humano (2 sesiones)',
      inicio:
        'Sesión 1: Canción activa "Cabeza, hombros, rodillas y pies" explorando conocimientos previos. Sesión 2: Juego rápido "Simón dice..." tocando extremidades.',
      desarrollo:
        'Sesión 1: Identificación de las tres grandes partes (cabeza, tronco y extremidades superiores e inferiores) en lámina y en su propio cuerpo. Sesión 2: Silueta corporal en hoja donde señalan y nombran o colorean cada parte, más postura saludable al sentarse.',
      cierre:
        'Verificación en parejas señalando cabeza, tronco, brazos y piernas.',
      recursos: 'Lámina del cuerpo humano, fichas de silueta corporal, colores',
      evidencia: 'Silueta corporal rotulada con las partes principales.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Señala correctamente cabeza, tronco y extremidades en sí mismo y en láminas.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Los cinco sentidos en acción (2 sesiones)',
      inicio:
        'Sesión 1: Pregunta motivadora: "¿Cómo sabemos si un mango está dulce o si suena una campana?". Sesión 2: Preparación de la "caja misteriosa".',
      desarrollo:
        'Sesión 1: Exploración de vista, oído y olfato en 3 estaciones breves (observar colores, escuchar campana/maraca, oler limón o canela). Sesión 2: Exploración de tacto (algodón suave, lija áspera) y gusto seguro, registrando la unión entre cada sentido y su órgano.',
      cierre:
        'Diálogo sobre cómo cuidar nuestros ojos y oídos (no introducir objetos, volumen moderado).',
      recursos: 'Caja misteriosa (algodón, lija, campana, limón, fruta fresca), ficha de sentidos',
      evidencia: 'Ficha de asociación entre los 5 sentidos y su órgano correspondiente.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Relaciona sin error los cinco sentidos con sus órganos y funciones.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Higiene personal y lonchera saludable (2 sesiones)',
      inicio:
        'Sesión 1: Demostración visual de jabón y agua ("cómo vencemos los gérmenes invisibles"). Sesión 2: Observación de alimentos en láminas del plato saludable.',
      desarrollo:
        'Sesión 1: Práctica guiada del lavado correcto de manos (20 segundos entre dedos) y hábitos de cepillado dental y baño diario. Sesión 2: Clasificación gráfica de alimentos nutritivos (frutas, vegetales, agua) vs golosinas para armar su lonchera saludable ideal.',
      cierre:
        'Compromiso gráfico de lavarse las manos siempre antes de merendar y después del baño.',
      recursos: 'Jabón, agua, toalla, lámina de plato saludable, recortes de alimentos',
      evidencia: 'Ficha de lonchera saludable y demostración de lavado de manos.',
      tipoEvidencia: 'Producto',
      criterio: 'Distingue hábitos diarios de higiene y selecciona alimentos nutritivos.',
      instrumento: 'Escala estimativa',
    },
  ],

  'nat-t1-02': [
    {
      fechaRango: 'Sem. 1 · Exploración en el patio: vivo vs inerte (2 sesiones)',
      inicio:
        'Sesión 1: Comparación en mesa entre una plantita en maceta y una piedra del patio. Sesión 2: Normas para observar insectos y plantas sin dañarlos.',
      desarrollo:
        'Sesión 1: Recorrido guiado por el jardín escolar con lupas observando hormigas, hojas, tierra, bancos y piedras. Sesión 2: Registro dibujado en dos columnas de 3 cosas vivas y 3 inertes encontradas en la escuela.',
      cierre:
        'Puesta en común explicando en qué se diferencia un perro de un peluche.',
      recursos: 'Lupas escolares, planta en maceta, piedra, hoja de registro',
      evidencia: 'Registro ilustrado de observación en el patio escolar.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Distingue elementos vivos e inertes observados directamente en el entorno.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Ciclo vital y necesidades básicas (2 sesiones)',
      inicio:
        'Sesión 1: Secuencia de imágenes de un pollito (huevo, polluelo, gallina) o de un bebé creciendo. Sesión 2: "¿Qué necesitamos para seguir vivos hoy?"',
      desarrollo:
        'Sesión 1: Explicación sencilla del ciclo vital (nacen, crecen, se reproducen y mueren) comparándolo con el ser humano y plantas. Sesión 2: Identificación gráfica de las 4 necesidades esenciales (agua, aire, luz solar y alimento).',
      cierre:
        'Juego oral rápido respondiendo "Sí respira / No respira" ante tarjetas.',
      recursos: 'Tarjetas del ciclo de vida, láminas de agua/aire/sol/alimento',
      evidencia: 'Secuencia ordenada del ciclo vital y sus necesidades básicas.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Menciona las etapas del ciclo de vida y al menos tres necesidades vitales.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Clasificación final y cuidado de la vida (2 sesiones)',
      inicio:
        'Sesión 1: Repaso lúdico con tarjetas mezcladas de flora, fauna y objetos escolares. Sesión 2: Preparación del cuadro evaluativo.',
      desarrollo:
        'Sesión 1: Clasificación colectiva en el tablero argumentando por qué cada elemento es vivo o inerte. Sesión 2: Cuadro ilustrado individual con 6 elementos recortados o dibujados (3 vivos, 3 inertes) y compromiso de cuidar las plantas del salón.',
      cierre:
        'Socialización de los compromisos de protección ambiental.',
      recursos: 'Tarjetas recortables de clasificación, cuaderno, goma',
      evidencia: 'Cuadro comparativo ilustrado (seres vivos / materia inerte).',
      tipoEvidencia: 'Producto',
      criterio: 'Clasifica correctamente al menos 5 de 6 ejemplos entre vivos e inertes.',
      instrumento: 'Escala estimativa',
    },
  ],

  'nat-t2-01': [
    {
      fechaRango: 'Sem. 1 · Partes de la planta y siembra del germinador (2 sesiones)',
      inicio:
        'Sesión 1: Observación de una planta completa real traída al aula (con raíz visible). Sesión 2: Exploración de semillas de poroto/frijol y predicción de qué saldrá primero.',
      desarrollo:
        'Sesión 1: Identificación de las 5 partes de la planta (raíz, tallo, hojas, flor, fruto) y su función básica (la raíz bebe agua, las hojas toman luz). Sesión 2: Siembra experimental de poroto en vasito transparente con algodón húmedo y dibujo del Día 1 en su bitácora.',
      cierre:
        'Ubicación de los vasos en una zona iluminada y acuerdo de humedecer sin inundar.',
      recursos: 'Planta real completa, semillas de poroto, vasos transparentes, algodón',
      evidencia: 'Germinador sembrado y registro del Día 1 en bitácora.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Prepara el germinador adecuadamente y señala las partes de la planta.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Seguimiento germinador (Día 7) y fauna doméstica/silvestre (2 sesiones)',
      inicio:
        'Sesión 1: Observación con lupa de los germinadores a una semana de sembrados ("¡Ya brotó la raíz!"). Sesión 2: Sonidos de animales conocidos.',
      desarrollo:
        'Sesión 1: Registro dibujado de la semana 2 en la bitácora anotando palabras cortas (raíz, tallo). Sesión 2: Clasificación de animales de Panamá en domésticos/de granja (perro, gallina, vaca) y silvestres (mono, tucán, jaguar, perezoso).',
      cierre:
        'Diálogo sobre el trato compasivo hacia las mascotas y el respeto a los animales silvestres en su bosque.',
      recursos: 'Lupas, bitácora de germinación, láminas de fauna panameña',
      evidencia: 'Registro semana 2 de germinación y clasificación domésticos/silvestres.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Registra cambios observables del brote y diferencia fauna doméstica de silvestre.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Seguimiento germinador (Día 14), cubierta corporal y hábitat (2 sesiones)',
      inicio:
        'Sesión 1: Observación de las primeras hojitas verdes en el germinador. Sesión 2: "¿Qué cubre el cuerpo del perro, el ave y el pez?"',
      desarrollo:
        'Sesión 1: Registro semana 3 midiendo con palitos o dedos cuánto creció el tallo hacia la luz. Sesión 2: Asociación de animales según cubierta corporal (pelos, plumas, escamas) y hábitat (terrestre vs acuático).',
      cierre:
        'Juego de tarjetas emparejando animal con su hábitat y utilidad o cuidado.',
      recursos: 'Bitácora, tarjetas de cubierta corporal y hábitat terrestre/acuático',
      evidencia: 'Tabla ilustrada de animales por cubierta corporal y hábitat.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Clasifica animales según medio donde viven y tipo de cubierta corporal.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 4 · Cierre del experimento y esquema final (2 sesiones)',
      inicio:
        'Sesión 1: Comparación entre el dibujo del Día 1 y la planta crecida hoy. Sesión 2: Organización de la lámina o maqueta de cierre.',
      desarrollo:
        'Sesión 1: Conclusiones sencillas en equipo: la semilla necesitó agua, aire y luz para convertirse en planta con raíz, tallo y hojas. Sesión 2: Elaboración y socialización de lámina rotulada de la planta y fauna local (o trasplante de la plantita a tierra).',
      cierre:
        'Celebración por el cuidado responsable durante las 4 semanas.',
      recursos: 'Láminas de cartulina, etiquetas de partes de la planta, maceta con tierra',
      evidencia: 'Bitácora completa de 4 semanas y esquema rotulado de la planta.',
      tipoEvidencia: 'Producto',
      criterio: 'Identifica las cinco partes de la planta y documenta el proceso real de germinación.',
      instrumento: 'Rúbrica analítica',
    },
  ],

  'nat-t3-01': [
    {
      fechaRango: 'Sem. 1 · Propiedades sensoriales de la materia (2 sesiones)',
      inicio:
        'Sesión 1: Exploración de 4 objetos cotidianos en mesa (esponja, piedra, regla metálica, papel seda). Sesión 2: Adivinanza táctil con ojos cerrados.',
      desarrollo:
        'Sesión 1: Comparación guiada de texturas y dureza (duro/blando, liso/áspero, flexible/rígido). Sesión 2: Clasificación ilustrada de objetos del aula según sus características físicas.',
      cierre:
        'Puesta en común usando el vocabulario nuevo (liso, áspero, blando, duro).',
      recursos: 'Caja de materiales (esponja, piedra, madera, lija, algodón)',
      evidencia: 'Ficha de clasificación de propiedades de materiales.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Describe objetos cotidianos usando al menos dos propiedades observables.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Experimento: estados sólido, líquido y gaseoso del agua (2 sesiones)',
      inicio:
        'Sesión 1: Presentación de un cubo de hielo en vaso transparente y formulación de predicciones ("¿Qué pasará al final de la clase?"). Sesión 2: Repaso de lluvia, nubes y vapor.',
      desarrollo:
        'Sesión 1: Observación del derretimiento paulatino del hielo (sólido a líquido) durante los 25 minutos y dibujo del antes y después. Sesión 2: Identificación de ejemplos cotidianos de los 3 estados del agua (hielo/granizo, agua de río/lluvia, vapor de olla/nubes).',
      cierre:
        'Socialización de conclusiones comparando sus predicciones con lo ocurrido al hielo.',
      recursos: 'Cubos de hielo, vasos transparentes, láminas del agua en la naturaleza',
      evidencia: 'Registro experimental ilustrado de los tres estados del agua.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Nombra los estados sólido, líquido y gaseoso con ejemplos cotidianos.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Uso racional y ahorro del agua potable (2 sesiones)',
      inicio:
        'Sesión 1: Diálogo sobre cuántas veces usamos agua desde que despertamos. Sesión 2: Láminas de "buen uso vs desperdicio".',
      desarrollo:
        'Sesión 1: Inspección breve de los grifos del plantel verificando que queden bien cerrados. Sesión 2: Elaboración de un recordatorio ilustrado ("Cierra la llave mientras te enjabonas") para colocar cerca del lavamanos o llevar a casa.',
      cierre:
        'Compromiso grupal de guardianes del agua en 1.º grado.',
      recursos: 'Cartulina de colores, láminas de ahorro de agua, cinta adhesiva',
      evidencia: 'Recordatorio gráfico de ahorro del agua y ficha evaluada.',
      tipoEvidencia: 'Producto',
      criterio: 'Distingue los estados del agua y propone dos acciones concretas para cuidarla.',
      instrumento: 'Lista de cotejo',
    },
  ],

  'nat-t3-02': [
    {
      fechaRango: 'Sem. 1 · El Sol, la Luna, la Tierra, el día y la noche (2 sesiones)',
      inicio:
        'Sesión 1: "¿Qué vemos en el cielo de día y qué aparece de noche?". Sesión 2: Preparación del cuarto semioscuro con linterna y pelota.',
      desarrollo:
        'Sesión 1: Demostración concreta con linterna (Sol) iluminando una cara de la pelota (Tierra) mientras la otra queda en sombra (noche), rotando suavemente. Sesión 2: Reconocimiento del Sol como fuente de luz y calor y dibujo comparativo de actividades de día y de noche.',
      cierre:
        'Diálogo sobre la importancia de dormir de noche para crecer sanos.',
      recursos: 'Linterna potente, pelota o globo terráqueo, ficha día/noche',
      evidencia: 'Esquema ilustrado de Tierra–Sol–Luna y actividades día/noche.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Explica de forma sencilla cómo la luz solar produce el día y la sombra la noche.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Estaciones climáticas de Panamá: seca y lluviosa (2 sesiones)',
      inicio:
        'Sesión 1: Instalación de una "ruleta o calendario del clima" en el rincón de ciencias. Sesión 2: Conversación sobre los meses soleados de verano y los meses de lluvia en Panamá.',
      desarrollo:
        'Sesión 1: Diferenciación de las dos estaciones climáticas panameñas (estación seca/verano y estación lluviosa/invierno) con fotografías locales. Sesión 2: Clasificación de vestimenta y objetos adecuados para cada estación (paraguas, botas vs gorra, bloqueador, ropa fresca).',
      cierre:
        'Registro del estado del tiempo del día en la ruleta climática del aula.',
      recursos: 'Ruleta del clima, imágenes de Panamá en estación seca y lluviosa, tarjetas de ropa',
      evidencia: 'Cuadro de clasificación de vestimenta para estación seca y lluviosa.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Distingue las estaciones seca y lluviosa de Panamá y asocia vestimenta adecuada.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: 'Sem. 3 · Prevención climática y cierre del calendario (2 sesiones)',
      inicio:
        'Sesión 1: Revisión de los registros del clima acumulados en la ruleta. Sesión 2: Normas de prevención bajo sol fuerte o aguaceros con relámpagos.',
      desarrollo:
        'Sesión 1: Diálogo sobre hidratación en estación seca y no acercarse a quebradas ni árboles altos durante tormentas. Sesión 2: Cuadro comparativo evaluativo ilustrado integrando día/noche y las dos estaciones climáticas de Panamá.',
      cierre:
        'Socialización del cuadro y repaso alegre de hábitos de autocuidado.',
      recursos: 'Registro semanal del clima, ficha comparativa final',
      evidencia: 'Cuadro comparativo final de día/noche y estaciones de Panamá.',
      tipoEvidencia: 'Producto',
      criterio: 'Reconoce la función del Sol y diferencia con claridad las estaciones climáticas nacionales.',
      instrumento: 'Escala estimativa',
    },
  ],

  // ===========================================================================
  // RELIGIÓN, MORAL Y VALORES — 1.º GRADO (2 sesiones de 45 min/sem)
  // ===========================================================================
  'rel-t1-01': [
    {
      fechaRango: 'Sem. 1 · La creación como regalo y gratitud (2 sesiones)',
      inicio:
        'Sesión 1: Observación de fotografías de ríos, bosques, flores y animales de Panamá. Sesión 2: Ronda breve "¿Por qué damos gracias hoy?"',
      desarrollo:
        'Sesión 1: Relato reflexivo breve sobre la naturaleza y la vida como dones que recibimos. Sesión 2: Elaboración de un dibujo colorido para el mural colectivo "Gracias por la creación".',
      cierre:
        'Oración o reflexión sencilla de agradecimiento por la vida y la familia.',
      recursos: 'Láminas de paisajes de Panamá, papel mural, crayones',
      evidencia: 'Dibujo en el mural colectivo de gratitud.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Expresa motivos de agradecimiento por la vida, su familia y la naturaleza.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Cuidado cotidiano del entorno (2 sesiones)',
      inicio:
        'Sesión 1: Comparación de dos láminas: un jardín cuidado vs un patio con basura. Sesión 2: Organización de una micro-jornada de orden.',
      desarrollo:
        'Sesión 1: Diálogo participativo sobre acciones concretas de respeto a plantas, animales y agua. Sesión 2: Campaña práctica breve de orden y limpieza del salón y jardín cercano, seguida de compromiso ilustrado.',
      cierre:
        'Celebración del salón ordenado y lectura del compromiso semanal.',
      recursos: 'Cuento breve de valores, bolsas o recipientes de clasificación de desechos',
      evidencia: 'Participación en orden del aula y compromiso gráfico de cuidado.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Menciona y practica al menos dos acciones concretas para cuidar el entorno escolar.',
      instrumento: 'Guía de observación',
    },
  ],

  'rel-t1-02': [
    {
      fechaRango: 'Sem. 1 · Soy único y valioso (2 sesiones)',
      inicio:
        'Sesión 1: Lectura de un cuento corto sobre un niño que descubre su talento especial. Sesión 2: Dinámica respetuosa del "espejo mágico".',
      desarrollo:
        'Sesión 1: Conversación guiada sobre las cualidades personales y el reconocimiento sano de emociones (alegría, tristeza, enojo sin lastimar). Sesión 2: Cada estudiante se mira brevemente en el espejo y nombra una cualidad positiva propia y una de un compañero.',
      cierre:
        'Círculo afectivo destacando que todos merecemos respeto.',
      recursos: 'Cuento de autoestima, espejo seguro de mano',
      evidencia: 'Participación respetuosa en la dinámica del espejo mágico.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Reconoce cualidades positivas en sí mismo y en un compañero.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Dignidad humana, inclusión y autorretrato (2 sesiones)',
      inicio:
        'Sesión 1: Diálogo sobre por qué los apodos o burlas hieren la dignidad. Sesión 2: Preparación del autorretrato personal.',
      desarrollo:
        'Sesión 1: Práctica de palabras amables para incluir a compañeros nuevos o tímidos en los juegos. Sesión 2: Creación del autorretrato "Soy único y valioso" rodeado de tres cualidades o talentos dibujados.',
      cierre:
        'Montaje del mural "Todos somos valiosos en 1.º grado".',
      recursos: 'Plantillas de autorretrato, colores, cartulina mural',
      evidencia: 'Autorretrato ilustrado con tres cualidades.',
      tipoEvidencia: 'Producto',
      criterio: 'Se valora positivamente y trata con amabilidad y respeto a todos sus pares.',
      instrumento: 'Lista de cotejo',
    },
  ],

  'rel-t2-01': [
    {
      fechaRango: 'Sem. 1 · Respeto y obediencia afectiva en familia (2 sesiones)',
      inicio:
        'Sesión 1: "¿Cómo mostramos respeto a mamá, papá o abuelos?" Ronda breve. Sesión 2: Relato corto sobre escuchar consejos en casa.',
      desarrollo:
        'Sesión 1: Identificación de gestos de obediencia afectiva y respeto hacia mayores y maestros. Sesión 2: Dibujo de una escena cotidiana practicando respeto y buenos modales en el hogar.',
      cierre:
        'Compartir en parejas un gesto amable para aplicar esa tarde en casa.',
      recursos: 'Cuento familiar, hojas de dibujo',
      evidencia: 'Dibujo comentado de respeto familiar.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Identifica acciones de respeto y escucha hacia su familia y docentes.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Honestidad y solidaridad con títeres (2 sesiones)',
      inicio:
        'Sesión 1: Pregunta motivadora: "¿Qué hacemos si encontramos un lápiz que no es nuestro?". Sesión 2: Presentación de dos títeres del salón.',
      desarrollo:
        'Sesión 1: Pequeña escena con títeres sobre decir la verdad aunque cueste y compartir materiales con quien los olvidó. Sesión 2: Dramatización en subgrupos practicando cómo pedir disculpas y resolver un desacuerdo sin pelear.',
      cierre:
        'Reflexión grupal: "¿Cómo se siente el corazón cuando somos honestos?"',
      recursos: 'Títeres de mano, tarjetas de situaciones cotidianas',
      evidencia: 'Dramatización breve resolviendo un dilema con honestidad y solidaridad.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Propone soluciones honestas y pacíficas ante situaciones cotidianas.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: 'Sem. 3 · Perdón, amistad y Árbol de los Valores (2 sesiones)',
      inicio:
        'Sesión 1: Conversación sobre cómo cuidar las amistades en 1.º grado. Sesión 2: Presentación del tronco del "Árbol de los valores" en el mural.',
      desarrollo:
        'Sesión 1: Análisis de palabras mágicas del perdón y la reconciliación ("perdón, fue sin querer", "te perdono"). Sesión 2: Cada niño dibuja y decora una hoja de árbol con el valor que desea practicar más y la pega en el mural.',
      cierre:
        'Lectura colectiva del árbol terminado y abrazo simbólico de amistad.',
      recursos: 'Papel kraft para tronco, hojas verdes de papel, marcadores',
      evidencia: 'Hoja ilustrada integrada en el Árbol de los Valores.',
      tipoEvidencia: 'Producto',
      criterio: 'Explica con sus palabras el valor elegido y muestra trato amable en aula.',
      instrumento: 'Escala estimativa',
    },
  ],

  'rel-t3-01': [
    {
      fechaRango: 'Sem. 1 · Ayuda mutua y cooperación escolar (2 sesiones)',
      inicio:
        'Sesión 1: Cuento corto sobre hormiguitas o aves que logran una meta trabajando juntas. Sesión 2: Lluvia de ideas de cómo ayudarnos en el salón.',
      desarrollo:
        'Sesión 1: Diálogo sobre la alegría de servir sin esperar premio. Sesión 2: Actividad cooperativa en equipos para organizar la biblioteca o embellecer un rincón del aula entre todos.',
      cierre:
        'Comentario grupal valorando cuánto más fácil es trabajar unidos.',
      recursos: 'Cuento sobre cooperación, materiales del rincón de lectura',
      evidencia: 'Participación colaborativa en tarea de mejora del aula.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Colabora espontáneamente y respeta el aporte de sus compañeros.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Inclusión y cultura de paz (2 sesiones)',
      inicio:
        'Sesión 1: Dinámica corta "¿Cómo nos sentimos cuando nos invitan a jugar?". Sesión 2: Lectura de una fábula breve sobre la paz.',
      desarrollo:
        'Sesión 1: Reflexión sobre incluir a todos sin importar diferencias físicas o de ritmo de aprendizaje. Sesión 2: Acuerdos prácticos de convivencia pacífica durante los recreos de fin de año.',
      cierre:
        'Ronda de palabras de paz y buen trato.',
      recursos: 'Cuento sobre la paz y la inclusión, láminas ilustradas',
      evidencia: 'Expresión oral de acciones concretas de inclusión y paz.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Identifica comportamientos inclusivos y pacíficos en el juego escolar.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Tarjetas solidarias de cierre de año (2 sesiones)',
      inicio:
        'Sesión 1: Planificación de un mensaje de gratitud y paz para un compañero o familiar. Sesión 2: Preparación de materiales.',
      desarrollo:
        'Sesión 1: Confección creativa de una tarjeta decorada con un dibujo y mensaje breve de amistad ("Gracias por ser mi amigo"). Sesión 2: Entrega afectuosa en círculo de despedida destacando un gesto positivo recibido en el año.',
      cierre:
        'Círculo de gratitud por todo lo compartido en 1.º grado.',
      recursos: 'Cartulinas dobladas, crayones, calcomanías o papel de colores',
      evidencia: 'Tarjeta solidaria elaborada y entregada con respeto.',
      tipoEvidencia: 'Producto',
      criterio: 'Elabora su mensaje con esmero e incluye con calidez a sus compañeros.',
      instrumento: 'Lista de cotejo',
    },
  ],

  // ===========================================================================
  // EXPRESIONES ARTÍSTICAS — 1.º GRADO (3 sesiones reales de 45 min/sem, ritmo 8'/29'/8')
  // ===========================================================================
  'art-t1-01': [
    {
      fechaRango: 'Sem. 1 · El punto y la línea en trazos libres (3 sesiones)',
      inicio:
        'Motivación visual (8\'): Descubrimiento de puntos y líneas en hojas de árboles, telas y dibujos infantiles antes de repartir materiales.',
      desarrollo:
        'Taller práctico (29\'): Sesión 1: Dibujo libre diagnóstico para observar soltura y uso del espacio gráfico. Sesión 2: Composición creativa usando únicamente puntos de colores (hisopos o marcadores gruesos). Sesión 3: Exploración de líneas rectas, onduladas y en zigzag.',
      cierre:
        'Orden y muestra (8\'): Limpieza de puestos y breve recorrido visual admirando la variedad de trazos.',
      recursos: 'Hojas blancas, marcadores gruesos, hisopos, témpera, crayones',
      evidencia: 'Lámina creativa con técnicas de punto y línea.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Explora libremente el espacio gráfico diferenciando puntos y tipos de líneas.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Colores primarios y dactilopintura (3 sesiones)',
      inicio:
        'Motivación visual (8\'): Cuento corto de las tres gotitas de color (amarillo, azul y rojo) que juegan juntas.',
      desarrollo:
        'Taller práctico (29\'): Sesión 1: Identificación y estampado libre con colores primarios. Sesión 2: Taller guiado de dactilopintura o pincel grueso descubriendo mezclas sencillas (naranja, verde, morado) en platitos. Sesión 3: Pintura de un paisaje sencillo aplicando los colores descubiertos.',
      cierre:
        'Orden y muestra (8\'): Lavado ordenado de manos/pinceles y secado en el tendedero del aula.',
      recursos: 'Témperas lavables amarillo, azul y rojo, platitos, pinceles gruesos, delantal',
      evidencia: 'Producción pictórica con colores primarios y mezclas iniciales.',
      tipoEvidencia: 'Producto',
      criterio: 'Identifica amarillo, azul y rojo y experimenta mezclas manteniendo orden.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Rasgado, bolitas de papel y modelado (3 sesiones)',
      inicio:
        'Motivación visual (8\'): Demostración lenta de cómo rasgar tiras usando la "pinza de cangrejo" (dedos pulgar e índice).',
      desarrollo:
        'Taller práctico (29\'): Sesión 1: Rasgado controlado de tiras y trocitos de papel de colores sin usar tijera. Sesión 2: Relleno limpio de una silueta panameña (fruta o flor) pegando papel rasgado y bolitas de papel crespón dentro del contorno. Sesión 3: Modelado libre de animalitos con plastilina.',
      cierre:
        'Orden y muestra (8\'): Cuidado de gomas/tapas y exhibición final en el tendedero artístico.',
      recursos: 'Papel lustre y crespón de colores, goma blanca, plastilina, siluetas impresas',
      evidencia: 'Collage plástico con técnica de rasgado y pegado limpio.',
      tipoEvidencia: 'Producto',
      criterio: 'Aplica rasgado y pegado respetando contornos y cuida los materiales del aula.',
      instrumento: 'Lista de cotejo',
    },
  ],

  'art-t2-01': [
    {
      fechaRango: 'Sem. 1 · Escucha activa, silencio y sonidos fuertes/suaves (3 sesiones)',
      inicio:
        'Motivación auditiva (8\'): Juego de "Escucho en silencio" con ojos cerrados identificando 3 sonidos reales del entorno escolar.',
      desarrollo:
        'Taller rítmico (29\'): Sesión 1: Discriminación de sonidos fuertes (tambor, palmada fuerte) y suaves (susurro, lluvia con dedos) moviendo el cuerpo grande o pequeño. Sesión 2: Ecos rítmicos sencillos en ronda (el docente marca 4 tiempos y el grupo repite). Sesión 3: Juegos de pausa sonora ("estatuas al parar la música").',
      cierre:
        'Orden y muestra (8\'): Respiración tranquila recuperando la calma del salón.',
      recursos: 'Claves o pandereta, audios cortos de sonidos ambientales',
      evidencia: 'Participación en ecos rítmicos y discriminación fuerte/suave.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Distingue sonidos fuertes y suaves y respeta las pausas de silencio musical.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Pulso corporal y maraca reciclada (3 sesiones)',
      inicio:
        'Motivación auditiva (8\'): Exploración de cómo suena una botella con arroz, porotos o piedritas al agitarla con ritmo.',
      desarrollo:
        'Taller práctico-musical (29\'): Sesión 1: Marcación del pulso constante con palmadas, muslos y pasos suaves al compás de canciones infantiles. Sesión 2: Confección limpia de una maraca individual usando botellita reciclada seca, granos y cinta decorativa. Sesión 3: Ensayo coordinado tocando y deteniendo la maraca a la señal.',
      cierre:
        'Orden y muestra (8\'): Guardado organizado de maracas en la caja musical del salón.',
      recursos: 'Botellitas plásticas limpias con tapa, granos secos, cinta adhesiva de colores',
      evidencia: 'Maraca reciclada funcional y seguimiento del pulso constante.',
      tipoEvidencia: 'Producto',
      criterio: 'Mantiene el pulso rítmico sin acelerar excesivamente y cuida su instrumento.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Rondas infantiles y cantos panameños (3 sesiones)',
      inicio:
        'Motivación auditiva (8\'): Audición alegre de una ronda tradicional panameña ("Arroz con leche", "A la víbora de la mar" o ronda regional).',
      desarrollo:
        'Taller coral (29\'): Sesión 1: Aprendizaje lúdico de la letra por frases cortas con gestos. Sesión 2: Ensayo cantando y acompañando el pulso con las maracas elaboradas y palmadas. Sesión 3: Interpretación grupal en círculo cuidando cantar con voz natural sin gritar.',
      cierre:
        'Orden y muestra (8\'): Aplauso mutuo y comentario sobre qué parte de la ronda disfrutaron más.',
      recursos: 'Audios de rondas tradicionales panameñas, maracas del aula',
      evidencia: 'Interpretación grupal de ronda infantil acompañada de pulso rítmico.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Entona con entusiasmo y coordina el pulso rítmico grupal.',
      instrumento: 'Escala estimativa',
    },
  ],

  'art-t2-02': [
    {
      fechaRango: 'Sem. 1 · El cuerpo, el gesto y las emociones (3 sesiones)',
      inicio:
        'Motivación corporal (8\'): Calentamiento lúdico suave despertando cara, hombros y manos.',
      desarrollo:
        'Taller expresivo (29\'): Sesión 1: Juego "El espejo de las emociones" en parejas representando alegría, sorpresa, miedo, calma y enojo con rostro y postura. Sesión 2: Estatuas expresivas desplazándose por el espacio sin chocar. Sesión 3: Creación de mini-historias mudas de 15 segundos sobre ayudar a un amigo.',
      cierre:
        'Orden y muestra (8\'): Relajación corporal y comentario respetuoso sobre los gestos observados.',
      recursos: 'Tarjetas ilustradas de emociones, espacio despejado en aula o patio',
      evidencia: 'Representación gestual de emociones sin hablar.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Utiliza rostro y postura corporal con claridad expresiva respetando el espacio.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Mímica cotidiana y juegos de rol (3 sesiones)',
      inicio:
        'Motivación corporal (8\'): Imitación libre de animales de Panamá (rana saltando, águila volando, cangrejo caminando).',
      desarrollo:
        'Taller dramático (29\'): Sesión 1: Adivinanzas en mímica por equipos pequeños sobre acciones diarias (cepillarse, cocinar, barrer, leer). Sesión 2: Juego de roles con pañuelos explorando oficios comunitarios con voz clara. Sesión 3: Ensayo de pequeñas entradas y saludos al público.',
      cierre:
        'Orden y muestra (8\'): Guardado de pañuelos y valoración de la escucha como público.',
      recursos: 'Pañuelos de colores, tarjetas de oficios y animales',
      evidencia: 'Participación activa en mímica y juego de roles.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Proyecta gestos acordes al personaje y escucha cuando otros actúan.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 3 · Títeres y micro-escena teatral (3 sesiones)',
      inicio:
        'Motivación corporal (8\'): Demostración divertida de cómo "cobra vida" un títere de bolsa o calcetín al mover la boca solo cuando habla.',
      desarrollo:
        'Taller escénico (29\'): Sesión 1: Decoración sencilla de un títere de bolsa de papel o dedo. Sesión 2: Práctica en equipos de 3 niños creando un diálogo corto de una fábula o cuento conocido del aula. Sesión 3: Muestra escénica breve detrás del teatrino o escritorio cubierto.',
      cierre:
        'Orden y muestra (8\'): Aplauso cálido a cada equipo y cuidado de los títeres.',
      recursos: 'Bolsas pequeñas de papel kraft, ojos móviles o papel de colores, goma, tela para teatrino',
      evidencia: 'Títere elaborado y presentación de micro-escena por equipo.',
      tipoEvidencia: 'Producto',
      criterio: 'Articula voz y movimiento del títere respetando turnos escénicos.',
      instrumento: 'Escala estimativa',
    },
  ],

  'art-t3-01': [
    {
      fechaRango: 'Sem. 1 · Ritmo folclórico y elementos culturales (3 sesiones)',
      inicio:
        'Motivación cultural (8\'): Audición de tamborito infantil observando imágenes de vestidos típicos y artesanías de varias provincias.',
      desarrollo:
        'Taller cultural (29\'): Sesión 1: Identificación auditiva del tambor pujador y repicador siguiendo el compás con palmas. Sesión 2: Desplazamientos suaves en círculo con pañuelos imitando el saludo folclórico. Sesión 3: Elaboración de un detalle sencillo (pañuelo decorado en papel o antifaz cultural) para la muestra.',
      cierre:
        'Orden y muestra (8\'): Guardado cuidadoso de accesorios y comentario de respeto cultural.',
      recursos: 'Audios de tamborito infantil, imágenes de provincias/comarcas, pañuelos',
      evidencia: 'Seguimiento rítmico con palmas y elaboración de accesorio cultural.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Reconoce elementos del folklore panameño y sigue el compás musical.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Pasos básicos y desplazamientos en ronda (3 sesiones)',
      inicio:
        'Motivación cultural (8\'): Calentamiento alegre de pies y brazos al ritmo suave del tambor.',
      desarrollo:
        'Taller coreográfico (29\'): Sesión 1: Práctica de pasos básicos de paseo y seguidilla infantil sin música y luego con audio lento. Sesión 2: Desplazamientos en rueda e hilera manteniendo distancia armónica con los compañeros. Sesión 3: Ensayo integrando pañuelos y saludo respetuoso.',
      cierre:
        'Orden y muestra (8\'): Hidratación breve y felicitación por la coordinación del grupo.',
      recursos: 'Música folclórica panameña infantil, cinta guía en el piso, pañuelos',
      evidencia: 'Ejecución de pasos básicos y desplazamientos en ronda.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Coordina pasos sencillos al ritmo de la música respetando el espacio grupal.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 3 · Muestra folclórica infantil de cierre (3 sesiones)',
      inicio:
        'Motivación cultural (8\'): Recordatorio alegre del nombre de la danza o ronda folclórica aprendida.',
      desarrollo:
        'Taller de presentación (29\'): Sesión 1: Ensayo general cuidando postura erguida y sonrisa. Sesión 2: Mini muestra cultural dentro del aula o patio escolar integrando accesorios sencillos. Sesión 3: Conversación valorativa sobre la riqueza folclórica de todo Panamá.',
      cierre:
        'Orden y muestra (8\'): Aplauso colectivo y guardado ordenado de materiales.',
      recursos: 'Equipo de sonido, pañuelos o accesorios típicos elaborados',
      evidencia: 'Participación en estampa folclórica infantil de 1.º grado.',
      tipoEvidencia: 'Producto',
      criterio: 'Participa con respeto, coordinación básica y valoración de la identidad panameña.',
      instrumento: 'Escala estimativa',
    },
  ],

  // ===========================================================================
  // EDUCACIÓN FÍSICA — 1.º GRADO (2 sesiones de 45 min/sem, ritmo 8'/30'/7')
  // ===========================================================================
  'edf-t1-01': [
    {
      fechaRango: 'Sem. 1 · Esquema corporal y postura al desplazarse (2 sesiones)',
      inicio:
        'Calentamiento (8\'): Chequeo rápido de cordones, espacio libre y movilidad articular suave de cuello, hombros, cintura y tobillos.',
      desarrollo:
        'Actividad motriz (30\'): Sesión 1: Juego "Estatuas con postura correcta" alternando caminar erguido, en puntitas y en talones, con pausa de agua a la mitad. Sesión 2: Exploración de segmentos corporales tocando partes nombradas en distintas posiciones (sentado, de pie, rodillas).',
      cierre:
        'Vuelta a la calma (7\'): Tres respiraciones profundas de globo, hidratación y lavado de manos.',
      recursos: 'Silbato, conos delimitadores, agua individual',
      evidencia: 'Control postural en desplazamientos y paradas a la señal.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Adopta postura erguida y detiene la marcha con equilibrio al escuchar la señal.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Nociones espaciales con aros (2 sesiones)',
      inicio:
        'Calentamiento (8\'): Trote suave en círculo y estiramiento dinámico guiado.',
      desarrollo:
        'Actividad motriz (30\'): Sesión 1: Juego "Dentro y fuera del aro" ubicándose adelante, atrás, cerca y lejos del aro propio. Sesión 2: Circuito sencillo pasando por debajo de un puente de cuerda y rodeando conos en orden, con pausa breve de hidratación.',
      cierre:
        'Vuelta a la calma (7\'): Estiramiento suave sentado en el piso, agua y aseo de manos.',
      recursos: 'Aros plásticos, conos, cuerdas',
      evidencia: 'Desempeño espacial en circuito de aros y conos.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Responde correctamente a indicaciones de arriba/abajo, dentro/fuera, delante/detrás.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 3 · Lateralidad izquierda–derecha y equilibrio (2 sesiones)',
      inicio:
        'Calentamiento (8\'): Movilidad articular identificando mano derecha con cinta o marca visual suave si se requiere.',
      desarrollo:
        'Actividad motriz (30\'): Sesión 1: Saltos suaves en aros hacia la derecha o izquierda según la señal visual/sonora del docente. Sesión 2: Circuito de equilibrio caminando sobre cuerdas en líneas rectas y curvas sin salirse, con pausa de hidratación.',
      cierre:
        'Vuelta a la calma (7\'): Respiración tranquila, hidratación y lavado de manos antes de volver al salón.',
      recursos: 'Aros, cuerdas largas, cintas guía',
      evidencia: 'Prueba práctica en circuito de lateralidad y equilibrio.',
      tipoEvidencia: 'Producto',
      criterio: 'Reconoce derecha e izquierda y mantiene equilibrio sobre líneas rectas y curvas.',
      instrumento: 'Lista de cotejo',
    },
  ],

  'edf-t1-02': [
    {
      fechaRango: 'Sem. 1 · Calentamiento preventivo, calzado e hidratación (2 sesiones)',
      inicio:
        'Chequeo seguro (8\'): Revisión alegre de zapatillas bien atadas, bolsillo sin objetos duros y botella de agua lista en zona sombreada.',
      desarrollo:
        'Rutina activa (30\'): Sesión 1: Práctica guiada del porqué calentamos antes de correr (movilidad de articulaciones) seguida de juego corto de persecución suave. Sesión 2: Juego motriz por turnos aplicando la pausa programada de hidratación sin empujar.',
      cierre:
        'Vuelta a la calma (7\'): Caminata lenta bajando pulsaciones y respiración guiada.',
      recursos: 'Botellas de agua individuales, lámina de rutina saludable, conos',
      evidencia: 'Aplicación de chequeo de seguridad y calentamiento guiado.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Verifica sus cordones, calienta ordenadamente e hidrata con calma.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Vuelta a la calma e higiene post-ejercicio (2 sesiones)',
      inicio:
        'Calentamiento (8\'): Rutina autónoma guiada de cabeza a tobillos recordando el orden.',
      desarrollo:
        'Rutina activa (30\'): Sesión 1: Mini circuito de agilidad respetando distancias de seguridad para evitar choques. Sesión 2: Práctica completa de cierre saludable (estiramiento sentado, beber agua y fila ordenada hacia el lavamanos).',
      cierre:
        'Higiene (7\'): Lavado de manos y rostro con agua y jabón antes de regresar al aula.',
      recursos: 'Jabón líquido, toalla limpia, botellas de agua',
      evidencia: 'Lista de cotejo de hábitos higiénicos antes, durante y después de jugar.',
      tipoEvidencia: 'Producto',
      criterio: 'Ejecuta calentamiento, hidratación y lavado de manos sin requerir llamados de atención.',
      instrumento: 'Lista de cotejo',
    },
  ],

  'edf-t2-01': [
    {
      fechaRango: 'Sem. 1 · Locomoción: caminar, trotar y zigzag (2 sesiones)',
      inicio:
        'Calentamiento (8\'): Marcha rítmica rápida y movilidad de rodillas y tobillos.',
      desarrollo:
        'Estaciones motrices (30\'): Sesión 1: Carreras cortas de 15 metros frenando con control en zona segura (sin chocar con la pared). Sesión 2: Desplazamiento en zigzag entre 6 conos variando trote y paso lateral, con pausa de agua.',
      cierre:
        'Vuelta a la calma (7\'): Estiramiento de piernas sentado, agua y lavado de manos.',
      recursos: 'Conos, silbato, cintas delimitadoras',
      evidencia: 'Control corporal en carreras cortas y zigzag.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Corre con coordinación brazos-piernas y frena de manera segura.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Saltos a dos pies y escalera de piso (2 sesiones)',
      inicio:
        'Calentamiento (8\'): Saltitos suaves en el lugar ("como ranitas y canguros") y movilidad de tobillos.',
      desarrollo:
        'Estaciones motrices (30\'): Sesión 1: Saltos a dos pies cayendo con rodillas flexionadas sobre aros planos. Sesión 2: Superación de obstáculos bajos (10–15 cm) y saltos en escalera dibujada en el piso, con pausa de agua.',
      cierre:
        'Vuelta a la calma (7\'): Respiración lenta, agua y aseo de manos.',
      recursos: 'Aros planos, conos bajos con bastones livianos, tiza',
      evidencia: 'Ejecución de saltos amortiguados sobre obstáculos bajos.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Se impulsa con ambos pies y amortigua la caída flexionando las rodillas.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Lanzar, atrapar y circuito motor integrado (2 sesiones)',
      inicio:
        'Calentamiento (8\'): Movilidad de muñecas, codos, hombros y trote suave.',
      desarrollo:
        'Estaciones motrices (30\'): Sesión 1: Lanzar y atrapar pelotas livianas de tela o vinil a corta distancia (1.5–2 m) en parejas y puntería a cestos. Sesión 2: Circuito motor evaluado de 4 estaciones (zigzag, salto en aros, conducción corta con pie y lanzamiento al cesto).',
      cierre:
        'Vuelta a la calma (7\'): Estiramiento de brazos y piernas, hidratación y aseo.',
      recursos: 'Pelotas livianas, cestos plásticos, conos, aros',
      evidencia: 'Evaluación práctica en el circuito motor de 4 estaciones.',
      tipoEvidencia: 'Producto',
      criterio: 'Coordina ojo-mano al lanzar/atrapar y completa las 4 estaciones con control.',
      instrumento: 'Lista de cotejo',
    },
  ],

  'edf-t2-02': [
    {
      fechaRango: 'Sem. 1 · Relevos cooperativos y respeto de turnos (2 sesiones)',
      inicio:
        'Calentamiento (8\'): Juego de pasar el aro en ronda sin soltarse las manos y estiramiento dinámico.',
      desarrollo:
        'Juegos predeportivos (30\'): Sesión 1: Formación de equipos mixtos equilibrados y práctica de entrega limpia de pañuelo/testimonio sin adelantarse a la línea. Sesión 2: Carreras de relevos cortos animando positivamente a los compañeros, con pausa de agua.',
      cierre:
        'Vuelta a la calma (7\'): Saludo deportivo entre equipos, hidratación y lavado de manos.',
      recursos: 'Pañuelos o testimonios de espuma, conos, aros',
      evidencia: 'Desempeño en carreras de relevos respetando salida y turno.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Espera el relevo detrás de la línea y entrega el testimonio con cuidado.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Juegos predeportivos de pase y juego limpio (2 sesiones)',
      inicio:
        'Calentamiento (8\'): Movilidad articular en círculo y pases suaves en el sitio.',
      desarrollo:
        'Juegos predeportivos (30\'): Sesión 1: Juego "Pasa el balón por el túnel" (por encima y entre piernas en equipo). Sesión 2: Encuentro predeportivo sencillo de pases en zona delimitada practicando reglas, respeto al árbitro/docente y aceptación de resultados.',
      cierre:
        'Vuelta a la calma (7\'): Reflexión corta sobre el juego limpio, agua y aseo.',
      recursos: 'Pelotas livianas medianas, chalecos o cintas de equipo, conos',
      evidencia: 'Participación cooperativa en encuentro predeportivo.',
      tipoEvidencia: 'Producto',
      criterio: 'Coopera en equipo, evita empujones y muestra actitud positiva ante cualquier resultado.',
      instrumento: 'Guía de observación',
    },
  ],

  'edf-t3-01': [
    {
      fechaRango: 'Sem. 1 · Juegos tradicionales: la rayuela numérica (2 sesiones)',
      inicio:
        'Calentamiento (8\'): Movilidad de piernas y diálogo breve "¿Qué juegos jugaban tus abuelos?"',
      desarrollo:
        'Recreación dirigida (30\'): Sesión 1: Explicación de reglas de la rayuela (piedrita o bolsita plana en casilla, salto en un pie y dos pies sin pisar línea). Sesión 2: Práctica en 3 rayuelas dibujadas en el patio respetando turnos e integrando a todos, con pausa de agua.',
      cierre:
        'Vuelta a la calma (7\'): Respiración tranquila, agua y lavado de manos.',
      recursos: 'Tiza de colores, bolsitas pequeñas de tela rellenas de arena o semillas',
      evidencia: 'Participación respetuosa en la rayuela tradicional.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Cumple reglas y espera su turno incluyendo a todos los compañeros.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: 'Sem. 2 · Rondas tradicionales y festival recreativo (2 sesiones)',
      inicio:
        'Calentamiento (8\'): Trote suave y estiramiento dinámico en círculo.',
      desarrollo:
        'Recreación dirigida (30\'): Sesión 1: Práctica de rondas tradicionales ("El gato y el ratón", "La gallinita ciega" adaptada con seguridad). Sesión 2: Mini festival recreativo de 1.º grado rotando por estaciones de juegos tradicionales panameños.',
      cierre:
        'Vuelta a la calma (7\'): Comentario alegre sobre su juego favorito, hidratación y aseo.',
      recursos: 'Pañuelos limpios para vendar ojos, tiza, bolsas de tela para relevo corto',
      evidencia: 'Desempeño inclusivo y alegre en el festival de juegos tradicionales.',
      tipoEvidencia: 'Producto',
      criterio: 'Juega limpiamente, integra a todo el grupo y cuida su higiene al finalizar.',
      instrumento: 'Escala estimativa',
    },
  ],

  'edf-t3-02': [
    {
      fechaRango: 'Sem. 1 · Ritmo corporal y marcha al compás del tambor (2 sesiones)',
      inicio:
        'Calentamiento (8\'): Movilidad suave de pies, caderas y brazos siguiendo palmadas lentas y rápidas.',
      desarrollo:
        'Práctica rítmica (30\'): Sesión 1: Marcha rítmica y palmadas al pulso del tamborito infantil sin perder el paso. Sesión 2: Desplazamientos laterales suaves en hilera respetando distancia y postura erguida, con pausa de hidratación.',
      cierre:
        'Vuelta a la calma (7\'): Respiración lenta, agua y lavado de manos.',
      recursos: 'Audio de tamborito infantil, cintas guía en piso',
      evidencia: 'Coordinación de marcha y paso lateral al compás del tambor.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Mantiene el pulso musical y respeta el espacio de sus compañeros.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Ronda folclórica en pareja y presentación (2 sesiones)',
      inicio:
        'Calentamiento (8\'): Repaso alegre del paso básico con pañuelos.',
      desarrollo:
        'Práctica rítmica (30\'): Sesión 1: Giros suaves en pareja sin jalar ni empujar y desplazamientos en ronda folclórica. Sesión 2: Presentación grupal sencilla de la ronda panameña en el patio escolar.',
      cierre:
        'Vuelta a la calma (7\'): Aplauso mutuo, hidratación y aseo antes de volver al aula.',
      recursos: 'Audio de música folclórica panameña, pañuelos',
      evidencia: 'Presentación grupal en ronda folclórica infantil.',
      tipoEvidencia: 'Producto',
      criterio: 'Coordina paso básico, ritmo y respeto hacia su pareja durante la ronda.',
      instrumento: 'Lista de cotejo',
    },
  ],

  // ===========================================================================
  // TECNOLOGÍAS E INFORMÁTICA — 1.º GRADO (2 sesiones reales de 45 min/sem)
  // ===========================================================================
  'tec-t1-01': [
    {
      fechaRango: 'Sem. 1 · El ordenador: hardware interno y externo (2 sesiones)',
      inicio:
        'Sesión 1: Conversación breve "¿Qué es un computador y qué partes vemos por fuera y por dentro?". Sesión 2: Repaso con lámina abierta del computador y normas de cuidado.',
      desarrollo:
        'Sesión 1: Exploración directa de componentes externos (monitor, teclado, ratón) e internos simples (disco, memoria, placa) mediante piezas o ilustraciones grandes. Sesión 2: Armado guiado en parejas de un collage de componentes de hardware separando internos y externos.',
      cierre:
        'Presentación oral corta explicando para qué sirve cada componente del collage.',
      recursos: 'Computadora o lámina abierta de hardware, recortes para collage, goma blanca',
      evidencia: 'Collage de hardware interno y externo rotulado.',
      tipoEvidencia: 'Producto',
      criterio: 'Define oralmente el hardware y distingue componentes internos de externos.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Usos del ratón, teclado y navegación por el escritorio (2 sesiones)',
      inicio:
        'Sesión 1: Revisión de postura ergonómica y manos limpias antes de usar el equipo. Sesión 2: Juego lúdico identificando botones del ratón y teclas básicas.',
      desarrollo:
        'Sesión 1: Práctica paso a paso de navegación por el escritorio ejecutando selección, clic, doble clic, arrastre y soltar con el ratón. Sesión 2: Transcripción guiada de palabras y oraciones muy cortas usando el teclado y atajos elementales con trabajo colaborativo.',
      cierre:
        'Socialización en parejas verificando qué acciones realizaron en el escritorio.',
      recursos: 'Computadoras del laboratorio o estación escolar, juegos de arrastrar y soltar',
      evidencia: 'Práctica de clic/arrastre y texto corto transcrito con teclado.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Diferencia ratón y teclado y ejecuta selección, clic, arrastre y transcripción básica.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · El software y uso de software educativo (2 sesiones)',
      inicio:
        'Sesión 1: Video corto sobre distintos programas (software) y diálogo "¿En qué se diferencia del hardware?". Sesión 2: Recordatorio de cómo abrir y cerrar programas ordenadamente.',
      desarrollo:
        'Sesión 1: Exploración guiada de programas del ordenador (abriendo y cerrando aplicaciones y creando una imagen sencilla en software disponible). Sesión 2: Uso de software educativo interactivo para reforzar temas de lectura o cálculo en 1.º grado.',
      cierre:
        'Cierre ordenado de los programas y comentario oral sobre qué aprendieron con el software educativo.',
      recursos: 'Video introductorio sobre software, software de dibujo y software educativo infantil',
      evidencia: 'Imagen sencilla creada y desempeño en actividad con software educativo.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Explica qué es software y manipula adecuadamente software educativo para aprender.',
      instrumento: 'Guía de observación',
    },
  ],

  'tec-t1-02': [
    {
      fechaRango: 'Sem. 1 · Pensamiento lógico con seriación, clasificación y pareo (2 sesiones)',
      inicio:
        'Sesión 1: Pregunta motivadora "¿Por qué debemos seguir un orden para resolver un juego o armar algo?". Sesión 2: Observación de patrones y parejas.',
      desarrollo:
        'Sesión 1: Estaciones prácticas con material concreto para seriar por tamaño/color, clasificar objetos por criterio y parear parejas lógicas. Sesión 2: Resolución en parejas de rompecabezas sencillos, dominó infantil y minicrucigramas ilustrados aplicando orden lógico.',
      cierre:
        'Diálogo grupal explicando con sus palabras qué estrategias usaron para ordenar cada juego.',
      recursos: 'Bloques para seriar y clasificar, rompecabezas, dominó, fichas de pareo',
      evidencia: 'Resolución ordenada de estaciones de seriación, pareo y rompecabezas.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Explica con sus palabras el pensamiento lógico y resuelve seriaciones y pareos en orden.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Juegos interactivos de laberintos y secuencias lógicas (2 sesiones)',
      inicio:
        'Sesión 1: Dinámica corporal "El camino correcto" siguiendo instrucciones secuenciales sin saltarse pasos. Sesión 2: Presentación de desafíos en pantalla o tapete.',
      desarrollo:
        'Sesión 1: Práctica guiada en juegos interactivos de laberintos y ordenamiento de secuencias (primero, después, al final) paso a paso. Sesión 2: Resolución de juegos interactivos combinando retos lógicos y operaciones numéricas iniciales.',
      cierre:
        'Puesta en común contando al grupo qué error encontraron y cómo lo corrigieron.',
      recursos: 'Computadoras/tabletas con juegos interactivos de laberinto o tarjetas en cuadrícula',
      evidencia: 'Desafíos de laberinto y secuencia lógica completados.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Aplica acciones lógicas ordenadas paso a paso en juegos interactivos.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 3 · Mini proyecto STEAM de lógica y programación inicial (2 sesiones)',
      inicio:
        'Sesión 1: Planteamiento de un reto STEAM escolar sencillo (ej. guiar un personaje o clasificar residuos en secuencia lógica). Sesión 2: Repaso de normas de trabajo en equipo.',
      desarrollo:
        'Sesión 1: Diseño en equipo de la solución paso a paso usando fichas o bloques lógicos sencillos. Sesión 2: Prueba y demostración final del mini proyecto STEAM ante sus compañeros explicando la secuencia utilizada.',
      cierre:
        'Evaluación participativa destacando la colaboración y la claridad del orden lógico.',
      recursos: 'Tarjetas de secuencia lógica, fichas de colores, materiales del mini proyecto STEAM',
      evidencia: 'Prototipo o secuencia resuelta del mini proyecto STEAM.',
      tipoEvidencia: 'Producto',
      criterio: 'Demuestra dominio inicial de acciones lógicas ordenadas en un reto STEAM.',
      instrumento: 'Lista de cotejo',
    },
  ],

  'tec-t2-01': [
    {
      fechaRango: 'Sem. 1 · El procesador de texto: interfaz y botones esenciales (2 sesiones)',
      inicio:
        'Sesión 1: Conversación "¿Para qué sirve escribir y guardar textos en la computadora?". Sesión 2: Reconocimiento visual de los botones Abrir, Guardar y Cerrar.',
      desarrollo:
        'Sesión 1: Exploración guiada de la interfaz del procesador de texto señalando hoja en blanco, cursor y barras principales, y escritura de un párrafo muy corto (1–2 líneas) sobre qué es el programa. Sesión 2: Experimentación guiada utilizando los botones esenciales Abrir, Guardar y Cerrar con archivos de práctica.',
      cierre:
        'Verificación grupal diferenciando para qué sirve cada botón esencial.',
      recursos: 'Computadoras con procesador de texto, lámina ampliada de botones Abrir/Guardar/Cerrar',
      evidencia: 'Párrafo corto guardado y recuperación de archivo mediante Abrir/Guardar/Cerrar.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Explica funciones básicas del procesador, navega su interfaz y usa Abrir, Guardar y Cerrar.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Herramientas básicas de formato: tamaño, tipo de letra y combinaciones (2 sesiones)',
      inicio:
        'Sesión 1: Comparación en pantalla entre un texto plano y otro con distinto tamaño y tipo de letra. Sesión 2: Lectura oral de pasos para seleccionar texto.',
      desarrollo:
        'Sesión 1: Seguimiento guiado de instrucciones para seleccionar una palabra o frase y cambiar tamaño y tipo de letra. Sesión 2: Ejercicios prácticos manipulando textos escolares con formatos combinados (título grande, cuerpo legible, estilo distinto).',
      cierre:
        'Comparación amigable con el compañero de al lado mostrando los cambios logrados.',
      recursos: 'Procesador de texto, textos breves modelo de 1.º grado',
      evidencia: 'Texto editado aplicando cambios de tamaño, tipo de letra y formatos combinados.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Describe oralmente los pasos y aplica correctamente herramientas básicas de formato.',
      instrumento: 'Escala estimativa',
    },
    {
      fechaRango: 'Sem. 3 · Creación y compartido de nuestro primer documento sencillo (2 sesiones)',
      inicio:
        'Sesión 1: Elección de un tema de interés personal o cívico (ej. primera estrofa del Himno Nacional de Panamá o frase familiar). Sesión 2: Repaso de los pasos ordenados para crear, formatear y guardar.',
      desarrollo:
        'Sesión 1: Redacción cuidadosa de su primer documento sencillo en el procesador de texto aplicando tamaño y tipo de letra legible. Sesión 2: Revisión final, guardado con el botón Guardar y presentación compartida de su documento en clase.',
      cierre:
        'Cierre correcto con el botón Cerrar y valoración respetuosa de los trabajos del grupo.',
      recursos: 'Procesador de texto, texto guía (estrofa del Himno Nacional u otro tema escolar)',
      evidencia: 'Primer documento sencillo redactado, formateado y guardado.',
      tipoEvidencia: 'Producto',
      criterio: 'Aplica ordenadamente los pasos para crear, dar formato, guardar y compartir un documento sencillo.',
      instrumento: 'Escala estimativa',
    },
  ],

  'tec-t2-02': [
    {
      fechaRango: 'Sem. 1 · Orden escolar y colaboración en casa (2 sesiones)',
      inicio:
        'Sesión 1: Conversación "¿Cómo dejamos lista nuestra mochila la noche anterior?". Sesión 2: Revisión amigable de nuestro pupitre.',
      desarrollo:
        'Sesión 1: Taller práctico de orden personal: organizar cuadernos, guardar lápices en cartuchera y doblar de forma sencilla un pañuelo o suéter escolar. Sesión 2: Elaboración de una tabla ilustrada con 3 deberes fáciles de ayuda en casa.',
      cierre:
        'Compromiso de mantener limpio el espacio alrededor del pupitre.',
      recursos: 'Pañuelos o toallas de práctica, cartucheras, plantilla de deberes',
      evidencia: 'Organización demostrada del pupitre y tabla ilustrada de deberes.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Ordena sus útiles con autonomía y propone deberes cotidianos en casa.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Higiene alimentaria y lonchera saludable (2 sesiones)',
      inicio:
        'Sesión 1: Diálogo sobre lavar frutas y envases antes de comer la merienda. Sesión 2: Comparación de alimentos frescos panameños vs ultraprocesados.',
      desarrollo:
        'Sesión 1: Clasificación gráfica de opciones nutritivas (banano, naranja, queso, pan, agua) frente a bebidas muy azucaradas. Sesión 2: Diseño ilustrado de su propuesta de lonchera saludable para la semana.',
      cierre:
        'Exposición breve compartiendo qué fruta o merienda natural prefieren.',
      recursos: 'Láminas de alimentos panameños, plantilla de lonchera saludable',
      evidencia: 'Ficha ilustrada de lonchera higiénica y nutritiva.',
      tipoEvidencia: 'Producto',
      criterio: 'Distingue alimentos naturales saludables y aplica normas de higiene en la merienda.',
      instrumento: 'Lista de cotejo',
    },
  ],

  'tec-t2-03': [
    {
      fechaRango: 'Sem. 1 · Herramientas seguras y preparación del semillero (2 sesiones)',
      inicio:
        'Sesión 1: Valoración del trabajo de los agricultores panameños que cultivan nuestros alimentos. Sesión 2: Normas seguras al usar palita plástica y regadera.',
      desarrollo:
        'Sesión 1: Preparación de macetas recicladas con botellas plásticas limpias (ya cortadas y perforadas en la base por el docente) llenándolas con tierra abonada. Sesión 2: Riego previo moderado observando cómo drena el exceso de agua.',
      cierre:
        'Limpieza de manos y mesas dejando listas las macetas.',
      recursos: 'Botellas plásticas recicladas con drenaje, tierra negra abonada, palitas',
      evidencia: 'Maceta reutilizada preparada con drenaje y tierra.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Manipula tierra y herramientas con orden y seguridad.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 2 · Siembra de semilla local y cuidados iniciales (2 sesiones)',
      inicio:
        'Sesión 1: Exploración de semillas de culantro, poroto o maíz. Sesión 2: Demostración de profundidad adecuada (no enterrar demasiado hondo).',
      desarrollo:
        'Sesión 1: Siembra cuidadosa de 2–3 semillas en su maceta y colocación de etiqueta con su nombre y fecha. Sesión 2: Ubicación en el rincón verde con luz solar indirecta y elaboración de un calendario de turnos de riego moderado.',
      cierre:
        'Dibujo del Día 1 de su semillero en el diario verde.',
      recursos: 'Semillas locales (poroto/maíz/culantro), etiquetas, regadera',
      evidencia: 'Semillero sembrado y etiquetado con calendario de riego.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Siembra a profundidad adecuada y aplica riego moderado sin encharcar.',
      instrumento: 'Guía de observación',
    },
    {
      fechaRango: 'Sem. 3 · Observación del crecimiento y diario del semillero (2 sesiones)',
      inicio:
        'Sesión 1: Inspección de humedad de la tierra al tacto antes de regar. Sesión 2: Celebración al ver los primeros brotes verdes.',
      desarrollo:
        'Sesión 1: Limpieza suave de hojitas secas o maleza alrededor del brote. Sesión 2: Cierre del diario ilustrado de 3 semanas explicando qué necesitó la planta del huerto (tierra fértil, semilla, agua moderada y sol).',
      cierre:
        'Acuerdo sobre cómo seguir cuidando su maceta en el huerto escolar o casa.',
      recursos: 'Diario ilustrado de 3 semanas, regadera',
      evidencia: 'Diario ilustrado del semillero escolar y planta en crecimiento.',
      tipoEvidencia: 'Producto',
      criterio: 'Cuida responsablemente su semillero e identifica sus necesidades esenciales.',
      instrumento: 'Guía de observación',
    },
  ],

  'tec-t3-01': [
    {
      fechaRango: 'Sem. 1 · Navegación segura en sitios web siguiendo instrucciones (2 sesiones)',
      inicio:
        'Sesión 1: Conversación "¿Cómo sabemos qué páginas web son seguras para niños y cuándo debemos seguir las indicaciones del docente?". Sesión 2: Revisión de criterios de sitio seguro (candado/dirección aprobada, contenido educativo).',
      desarrollo:
        'Sesión 1: Visita guiada en parejas a 2 o 3 sitios web escolares entregados previamente por el docente siguiendo instrucciones concretas paso a paso. Sesión 2: Identificación práctica con tarjetas verde/roja señalando qué hace seguro a un sitio web y cuándo avisar de inmediato a un adulto.',
      cierre:
        'Repaso oral nombrando dos señales claras de un sitio web seguro.',
      recursos: 'Sitios web educativos seleccionados por el docente, tarjetas de criterios de sitio seguro',
      evidencia: 'Registro o señalización de características de sitios seguros visitados.',
      tipoEvidencia: 'Conocimiento',
      criterio: 'Identifica claramente características de un sitio seguro siguiendo instrucciones de navegación.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Uso responsable del Internet, normas y consecuencias (2 sesiones)',
      inicio:
        'Sesión 1: Lluvia de ideas grupal sobre qué significa ser respetuoso y responsable al usar internet. Sesión 2: Análisis de ejemplos cortos de acciones responsables frente a conductas riesgosas.',
      desarrollo:
        'Sesión 1: Construcción guiada de una lista ilustrada con normas básicas de uso responsable de internet (pedir permiso, cuidar datos, tratar con respeto, evitar enlaces desconocidos) y sus consecuencias. Sesión 2: Navegación controlada poniendo en práctica las normas acordadas y comentando su reflexión ética.',
      cierre:
        'Socialización de sus compromisos de uso responsable y respetuoso en clase y en casa.',
      recursos: 'Tarjetas de normas en línea, cartulina o ficha de compromiso digital',
      evidencia: 'Lista ilustrada de normas responsables y desempeño en navegación guiada.',
      tipoEvidencia: 'Producto',
      criterio: 'Describe normas básicas de uso responsable del internet y consecuencias de conductas irresponsables.',
      instrumento: 'Lista de cotejo',
    },
  ],

  'tec-t3-02': [
    {
      fechaRango: 'Sem. 1 · Uso seguro de tijera punta roma y corte en línea (2 sesiones)',
      inicio:
        'Sesión 1: Demostración de las 3 reglas de seguridad con tijera punta roma (sentado en mesa, entregarla por el mango cerrado, nunca correr con ella). Sesión 2: Revisión de agarre correcto.',
      desarrollo:
        'Sesión 1: Práctica de corte guiado primero sobre líneas rectas gruesas y luego curvas amplias en papel reutilizado de revistas. Sesión 2: Recorte de tiras ordenadas guardando sobrantes para reciclar.',
      cierre:
        'Verificación de orden y limpieza del puesto recogiendo recortes del piso.',
      recursos: 'Tijeras punta roma, tiras de papel de revistas con líneas guía',
      evidencia: 'Práctica de corte seguro siguiendo líneas rectas y curvas.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Utiliza tijera punta roma con postura segura y precisión inicial en línea.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 2 · Doblado, unión y forrado con reciclaje (2 sesiones)',
      inicio:
        'Sesión 1: Exploración de tubos de cartón limpios y cajas pequeñas: "¿Qué objeto útil podemos construir?". Sesión 2: Planeación del portalápices.',
      desarrollo:
        'Sesión 1: Trazado de base de cartón circular y pegado limpio con goma blanca sin desperdiciar. Sesión 2: Doblado y forrado ordenado del tubo de cartón con papel reutilizado o tiras de revista.',
      cierre:
        'Secado seguro en estante y cuidado de tapar todas las gomas.',
      recursos: 'Tubos de cartón, cartón de base, goma blanca, papel reutilizable',
      evidencia: 'Estructura base armada y forrada con material reciclado.',
      tipoEvidencia: 'Desempeño',
      criterio: 'Une piezas con limpieza aprovechando material reutilizable.',
      instrumento: 'Lista de cotejo',
    },
    {
      fechaRango: 'Sem. 3 · Acabado funcional y exhibición en pupitres (2 sesiones)',
      inicio:
        'Sesión 1: Revisión de firmeza de la base y bordes del portalápices. Sesión 2: Ideas sencillas de decoración útil.',
      desarrollo:
        'Sesión 1: Detalles finales de acabado limpio y rotulación con su nombre para evitar extravíos. Sesión 2: Exhibición práctica del portalápices funcional colocado en los pupitres de 1.º grado guardando sus lápices y colores.',
      cierre:
        'Autoevaluación breve: "¿Qué materiales reutilizamos y qué norma de seguridad cumplimos?"',
      recursos: 'Etiquetas con nombre, marcadores, materiales decorativos reciclados',
      evidencia: 'Portalápices funcional terminado con material reciclado.',
      tipoEvidencia: 'Producto',
      criterio: 'Entrega objeto útil firme y limpio cumpliendo normas de seguridad con herramientas.',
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
