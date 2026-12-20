import { SUBJECTS, TOPIC_MAP } from './syllabus';
import { ALL_LESSONS } from './lessons';

export type ReferenceKind = 'definition' | 'formula' | 'trap' | 'mnemonic';

export interface ReferenceEntry {
  id: string;
  kind: ReferenceKind;
  title: string;
  body: string;
  context?: string;
  subIndex: number;
  ssLevel: 1 | 2 | 3;
  topicId: string;
  topicName: string;
  searchText: string;
}

const built: ReferenceEntry[] = [];

for (const lesson of ALL_LESSONS) {
  const topic = TOPIC_MAP[lesson.topicId];
  if (!topic) continue;
  const subName = SUBJECTS[topic.subIndex]?.shortName ?? '';
  const baseMeta = `${subName} ss${topic.ssLevel} ${topic.name}`.toLowerCase();

  // Textbook Definitions
  (lesson.definitions ?? []).forEach((def, idx) => {
    built.push({
      id: `def:${lesson.topicId}:${idx}`,
      kind: 'definition',
      title: def.term,
      body: def.definition,
      subIndex: topic.subIndex,
      ssLevel: topic.ssLevel,
      topicId: topic.id,
      topicName: topic.name,
      searchText: `${def.term} ${def.definition} ${baseMeta}`.toLowerCase(),
    });
  });

  // Formulas / Equations, Section Exam Traps & Mnemonics
  (lesson.sections ?? []).forEach((sec, idx) => {
    if (sec.equation) {
      const cleanTitle = sec.title.replace(/^\d+\.\s*/, '');
      const context = sec.paragraphs?.[0] ?? undefined;
      built.push({
        id: `eq:${lesson.topicId}:${idx}`,
        kind: 'formula',
        title: cleanTitle,
        body: sec.equation,
        context,
        subIndex: topic.subIndex,
        ssLevel: topic.ssLevel,
        topicId: topic.id,
        topicName: topic.name,
        searchText: `${cleanTitle} ${sec.equation} ${context ?? ''} ${baseMeta}`.toLowerCase(),
      });
    }

    if (sec.callout?.kind === 'exam-trap') {
      built.push({
        id: `ctrap:${lesson.topicId}:${idx}`,
        kind: 'trap',
        title: sec.callout.title,
        body: sec.callout.body,
        subIndex: topic.subIndex,
        ssLevel: topic.ssLevel,
        topicId: topic.id,
        topicName: topic.name,
        searchText: `${sec.callout.title} ${sec.callout.body} ${baseMeta}`.toLowerCase(),
      });
    } else if (sec.callout?.kind === 'mnemonic') {
      built.push({
        id: `mnem:${lesson.topicId}:${idx}`,
        kind: 'mnemonic',
        title: sec.callout.title,
        body: sec.callout.body,
        subIndex: topic.subIndex,
        ssLevel: topic.ssLevel,
        topicId: topic.id,
        topicName: topic.name,
        searchText: `${sec.callout.title} ${sec.callout.body} ${baseMeta}`.toLowerCase(),
      });
    }
  });

  // Lesson-level Exam Traps
  (lesson.examTraps ?? []).forEach((trap, idx) => {
    built.push({
      id: `trap:${lesson.topicId}:${idx}`,
      kind: 'trap',
      title: `${topic.name} · Exam Trap`,
      body: trap,
      subIndex: topic.subIndex,
      ssLevel: topic.ssLevel,
      topicId: topic.id,
      topicName: topic.name,
      searchText: `${trap} ${baseMeta}`.toLowerCase(),
    });
  });
}

export const REFERENCE_ENTRIES: ReferenceEntry[] = built;

export const REFERENCE_COUNTS = {
  all: REFERENCE_ENTRIES.length,
  definition: REFERENCE_ENTRIES.filter((e) => e.kind === 'definition').length,
  formula: REFERENCE_ENTRIES.filter((e) => e.kind === 'formula').length,
  trap: REFERENCE_ENTRIES.filter((e) => e.kind === 'trap').length,
  mnemonic: REFERENCE_ENTRIES.filter((e) => e.kind === 'mnemonic').length,
};
