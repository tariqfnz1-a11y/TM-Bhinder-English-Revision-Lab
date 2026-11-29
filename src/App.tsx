import { useState } from 'react';
import { ArrowLeft, Star } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { EssaysModule } from './components/modules/EssaysModule';
import { ExamSimulatorModule } from './components/modules/ExamSimulatorModule';
import { MyProgressModule } from './components/modules/MyProgressModule';
import { NarrationModule } from './components/modules/NarrationModule';
import { PairOfWordsModule } from './components/modules/PairOfWordsModule';
import { PracticeTestsModule } from './components/modules/PracticeTestsModule';
import { PrepositionsModule } from './components/modules/PrepositionsModule';
import { QuickRevisionModule } from './components/modules/QuickRevisionModule';
import { SummaryModule } from './components/modules/SummaryModule';
import { TranslationModule } from './components/modules/TranslationModule';
import { UnitsModule } from './components/modules/UnitsModule';
import { DASHBOARD_SECTIONS } from './data/dashboardSections';
import { useRevisionProgress } from './hooks/useRevisionProgress';
import { SectionId } from './types/revision';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('dashboard');
  const {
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
    totalSectionsCount,
    overallPercent,
    maxStars,
  } = useRevisionProgress();

  const navigateTo = (section: SectionId) => {
    setActiveSection(section);
    if (section !== 'dashboard' && section !== 'progress') {
      recordVisitedSection(section);
      recordModeVisit(section, section === 'practice-tests' ? 'practise' : 'learn');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeMeta = DASHBOARD_SECTIONS.find((s) => s.id === activeSection);

  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc] text-slate-900 dark:bg-[#0b1324] dark:text-slate-100">
      <Navbar
        activeSection={activeSection}
        progress={state}
        onNavigate={navigateTo}
        onToggleTheme={toggleTheme}
      />

      {/* Lightweight Breadcrumb Strip when inside any module */}
      {activeSection !== 'dashboard' && (
        <div className="border-b border-slate-200 bg-white/80 backdrop-blur-xs print:hidden dark:border-slate-800 dark:bg-slate-900/80">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo('dashboard')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-[#0f294a] hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Dashboard
              </button>
              {activeMeta && (
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {activeMeta.title} · {activeMeta.boardWeight}
                </span>
              )}
            </div>

            <div className="flex items-center gap-4">
              <span className="font-mono-num inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
                {state.totalStars}/{maxStars} Stars
              </span>
              <span className="font-mono-num text-xs font-bold text-teal-700 dark:text-teal-400">
                {overallPercent}% Overall
              </span>
            </div>
          </div>
        </div>
      )}

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-7 sm:px-6 lg:px-8">
        {activeSection === 'dashboard' && (
          <Dashboard
            progress={state}
            overallPercent={overallPercent}
            completedSectionsCount={completedSectionsCount}
            totalSectionsCount={totalSectionsCount}
            maxStars={maxStars}
            onSelectSection={navigateTo}
            onToggleTheme={toggleTheme}
          />
        )}

        {activeSection === 'units' && (
          <UnitsModule
            isCompleted={state.sections.units.completed}
            visitedModes={state.sections.units.modesVisited ?? []}
            completedItems={state.sections.units.completedItems}
            totalItems={state.sections.units.totalItems}
            onModeVisit={(m) => recordModeVisit('units', m)}
            onRecordAnswer={(itemId, isCorrect) =>
              recordItemActivity('units', itemId, isCorrect)
            }
            onToggleComplete={() => toggleSectionCompleted('units')}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === 'summary' && (
          <SummaryModule
            isCompleted={state.sections.summary.completed}
            visitedModes={state.sections.summary.modesVisited ?? []}
            completedItems={state.sections.summary.completedItems}
            totalItems={state.sections.summary.totalItems}
            onModeVisit={(m) => recordModeVisit('summary', m)}
            onRecordAnswer={(itemId, isCorrect) =>
              recordItemActivity('summary', itemId, isCorrect)
            }
            onToggleComplete={() => toggleSectionCompleted('summary')}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === 'essays' && (
          <EssaysModule
            isCompleted={state.sections.essays.completed}
            visitedModes={state.sections.essays.modesVisited ?? []}
            completedItems={state.sections.essays.completedItems}
            totalItems={state.sections.essays.totalItems}
            essayNotes={state.essayNotes}
            onModeVisit={(m) => recordModeVisit('essays', m)}
            onSaveNote={saveEssayNote}
            onRecordPractice={(itemId) => recordItemActivity('essays', itemId, true)}
            onToggleComplete={() => toggleSectionCompleted('essays')}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === 'translation' && (
          <TranslationModule
            isCompleted={state.sections.translation.completed}
            visitedModes={state.sections.translation.modesVisited ?? []}
            completedItems={state.sections.translation.completedItems}
            totalItems={state.sections.translation.totalItems}
            essayNotes={state.essayNotes}
            onModeVisit={(m) => recordModeVisit('translation', m)}
            onSaveDraft={saveEssayNote}
            onRecordPractice={(itemId) => recordItemActivity('translation', itemId, true)}
            onToggleComplete={() => toggleSectionCompleted('translation')}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === 'pair-of-words' && (
          <PairOfWordsModule
            isCompleted={state.sections['pair-of-words'].completed}
            visitedModes={state.sections['pair-of-words'].modesVisited ?? []}
            completedItems={state.sections['pair-of-words'].completedItems}
            totalItems={state.sections['pair-of-words'].totalItems}
            onModeVisit={(m) => recordModeVisit('pair-of-words', m)}
            onRecordAnswer={(itemId, isCorrect) =>
              recordItemActivity('pair-of-words', itemId, isCorrect)
            }
            onToggleComplete={() => toggleSectionCompleted('pair-of-words')}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === 'prepositions' && (
          <PrepositionsModule
            isCompleted={state.sections.prepositions.completed}
            visitedModes={state.sections.prepositions.modesVisited ?? []}
            completedItems={state.sections.prepositions.completedItems}
            totalItems={state.sections.prepositions.totalItems}
            onModeVisit={(m) => recordModeVisit('prepositions', m)}
            onRecordAnswer={(itemId, isCorrect) =>
              recordItemActivity('prepositions', itemId, isCorrect)
            }
            onToggleComplete={() => toggleSectionCompleted('prepositions')}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === 'narration' && (
          <NarrationModule
            isCompleted={state.sections.narration.completed}
            visitedModes={state.sections.narration.modesVisited ?? []}
            completedItems={state.sections.narration.completedItems}
            totalItems={state.sections.narration.totalItems}
            onModeVisit={(m) => recordModeVisit('narration', m)}
            onRecordAnswer={(itemId, isCorrect) =>
              recordItemActivity('narration', itemId, isCorrect)
            }
            onToggleComplete={() => toggleSectionCompleted('narration')}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === 'quick-revision' && (
          <QuickRevisionModule
            isCompleted={state.sections['quick-revision'].completed}
            completedItems={state.sections['quick-revision'].completedItems}
            totalItems={state.sections['quick-revision'].totalItems}
            onRecordAnswer={(itemId, isCorrect) =>
              recordItemActivity('quick-revision', itemId, isCorrect)
            }
            onToggleComplete={() => toggleSectionCompleted('quick-revision')}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === 'practice-tests' && (
          <PracticeTestsModule
            isCompleted={state.sections['practice-tests'].completed}
            visitedModes={state.sections['practice-tests'].modesVisited ?? []}
            completedItems={state.sections['practice-tests'].completedItems}
            totalItems={state.sections['practice-tests'].totalItems}
            onModeVisit={(m) => recordModeVisit('practice-tests', m)}
            onRecordAnswer={(itemId, isCorrect, scorePercent) =>
              recordItemActivity('practice-tests', itemId, isCorrect, scorePercent)
            }
            onSessionCompleted={recordTestScore}
            onToggleComplete={() => toggleSectionCompleted('practice-tests')}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === 'exam-simulator' && (
          <ExamSimulatorModule
            isCompleted={state.sections['exam-simulator'].completed}
            visitedModes={state.sections['exam-simulator'].modesVisited ?? []}
            completedItems={state.sections['exam-simulator'].completedItems}
            totalItems={state.sections['exam-simulator'].totalItems}
            onModeVisit={(m) => recordModeVisit('exam-simulator', m)}
            onRecordAnswer={(itemId, isCorrect, scorePercent) =>
              recordItemActivity('exam-simulator', itemId, isCorrect, scorePercent)
            }
            onSessionCompleted={recordTestScore}
            onToggleComplete={() => toggleSectionCompleted('exam-simulator')}
            onNavigate={navigateTo}
          />
        )}

        {activeSection === 'progress' && (
          <MyProgressModule
            progress={state}
            overallPercent={overallPercent}
            completedSectionsCount={completedSectionsCount}
            totalSectionsCount={totalSectionsCount}
            maxStars={maxStars}
            onNavigate={navigateTo}
            onRecordPracticeAnswer={(itemId, isCorrect, scorePercent) =>
              recordItemActivity('practice-tests', itemId, isCorrect, scorePercent)
            }
            onRecordTestSession={recordTestScore}
            onResetAll={resetAllProgress}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
