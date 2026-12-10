import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
} from 'lucide-react';
import { ChemProblem, TopicWorkState } from '../types/chemistry';
import { evaluateNumericAnswer, parseNumericInput } from '../utils/numberParser';
import {
  createInitialWorkState,
  evaluateTopicWork,
  formatWorkSummary,
} from '../utils/workEvaluation';
import { ChemText } from './ChemText';
import { MolarityApparatus } from './MolarityApparatus';
import { MolarityWorkspace } from './MolarityWorkspace';
import { PpmApparatus } from './PpmApparatus';
import { PpmWorkedSteps } from './PpmWorkedSteps';
import { PpmWorkspace } from './PpmWorkspace';
import { PrecipitationApparatus } from './PrecipitationApparatus';
import { PrecipitationWorkspace } from './PrecipitationWorkspace';
import { TitrationApparatus } from './TitrationApparatus';
import { TitrationWorkspace } from './TitrationWorkspace';

interface ProblemCardProps {
  problem: ChemProblem;
  hideWorkSpace?: boolean;
  onResultSubmitted?: (result: {
    isCorrect: boolean;
    userInput: string;
    parsedValue: number;
    workSummary?: string;
    workIsValid: boolean;
    answerIsValid: boolean;
  }) => void;
  onNextProblem?: () => void;
}

const FINAL_UNIT_OPTIONS = ['M', 'g', 'mL', 'L', 'mol', 'ppm'];

export const ProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  hideWorkSpace = false,
  onResultSubmitted,
  onNextProblem,
}) => {
  const showUnitScaffolding = problem.scaffolded || hideWorkSpace;
  const showWorkArea = !hideWorkSpace && problem.tier === 'foundational';

  const [workState, setWorkState] = useState<TopicWorkState>(() =>
    createInitialWorkState(problem)
  );
  const [answerInput, setAnswerInput] = useState('');
  const [answerUnit, setAnswerUnit] = useState(() =>
    showUnitScaffolding ? problem.targetUnit : ''
  );
  const [inputError, setInputError] = useState<string | null>(null);
  const [revealedHints, setRevealedHints] = useState(0);
  const [submission, setSubmission] = useState<{
    submittedValue: number;
    submittedUnit: string;
    isCorrect: boolean;
    workIsValid: boolean;
    workFeedback?: string;
    numericIsValid: boolean;
    unitIsValid: boolean;
    answerIsValid: boolean;
  } | null>(null);
  const [solutionOpen, setSolutionOpen] = useState(false);

  useEffect(() => {
    setWorkState(createInitialWorkState(problem));
    setAnswerInput('');
    setAnswerUnit(problem.scaffolded || hideWorkSpace ? problem.targetUnit : '');
    setInputError(null);
    setRevealedHints(0);
    setSubmission(null);
    setSolutionOpen(false);
  }, [problem, hideWorkSpace]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (submission && onNextProblem) {
      onNextProblem();
      return;
    }

    let workIsValid = true;
    let workFeedback: string | undefined;
    let workSummary: string | undefined;

    if (showWorkArea) {
      const workEval = evaluateTopicWork(problem, workState);
      if (!workEval.isComplete || workEval.validationError) {
        setInputError(
          workEval.validationError ?? 'Complete your work steps before checking.'
        );
        return;
      }
      workIsValid = workEval.isValid;
      workFeedback = workEval.feedbackDetail;
      workSummary = formatWorkSummary(problem, workState);
    }

    const parsed = parseNumericInput(answerInput);
    if (parsed === null) {
      setInputError('Enter a valid numeric value for your final answer.');
      return;
    }

    if (!showUnitScaffolding && !answerUnit) {
      setInputError('Select a unit for your final answer.');
      return;
    }

    setInputError(null);
    const { isCorrect: numericIsValid } = evaluateNumericAnswer(
      parsed,
      problem.exactAnswer
    );
    const unitIsValid = showUnitScaffolding || answerUnit === problem.targetUnit;
    const answerIsValid = numericIsValid && unitIsValid;
    const overallCorrect = workIsValid && answerIsValid;

    setSubmission({
      submittedValue: parsed,
      submittedUnit: showUnitScaffolding ? problem.targetUnit : answerUnit,
      isCorrect: overallCorrect,
      workIsValid,
      workFeedback,
      numericIsValid,
      unitIsValid,
      answerIsValid,
    });
    setSolutionOpen(true);
    onResultSubmitted?.({
      isCorrect: overallCorrect,
      userInput: `${answerInput.trim()} ${showUnitScaffolding ? problem.targetUnit : answerUnit}`.trim(),
      parsedValue: parsed,
      workSummary,
      workIsValid,
      answerIsValid,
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

  const getFeedbackMessage = () => {
    if (!submission) return { title: '', detail: '' };
    if (submission.isCorrect) {
      return {
        title: 'Correct',
        detail: showWorkArea
          ? 'Your steps, units, and final answer are all correct.'
          : showUnitScaffolding
          ? 'Your final answer is within tolerance.'
          : 'Your final answer and unit are correct.',
      };
    }
    if (showWorkArea && !submission.workIsValid) {
      return {
        title: 'Check Your Work',
        detail:
          submission.workFeedback ??
          'Review your step-by-step setup and the worked solution below.',
      };
    }
    if (submission.numericIsValid && !submission.unitIsValid) {
      return {
        title: 'Check Answer Unit',
        detail: `Your numeric value is right, but ${submission.submittedUnit} is not the correct unit for this question.`,
      };
    }
    if (showWorkArea && submission.workIsValid && !submission.numericIsValid) {
      return {
        title: 'Check Calculation',
        detail:
          'Your work steps are right, but your final numeric answer does not match.',
      };
    }
    return {
      title: 'Not quite',
      detail: 'Review the worked solution below, then try another problem.',
    };
  };

  const feedback = getFeedbackMessage();

  return (
    <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
      {/* Unboxed typographic metadata header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span className="text-sky-700 font-semibold">{problem.topicLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="capitalize text-slate-700 font-semibold">{problem.tier}</span>
          <span aria-hidden="true">·</span>
          <span>{problem.focusLabel}</span>
          <span aria-hidden="true">·</span>
          <span>Value-only grading</span>
        </div>
        <span className="text-xs text-slate-500 font-mono tabular-nums">
          {showUnitScaffolding ? (
            <>
              Target: <ChemText text={problem.targetLabel} /> ({problem.targetUnit})
            </>
          ) : (
            'Target: Solve for unknown'
          )}
        </span>
      </div>

      {/* Problem statement + Apparatus Visual */}
      <div className="space-y-4">
        <h2 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
          <ChemText text={problem.prompt} />
        </h2>

        {problem.topic === 'molarity' && problem.molaritySpec && (
          <MolarityApparatus
            spec={problem.molaritySpec}
            scaffolded={showUnitScaffolding}
          />
        )}

        {problem.topic === 'titration' && problem.titrationSpec && (
          <TitrationApparatus
            equation={problem.equation}
            spec={problem.titrationSpec}
            scaffolded={showUnitScaffolding}
          />
        )}

        {problem.topic === 'ppm' && problem.ppmSpec && (
          <PpmApparatus
            equation={problem.equation}
            spec={problem.ppmSpec}
            scaffolded={showUnitScaffolding}
          />
        )}

        {problem.topic === 'precipitation' && problem.precipitationSpec && (
          <PrecipitationApparatus
            spec={problem.precipitationSpec}
            scaffolded={showUnitScaffolding}
            isChallenging={problem.tier === 'challenging'}
          />
        )}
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

      {/* Topic-specific work & Answer submission form */}
      <form onSubmit={handleSubmit} className="space-y-5 pt-1">
        {!showWorkArea ? (
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-700">
            {showUnitScaffolding
              ? 'Work this problem out step by step on your own paper, then enter your final answer below.'
              : 'Work this problem out step by step on your own paper, then enter your final answer and unit below.'}
          </div>
        ) : (
          <>
            {workState.topic === 'molarity' && problem.molaritySpec && (
              <MolarityWorkspace
                problemId={problem.id}
                spec={problem.molaritySpec}
                state={workState.data}
                scaffolded={problem.scaffolded}
                disabled={submission !== null}
                onChange={(next) => {
                  setWorkState({ topic: 'molarity', data: next });
                  if (inputError) setInputError(null);
                }}
              />
            )}

            {workState.topic === 'titration' && problem.titrationSpec && (
              <TitrationWorkspace
                problemId={problem.id}
                spec={problem.titrationSpec}
                state={workState.data}
                scaffolded={problem.scaffolded}
                disabled={submission !== null}
                onChange={(next) => {
                  setWorkState({ topic: 'titration', data: next });
                  if (inputError) setInputError(null);
                }}
              />
            )}

            {workState.topic === 'ppm' && problem.ppmSpec && (
              <PpmWorkspace
                problemId={problem.id}
                spec={problem.ppmSpec}
                state={workState.data}
                scaffolded={problem.scaffolded}
                disabled={submission !== null}
                onChange={(next) => {
                  setWorkState({ topic: 'ppm', data: next });
                  if (inputError) setInputError(null);
                }}
              />
            )}

            {workState.topic === 'precipitation' && problem.precipitationSpec && (
              <PrecipitationWorkspace
                problemId={problem.id}
                spec={problem.precipitationSpec}
                state={workState.data}
                scaffolded={problem.scaffolded}
                disabled={submission !== null}
                onChange={(next) => {
                  setWorkState({ topic: 'precipitation', data: next });
                  if (inputError) setInputError(null);
                }}
              />
            )}
          </>
        )}

        <div className="space-y-3 border-t border-slate-100 pt-4">
          <label
            htmlFor={`answer-input-${problem.id}`}
            className="block text-sm font-medium text-slate-700"
          >
            {showUnitScaffolding ? (
              <>
                Final Answer: <ChemText text={problem.targetLabel} />
              </>
            ) : (
              'Final Answer'
            )}
          </label>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex-1 flex items-center gap-2">
              <div className="relative flex-1 flex items-center">
                <input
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
                  className={`w-full h-11 pl-4 font-mono tabular-nums text-base text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-50 disabled:text-slate-600 transition-colors ${
                    showUnitScaffolding ? 'pr-16' : 'pr-4'
                  }`}
                />
                {showUnitScaffolding && (
                  <span className="absolute right-4 font-mono text-sm font-semibold text-slate-500 select-none">
                    {problem.targetUnit}
                  </span>
                )}
              </div>

              {!showUnitScaffolding && (
                <select
                  aria-label="Final answer unit"
                  value={answerUnit}
                  disabled={submission !== null}
                  onChange={(e) => {
                    setAnswerUnit(e.target.value);
                    if (inputError) setInputError(null);
                  }}
                  className="h-11 px-3 font-mono text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-50 disabled:text-slate-600"
                >
                  <option value="">Unit...</option>
                  {FINAL_UNIT_OPTIONS.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              )}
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
        </div>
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
              <span className="font-semibold text-sm">{feedback.title}</span>
              <span className="text-sm ml-2">{feedback.detail}</span>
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

          {problem.ppmSpec && (
            <PpmWorkedSteps
              spec={problem.ppmSpec}
              title="Dimensional Analysis Setup (cancelled units struck through)"
            />
          )}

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
