import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  RotateCcw,
} from 'lucide-react';
import {
  ChemProblem,
  CoreTopicId,
  DifficultyFilter,
  QuizAttemptSummary,
  QuizConfig,
  QuizQuestionRecord,
  TopicId,
} from '../types/chemistry';
import { generateQuizSet } from '../utils/chemistryEngine';
import {
  evaluateNumericAnswer,
  formatChemNumber,
  parseNumericInput,
} from '../utils/numberParser';
import { ChemText } from './ChemText';

interface QuizModeProps {
  initialTopic: TopicId;
  initialDifficulty: DifficultyFilter;
  onQuizCompleted: (summary: QuizAttemptSummary) => void;
  onOpenEngagement: () => void;
  onExitToPractice: () => void;
}

type QuizPhase = 'setup' | 'active' | 'summary';

const TOPIC_OPTIONS: { id: TopicId; label: string }[] = [
  { id: 'molarity', label: 'Molarity' },
  { id: 'titration', label: 'Titration' },
  { id: 'ppm-ppb', label: 'ppm & ppb' },
  { id: 'all', label: 'All Topics' },
];

const DIFFICULTY_OPTIONS: { id: DifficultyFilter; label: string }[] = [
  { id: 'level1', label: 'Level 1' },
  { id: 'level2', label: 'Level 2' },
  { id: 'all', label: 'All Levels' },
];

const QUESTION_COUNTS: (5 | 10 | 15)[] = [5, 10, 15];

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export const QuizMode: React.FC<QuizModeProps> = ({
  initialTopic,
  initialDifficulty,
  onQuizCompleted,
  onOpenEngagement,
  onExitToPractice,
}) => {
  const [phase, setPhase] = useState<QuizPhase>('setup');
  const [config, setConfig] = useState<QuizConfig>({
    questionCount: 5,
    topic: initialTopic,
    difficulty: initialDifficulty,
    timed: false,
    minutes: 10,
  });

  const [questions, setQuestions] = useState<ChemProblem[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [records, setRecords] = useState<QuizQuestionRecord[]>([]);
  const [expandedReviewIds, setExpandedReviewIds] = useState<Record<string, boolean>>({});

  const finalizeQuiz = (
    currentQuestions: ChemProblem[],
    currentAnswers: string[],
    elapsed: number
  ) => {
    const evaluated: QuizQuestionRecord[] = currentQuestions.map((prob, idx) => {
      const raw = (currentAnswers[idx] ?? '').trim();
      const parsed = parseNumericInput(raw);
      const isCorrect =
        parsed !== null && evaluateNumericAnswer(parsed, prob.exactAnswer).isCorrect;
      return {
        problem: prob,
        userInput: raw,
        parsedValue: parsed,
        isCorrect,
      };
    });

    const initialExpanded: Record<string, boolean> = {};
    evaluated.forEach((rec) => {
      if (!rec.isCorrect) {
        initialExpanded[rec.problem.id] = true;
      }
    });

    setRecords(evaluated);
    setExpandedReviewIds(initialExpanded);
    setPhase('summary');

    onQuizCompleted({
      id: `quiz_${Date.now().toString(36)}`,
      completedAt: new Date().toISOString(),
      elapsedSeconds: elapsed,
      records: evaluated,
    });
  };

  useEffect(() => {
    if (phase !== 'active') return;

    const timerId = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (config.timed) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(timerId);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [phase, config.timed]);

  useEffect(() => {
    if (phase === 'active' && config.timed && secondsLeft === 0 && questions.length > 0) {
      finalizeQuiz(questions, answers, elapsedSeconds);
    }
  }, [phase, config.timed, secondsLeft, questions, answers, elapsedSeconds]);

  const startQuiz = () => {
    const set = generateQuizSet(config.questionCount, config.topic, config.difficulty);
    setQuestions(set);
    setAnswers(new Array(set.length).fill(''));
    setCurrentIndex(0);
    setElapsedSeconds(0);
    setSecondsLeft(config.minutes * 60);
    setPhase('active');
  };

  const handleAnswerChange = (val: string) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = val;
      return next;
    });
  };

  const toggleReviewExpand = (id: string) => {
    setExpandedReviewIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // SETUP SCREEN
  if (phase === 'setup') {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Chemistry Self-Test Quiz
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Configure a quiz set without hints. All questions must be answered before submitting.
          </p>
        </div>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Question count */}
          <div className="space-y-2.5">
            <label className="block text-sm font-semibold text-slate-900">
              Number of Questions
            </label>
            <div className="grid grid-cols-3 gap-3">
              {QUESTION_COUNTS.map((cnt) => {
                const active = config.questionCount === cnt;
                return (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() =>
                      setConfig((c) => ({
                        ...c,
                        questionCount: cnt,
                        minutes: cnt === 5 ? 10 : cnt === 10 ? 15 : 20,
                      }))
                    }
                    className={`h-11 rounded-xl border text-sm font-semibold font-mono tabular-nums transition-colors ${
                      active
                        ? 'bg-sky-50 border-sky-600 text-sky-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {cnt} Questions
                  </button>
                );
              })}
            </div>
          </div>

          {/* Topic focus */}
          <div className="space-y-2.5">
            <label className="block text-sm font-semibold text-slate-900">
              Topic Scope
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {TOPIC_OPTIONS.map((opt) => {
                const active = config.topic === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setConfig((c) => ({ ...c, topic: opt.id }))}
                    className={`h-11 px-3 rounded-xl border text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-sky-50 border-sky-600 text-sky-900 font-semibold'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Level selector */}
          <div className="space-y-2.5">
            <label className="block text-sm font-semibold text-slate-900">
              Difficulty Level
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {DIFFICULTY_OPTIONS.map((opt) => {
                const active = config.difficulty === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setConfig((c) => ({ ...c, difficulty: opt.id }))}
                    className={`h-11 px-3 rounded-xl border text-sm font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-sky-50 border-sky-600 text-sky-900 font-semibold'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Timer option */}
          <div className="space-y-2.5 border-t border-slate-100 pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  Optional Countdown Timer
                </div>
                <p className="text-xs text-slate-500">
                  Practice with exam pacing or leave untimed.
                </p>
              </div>
              <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setConfig((c) => ({ ...c, timed: false }))}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    !config.timed
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Untimed
                </button>
                <button
                  type="button"
                  onClick={() => setConfig((c) => ({ ...c, timed: true }))}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    config.timed
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Timed ({config.minutes} min)
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={startQuiz}
              className="h-11 px-6 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-xl inline-flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-600"
            >
              <span>Begin Quiz</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>
    );
  }

  // ACTIVE QUIZ SCREEN
  if (phase === 'active') {
    const currentProblem = questions[currentIndex];
    const currentInput = answers[currentIndex] ?? '';
    const answeredCount = answers.filter((a) => a.trim() !== '').length;
    const allAnswered = answeredCount === questions.length;

    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Quiz status bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-500">
              Quiz Mode · {answeredCount} of {questions.length} answered
            </div>
            <h1 className="text-xl font-bold text-slate-900 font-mono tabular-nums">
              Question {currentIndex + 1} of {questions.length}
            </h1>
          </div>

          {config.timed && (
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono tabular-nums text-sm font-semibold ${
                secondsLeft <= 60
                  ? 'bg-red-50 border-red-200 text-red-700'
                  : 'bg-white border-slate-200 text-slate-800'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>
          )}
        </div>

        {/* Question stepper */}
        <div className="flex flex-wrap items-center gap-2">
          {questions.map((q, idx) => {
            const isCurrent = idx === currentIndex;
            const hasAnswer = (answers[idx] ?? '').trim() !== '';
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`w-9 h-9 rounded-lg font-mono tabular-nums text-xs font-semibold border transition-colors ${
                  isCurrent
                    ? 'bg-sky-600 border-sky-600 text-white'
                    : hasAnswer
                    ? 'bg-sky-50 border-sky-200 text-sky-900'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Active Quiz Problem Card */}
        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span className="text-sky-700 font-semibold">
                {currentProblem.topicLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentProblem.levelDetail}</span>
            </div>
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              Target: <ChemText text={currentProblem.targetLabel} /> (
              {currentProblem.targetUnit})
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
            <ChemText text={currentProblem.prompt} />
          </h2>

          {currentProblem.equation && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
              <div className="text-xs font-medium text-slate-500 mb-1">
                {currentProblem.topic === 'titration'
                  ? 'Balanced Reaction Equation'
                  : 'Dissociation Equation'}
              </div>
              <div className="font-mono text-sm sm:text-base font-medium text-slate-900 overflow-x-auto">
                <ChemText text={currentProblem.equation} />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {currentProblem.givens.map((g) => (
              <div
                key={g.label}
                className="bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-2.5"
              >
                <div className="text-xs text-slate-500">
                  <ChemText text={g.label} />
                </div>
                <div className="font-mono tabular-nums text-sm font-semibold text-slate-900 mt-0.5">
                  <ChemText text={g.value} />
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-2">
            <label
              htmlFor={`quiz-input-${currentProblem.id}`}
              className="block text-sm font-medium text-slate-700"
            >
              <ChemText text={currentProblem.targetLabel} />
            </label>
            <div className="relative flex items-center max-w-md">
              <input
                id={`quiz-input-${currentProblem.id}`}
                type="text"
                inputMode="decimal"
                value={currentInput}
                onChange={(e) => handleAnswerChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (currentIndex < questions.length - 1) {
                      setCurrentIndex((i) => i + 1);
                    }
                  }
                }}
                placeholder="Enter answer"
                className="w-full h-11 pl-4 pr-16 font-mono tabular-nums text-base text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
              />
              <span className="absolute right-4 font-mono text-sm font-semibold text-slate-500">
                {currentProblem.targetUnit}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Enter a numeric value (decimals or scientific notation). Significant figures are ignored.
            </p>
          </div>

          {/* Footer controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              disabled={currentIndex === 0}
              className="h-10 px-4 bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-xl inline-flex items-center gap-1.5 disabled:opacity-40 hover:border-slate-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              {currentIndex < questions.length - 1 && (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => i + 1)}
                  className="h-10 px-4 bg-white border border-slate-200 text-slate-800 text-sm font-semibold rounded-xl inline-flex items-center gap-1.5 hover:border-slate-300 transition-colors"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              {allAnswered ? (
                <button
                  type="button"
                  onClick={() => finalizeQuiz(questions, answers, elapsedSeconds)}
                  className="h-10 px-5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  Submit Quiz
                </button>
              ) : (
                <span className="text-xs font-medium text-slate-500 font-mono tabular-nums">
                  Answer all {questions.length} questions to submit ({answeredCount}/{questions.length})
                </span>
              )}
            </div>
          </div>
        </article>
      </main>
    );
  }

  // QUIZ SUMMARY SCREEN
  const totalCorrect = records.filter((r) => r.isCorrect).length;
  const pct = records.length > 0 ? Math.round((totalCorrect / records.length) * 100) : 0;

  const topicBreakdown: Record<CoreTopicId, { total: number; correct: number }> = {
    molarity: { total: 0, correct: 0 },
    titration: { total: 0, correct: 0 },
    'ppm-ppb': { total: 0, correct: 0 },
  };
  records.forEach((r) => {
    topicBreakdown[r.problem.topic].total += 1;
    if (r.isCorrect) topicBreakdown[r.problem.topic].correct += 1;
  });

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Score Overview Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-500">
              Quiz Complete · Time: {formatTimer(elapsedSeconds)}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Score: <span className="font-mono tabular-nums">{totalCorrect} / {records.length}</span>{' '}
              <span className="text-sky-700 font-mono tabular-nums">({pct}%)</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenEngagement}
              className="h-10 px-4 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Engagement PDF
            </button>
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="h-10 px-4 bg-white border border-slate-200 hover:border-slate-300 text-slate-800 text-sm font-semibold rounded-xl inline-flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>New Quiz</span>
            </button>
            <button
              type="button"
              onClick={onExitToPractice}
              className="h-10 px-4 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Guided Practice
            </button>
          </div>
        </div>

        {/* Topic Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {([
            { id: 'molarity', label: 'Molarity Calculations' },
            { id: 'titration', label: 'Titration Stoichiometry' },
            { id: 'ppm-ppb', label: 'Ion ppm & ppb Conversions' },
          ] as { id: CoreTopicId; label: string }[]).map((item) => {
            const data = topicBreakdown[item.id];
            return (
              <div
                key={item.id}
                className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3"
              >
                <div className="text-xs font-medium text-slate-500">
                  {item.label}
                </div>
                <div className="font-mono tabular-nums text-lg font-semibold text-slate-900 mt-1">
                  {data.total > 0 ? `${data.correct} / ${data.total}` : '—'}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full Worked Solution Review */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Question Review & Worked Solutions
        </h2>

        <div className="space-y-4">
          {records.map((rec, idx) => {
            const expanded = Boolean(expandedReviewIds[rec.problem.id]);
            return (
              <article
                key={rec.problem.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="font-mono font-semibold text-slate-900">
                      Q{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{rec.problem.topicLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{rec.problem.levelDetail}</span>
                  </div>

                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      rec.isCorrect ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {rec.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-600" />
                    )}
                    <span>{rec.isCorrect ? 'Correct' : 'Incorrect'}</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                  <ChemText text={rec.problem.prompt} />
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm">
                  <div className="flex flex-wrap items-center gap-6">
                    <div>
                      <span className="text-xs text-slate-500 block">
                        Your Answer
                      </span>
                      <span className="font-mono tabular-nums font-semibold text-slate-900">
                        {rec.parsedValue !== null
                          ? `${formatChemNumber(rec.parsedValue)} ${rec.problem.targetUnit}`
                          : rec.userInput
                          ? `"${rec.userInput}" (invalid)`
                          : 'No answer'}
                      </span>
                    </div>

                    <div>
                      <span className="text-xs text-slate-500 block">
                        Expected Answer
                      </span>
                      <span className="font-mono tabular-nums font-semibold text-sky-800">
                        <ChemText text={rec.problem.finalFormatted} />
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleReviewExpand(rec.problem.id)}
                    className="text-xs font-semibold text-slate-700 hover:text-slate-900 inline-flex items-center gap-1"
                  >
                    <span>{expanded ? 'Hide Solution' : 'Worked Solution'}</span>
                    {expanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {expanded && (
                  <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 space-y-2.5">
                    {rec.problem.equation && (
                      <div className="font-mono text-xs sm:text-sm text-slate-900 pb-2 border-b border-slate-200">
                        <ChemText text={rec.problem.equation} />
                      </div>
                    )}
                    <ol className="space-y-2">
                      {rec.problem.solutionSteps.map((step, sIdx) => (
                        <li key={sIdx} className="space-y-1">
                          <div className="text-xs font-semibold text-slate-600">
                            <ChemText text={step.title} />
                          </div>
                          <div className="font-mono tabular-nums text-xs sm:text-sm text-slate-900 bg-white border border-slate-200 rounded-lg px-3 py-1.5 overflow-x-auto">
                            <ChemText text={step.expression} />
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};
