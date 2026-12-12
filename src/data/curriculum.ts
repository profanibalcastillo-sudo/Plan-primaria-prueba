import { GradoId, ObjetivoCurricular, SubjectId, Trimestre } from '../types/meduca';
import { CURRICULUM_CORE } from './curriculumCore';
import { CURRICULUM_SCIENCES } from './curriculumSciences';
import { CURRICULUM_COMPLEMENTARY } from './curriculumComplementary';
import { CURRICULUM_GRADE_2 } from './curriculumGrade2';
import { CURRICULUM_GRADE_3 } from './curriculumGrade3';
import { CURRICULUM_GRADE_4 } from './curriculumGrade4';
import { CURRICULUM_GRADE_5 } from './curriculumGrade5';
import { CURRICULUM_GRADE_6 } from './curriculumGrade6';

const CURRICULUM_GRADE_1: ObjetivoCurricular[] = [
  ...CURRICULUM_CORE,
  ...CURRICULUM_SCIENCES,
  ...CURRICULUM_COMPLEMENTARY,
].map((obj) => ({
  ...obj,
  grado: 1 as const,
}));

export const CURRICULUM_PRIMARIA_MEDUCA: ObjetivoCurricular[] = [
  ...CURRICULUM_GRADE_1,
  ...CURRICULUM_GRADE_2,
  ...CURRICULUM_GRADE_3,
  ...CURRICULUM_GRADE_4,
  ...CURRICULUM_GRADE_5,
  ...CURRICULUM_GRADE_6,
];

export function getObjetivosPorFiltro(
  grado: GradoId,
  asignaturaId: SubjectId,
  trimestre: Trimestre
): ObjetivoCurricular[] {
  return CURRICULUM_PRIMARIA_MEDUCA.filter(
    (obj) =>
      obj.grado === grado &&
      obj.asignaturaId === asignaturaId &&
      obj.trimestre === trimestre
  );
}
