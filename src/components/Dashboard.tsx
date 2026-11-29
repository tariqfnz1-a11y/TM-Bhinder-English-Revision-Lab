import { useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  Languages,
  Lightbulb,
  MessageSquareQuote,
  Moon,
  PenTool,
  Play,
  Search,
  Star,
  Sun,
  Timer,
  Zap,
} from 'lucide-react';
import { DASHBOARD_SECTIONS } from '../data/dashboardSections';
import {
  CardTone,
  DashboardSectionCard,
  RevisionProgressState,
  SectionCategory,
  SectionId,
} from '../types/revision';
import { searchRevisionTopics } from '../utils/topicSearch';

interface DashboardProps {
  progress: RevisionProgressState;
  overallPercent: number;
  completedSectionsCount: number;
  totalSectionsCount: number;
  maxStars: number;
  onSelectSection: (section: SectionId) => void;
  onToggleTheme: () => void;
}

const CATEGORY_FILTERS: { id: SectionCategory; label: string }[] = [
  { id: 'all', label: 'All Modules' },
  { id: 'textbook', label: 'Textbook & Summary' },
  { id: 'writing', label: 'Essays & Translation' },
  { id: 'grammar', label: 'Grammar Lab' },
  { id: 'assessment', label: 'Tests & Revision' },
];

const ICON_MAP: Record<DashboardSectionCard['iconName'], typeof BookOpen> = {
  BookOpen,
  FileText,
  PenTool,
  Languages,
  ArrowLeftRight,
  Compass,
  MessageSquareQuote,
  Zap,
  ClipboardCheck,
  Timer,
  Award,
};

function getToneClasses(tone: CardTone) {
  switch (tone) {
    case 'navy':
      return {
        iconBox: 'bg-[#0f294a] text-white dark:bg-sky-700',
        accentText: 'text-[#0f294a] dark:text-sky-300',
        progressBar: 'bg-[#0f294a] dark:bg-sky-400',
        cardBorder: 'hover:border-[#0f294a]/40 dark:hover:border-sky-500/50',
      };
    case 'sky':
      return {
        iconBox: 'bg-sky-600 text-white dark:bg-sky-500',
        accentText: 'text-sky-700 dark:text-sky-300',
        progressBar: 'bg-sky-600 dark:bg-sky-400',
        cardBorder: 'hover:border-sky-400 dark:hover:border-sky-500/50',
      };
    case 'teal':
      return {
        iconBox: 'bg-teal-600 text-white dark:bg-teal-500',
        accentText: 'text-teal-700 dark:text-teal-300',
        progressBar: 'bg-teal-600 dark:bg-teal-400',
        cardBorder: 'hover:border-teal-400 dark:hover:border-teal-500/50',
      };
    case 'orange':
      return {
        iconBox: 'bg-orange-600 text-white dark:bg-orange-500',
        accentText: 'text-orange-700 dark:text-orange-300',
        progressBar: 'bg-orange-600 dark:bg-orange-400',
        cardBorder: 'hover:border-orange-400 dark:hover:border-orange-500/50',
      };
    case 'amber':
      return {
        iconBox: 'bg-amber-500 text-slate-950 dark:bg-amber-400',
        accentText: 'text-amber-700 dark:text-amber-300',
        progressBar: 'bg-amber-500 dark:bg-amber-400',
        cardBorder: 'hover:border-amber-400 dark:hover:border-amber-500/50',
      };
  }
}

export function Dashboard({
  progress,
  overallPercent,
  completedSectionsCount,
  totalSectionsCount,
  maxStars,
  onSelectSection,
  onToggleTheme,
}: DashboardProps) {
  const [filter, setFilter] = useState<SectionCategory>('all');
  const [quickSearch, setQuickSearch] = useState('');

  const quickHits = searchRevisionTopics(quickSearch);

  const lastVisitedMeta = progress.lastActiveSection
    ? DASHBOARD_SECTIONS.find((c) => c.id === progress.lastActiveSection)
    : undefined;

  const visibleCards =
    filter === 'all'
      ? DASHBOARD_SECTIONS
      : DASHBOARD_SECTIONS.filter((card) => card.category === filter);

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sky-100/70 blur-3xl dark:bg-sky-900/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-teal-100/50 blur-3xl dark:bg-teal-900/15"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-extrabold uppercase tracking-widest text-sky-700 dark:text-sky-400">
                Class 10 · Term 1 · BISE Lahore
              </p>
              <span
                dir="rtl"
                className="font-urdu text-sm font-semibold text-teal-700 dark:text-teal-300"
              >
                دہم جماعت · پہلی سہ ماہی · ڈیجیٹل کلاس روم
              </span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#0f294a] sm:text-4xl dark:text-white">
              TM Bhinder – English Revision Lab
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Every syllabus topic includes three guided classroom modes:{' '}
              <strong className="text-sky-700 dark:text-sky-300">LEARN</strong> (simple
              explanations &amp; examples),{' '}
              <strong className="text-amber-700 dark:text-amber-300">REMEMBER</strong> (memory
              tricks &amp; flashcards), and{' '}
              <strong className="text-teal-700 dark:text-teal-300">PRACTISE</strong> (instant
              feedback).
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:min-w-[300px]">
            <div className="rounded-2xl border border-sky-200/80 bg-sky-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/80">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0f294a] dark:text-sky-300">
                  Term 1 Readiness
                </span>
                <span className="font-mono-num text-lg font-extrabold text-teal-700 dark:text-teal-400">
                  {overallPercent}%
                </span>
              </div>

              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-white dark:bg-slate-900">
                <div
                  className="h-full rounded-full bg-teal-600 transition-all duration-500 dark:bg-teal-400"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-500" aria-hidden="true" />
                  <span className="font-mono-num">
                    {progress.totalStars} / {maxStars}
                  </span>{' '}
                  Stars
                </span>
                <span className="font-mono-num">
                  {completedSectionsCount} / {totalSectionsCount} Topics Done
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onSelectSection('practice-tests')}
                className="flex-1 rounded-xl bg-[#0f294a] px-4 py-2.5 text-center text-sm font-bold text-white transition hover:bg-sky-900 dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                Start Practice Test
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${progress.theme === 'light' ? 'dark' : 'light'} mode`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {progress.theme === 'light' ? (
                  <>
                    <Moon className="h-4 w-4 text-[#0f294a]" aria-hidden="true" />
                    <span>Dark</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
                    <span>Light</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Continue Where You Stopped Banner (when local progress exists) */}
      {lastVisitedMeta && (
        <div className="flex flex-col gap-3 rounded-2xl border border-teal-200 bg-teal-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-teal-900/50 dark:bg-teal-950/25">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-teal-800 dark:text-teal-300">
              CONTINUE WHERE YOU STOPPED · SAVED IN THIS BROWSER
            </p>
            <p className="mt-0.5 text-sm font-bold text-[#0f294a] dark:text-white">
              Last opened: {lastVisitedMeta.title}{' '}
              <span className="font-normal text-slate-600 dark:text-slate-300">
                ({lastVisitedMeta.boardWeight})
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectSection(lastVisitedMeta.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-teal-700"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              Resume {lastVisitedMeta.shortTitle}
            </button>
            <button
              type="button"
              onClick={() => onSelectSection('progress')}
              className="rounded-xl border border-teal-300 bg-white px-3.5 py-2 text-xs font-bold text-teal-800 hover:bg-teal-50 dark:border-teal-800 dark:bg-slate-900 dark:text-teal-300"
            >
              View Progress &amp; Teacher Tools
            </button>
          </div>
        </div>
      )}

      {/* Topic Finder & Category Filter Bar */}
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#0f294a] dark:text-white">
              Interactive Learning Modules
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Select a colourful module card or search below to jump straight to any Term 1 topic.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter dashboard modules"
            className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            {CATEGORY_FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'bg-[#0f294a] text-white dark:bg-sky-600'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inline Topic Search Box */}
        <div className="relative">
          <label htmlFor="dashboard-topic-finder" className="sr-only">
            Locate any Term 1 topic, word pair, or preposition
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="dashboard-topic-finder"
            type="search"
            value={quickSearch}
            onChange={(e) => setQuickSearch(e.target.value)}
            placeholder="Locate a topic, essay, pair of words (e.g. 'Libraries', 'abide', 'birth', 'Narration')..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 shadow-2xs placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />

          {quickSearch.trim().length > 0 && (
            <div className="mt-2 rounded-2xl border border-sky-200 bg-white p-3 shadow-md dark:border-slate-700 dark:bg-slate-900">
              {quickHits.length > 0 ? (
                <div className="grid gap-2 sm:grid-cols-2">
                  {quickHits.map((hit) => (
                    <button
                      key={hit.id}
                      type="button"
                      onClick={() => {
                        setQuickSearch('');
                        onSelectSection(hit.targetSection);
                      }}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-left transition hover:border-sky-400 hover:bg-sky-50 dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-sky-500"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#0f294a] dark:text-white">
                          {hit.title}
                        </p>
                        {hit.urduTitle && (
                          <p
                            dir="rtl"
                            className="font-urdu truncate text-xs text-sky-700 dark:text-sky-300"
                          >
                            {hit.urduTitle}
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 text-[11px] font-extrabold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                        {hit.sectionLabel} →
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No Term 1 topic matched "{quickSearch}". Try searching "Unit 1", "Courtesy",
                  "agree", or "Narration".
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 10 Dashboard Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleCards.map((card) => {
          const Icon = ICON_MAP[card.iconName];
          const tone = getToneClasses(card.tone);

          const isProgressCard = card.id === 'progress';
          const sectionRec = card.id === 'progress' ? null : progress.sections[card.id];
          const pct = isProgressCard
            ? overallPercent
            : sectionRec
              ? Math.round((sectionRec.completedItems / Math.max(1, sectionRec.totalItems)) * 100)
              : 0;
          const stars = isProgressCard
            ? overallPercent >= 80
              ? 3
              : overallPercent >= 40
                ? 2
                : 1
            : (sectionRec?.starsEarned ?? 0);
          const isCompleted = isProgressCard
            ? completedSectionsCount === totalSectionsCount && totalSectionsCount > 0
            : Boolean(sectionRec?.completed);

          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectSection(card.id)}
              className={`group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:border-slate-800 dark:bg-slate-900 ${tone.cardBorder}`}
            >
              <div>
                {/* Top Icon + Weight + Completion Badge */}
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-xs ${tone.iconBox}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="flex flex-col items-end text-right">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {card.boardWeight}
                    </span>
                    <span
                      className={`mt-1 inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold ${
                        isCompleted
                          ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300'
                          : pct > 0
                            ? 'bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                            : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {isCompleted && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                      {isCompleted ? 'Completed' : pct > 0 ? 'In Progress' : 'Ready to Learn'}
                    </span>
                  </div>
                </div>

                {/* Title & Bilingual Urdu Subtitle */}
                <h3 className="mt-4 text-lg font-extrabold tracking-tight text-[#0f294a] group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-300">
                  {card.title}
                </h3>
                {card.urduTitle && (
                  <p
                    dir="rtl"
                    className="font-urdu mt-0.5 text-right text-sm font-semibold text-sky-700 dark:text-sky-300"
                  >
                    {card.urduTitle}
                  </p>
                )}
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {card.subtitle}
                </p>

                {/* Yellow Memory Tip Box */}
                <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50/90 px-3 py-2.5 text-xs text-amber-950 dark:bg-amber-950/35 dark:text-amber-200">
                  <Lightbulb
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <span>{card.memoryTip}</span>
                </div>
              </div>

              {/* Bottom Progress Bar + Stars */}
              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
                  <span className="font-mono-num">
                    {isProgressCard
                      ? `${completedSectionsCount}/${totalSectionsCount} Topics`
                      : `${sectionRec?.completedItems ?? 0}/${sectionRec?.totalItems ?? card.targetItems} Items`}
                  </span>
                  <span className={`font-mono-num font-bold ${tone.accentText}`}>{pct}%</span>
                </div>

                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${tone.progressBar}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-1" aria-label={`${stars} of 3 stars earned`}>
                    {[1, 2, 3].map((starIndex) => (
                      <Star
                        key={starIndex}
                        className={`h-4 w-4 ${
                          starIndex <= stars
                            ? 'fill-amber-400 text-amber-500'
                            : 'text-slate-300 dark:text-slate-700'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0f294a] transition group-hover:translate-x-0.5 dark:text-sky-300">
                    Learn · Remember · Practise
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
