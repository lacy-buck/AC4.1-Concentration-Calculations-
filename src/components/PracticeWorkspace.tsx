import React from 'react';
import { RefreshCw, RotateCcw } from 'lucide-react';
import {
  ChemProblem,
  CoreTopicId,
  DifficultyFilter,
  PracticeStats,
  TopicId,
} from '../types/chemistry';
import { ProblemCard } from './ProblemCard';

interface PracticeWorkspaceProps {
  activeTopic: TopicId;
  difficulty: DifficultyFilter;
  problem: ChemProblem;
  stats: PracticeStats;
  onChangeDifficulty: (diff: DifficultyFilter) => void;
  onNextProblem: () => void;
  onResultSubmitted: (result: {
    isCorrect: boolean;
    userInput: string;
    parsedValue: number;
  }) => void;
  onResetStats: () => void;
  onOpenEngagement: () => void;
}

const TOPIC_TITLES: Record<TopicId, { title: string; subtitle: string }> = {
  molarity: {
    title: 'Molarity Calculations',
    subtitle: 'Solve for concentration (M), solute mass (g), and solution volume (mL).',
  },
  titration: {
    title: 'Titration Stoichiometry',
    subtitle: 'Determine unknown acid or base concentrations using balanced mole ratios.',
  },
  'ppm-ppb': {
    title: 'Ion ppm & ppb Conversions',
    subtitle: 'Convert aqueous ion concentrations from molarity into parts per million (mg/L) and billion (µg/L).',
  },
  all: {
    title: 'Mixed Solution Chemistry Practice',
    subtitle: 'Randomized molarity, titration stoichiometry, and ion ppm/ppb problems.',
  },
};

const TOPIC_LABELS: Record<CoreTopicId, string> = {
  molarity: 'Molarity',
  titration: 'Titration',
  'ppm-ppb': 'ppm & ppb',
};

const DIFFICULTY_OPTIONS: { id: DifficultyFilter; label: string }[] = [
  { id: 'level1', label: 'Level 1' },
  { id: 'level2', label: 'Level 2' },
  { id: 'all', label: 'All Levels' },
];

export const PracticeWorkspace: React.FC<PracticeWorkspaceProps> = ({
  activeTopic,
  difficulty,
  problem,
  stats,
  onChangeDifficulty,
  onNextProblem,
  onResultSubmitted,
  onResetStats,
  onOpenEngagement,
}) => {
  const headerInfo = TOPIC_TITLES[activeTopic];
  const overallAccuracy =
    stats.totalAttempted > 0
      ? Math.round((stats.totalCorrect / stats.totalAttempted) * 100)
      : null;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Workspace header & controls toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {headerInfo.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            {headerInfo.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {/* Segmented level selector */}
          <div
            role="group"
            aria-label="Difficulty level"
            className="inline-flex items-center p-1 bg-slate-200/70 rounded-xl"
          >
            {DIFFICULTY_OPTIONS.map((opt) => {
              const active = difficulty === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeDifficulty(opt.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onNextProblem}
            className="h-9 px-3.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>New Problem</span>
          </button>
        </div>
      </div>

      {/* Main 2-column workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <ProblemCard
            problem={problem}
            onResultSubmitted={onResultSubmitted}
            onNextProblem={onNextProblem}
          />
        </div>

        {/* Right sidebar: Session Progress */}
        <aside className="lg:col-span-4 space-y-6">
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900">
                Practice Progress
              </h2>
              {stats.totalAttempted > 0 && (
                <button
                  type="button"
                  onClick={onResetStats}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800 inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3 border-y border-slate-100 py-4">
              <div>
                <div className="text-xs text-slate-500">Solved</div>
                <div className="font-mono tabular-nums text-xl font-semibold text-slate-900 mt-0.5">
                  {stats.totalCorrect}/{stats.totalAttempted}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Accuracy</div>
                <div className="font-mono tabular-nums text-xl font-semibold text-slate-900 mt-0.5">
                  {overallAccuracy !== null ? `${overallAccuracy}%` : '—'}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Streak</div>
                <div className="font-mono tabular-nums text-xl font-semibold text-sky-700 mt-0.5">
                  {stats.currentStreak}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-600">
                Accuracy by Topic
              </div>
              <div className="space-y-2.5">
                {(['molarity', 'titration', 'ppm-ppb'] as CoreTopicId[]).map(
                  (tid) => {
                    const row = stats.byTopic[tid];
                    const pct =
                      row.attempted > 0
                        ? Math.round((row.correct / row.attempted) * 100)
                        : 0;
                    return (
                      <div key={tid} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-700">
                            {TOPIC_LABELS[tid]}
                          </span>
                          <span className="font-mono tabular-nums text-slate-500">
                            {row.attempted > 0
                              ? `${row.correct}/${row.attempted} (${pct}%)`
                              : '0 attempted'}
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-sky-600 rounded-full transition-transform duration-200 origin-left"
                            style={{
                              width: `${row.attempted > 0 ? pct : 0}%`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            {stats.totalAttempted > 0 && (
              <div className="pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onOpenEngagement}
                  className="text-xs font-semibold text-sky-700 hover:text-sky-800 hover:underline focus-visible:outline-none focus-visible:underline"
                >
                  Open Engagement Tab to download PDF →
                </button>
              </div>
            )}
          </section>

          <section className="bg-slate-100/80 border border-slate-200 rounded-2xl p-5 space-y-2">
            <h3 className="text-sm font-semibold text-slate-900">
              Quick Check Strategy
            </h3>
            <ul className="text-xs text-slate-600 space-y-1.5 leading-relaxed list-disc list-inside">
              <li>Convert all volumes in mL to L before using M = n / V.</li>
              <li>
                In titration problems, check the balanced equation coefficients
                before finding unknown moles.
              </li>
              <li>
                For ion ppm/ppb, account for dissociation stoichiometry and use
                the ion&apos;s molar mass (1 ppm = 1 mg/L, 1 ppb = 1 µg/L).
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </main>
  );
};
