import { jsPDF } from 'jspdf';
import {
  CoreTopicId,
  PracticeAttemptRecord,
  QuizQuestionRecord,
} from '../types/chemistry';
import { formatChemNumber } from './numberParser';

export interface EngagementReportPayload {
  mode: 'practice' | 'quiz';
  studentName: string;
  classPeriod?: string;
  records: (QuizQuestionRecord | PracticeAttemptRecord)[];
  elapsedSeconds?: number;
  bestStreak?: number;
}

/**
 * Normalizes chemical notation and Unicode symbols so built-in PDF Helvetica
 * renders every character cleanly without missing-glyph artifacts.
 */
function toPdfSafeText(text: string): string {
  return text
    .replace(/→/g, '->')
    .replace(/−/g, '-')
    .replace(/µ/g, 'u')
    .replace(/×/g, 'x')
    .replace(/·/g, '|');
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s.toString().padStart(2, '0')}s`;
}

export function downloadEngagementPdf(payload: EngagementReportPayload): void {
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 50) {
      doc.addPage();
      y = margin;
    }
  };

  const now = new Date();
  const dateStamp = now.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const timeStamp = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  // Header Banner
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, y, contentWidth, 88, 6, 6, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  const reportTitle =
    payload.mode === 'quiz'
      ? 'MolMetric — Quiz Assessment Report'
      : 'MolMetric — Proof of Chemistry Practice';
  doc.text(toPdfSafeText(reportTitle), margin + 16, y + 26);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  const studentDisplay = payload.studentName.trim() || 'Student';
  const periodDisplay = payload.classPeriod?.trim()
    ? `  |  Class / Period: ${payload.classPeriod.trim()}`
    : '';
  doc.text(
    toPdfSafeText(`Student: ${studentDisplay}${periodDisplay}`),
    margin + 16,
    y + 48
  );
  doc.text(
    toPdfSafeText(`Completed: ${dateStamp} at ${timeStamp}`),
    margin + 16,
    y + 66
  );

  y += 106;

  // Overall Summary Metrics
  const total = payload.records.length;
  const correctCount = payload.records.filter((r) => r.isCorrect).length;
  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Performance Summary', margin, y);
  y += 14;

  const summaryParts = [
    `Problems Completed: ${total}`,
    `Correct: ${correctCount} / ${total} (${accuracy}%)`,
  ];
  if (payload.mode === 'quiz' && typeof payload.elapsedSeconds === 'number') {
    summaryParts.push(`Time Elapsed: ${formatDuration(payload.elapsedSeconds)}`);
  }
  if (payload.mode === 'practice' && typeof payload.bestStreak === 'number') {
    summaryParts.push(`Best Streak: ${payload.bestStreak}`);
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(51, 65, 85);
  doc.text(summaryParts.join('    |    '), margin, y);
  y += 22;

  // Topic Breakdown
  const topicMeta: { id: CoreTopicId; label: string }[] = [
    { id: 'molarity', label: 'Molarity Calculations' },
    { id: 'titration', label: 'Titration Stoichiometry' },
    { id: 'ppm', label: 'Ion ppm Conversions' },
    { id: 'precipitation', label: 'Cation Removal & Precipitation' },
  ];

  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(226, 232, 240);
  doc.rect(margin, y, contentWidth, 22, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  doc.text('Topic', margin + 10, y + 14);
  doc.text('Attempted', margin + 270, y + 14);
  doc.text('Correct', margin + 360, y + 14);
  doc.text('Accuracy', margin + 445, y + 14);
  y += 22;

  topicMeta.forEach((t) => {
    const matching = payload.records.filter((r) => r.problem.topic === t.id);
    const tTotal = matching.length;
    const tCorrect = matching.filter((r) => r.isCorrect).length;
    const tPct = tTotal > 0 ? `${Math.round((tCorrect / tTotal) * 100)}%` : '--';

    doc.setDrawColor(226, 232, 240);
    doc.rect(margin, y, contentWidth, 20, 'S');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(t.label, margin + 10, y + 13.5);
    doc.text(String(tTotal), margin + 270, y + 13.5);
    doc.text(String(tCorrect), margin + 360, y + 13.5);
    doc.text(tPct, margin + 445, y + 13.5);
    y += 20;
  });

  y += 24;

  // Detailed Problem Log
  ensureSpace(40);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('Question-by-Question Engagement Log', margin, y);
  y += 16;

  payload.records.forEach((rec, idx) => {
    const promptLines = doc.splitTextToSize(
      toPdfSafeText(rec.problem.prompt),
      contentWidth - 20
    ) as string[];
    const eqLines = rec.problem.equation
      ? (doc.splitTextToSize(
          toPdfSafeText(`Equation: ${rec.problem.equation}`),
          contentWidth - 20
        ) as string[])
      : [];
    const workText = rec.workSummary ? `Work: ${rec.workSummary}` : '';
    const trackLines = workText
      ? (doc.splitTextToSize(
          toPdfSafeText(workText),
          contentWidth - 20
        ) as string[])
      : [];

    const cardHeight =
      36 +
      promptLines.length * 13 +
      (eqLines.length > 0 ? eqLines.length * 12 + 6 : 0) +
      (trackLines.length > 0 ? trackLines.length * 12 + 6 : 0) +
      22;
    ensureSpace(cardHeight + 10);

    doc.setDrawColor(226, 232, 240);
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(margin, y, contentWidth, cardHeight, 4, 4, 'FD');

    // Question header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(
      toPdfSafeText(`#${idx + 1} | ${rec.problem.topicLabel} | ${rec.problem.focusLabel}`),
      margin + 10,
      y + 16
    );

    if (rec.isCorrect) {
      doc.setTextColor(5, 150, 105);
      doc.text('CORRECT', pageWidth - margin - 62, y + 16);
    } else {
      doc.setTextColor(220, 38, 38);
      doc.text(rec.userInput.trim() ? 'INCORRECT' : 'UNANSWERED', pageWidth - margin - 76, y + 16);
    }

    let innerY = y + 32;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    promptLines.forEach((line) => {
      doc.text(line, margin + 10, innerY);
      innerY += 13;
    });

    if (eqLines.length > 0) {
      innerY += 2;
      doc.setFont('courier', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(71, 85, 105);
      eqLines.forEach((line) => {
        doc.text(line, margin + 10, innerY);
        innerY += 12;
      });
      innerY += 2;
    }

    if (trackLines.length > 0) {
      innerY += 2;
      doc.setFont('courier', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(30, 41, 59);
      trackLines.forEach((line) => {
        doc.text(line, margin + 10, innerY);
        innerY += 12;
      });
      innerY += 2;
    }

    // Answer line
    const studentVal =
      rec.parsedValue !== null
        ? `${formatChemNumber(rec.parsedValue)} ${rec.problem.targetUnit}`
        : rec.userInput.trim()
        ? `"${rec.userInput.trim()}" (invalid)`
        : 'No answer';
    const expectedVal = rec.problem.finalFormatted;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(
      toPdfSafeText(
        `Your Answer: ${studentVal}     |     Expected Answer: ${expectedVal}`
      ),
      margin + 10,
      innerY + 4
    );

    y += cardHeight + 10;
  });

  // Page footers
  const pageCount = doc.getNumberOfPages();
  for (let p = 1; p <= pageCount; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `MolMetric Chemistry Practice Report · Generated ${dateStamp}`,
      margin,
      pageHeight - 24
    );
    doc.text(
      `Page ${p} of ${pageCount}`,
      pageWidth - margin - 52,
      pageHeight - 24
    );
  }

  const slugName = (payload.studentName.trim() || 'student')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const isoDate = now.toISOString().slice(0, 10);
  const fileName = `molmetric-${payload.mode}-${slugName || 'student'}-${isoDate}.pdf`;

  doc.save(fileName);
}
