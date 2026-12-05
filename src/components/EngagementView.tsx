import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileDown,
  RotateCcw,
} from 'lucide-react';
import {
  PracticeAttemptRecord,
  PracticeStats,
  QuizAttemptSummary,
} from '../types/chemistry';
import { formatChemNumber } from '../utils/numberParser';
import { downloadEngagementPdf } from '../utils/pdfReport';
import { ChemText } from './ChemText';
import { EngagementReportCard } from './EngagementReportCard';

interface EngagementViewProps {
  stats: PracticeStats;
  practiceHistory: PracticeAttemptRecord[];
  quizHistory: QuizAttemptSummary[];
  studentName: string;
  classPeriod: string;
  onChangeStudentName: (name: string) => void;
  onChangeClassPeriod: (period: string) => void;
  onResetPracticeHistory: () => void;
  onGoToPractice: () => void;
  onGoToQuiz: () => void;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export const EngagementView: React.FC<EngagementViewProps> = ({
  stats,
  practiceHistory,
  quizHistory,
  studentName,
  classPeriod,
  onChangeStudentName,
  onChangeClassPeriod,
  onResetPracticeHistory,
  onGoToPractice,
  onGoToQuiz,
}) => {
  const [quizNoticeId, setQuizNoticeId] = useState<string | null>(null);
  const [quizNameError, setQuizNameError] = useState<string | null>(null);

  const practiceAccuracy =
    stats.totalAttempted > 0
      ? Math.round((stats.totalCorrect / stats.totalAttempted) * 100)
      : null;

  const handleDownloadQuizPdf = (quiz: QuizAttemptSummary) => {
    if (!studentName.trim()) {
      setQuizNameError('Enter your name above before downloading a quiz PDF.');
      return;
    }
    setQuizNameError(null);
    downloadEngagementPdf({
      mode: 'quiz',
      studentName,
      classPeriod,
      records: quiz.records,
      elapsedSeconds: quiz.elapsedSeconds,
    });
    setQuizNoticeId(quiz.id);
    window.setTimeout(() => setQuizNoticeId(null), 3500);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Engagement & Proof of Practice
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Review your completed practice problems and quizzes, then download a PDF report to turn in.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onGoToPractice}
            className="h-9 px-4 bg-white border border-slate-200 hover:border-slate-300 text-slate-800 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors"
          >
            Continue Practice
          </button>
          <button
            type="button"
            onClick={onGoToQuiz}
            className="h-9 px-4 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded-xl whitespace-nowrap transition-colors"
          >
            Take a Quiz
          </button>
        </div>
      </div>

      {/* Overview Stats Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-medium text-slate-500">
            Practice Completed
          </div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 mt-1">
            {practiceHistory.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-medium text-slate-500">
            Practice Accuracy
          </div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 mt-1">
            {practiceAccuracy !== null ? `${practiceAccuracy}%` : '—'}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-medium text-slate-500">Best Streak</div>
          <div className="font-mono tabular-nums text-2xl font-bold text-sky-700 mt-1">
            {stats.bestStreak}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <div className="text-xs font-medium text-slate-500">
            Quizzes Finished
          </div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900 mt-1">
            {quizHistory.length}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Practice PDF Export & Completed Quiz PDF Exports */}
        <div className="lg:col-span-5 space-y-6">
          <EngagementReportCard
            mode="practice"
            studentName={studentName}
            classPeriod={classPeriod}
            onChangeStudentName={(val) => {
              onChangeStudentName(val);
              if (quizNameError) setQuizNameError(null);
            }}
            onChangeClassPeriod={onChangeClassPeriod}
            records={practiceHistory}
            bestStreak={stats.bestStreak}
          />

          {/* Completed Quizzes Section */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-slate-900">
                Completed Quiz Reports (PDF)
              </h2>
              <p className="text-xs text-slate-600">
                Each finished quiz is saved here so you can download its PDF report using your name above.
              </p>
            </div>

            {quizNameError && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {quizNameError}
              </p>
            )}

            {quizHistory.length === 0 ? (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-600">
                No quizzes completed yet. Finish a quiz to generate a quiz assessment PDF.
              </div>
            ) : (
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {quizHistory.map((quiz, idx) => {
                  const correct = quiz.records.filter((r) => r.isCorrect).length;
                  const total = quiz.records.length;
                  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
                  const dateLabel = new Date(quiz.completedAt).toLocaleTimeString(
                    'en-US',
                    { hour: 'numeric', minute: '2-digit' }
                  );

                  return (
                    <div
                      key={quiz.id}
                      className="p-4 bg-white flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <div className="text-sm font-semibold text-slate-900 font-mono tabular-nums">
                          Quiz #{quizHistory.length - idx} · {correct}/{total} ({pct}%)
                        </div>
                        <div className="text-xs text-slate-500">
                          Finished at {dateLabel} · Time {formatDuration(quiz.elapsedSeconds)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {quizNoticeId === quiz.id && (
                          <span className="text-xs font-semibold text-emerald-700">
                            Downloaded
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDownloadQuizPdf(quiz)}
                          className="h-9 px-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                        >
                          <FileDown className="w-3.5 h-3.5" />
                          <span>Quiz PDF</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* Right: Practice Engagement Log */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Practice Log ({practiceHistory.length})
              </h2>
              <p className="text-xs text-slate-500">
                All problems solved in Guided Practice included in your Practice PDF.
              </p>
            </div>
            {practiceHistory.length > 0 && (
              <button
                type="button"
                onClick={onResetPracticeHistory}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear Log</span>
              </button>
            )}
          </div>

          {practiceHistory.length === 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center space-y-3">
              <p className="text-sm text-slate-600">
                You haven&apos;t submitted any Guided Practice problems yet.
              </p>
              <button
                type="button"
                onClick={onGoToPractice}
                className="h-9 px-4 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded-lg transition-colors"
              >
                Go to Practice
              </button>
            </div>
          ) : (
            <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
              {[...practiceHistory].reverse().map((rec, revIdx) => {
                const num = practiceHistory.length - revIdx;
                return (
                  <article
                    key={`${rec.problem.id}-${revIdx}`}
                    className="border border-slate-200 rounded-xl p-4 space-y-2.5 bg-slate-50/40"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                        <span className="font-mono font-semibold text-slate-900">
                          #{num}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{rec.problem.topicLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{rec.problem.focusLabel}</span>
                      </div>

                      <div
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          rec.isCorrect ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {rec.isCorrect ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <AlertCircle className="w-3.5 h-3.5 text-red-600" />
                        )}
                        <span>{rec.isCorrect ? 'Correct' : 'Incorrect'}</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                      <ChemText text={rec.problem.prompt} />
                    </p>

                    {rec.workSummary && (
                      <div className="font-mono text-xs text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-2 overflow-x-auto">
                        <span className="text-slate-500 font-sans font-medium mr-1.5">
                          Work:
                        </span>
                        <ChemText text={rec.workSummary} />
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-5 text-xs pt-1">
                      <div>
                        <span className="text-slate-500">Your Answer: </span>
                        <span className="font-mono tabular-nums font-semibold text-slate-900">
                          {rec.parsedValue !== null
                            ? `${formatChemNumber(rec.parsedValue)} ${rec.problem.targetUnit}`
                            : rec.userInput || '—'}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500">Expected: </span>
                        <span className="font-mono tabular-nums font-semibold text-sky-800">
                          <ChemText text={rec.problem.finalFormatted} />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
