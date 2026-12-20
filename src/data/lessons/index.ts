import { BIO_SS1_PART_1 } from './bioSs1Part1';
import { BIO_SS1_PART_2 } from './bioSs1Part2';
import { BIO_SS2_PART_1 } from './bioSs2Part1';
import { BIO_SS2_PART_2 } from './bioSs2Part2';
import { BIO_SS3_PART_1 } from './bioSs3Part1';
import { BIO_SS3_PART_2 } from './bioSs3Part2';
import { CHEM_SS1_PART_1 } from './chemSs1Part1';
import { CHEM_SS1_PART_2 } from './chemSs1Part2';
import { CHEM_SS2_PART_1 } from './chemSs2Part1';
import { CHEM_SS2_PART_2 } from './chemSs2Part2';
import { CHEM_SS2_PART_3 } from './chemSs2Part3';
import { CHEM_SS3_PART_1 } from './chemSs3Part1';
import { CHEM_SS3_PART_2 } from './chemSs3Part2';
import { PHYS_SS1_PART_1 } from './physSs1Part1';
import { PHYS_SS1_PART_2 } from './physSs1Part2';
import { PHYS_SS2_PART_1 } from './physSs2Part1';
import { PHYS_SS2_PART_2 } from './physSs2Part2';
import { PHYS_SS3_PART_1 } from './physSs3Part1';
import { PHYS_SS3_PART_2 } from './physSs3Part2';
import { MATH_SS1_PART_1 } from './mathSs1Part1';
import { MATH_SS1_PART_2 } from './mathSs1Part2';
import { MATH_SS2_PART_1 } from './mathSs2Part1';
import { MATH_SS2_PART_2 } from './mathSs2Part2';
import { MATH_SS3_PART_1 } from './mathSs3Part1';
import { MATH_SS3_PART_2 } from './mathSs3Part2';
import { ENG_SS1 } from './engSs1';
import { ENG_SS2 } from './engSs2';
import { ENG_SS3 } from './engSs3';
import { ECON_SS1 } from './econSs1';
import { ECON_SS2 } from './econSs2';
import { ECON_SS3 } from './econSs3';
import { CRS_SS1 } from './crsSs1';
import { CRS_SS2 } from './crsSs2';
import { CRS_SS3 } from './crsSs3';
import { CIVIC_SS1 } from './civicSs1';
import { CIVIC_SS2 } from './civicSs2';
import { CIVIC_SS3 } from './civicSs3';
import { IGBO_SS1 } from './igboSs1';
import { IGBO_SS2 } from './igboSs2';
import { IGBO_SS3 } from './igboSs3';
import { AGRIC_SS1 } from './agricSs1';
import { AGRIC_SS2 } from './agricSs2';
import { AGRIC_SS3 } from './agricSs3';
import { LIVESTOCK_SS1 } from './livestockSs1';
import { LIVESTOCK_SS2 } from './livestockSs2';
import { LIVESTOCK_SS3 } from './livestockSs3';
import { DIGITAL_SS1 } from './digitalSs1';
import { DIGITAL_SS2 } from './digitalSs2';
import { DIGITAL_SS3 } from './digitalSs3';
import { BIO_ENRICH_SS1 } from './bioEnrichSs1';
import { BIO_ENRICH_SS2 } from './bioEnrichSs2';
import { BIO_ENRICH_SS3 } from './bioEnrichSs3';
import { CHEM_ENRICH_SS1, LessonEnrichment } from './chemEnrichSs1';
import { CHEM_ENRICH_SS2 } from './chemEnrichSs2';
import { CHEM_ENRICH_SS3 } from './chemEnrichSs3';
import { PHYS_ENRICH_SS1 } from './physEnrichSs1';
import { PHYS_ENRICH_SS2 } from './physEnrichSs2';
import { PHYS_ENRICH_SS3 } from './physEnrichSs3';
import { MATH_ENRICH_SS1 } from './mathEnrichSs1';
import { MATH_ENRICH_SS2 } from './mathEnrichSs2';
import { MATH_ENRICH_SS3 } from './mathEnrichSs3';
import { ENG_ENRICH_SS1 } from './engEnrichSs1';
import { ENG_ENRICH_SS2 } from './engEnrichSs2';
import { ENG_ENRICH_SS3 } from './engEnrichSs3';
import { ECON_ENRICH_SS1 } from './econEnrichSs1';
import { ECON_ENRICH_SS2 } from './econEnrichSs2';
import { ECON_ENRICH_SS3 } from './econEnrichSs3';
import { CRS_ENRICH_SS1 } from './crsEnrichSs1';
import { CRS_ENRICH_SS2 } from './crsEnrichSs2';
import { CRS_ENRICH_SS3 } from './crsEnrichSs3';
import { IGBO_ENRICH_SS1 } from './igboEnrichSs1';
import { IGBO_ENRICH_SS2 } from './igboEnrichSs2';
import { IGBO_ENRICH_SS3 } from './igboEnrichSs3';
import { AGRIC_ENRICH_SS1 } from './agricEnrichSs1';
import { AGRIC_ENRICH_SS2 } from './agricEnrichSs2';
import { AGRIC_ENRICH_SS3 } from './agricEnrichSs3';
import { LIVESTOCK_ENRICH_SS1 } from './livestockEnrichSs1';
import { LIVESTOCK_ENRICH_SS2 } from './livestockEnrichSs2';
import { LIVESTOCK_ENRICH_SS3 } from './livestockEnrichSs3';
import { CIVIC_ENRICH_SS1 } from './civicEnrichSs1';
import { CIVIC_ENRICH_SS2 } from './civicEnrichSs2';
import { CIVIC_ENRICH_SS3 } from './civicEnrichSs3';
import { DIGITAL_ENRICH_SS1 } from './digitalEnrichSs1';
import { DIGITAL_ENRICH_SS2 } from './digitalEnrichSs2';
import { DIGITAL_ENRICH_SS3 } from './digitalEnrichSs3';
import { DiagramId, QuizQuestion, TopicLesson } from './types';
import { SUBJECTS } from '../syllabus';

export * from './types';

const ALL_ENRICHMENTS: Record<string, LessonEnrichment> = {
  ...BIO_ENRICH_SS1,
  ...BIO_ENRICH_SS2,
  ...BIO_ENRICH_SS3,
  ...CHEM_ENRICH_SS1,
  ...CHEM_ENRICH_SS2,
  ...CHEM_ENRICH_SS3,
  ...PHYS_ENRICH_SS1,
  ...PHYS_ENRICH_SS2,
  ...PHYS_ENRICH_SS3,
  ...MATH_ENRICH_SS1,
  ...MATH_ENRICH_SS2,
  ...MATH_ENRICH_SS3,
  ...ENG_ENRICH_SS1,
  ...ENG_ENRICH_SS2,
  ...ENG_ENRICH_SS3,
  ...ECON_ENRICH_SS1,
  ...ECON_ENRICH_SS2,
  ...ECON_ENRICH_SS3,
  ...CRS_ENRICH_SS1,
  ...CRS_ENRICH_SS2,
  ...CRS_ENRICH_SS3,
  ...IGBO_ENRICH_SS1,
  ...IGBO_ENRICH_SS2,
  ...IGBO_ENRICH_SS3,
  ...AGRIC_ENRICH_SS1,
  ...AGRIC_ENRICH_SS2,
  ...AGRIC_ENRICH_SS3,
  ...LIVESTOCK_ENRICH_SS1,
  ...LIVESTOCK_ENRICH_SS2,
  ...LIVESTOCK_ENRICH_SS3,
  ...CIVIC_ENRICH_SS1,
  ...CIVIC_ENRICH_SS2,
  ...CIVIC_ENRICH_SS3,
  ...DIGITAL_ENRICH_SS1,
  ...DIGITAL_ENRICH_SS2,
  ...DIGITAL_ENRICH_SS3,
};

const EXTRA_DIAGRAM_MAP: Record<string, DiagramId> = {
  // Economics (4 -> 14 topics)
  '5-1-2': 'econ-market-structures',
  '5-2-0': 'econ-market-structures',
  '5-2-1': 'econ-market-structures',
  '5-2-3': 'econ-market-structures',
  '5-2-5': 'econ-money-inflation-tax',
  '5-2-6': 'econ-money-inflation-tax',
  '5-3-0': 'econ-money-inflation-tax',
  '5-3-1': 'econ-money-inflation-tax',
  '5-3-2': 'econ-money-inflation-tax',
  '5-3-4': 'econ-money-inflation-tax',
  // CRS (4 -> 18 topics)
  '6-1-1': 'crs-prophets-covenant',
  '6-1-2': 'crs-prophets-covenant',
  '6-1-3': 'crs-prophets-covenant',
  '6-1-4': 'crs-prophets-covenant',
  '6-2-1': 'crs-prophets-covenant',
  '6-2-2': 'crs-prophets-covenant',
  '6-2-3': 'crs-prophets-covenant',
  '6-2-4': 'crs-prophets-covenant',
  '6-2-5': 'crs-prophets-covenant',
  '6-2-6': 'crs-gospels-parables-fruit',
  '6-2-7': 'crs-gospels-parables-fruit',
  '6-3-0': 'crs-gospels-parables-fruit',
  '6-3-1': 'crs-gospels-parables-fruit',
  '6-3-2': 'crs-gospels-parables-fruit',
  '6-3-5': 'crs-gospels-parables-fruit',
  '6-3-6': 'crs-gospels-parables-fruit',
  // Igbo (2 -> 10 topics)
  '7-1-2': 'igbo-grammar-conjugator',
  '7-1-3': 'igbo-grammar-conjugator',
  '7-2-0': 'igbo-grammar-conjugator',
  '7-2-1': 'igbo-numbers-omenala',
  '7-2-3': 'igbo-numbers-omenala',
  '7-2-4': 'igbo-numbers-omenala',
  '7-3-3': 'igbo-numbers-omenala',
  '7-3-4': 'igbo-numbers-omenala',
  // Agricultural Science (3 -> 11 topics)
  '8-1-4': 'agric-farm-tools-accounts',
  '8-1-5': 'agric-crop-rotation',
  '8-2-0': 'agric-crop-rotation',
  '8-2-1': 'agric-crop-rotation',
  '8-2-2': 'agric-crop-rotation',
  '8-3-0': 'agric-farm-tools-accounts',
  '8-3-1': 'agric-farm-tools-accounts',
  '8-3-6': 'agric-farm-tools-accounts',
};

function applyEnrichment(lesson: TopicLesson): TopicLesson {
  const extra = ALL_ENRICHMENTS[lesson.topicId];
  const diagramId = lesson.diagramId ?? EXTRA_DIAGRAM_MAP[lesson.topicId];
  if (!extra) return diagramId ? { ...lesson, diagramId } : lesson;
  return {
    ...lesson,
    diagramId,
    readMinutes: lesson.readMinutes + (extra.extraMinutes ?? 2),
    definitions: extra.definitions
      ? [...(lesson.definitions ?? []), ...extra.definitions]
      : lesson.definitions,
    sections: [...lesson.sections, ...extra.sections],
    examTraps: extra.examTraps ? [...lesson.examTraps, ...extra.examTraps] : lesson.examTraps,
  };
}

const BASE_LESSONS: TopicLesson[] = [
  ...BIO_SS1_PART_1,
  ...BIO_SS1_PART_2,
  ...BIO_SS2_PART_1,
  ...BIO_SS2_PART_2,
  ...BIO_SS3_PART_1,
  ...BIO_SS3_PART_2,
  ...CHEM_SS1_PART_1,
  ...CHEM_SS1_PART_2,
  ...CHEM_SS2_PART_1,
  ...CHEM_SS2_PART_2,
  ...CHEM_SS2_PART_3,
  ...CHEM_SS3_PART_1,
  ...CHEM_SS3_PART_2,
  ...PHYS_SS1_PART_1,
  ...PHYS_SS1_PART_2,
  ...PHYS_SS2_PART_1,
  ...PHYS_SS2_PART_2,
  ...PHYS_SS3_PART_1,
  ...PHYS_SS3_PART_2,
  ...MATH_SS1_PART_1,
  ...MATH_SS1_PART_2,
  ...MATH_SS2_PART_1,
  ...MATH_SS2_PART_2,
  ...MATH_SS3_PART_1,
  ...MATH_SS3_PART_2,
  ...ENG_SS1,
  ...ENG_SS2,
  ...ENG_SS3,
  ...ECON_SS1,
  ...ECON_SS2,
  ...ECON_SS3,
  ...CRS_SS1,
  ...CRS_SS2,
  ...CRS_SS3,
  ...CIVIC_SS1,
  ...CIVIC_SS2,
  ...CIVIC_SS3,
  ...IGBO_SS1,
  ...IGBO_SS2,
  ...IGBO_SS3,
  ...AGRIC_SS1,
  ...AGRIC_SS2,
  ...AGRIC_SS3,
  ...LIVESTOCK_SS1,
  ...LIVESTOCK_SS2,
  ...LIVESTOCK_SS3,
  ...DIGITAL_SS1,
  ...DIGITAL_SS2,
  ...DIGITAL_SS3,
];

export const ALL_LESSONS: TopicLesson[] = BASE_LESSONS.map(applyEnrichment);

export const LESSON_MAP: Record<string, TopicLesson> = Object.fromEntries(
  ALL_LESSONS.map((lesson) => [lesson.topicId, lesson])
);

export function hasLesson(topicId: string): boolean {
  return Boolean(LESSON_MAP[topicId]);
}

export function getLesson(topicId: string): TopicLesson | undefined {
  return LESSON_MAP[topicId];
}

export function getSubjectLessonCount(subIndex: number): number {
  const subject = SUBJECTS[subIndex];
  if (!subject) return 0;
  return subject.ss.flat().filter((t) => Boolean(LESSON_MAP[t.id])).length;
}

export interface MixedQuizItem extends QuizQuestion {
  topicId: string;
  topicName: string;
  ssLevel: 1 | 2 | 3;
  subIndex: number;
}

const QUESTION_MAP: Record<string, MixedQuizItem> = {};
for (const subject of SUBJECTS) {
  for (const topic of subject.ss.flat()) {
    const lesson = LESSON_MAP[topic.id];
    if (!lesson) continue;
    for (const q of lesson.quiz) {
      QUESTION_MAP[q.id] = {
        ...q,
        topicId: topic.id,
        topicName: topic.name,
        ssLevel: topic.ssLevel,
        subIndex: subject.index,
      };
    }
  }
}

export function getQuestionById(questionId: string): MixedQuizItem | undefined {
  return QUESTION_MAP[questionId];
}

export function getSubjectQuestionCount(subIndex: number, ssFilter: 0 | 1 | 2 | 3 = 0): number {
  const subject = SUBJECTS[subIndex];
  if (!subject) return 0;
  let total = 0;
  for (const topic of subject.ss.flat()) {
    if (ssFilter !== 0 && topic.ssLevel !== ssFilter) continue;
    const lesson = LESSON_MAP[topic.id];
    if (lesson) total += lesson.quiz.length;
  }
  return total;
}

function shuffleInPlace<T>(items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

export function buildSubjectMixedQuiz(subIndex: number, count = 10): MixedQuizItem[] {
  const subject = SUBJECTS[subIndex];
  if (!subject) return [];

  const pool: MixedQuizItem[] = [];
  for (const topic of subject.ss.flat()) {
    const lesson = LESSON_MAP[topic.id];
    if (!lesson) continue;
    for (const q of lesson.quiz) {
      pool.push({
        ...q,
        topicId: topic.id,
        topicName: topic.name,
        ssLevel: topic.ssLevel,
        subIndex: subject.index,
      });
    }
  }

  shuffleInPlace(pool);
  return pool.slice(0, Math.min(count, pool.length));
}

export function buildCbtExamQuestions(
  subjectIndices: number[],
  perSubjectCount: number,
  ssFilter: 0 | 1 | 2 | 3 = 0
): MixedQuizItem[] {
  const examQuestions: MixedQuizItem[] = [];
  for (const subIndex of subjectIndices) {
    const subject = SUBJECTS[subIndex];
    if (!subject) continue;
    const pool: MixedQuizItem[] = [];
    for (const topic of subject.ss.flat()) {
      if (ssFilter !== 0 && topic.ssLevel !== ssFilter) continue;
      const lesson = LESSON_MAP[topic.id];
      if (!lesson) continue;
      for (const q of lesson.quiz) {
        pool.push({
          ...q,
          topicId: topic.id,
          topicName: topic.name,
          ssLevel: topic.ssLevel,
          subIndex: subject.index,
        });
      }
    }
    shuffleInPlace(pool);
    examQuestions.push(...pool.slice(0, Math.min(perSubjectCount, pool.length)));
  }
  return examQuestions;
}

