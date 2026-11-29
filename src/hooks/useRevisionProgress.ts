import { useCallback, useEffect, useState } from 'react';
import { DASHBOARD_SECTIONS } from '../data/dashboardSections';
import {
  RecentTestRecord,
  RevisionProgressState,
  SectionId,
  SectionProgressRecord,
} from '../types/revision';

const STORAGE_KEY = 'tm_bhinder_revision_lab_v1';

type TrackableSectionId = Exclude<SectionId, 'dashboard' | 'progress'>;

function buildDefaultSections(): Record<TrackableSectionId, SectionProgressRecord> {
  const sections = {} as Record<TrackableSectionId, SectionProgressRecord>;
  for (const item of DASHBOARD_SECTIONS) {
    if (item.id !== 'progress') {
      sections[item.id] = {
        completedItems: 0,
        totalItems: item.targetItems,
        bestScore: 0,
        attempts: 0,
        completed: false,
        starsEarned: 0,
      };
    }
  }
  return sections;
}

function getInitialState(): RevisionProgressState {
  const defaultState: RevisionProgressState = {
    theme: 'light',
    sections: buildDefaultSections(),
    answeredIds: {},
    essayNotes: {},
    totalStars: 0,
    recentTestScores: [],
  };

  if (typeof window === 'undefined') {
    return defaultState;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<RevisionProgressState>;
    const mergedSections = buildDefaultSections();

    if (parsed.sections) {
      for (const key of Object.keys(mergedSections) as TrackableSectionId[]) {
        if (parsed.sections[key]) {
          mergedSections[key] = {
            ...mergedSections[key],
            ...parsed.sections[key],
          };
        }
      }
    }

    const totalStars = Object.values(mergedSections).reduce(
      (sum, rec) => sum + rec.starsEarned,
      0
    );

    const validLastSection =
      parsed.lastActiveSection && parsed.lastActiveSection in mergedSections
        ? parsed.lastActiveSection
        : undefined;

    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      sections: mergedSections,
      answeredIds: parsed.answeredIds ?? {},
      essayNotes: parsed.essayNotes ?? {},
      totalStars,
      recentTestScores: Array.isArray(parsed.recentTestScores) ? parsed.recentTestScores : [],
      lastActiveSection: validLastSection,
      lastActiveAt: parsed.lastActiveAt,
    };
  } catch {
    return defaultState;
  }
}

function computeStars(
  completedItems: number,
  totalItems: number,
  bestScore: number,
  completed: boolean
): number {
  if (completed && bestScore >= 80) return 3;
  if (completed || (completedItems >= Math.ceil(totalItems / 2) && bestScore >= 60)) return 2;
  if (completedItems > 0 || bestScore > 0) return 1;
  return 0;
}

export function useRevisionProgress() {
  const [state, setState] = useState<RevisionProgressState>(getInitialState);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors cleanly in restricted environments
    }
  }, [state]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const recordVisitedSection = useCallback((sectionId: TrackableSectionId) => {
    const nowIso = new Date().toISOString();
    setState((prev) => {
      const current = prev.sections[sectionId];
      if (!current) return prev;
      return {
        ...prev,
        lastActiveSection: sectionId,
        lastActiveAt: nowIso,
        sections: {
          ...prev.sections,
          [sectionId]: {
            ...current,
            lastVisitedAt: nowIso,
          },
        },
      };
    });
  }, []);

  const recordItemActivity = useCallback(
    (
      sectionId: TrackableSectionId,
      itemId: string,
      isCorrect?: boolean,
      scorePercent?: number
    ) => {
      setState((prev) => {
        const current = prev.sections[sectionId];
        if (!current) return prev;

        const nextAnswered = {
          ...prev.answeredIds,
          [itemId]: isCorrect ?? true,
        };

        const sectionPrefixMap: Record<TrackableSectionId, string> = {
          units: 'unit-item:',
          summary: 'summary-item:',
          essays: 'essay-item:',
          translation: 'trans-item:',
          'pair-of-words': 'pow-item:',
          prepositions: 'prep-item:',
          narration: 'nar-item:',
          'quick-revision': 'qr-item:',
          'practice-tests': 'pt-item:',
          'exam-simulator': 'sim-item:',
        };

        const prefix = sectionPrefixMap[sectionId];
        const countedInSection = Object.keys(nextAnswered).filter((k) =>
          k.startsWith(prefix)
        ).length;

        const completedItems = Math.min(
          current.totalItems,
          Math.max(current.completedItems, countedInSection)
        );
        const bestScore =
          typeof scorePercent === 'number'
            ? Math.max(current.bestScore, scorePercent)
            : Math.max(
                current.bestScore,
                Math.round((completedItems / Math.max(1, current.totalItems)) * 100)
              );

        const completed = current.completed || completedItems >= current.totalItems;
        const starsEarned = computeStars(
          completedItems,
          current.totalItems,
          bestScore,
          completed
        );

        const nowIso = new Date().toISOString();
        const updatedSections = {
          ...prev.sections,
          [sectionId]: {
            ...current,
            completedItems,
            bestScore,
            attempts: current.attempts + 1,
            completed,
            starsEarned,
            lastVisitedAt: nowIso,
          },
        };

        const totalStars = Object.values(updatedSections).reduce(
          (sum, rec) => sum + rec.starsEarned,
          0
        );

        return {
          ...prev,
          answeredIds: nextAnswered,
          sections: updatedSections,
          totalStars,
          lastActiveSection: sectionId,
          lastActiveAt: nowIso,
        };
      });
    },
    []
  );

  const recordModeVisit = useCallback(
    (sectionId: TrackableSectionId, mode: 'learn' | 'remember' | 'practise') => {
      const nowIso = new Date().toISOString();
      setState((prev) => {
        const current = prev.sections[sectionId];
        if (!current) return prev;
        const existing = current.modesVisited ?? [];
        const nextModes = existing.includes(mode) ? existing : [...existing, mode];
        return {
          ...prev,
          lastActiveSection: sectionId,
          lastActiveAt: nowIso,
          sections: {
            ...prev.sections,
            [sectionId]: {
              ...current,
              modesVisited: nextModes,
              lastVisitedAt: nowIso,
            },
          },
        };
      });
    },
    []
  );

  const recordTestScore = useCallback(
    (record: Omit<RecentTestRecord, 'id' | 'dateIso'>) => {
      const nowIso = new Date().toISOString();
      const entry: RecentTestRecord = {
        ...record,
        id: `test-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        dateIso: nowIso,
      };
      setState((prev) => ({
        ...prev,
        recentTestScores: [entry, ...(prev.recentTestScores ?? [])].slice(0, 15),
      }));
    },
    []
  );

  const toggleSectionCompleted = useCallback((sectionId: TrackableSectionId) => {
    setState((prev) => {
      const current = prev.sections[sectionId];
      if (!current) return prev;

      const nextCompleted = !current.completed;
      const completedItems = nextCompleted ? current.totalItems : current.completedItems;
      const bestScore = nextCompleted ? Math.max(current.bestScore, 85) : current.bestScore;
      const starsEarned = computeStars(
        completedItems,
        current.totalItems,
        bestScore,
        nextCompleted
      );

      const updatedSections = {
        ...prev.sections,
        [sectionId]: {
          ...current,
          completed: nextCompleted,
          completedItems,
          bestScore,
          starsEarned,
          lastVisitedAt: new Date().toISOString(),
        },
      };

      const totalStars = Object.values(updatedSections).reduce(
        (sum, rec) => sum + rec.starsEarned,
        0
      );

      return {
        ...prev,
        sections: updatedSections,
        totalStars,
      };
    });
  }, []);

  const saveEssayNote = useCallback((essayId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      essayNotes: {
        ...prev.essayNotes,
        [essayId]: note,
      },
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setState((prev) => ({
      theme: prev.theme,
      sections: buildDefaultSections(),
      answeredIds: {},
      essayNotes: {},
      totalStars: 0,
      recentTestScores: [],
      lastActiveSection: undefined,
      lastActiveAt: undefined,
    }));
  }, []);

  const sectionList = Object.values(state.sections);
  const completedSectionsCount = sectionList.filter((s) => s.completed).length;
  const totalCompletedItems = sectionList.reduce((acc, s) => acc + s.completedItems, 0);
  const totalTargetItems = sectionList.reduce((acc, s) => acc + s.totalItems, 0);
  const overallPercent =
    totalTargetItems > 0 ? Math.round((totalCompletedItems / totalTargetItems) * 100) : 0;
  const maxStars = sectionList.length * 3;

  return {
    state,
    toggleTheme,
    recordVisitedSection,
    recordItemActivity,
    recordModeVisit,
    recordTestScore,
    toggleSectionCompleted,
    saveEssayNote,
    resetAllProgress,
    completedSectionsCount,
    totalSectionsCount: sectionList.length,
    overallPercent,
    maxStars,
  };
}
