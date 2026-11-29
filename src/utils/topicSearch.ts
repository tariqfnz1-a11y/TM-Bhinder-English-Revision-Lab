import { DASHBOARD_SECTIONS } from '../data/dashboardSections';
import {
  T1_ESSAYS,
  T1_NARRATION_RULES,
  T1_PAIR_OF_WORDS,
  T1_PREPOSITIONS,
  T1_TRANSLATION_PARAGRAPHS,
  T1_UNITS,
} from '../data/englishT1Content';
import { SectionId } from '../types/revision';

export interface SearchHit {
  id: string;
  title: string;
  urduTitle?: string;
  sectionLabel: string;
  targetSection: SectionId;
  detailText: string;
}

const ALL_SEARCH_HITS: SearchHit[] = (() => {
  const hits: SearchHit[] = [];

  for (const card of DASHBOARD_SECTIONS) {
    hits.push({
      id: `sec-${card.id}`,
      title: card.title,
      urduTitle: card.urduTitle,
      sectionLabel: card.shortTitle,
      targetSection: card.id,
      detailText: `${card.subtitle} ${card.boardWeight}`,
    });
  }

  for (const unit of T1_UNITS) {
    hits.push({
      id: unit.id,
      title: `Unit ${unit.unitNumber}: ${unit.title}`,
      urduTitle: unit.urduTitle,
      sectionLabel: 'TEXTBOOK',
      targetSection: 'units',
      detailText: unit.theme,
    });
    for (const term of unit.glossary) {
      hits.push({
        id: `${unit.id}-${term.word}`,
        title: `${term.word} (${term.partOfSpeech})`,
        sectionLabel: `Unit ${unit.unitNumber} Glossary`,
        targetSection: 'units',
        detailText: term.meaning,
      });
    }
  }

  for (const essay of T1_ESSAYS) {
    hits.push({
      id: essay.id,
      title: `Essay: ${essay.title}`,
      urduTitle: essay.urduTitle,
      sectionLabel: 'ESSAYS',
      targetSection: 'essays',
      detailText: essay.openingHook,
    });
  }

  for (const p of T1_TRANSLATION_PARAGRAPHS) {
    hits.push({
      id: p.id,
      title: p.title,
      sectionLabel: 'TRANSLATION',
      targetSection: 'translation',
      detailText: `${p.boardReference} · ${p.summaryCue}`,
    });
  }

  for (const pair of T1_PAIR_OF_WORDS) {
    hits.push({
      id: pair.id,
      title: `Pair #${pair.itemNumber}: ${pair.wordA} / ${pair.wordB}`,
      sectionLabel: 'PAIR OF WORDS',
      targetSection: 'pair-of-words',
      detailText: `${pair.meaningA} | ${pair.meaningB}`,
    });
  }

  for (const prep of T1_PREPOSITIONS) {
    hits.push({
      id: prep.id,
      title: `#${prep.itemNumber} ${prep.headword} ${prep.preposition}`,
      sectionLabel: 'PREPOSITIONS',
      targetSection: 'prepositions',
      detailText: prep.meaning,
    });
  }

  for (const rule of T1_NARRATION_RULES) {
    hits.push({
      id: rule.id,
      title: rule.ruleTitle,
      sectionLabel: 'NARRATION',
      targetSection: 'narration',
      detailText: rule.directRule,
    });
  }

  return hits;
})();

export function searchRevisionTopics(query: string): SearchHit[] {
  const clean = query.trim().toLowerCase();
  if (!clean) return [];

  return ALL_SEARCH_HITS.filter(
    (item) =>
      item.title.toLowerCase().includes(clean) ||
      item.sectionLabel.toLowerCase().includes(clean) ||
      item.detailText.toLowerCase().includes(clean) ||
      (item.urduTitle && item.urduTitle.includes(clean))
  ).slice(0, 8);
}
