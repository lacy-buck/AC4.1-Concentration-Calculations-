import React, { useState } from 'react';
import { CheckCircle2, FileDown } from 'lucide-react';
import {
  PracticeAttemptRecord,
  QuizQuestionRecord,
} from '../types/chemistry';
import { downloadEngagementPdf } from '../utils/pdfReport';

interface EngagementReportCardProps {
  mode: 'practice' | 'quiz';
  studentName: string;
  classPeriod: string;
  onChangeStudentName: (name: string) => void;
  onChangeClassPeriod: (period: string) => void;
  records: (QuizQuestionRecord | PracticeAttemptRecord)[];
  elapsedSeconds?: number;
  bestStreak?: number;
  compact?: boolean;
}

export const EngagementReportCard: React.FC<EngagementReportCardProps> = ({
  mode,
  studentName,
  classPeriod,
  onChangeStudentName,
  onChangeClassPeriod,
  records,
  elapsedSeconds,
  bestStreak,
  compact = false,
}) => {
  const [nameError, setNameError] = useState<string | null>(null);
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  const handleDownload = () => {
    if (!studentName.trim()) {
      setNameError('Enter your name to include on the PDF report.');
      return;
    }
    if (records.length === 0) return;

    setNameError(null);
    downloadEngagementPdf({
      mode,
      studentName,
      classPeriod,
      records,
      elapsedSeconds,
      bestStreak,
    });
    setDownloadedNotice(true);
    window.setTimeout(() => setDownloadedNotice(false), 3500);
  };

  const disabled = records.length === 0;

  return (
    <section
      className={`bg-white border border-slate-200 rounded-2xl ${
        compact ? 'p-5 space-y-4' : 'p-6 sm:p-8 space-y-5'
      }`}
    >
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-slate-900">
          {mode === 'quiz'
            ? 'Download Quiz Proof (PDF)'
            : 'Finish & Download Proof of Practice (PDF)'}
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          {disabled
            ? 'Solve at least 1 problem to generate a downloadable PDF report showing your work and accuracy.'
            : `Includes your name, accuracy summary, topic breakdown, and all ${records.length} completed ${
                records.length === 1 ? 'problem' : 'problems'
              }.`}
        </p>
      </div>

      <div
        className={`grid gap-3 ${
          compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
        }`}
      >
        <div className="space-y-1">
          <label
            htmlFor={`student-name-${mode}`}
            className="block text-xs font-medium text-slate-700"
          >
            Student Name
          </label>
          <input
            id={`student-name-${mode}`}
            type="text"
            value={studentName}
            onChange={(e) => {
              onChangeStudentName(e.target.value);
              if (nameError) setNameError(null);
            }}
            placeholder="First and last name"
            className="w-full h-10 px-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor={`class-period-${mode}`}
            className="block text-xs font-medium text-slate-700"
          >
            Class / Period (optional)
          </label>
          <input
            id={`class-period-${mode}`}
            type="text"
            value={classPeriod}
            onChange={(e) => onChangeClassPeriod(e.target.value)}
            placeholder="Period or section"
            className="w-full h-10 px-3 text-sm text-slate-900 bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
          />
        </div>
      </div>

      {nameError && (
        <p role="alert" className="text-xs font-medium text-red-700">
          {nameError}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={handleDownload}
          disabled={disabled}
          className="h-10 px-4 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-500 text-white text-xs sm:text-sm font-semibold rounded-xl inline-flex items-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
        >
          <FileDown className="w-4 h-4 shrink-0" />
          <span>
            {mode === 'quiz' ? 'Download Quiz PDF' : 'Download Practice PDF'}
          </span>
        </button>

        {downloadedNotice && (
          <span
            role="status"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>PDF downloaded</span>
          </span>
        )}
      </div>
    </section>
  );
};
