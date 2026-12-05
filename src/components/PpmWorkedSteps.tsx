import React from 'react';
import { PpmWorkSpec, UnitOption } from '../types/chemistry';
import { computeCancelledPpmUnits } from '../utils/workEvaluation';
import { ChemText } from './ChemText';

interface PpmWorkedStepsProps {
  spec: PpmWorkSpec;
  title?: string;
}

export const PpmWorkedSteps: React.FC<PpmWorkedStepsProps> = ({
  spec,
  title,
}) => {
  const unitMap = new Map<string, UnitOption>();
  spec.unitOptions.forEach((opt) => unitMap.set(opt.id, opt));

  const startOpt = spec.startingUnitOptions.find(
    (u) => u.id === spec.workedStartingAmount.unit
  );
  const {
    startCancelledNumerator,
    startCancelledDenominator,
    topCancelled,
    bottomCancelled,
  } = computeCancelledPpmUnits(startOpt?.unitCounts ?? {}, spec.workedSteps);

  return (
    <div className="space-y-2">
      {title && (
        <div className="text-xs font-semibold text-slate-600">{title}</div>
      )}
      <div className="bg-white border border-slate-200 rounded-xl p-2.5 sm:p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Worked Starting Amount */}
          <div className="inline-flex flex-col items-center px-2 py-1 bg-slate-50/70 border border-slate-200 rounded-lg font-mono tabular-nums text-xs text-center">
            <div className="pb-1 border-b border-slate-400 w-full flex items-center justify-center gap-1 whitespace-nowrap">
              <span className="font-semibold text-slate-900">
                <ChemText text={spec.workedStartingAmount.value} />
              </span>
              <span
                className={
                  startCancelledNumerator
                    ? 'line-through text-slate-400'
                    : 'font-semibold text-sky-800'
                }
              >
                <ChemText text={`mol ${spec.compoundFormula}`} />
              </span>
            </div>
            <div className="pt-1 w-full flex items-center justify-center gap-1 whitespace-nowrap">
              <span className="font-semibold text-slate-900">1</span>
              <span
                className={
                  startCancelledDenominator
                    ? 'line-through text-slate-400'
                    : 'font-semibold text-sky-800'
                }
              >
                L
              </span>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="text-xs font-semibold text-slate-400 select-none"
          >
            ×
          </span>

          {spec.workedSteps.map((step, idx) => {
            const topOpt = unitMap.get(step.topUnit);
            const botOpt = unitMap.get(step.bottomUnit);
            return (
              <React.Fragment key={idx}>
                <div className="inline-flex flex-col items-center px-2 py-1 bg-slate-50/70 border border-slate-200 rounded-lg font-mono tabular-nums text-xs text-center">
                  <div className="pb-1 border-b border-slate-400 w-full flex items-center justify-center gap-1 whitespace-nowrap">
                    <span className="font-semibold text-slate-900">
                      <ChemText text={step.topValue} />
                    </span>
                    {step.topUnit !== 'none' && (
                      <span
                        className={
                          topCancelled[idx]
                            ? 'line-through text-slate-400'
                            : 'font-semibold text-sky-800'
                        }
                      >
                        <ChemText text={topOpt?.chemText ?? step.topUnit} />
                      </span>
                    )}
                  </div>
                  <div className="pt-1 w-full flex items-center justify-center gap-1 whitespace-nowrap">
                    <span className="font-semibold text-slate-900">
                      <ChemText text={step.bottomValue} />
                    </span>
                    {step.bottomUnit !== 'none' && (
                      <span
                        className={
                          bottomCancelled[idx]
                            ? 'line-through text-slate-400'
                            : 'font-semibold text-sky-800'
                        }
                      >
                        <ChemText text={botOpt?.chemText ?? step.bottomUnit} />
                      </span>
                    )}
                  </div>
                </div>

                {idx < spec.workedSteps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-xs font-semibold text-slate-400 select-none"
                  >
                    ×
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};
