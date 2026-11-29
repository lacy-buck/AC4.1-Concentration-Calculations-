/**
 * Parses a student-entered numeric string into a finite number.
 * Supports decimals, commas, and scientific notation such as:
 * "1.5e-3", "1.5E-3", "1.5 * 10^-3", "1.5 x 10^-3", "1.5 × 10^-3".
 */
export function parseNumericInput(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // Remove commas used as thousands separators
  let normalized = trimmed.replace(/,/g, '');

  // Normalize multiplication scientific notation: e.g. "1.5 x 10^-3" or "1.5 * 10^(-3)"
  const sciMatch = normalized.match(
    /^([+-]?\d*\.?\d+)\s*(?:x|×|\*)\s*10\s*\^\s*\(?([+-]?\d+)\)?$/i
  );
  if (sciMatch) {
    const mantissa = Number(sciMatch[1]);
    const exponent = Number(sciMatch[2]);
    if (Number.isFinite(mantissa) && Number.isFinite(exponent)) {
      const value = mantissa * Math.pow(10, exponent);
      return Number.isFinite(value) ? value : null;
    }
    return null;
  }

  // Standard number or e-notation (rejects trailing junk like "12 M" unless pure number)
  if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(normalized)) {
    return null;
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * Value-only answer evaluation ignoring significant figures.
 * Accepts answers within ±2.0% relative tolerance (or small absolute floor for near-zero values).
 */
export function evaluateNumericAnswer(
  submitted: number,
  expected: number
): { isCorrect: boolean; percentDiff: number } {
  if (expected === 0) {
    return {
      isCorrect: Math.abs(submitted) <= 0.001,
      percentDiff: submitted === 0 ? 0 : 100,
    };
  }

  const absDiff = Math.abs(submitted - expected);
  const relDiff = absDiff / Math.abs(expected);
  const percentDiff = relDiff * 100;

  // ±2% relative tolerance accounts for intermediate rounding regardless of sig figs
  const isCorrect = relDiff <= 0.02;
  return { isCorrect, percentDiff };
}

/**
 * Formats numbers cleanly for display in worked solutions and answer keys.
 */
export function formatChemNumber(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);

  if (abs === 0) return '0';

  if (abs >= 10000 || abs < 0.001) {
    const expStr = value.toExponential(3);
    const [mantissa, exp] = expStr.split('e');
    const cleanExp = Number(exp);
    return `${Number(mantissa)} × 10^${cleanExp}`;
  }

  if (abs >= 100) {
    return Number(value.toFixed(1)).toString();
  }
  if (abs >= 1) {
    return Number(value.toFixed(3)).toString();
  }
  return Number(value.toPrecision(3)).toString();
}

/**
 * Formats a value inside a step-by-step calculation line using clean decimal or e-notation.
 */
export function formatStepValue(value: number): string {
  if (!Number.isFinite(value)) return '0';
  const abs = Math.abs(value);
  if (abs === 0) return '0';
  if (abs >= 10000 || abs < 0.0005) {
    const expStr = value.toExponential(3);
    const [m, e] = expStr.split('e');
    return `${Number(m)} × 10^${Number(e)}`;
  }
  return Number(value.toPrecision(4)).toString();
}
