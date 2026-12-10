import React from 'react';
import { RefreshCw, RotateCcw } from 'lucide-react';
import {
  ChemProblem,
  CoreTopicId,
  PracticeStats,
  PracticeTier,
  TopicId,
} from '../types/chemistry';
import { ProblemCard } from './ProblemCard';

interface PracticeWorkspaceProps {
  activeTopic: TopicId;
  activeTier: PracticeTier;
  practiceSet: ChemProblem[];
  problemIndex: number;
  completedIds: Record<string, boolean>;
  stats: PracticeStats;
  onSelectTier: (tier: PracticeTier) => void;
  onSelectProblemIndex: (index: number) => void;
  onNewPracticeSet: () => void;
  onNextProblem: () => void;
  onResultSubmitted: (result: {
    isCorrect: boolean;
    userInput: string;
    parsedValue: number;
    workSummary?: string;
    workIsValid: boolean;
    answerIsValid: boolean;
  }) => void;
  onResetStats: () => void;
  onOpenEngagement: () => void;
}

const TOPIC_TITLES: Record<TopicId, { title: string; subtitle: string }> = {
  molarity: {
    title: 'Molarity Calculations',
    subtitle: 'Find moles and liters step by step, then calculate molarity, mass, or volume.',
  },
  titration: {
    title: 'Titration Stoichiometry',
    subtitle: 'Pull out knowns and unknowns under the balanced equation, then solve in 3 steps.',
  },
  ppm: {
    title: 'Ion ppm Conversions',
    subtitle: 'Start with molarity and use dimensional analysis to convert to parts per million (mg/L).',
  },
  precipitation: {
    title: 'Cation Removal & Precipitation',
    subtitle: 'Write a balanced double replacement reaction to precipitate a cation, then solve for solid mass or solution volume.',
  },
  all: {
    title: 'Mixed Solution Chemistry Practice',
    subtitle: 'Mixed molarity, titration stoichiometry, ion ppm, and cation removal problems to work out on your own paper.',
  },
};

const TOPIC_LABELS: Record<CoreTopicId, string> = {
  molarity: 'Molarity',
  titration: 'Titration',
  ppm: 'ppm',
  precipitation: 'Cation Removal',
};

const TIERS: { id: PracticeTier; label: string; description: string }[] = [
  {
    id: 'foundational',
    label: 'Foundational',
    description: '3 guided problems with units pre-filled and step-by-step work boxes.',
  },
  {
    id: 'regular',
    label: 'Regular',
    description: '3 standard problems — work out on paper and enter your final answer with unit.',
  },
  {
    id: 'challenging',
    label: 'Challenging',
    description: '3 advanced problems with buret readings and scientific notation — work out on paper and enter your final answer with unit.',
  },
];

export const PracticeWorkspace: React.FC<PracticeWorkspaceProps> = ({
  activeTopic,
  activeTier,
  practiceSet,
  problemIndex,
  completedIds,
  stats,
  onSelectTier,
  onSelectProblemIndex,
  onNewPracticeSet,
  onNextProblem,
  onResultSubmitted,
  onResetStats,
  onOpenEngagement,
}) => {
  const headerInfo = TOPIC_TITLES[activeTopic];
  const problem = practiceSet[problemIndex] ?? practiceSet[0];
  const tierMeta = TIERS.find((t) => t.id === activeTier) ?? TIERS[0];
  const overallAccuracy =
    stats.totalAttempted > 0
      ? Math.round((stats.totalCorrect / stats.totalAttempted) * 100)
      : null;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Workspace header & tier selector */}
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
          {/* Foundational / Regular / Challenging selector */}
          <div
            role="group"
            aria-label="Practice difficulty tier"
            className="inline-flex items-center p-1 bg-slate-100 border border-slate-200 rounded-xl"
          >
            {TIERS.map((tier) => {
              const active = activeTier === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => onSelectTier(tier.id)}
                  aria-pressed={active}
                  className={`h-8 px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tier.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onNewPracticeSet}
            className="h-10 px-3.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>New Set of 3</span>
          </button>
        </div>
      </div>

      {/* Full-width problem workspace */}
      <div className="space-y-4">
        {/* 3-problem set progress bar */}
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-xs font-semibold text-slate-900">
              {tierMeta.label} Set · Problem {problemIndex + 1} of {practiceSet.length}
            </div>
            <p className="text-[11px] text-slate-500">
              {tierMeta.description}
            </p>
          </div>

          <div className="flex items-center gap-1.5" role="group" aria-label="Problems in set">
            {practiceSet.map((item, idx) => {
              const isCurrent = idx === problemIndex;
              const status = completedIds[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectProblemIndex(idx)}
                  aria-label={`Problem ${idx + 1}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`w-8 h-8 rounded-lg font-mono tabular-nums text-xs font-semibold border transition-colors ${
                    isCurrent
                      ? 'bg-sky-600 border-sky-600 text-white'
                      : status === true
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : status === false
                      ? 'bg-amber-50 border-amber-300 text-amber-800'
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {problem && (
          <ProblemCard
            problem={problem}
            hideWorkSpace={activeTopic === 'all'}
            onResultSubmitted={onResultSubmitted}
            onNextProblem={onNextProblem}
          />
        )}
      </div>

      {/* Bottom Engagement & Strategy Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-2">
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-slate-900">
              Engagement &amp; Practice Progress
            </h2>
            <div className="flex items-center gap-4">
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
              <button
                type="button"
                onClick={onOpenEngagement}
                className="text-xs font-semibold text-sky-700 hover:text-sky-800 hover:underline focus-visible:outline-none focus-visible:underline"
              >
                Open Engagement Tab to download PDF →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 border-y border-slate-100 py-4">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(['molarity', 'titration', 'ppm', 'precipitation'] as CoreTopicId[]).map((tid) => {
              const row = stats.byTopic[tid] ?? { attempted: 0, correct: 0 };
              const pct =
                row.attempted > 0
                  ? Math.round((row.correct / row.attempted) * 100)
                  : 0;
              return (
                <div key={tid} className="space-y-1.5">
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
            })}
          </div>
        </section>

        <section className="lg:col-span-5 bg-slate-100/80 border border-slate-200 rounded-2xl p-6 space-y-2.5 flex flex-col justify-center">
          <h3 className="text-sm font-semibold text-slate-900">
            Quick Check Strategy
          </h3>
          <ul className="text-xs text-slate-600 space-y-2 leading-relaxed list-disc list-inside">
            <li>
              For molarity, find moles and liters first before calculating M = n / V.
            </li>
            <li>
              For titrations, pull out knowns &amp; unknowns under the balanced equation, find known moles, apply the mole ratio, then use M = n / V again.
            </li>
            <li>
              For ion ppm, start with molarity (mol/L) and use dimensional analysis with dissociation and ion molar mass (1 ppm = 1 mg/L).
            </li>
            <li>
              For cation removal, balance the double replacement equation first, find cation moles, apply the mole ratio, then solve for g (n × MM) or mL (n / M).
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
};
