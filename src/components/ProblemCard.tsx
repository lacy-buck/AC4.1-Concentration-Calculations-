import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
} from 'lucide-react';
import { ChemProblem } from '../types/chemistry';
import { evaluateNumericAnswer, parseNumericInput } from '../utils/numberParser';
import { ChemText } from './ChemText';

interface ProblemCardProps {
  problem: ChemProblem;
  onResultSubmitted?: (result: {
    isCorrect: boolean;
    userInput: string;
    parsedValue: number;
  }) => void;
  onNextProblem?: () => void;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  onResultSubmitted,
  onNextProblem,
}) => {
  const [answerInput, setAnswerInput] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [revealedHints, setRevealedHints] = useState(0);
  const [submission, setSubmission] = useState<{
    submittedValue: number;
    isCorrect: boolean;
  } | null>(null);
  const [solutionOpen, setSolutionOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setAnswerInput('');
    setInputError(null);
    setRevealedHints(0);
    setSubmission(null);
    setSolutionOpen(false);
    inputRef.current?.focus();
  }, [problem.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (submission && onNextProblem) {
      onNextProblem();
      return;
    }

    const parsed = parseNumericInput(answerInput);
    if (parsed === null) {
      setInputError('Enter a valid numeric value.');
      return;
    }

    setInputError(null);
    const { isCorrect } = evaluateNumericAnswer(parsed, problem.exactAnswer);
    setSubmission({ submittedValue: parsed, isCorrect });
    setSolutionOpen(true);
    onResultSubmitted?.({
      isCorrect,
      userInput: answerInput.trim(),
      parsedValue: parsed,
    });
  };

  const handleRevealHint = () => {
    if (revealedHints < problem.hints.length) {
      setRevealedHints((prev) => prev + 1);
    }
  };

  const handleRevealSolution = () => {
    setSolutionOpen((prev) => !prev);
  };

  return (
    <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
      {/* Unboxed typographic metadata header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span className="text-sky-700 font-semibold">{problem.topicLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{problem.levelDetail}</span>
          <span aria-hidden="true">·</span>
          <span>Value-only grading</span>
        </div>
        <span className="text-xs text-slate-500 font-mono tabular-nums">
          Target: <ChemText text={problem.targetLabel} /> ({problem.targetUnit})
        </span>
      </div>

      {/* Problem statement */}
      <div className="space-y-4">
        <h2 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
          <ChemText text={problem.prompt} />
        </h2>

        {problem.equation && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
            <div className="text-xs font-medium text-slate-500 mb-1">
              {problem.topic === 'titration'
                ? 'Balanced Reaction Equation'
                : 'Dissociation Equation'}
            </div>
            <div className="font-mono text-sm sm:text-base font-medium text-slate-900 overflow-x-auto">
              <ChemText text={problem.equation} />
            </div>
          </div>
        )}

        {/* Given values grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {problem.givens.map((g) => (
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
      </div>

      {/* Progressive hints */}
      {revealedHints > 0 && (
        <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-800">
            <Lightbulb className="w-4 h-4 shrink-0" />
            <span>
              Hints ({revealedHints} of {problem.hints.length})
            </span>
          </div>
          <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-800">
            {problem.hints.slice(0, revealedHints).map((hint, idx) => (
              <li key={idx} className="leading-relaxed">
                <ChemText text={hint} />
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Answer submission form */}
      <form onSubmit={handleSubmit} className="space-y-3 pt-1">
        <label
          htmlFor={`answer-input-${problem.id}`}
          className="block text-sm font-medium text-slate-700"
        >
          <ChemText text={problem.targetLabel} />
        </label>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 flex items-center">
            <input
              ref={inputRef}
              id={`answer-input-${problem.id}`}
              type="text"
              inputMode="decimal"
              value={answerInput}
              onChange={(e) => {
                setAnswerInput(e.target.value);
                if (inputError) setInputError(null);
              }}
              disabled={submission !== null}
              placeholder="Enter answer"
              className="w-full h-11 pl-4 pr-16 font-mono tabular-nums text-base text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-50 disabled:text-slate-600 transition-colors"
            />
            <span className="absolute right-4 font-mono text-sm font-semibold text-slate-500 select-none">
              {problem.targetUnit}
            </span>
          </div>

          {submission === null ? (
            <button
              type="submit"
              className="h-11 px-6 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-xl whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-600"
            >
              Check Answer
            </button>
          ) : (
            onNextProblem && (
              <button
                type="button"
                onClick={onNextProblem}
                className="h-11 px-6 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
              >
                <span>Next Problem</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-slate-500">
            Enter a numeric value (decimals or scientific notation). Significant figures are not penalized.
          </p>

          <div className="flex items-center gap-4">
            {submission === null && revealedHints < problem.hints.length && (
              <button
                type="button"
                onClick={handleRevealHint}
                className="text-xs font-semibold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:underline"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>
                  {revealedHints === 0
                    ? 'Show Hint'
                    : `Next Hint (${revealedHints}/${problem.hints.length})`}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={handleRevealSolution}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1 whitespace-nowrap focus-visible:outline-none focus-visible:underline"
            >
              <span>{solutionOpen ? 'Hide Solution' : 'Show Worked Solution'}</span>
              {solutionOpen ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {inputError && (
          <div
            role="alert"
            className="flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{inputError}</span>
          </div>
        )}
      </form>

      {/* Dual-coded feedback banner */}
      {submission && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 ${
            submission.isCorrect
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-red-50 border-red-200 text-red-900'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {submission.isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
            )}
            <div>
              <span className="font-semibold text-sm">
                {submission.isCorrect ? 'Correct' : 'Not quite'}
              </span>
              <span className="text-sm ml-2">
                {submission.isCorrect
                  ? 'Your value matches within tolerance.'
                  : 'Review the worked solution below and try another problem.'}
              </span>
            </div>
          </div>

          <div className="font-mono tabular-nums text-sm font-semibold">
            Expected: <ChemText text={problem.finalFormatted} />
          </div>
        </div>
      )}

      {/* Step-by-step worked solution */}
      {solutionOpen && (
        <section className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <h3 className="text-sm font-semibold text-slate-900">
              Worked Solution
            </h3>
            <span className="font-mono tabular-nums text-xs font-semibold text-sky-800">
              Answer: <ChemText text={problem.finalFormatted} />
            </span>
          </div>

          <ol className="space-y-3">
            {problem.solutionSteps.map((step, idx) => (
              <li key={idx} className="space-y-1">
                <div className="text-xs font-semibold text-slate-600">
                  <ChemText text={step.title} />
                </div>
                <div className="font-mono tabular-nums text-sm text-slate-900 bg-white border border-slate-200 rounded-lg px-3.5 py-2 overflow-x-auto">
                  <ChemText text={step.expression} />
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </article>
  );
};
