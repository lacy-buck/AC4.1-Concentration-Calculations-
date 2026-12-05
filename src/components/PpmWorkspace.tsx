import React from 'react';
import { RotateCcw } from 'lucide-react';
import { ConversionStep, PpmWorkSpec, PpmWorkState } from '../types/chemistry';
import { createEmptyPpmState, resizeConversionSteps } from '../utils/workEvaluation';

interface PpmWorkspaceProps {
  problemId: string;
  spec: PpmWorkSpec;
  state: PpmWorkState;
  scaffolded: boolean;
  disabled?: boolean;
  onChange: (next: PpmWorkState) => void;
}

export const PpmWorkspace: React.FC<PpmWorkspaceProps> = ({
  problemId,
  spec,
  state,
  scaffolded,
  disabled = false,
  onChange,
}) => {
  const stepCounts = Array.from(
    { length: spec.maxConversionSteps },
    (_, i) => i + 1
  );

  const handleSelectCount = (count: number) => {
    if (disabled || count === state.steps.length) return;
    onChange({
      ...state,
      steps: resizeConversionSteps(state.steps, count),
    });
  };

  const handleStepCellChange = (
    stepIndex: number,
    field: keyof ConversionStep,
    value: string
  ) => {
    const nextSteps = state.steps.map((s, idx) =>
      idx === stepIndex ? { ...s, [field]: value } : s
    );
    onChange({ ...state, steps: nextSteps });
  };

  const handleClear = () => {
    if (disabled) return;
    onChange(createEmptyPpmState(spec, scaffolded));
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Starting Amount &amp; Dimensional Analysis
          </h3>
          <p className="text-xs text-slate-500">
            {scaffolded
              ? 'Units are pre-filled so you can see how they cancel. Enter each numeric value to convert to mg/L (ppm).'
              : 'Enter your starting amount with unit, pick how many conversion steps you need, and cancel units to solve for the target concentration.'}
          </p>
        </div>

        {!disabled && (
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1.5">
              <span className="text-xs font-medium text-slate-600 whitespace-nowrap">
                Steps:
              </span>
              <div
                role="group"
                aria-label="Number of conversion steps"
                className="inline-flex items-center p-0.5 bg-slate-100 border border-slate-200 rounded-lg"
              >
                {stepCounts.map((count) => {
                  const active = state.steps.length === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => handleSelectCount(count)}
                      aria-pressed={active}
                      className={`w-7 h-7 font-mono tabular-nums text-xs font-semibold rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                        active
                          ? 'bg-sky-600 text-white'
                          : 'text-slate-700 hover:bg-white hover:text-slate-900'
                      }`}
                    >
                      {count}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear dimensional analysis work"
              className="h-8 px-2.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 text-xs font-medium rounded-lg inline-flex items-center gap-1 whitespace-nowrap transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear</span>
            </button>
          </div>
        )}
      </div>

      {/* Starting Amount + Dimensional Analysis Conversion Fractions */}
      <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-2.5 sm:p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Starting Amount with Unit */}
          <div className="bg-white border border-sky-200 rounded-lg p-1.5 shrink-0">
            <div className="text-[10px] font-semibold text-sky-800 mb-1 leading-none">
              Start
            </div>
            <div className="flex items-center gap-1 whitespace-nowrap">
              <input
                id={`ppm-start-val-${problemId}`}
                aria-label="Starting amount value"
                type="text"
                inputMode="decimal"
                value={state.startValue}
                disabled={disabled}
                onChange={(e) =>
                  onChange({ ...state, startValue: e.target.value })
                }
                placeholder="Val"
                className="w-[52px] h-7 px-1 text-center font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
              />
              <select
                id={`ppm-start-unit-${problemId}`}
                aria-label="Starting amount unit"
                value={state.startUnit}
                disabled={disabled}
                onChange={(e) =>
                  onChange({ ...state, startUnit: e.target.value })
                }
                className="w-[124px] h-7 px-1 font-mono text-[11px] text-slate-800 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
              >
                <option value="">Unit...</option>
                {spec.startingUnitOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="text-sm font-semibold text-slate-400 select-none"
          >
            ×
          </span>

          {state.steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className="bg-white border border-slate-200 rounded-lg p-1.5 shrink-0">
                <div className="text-[10px] font-medium text-slate-500 mb-1 font-mono tabular-nums leading-none">
                  Step {idx + 1}
                </div>

                {/* Numerator */}
                <div className="flex items-center gap-1 whitespace-nowrap">
                  <input
                    id={`ppm-${problemId}-top-val-${idx}`}
                    aria-label={`Step ${idx + 1} numerator value`}
                    type="text"
                    inputMode="decimal"
                    value={step.topValue}
                    disabled={disabled}
                    onChange={(e) =>
                      handleStepCellChange(idx, 'topValue', e.target.value)
                    }
                    placeholder="Val"
                    className="w-12 h-7 px-1 text-center font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
                  />
                  <select
                    id={`ppm-${problemId}-top-unit-${idx}`}
                    aria-label={`Step ${idx + 1} numerator unit`}
                    value={step.topUnit}
                    disabled={disabled}
                    onChange={(e) =>
                      handleStepCellChange(idx, 'topUnit', e.target.value)
                    }
                    className="w-[104px] h-7 px-1 font-mono text-[11px] text-slate-800 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
                  >
                    <option value="">Unit...</option>
                    {spec.unitOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div
                  aria-hidden="true"
                  className="h-[1.5px] bg-slate-300 my-1 rounded-full"
                />

                {/* Denominator */}
                <div className="flex items-center gap-1 whitespace-nowrap">
                  <input
                    id={`ppm-${problemId}-bot-val-${idx}`}
                    aria-label={`Step ${idx + 1} denominator value`}
                    type="text"
                    inputMode="decimal"
                    value={step.bottomValue}
                    disabled={disabled}
                    onChange={(e) =>
                      handleStepCellChange(idx, 'bottomValue', e.target.value)
                    }
                    placeholder="Val"
                    className="w-12 h-7 px-1 text-center font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
                  />
                  <select
                    id={`ppm-${problemId}-bot-unit-${idx}`}
                    aria-label={`Step ${idx + 1} denominator unit`}
                    value={step.bottomUnit}
                    disabled={disabled}
                    onChange={(e) =>
                      handleStepCellChange(idx, 'bottomUnit', e.target.value)
                    }
                    className="w-[104px] h-7 px-1 font-mono text-[11px] text-slate-800 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
                  >
                    <option value="">Unit...</option>
                    {spec.unitOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="text-sm font-semibold text-slate-400 select-none"
              >
                {idx < state.steps.length - 1 ? '×' : '='}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
