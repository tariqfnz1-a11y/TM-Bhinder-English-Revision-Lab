import { useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { RevisionProgressState, SectionId } from '../types/revision';
import { searchRevisionTopics } from '../utils/topicSearch';

interface NavbarProps {
  activeSection: SectionId;
  progress: RevisionProgressState;
  onNavigate: (section: SectionId) => void;
  onToggleTheme: () => void;
}

const CLASSROOM_NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'dashboard', label: 'DASHBOARD' },
  { id: 'units', label: 'TEXTBOOK' },
  { id: 'essays', label: 'ESSAYS' },
  { id: 'translation', label: 'TRANSLATION' },
  { id: 'pair-of-words', label: 'PAIR OF WORDS' },
  { id: 'prepositions', label: 'PREPOSITIONS' },
  { id: 'narration', label: 'NARRATION' },
  { id: 'quick-revision', label: 'QUICK REVISION' },
  { id: 'practice-tests', label: 'PRACTICE TEST' },
  { id: 'exam-simulator', label: 'BOARD PATTERN' },
  { id: 'progress', label: 'MY PROGRESS' },
];

export function Navbar({
  activeSection,
  progress,
  onNavigate,
  onToggleTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const searchResults = searchRevisionTopics(searchQuery);

  const handleNavClick = (id: SectionId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    setSearchQuery('');
  };

  const isNavActive = (id: SectionId) => {
    if (id === 'units') return activeSection === 'units' || activeSection === 'summary';
    return activeSection === id;
  };

  const isSectionCompleted = (id: SectionId) => {
    if (id === 'dashboard' || id === 'progress') return false;
    if (id === 'units') {
      return progress.sections.units.completed && progress.sections.summary.completed;
    }
    return progress.sections[id]?.completed ?? false;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md print:hidden dark:border-slate-800 dark:bg-slate-950/95">
      {/* Top 3-Zone Header: Brand | Search | Theme + Mobile Trigger */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('dashboard')}
          className="flex items-center gap-3 rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0f294a] text-white shadow-sm dark:bg-sky-600">
            <BookOpenCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="whitespace-nowrap text-base font-extrabold tracking-tight text-[#0f294a] dark:text-white">
              TM Bhinder
            </span>
            <span className="whitespace-nowrap text-xs font-medium text-sky-700 dark:text-sky-300">
              English Revision Lab · Class 10
            </span>
          </span>
        </button>

        {/* Zone 2: Live Topic Search */}
        <div className="relative hidden max-w-md flex-1 md:block">
          <label htmlFor="classroom-topic-search" className="sr-only">
            Search topics, essays, word pairs, or prepositions
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="classroom-topic-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics, essays, pairs (e.g. Courtesy, brake, abide)..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />

          {searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-12 z-50 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">
              {searchResults.length > 0 ? (
                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                  {searchResults.map((hit) => (
                    <li key={hit.id}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(hit.targetSection)}
                        className="flex w-full items-start justify-between gap-3 rounded-xl px-3 py-2 text-left hover:bg-sky-50 dark:hover:bg-slate-800"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#0f294a] dark:text-white">
                            {hit.title}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {hit.detailText}
                          </p>
                        </div>
                        <span className="shrink-0 text-[11px] font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400">
                          {hit.sectionLabel}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-3 py-3 text-xs text-slate-500 dark:text-slate-400">
                  No matching Term 1 topic found for "{searchQuery}".
                </p>
              )}
            </div>
          )}
        </div>

        {/* Zone 3: Theme Toggle & Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${progress.theme === 'light' ? 'dark' : 'light'} appearance`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-[#0f294a] hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {progress.theme === 'light' ? (
              <>
                <Moon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            ) : (
              <>
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span className="hidden sm:inline">Light</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('exam-simulator')}
            className="hidden sm:inline-flex whitespace-nowrap rounded-xl bg-orange-600 px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider text-white shadow-xs transition hover:bg-orange-700"
          >
            Board Pattern
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 md:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Classroom 10-Item Navigation Rail (Desktop & Tablet) */}
      <nav
        aria-label="Classroom syllabus navigation"
        className="hidden border-t border-slate-100 bg-slate-50/90 md:block dark:border-slate-800/80 dark:bg-slate-900/90"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6 lg:px-8">
          {CLASSROOM_NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            const done = isSectionCompleted(item.id);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-extrabold tracking-wide transition ${
                  active
                    ? 'bg-[#0f294a] text-white shadow-2xs dark:bg-sky-600'
                    : 'text-slate-600 hover:bg-white hover:text-[#0f294a] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {done && (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${
                      active ? 'text-teal-300' : 'text-teal-600 dark:text-teal-400'
                    }`}
                    aria-label="Completed"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Navigation Drawer + Mobile Search */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="mb-3 relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search T1 topic..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          {searchQuery.trim().length > 0 && searchResults.length > 0 && (
            <div className="mb-3 rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-900">
              {searchResults.map((hit) => (
                <button
                  key={hit.id}
                  type="button"
                  onClick={() => handleNavClick(hit.targetSection)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-bold text-[#0f294a] hover:bg-white dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <span className="truncate">{hit.title}</span>
                  <span className="ml-2 shrink-0 text-sky-700 dark:text-sky-400">
                    {hit.sectionLabel}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-2 gap-1.5">
            {CLASSROOM_NAV_ITEMS.map((item) => {
              const active = isNavActive(item.id);
              const done = isSectionCompleted(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-extrabold transition ${
                    active
                      ? 'bg-[#0f294a] text-white dark:bg-sky-600'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <span>{item.label}</span>
                  {done && <CheckCircle2 className="h-3.5 w-3.5 text-teal-500" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
