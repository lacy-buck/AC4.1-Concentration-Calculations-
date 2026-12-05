import React from 'react';
import { RotateCcw } from 'lucide-react';
import { TitrationWorkSpec, TitrationWorkState } from '../types/chemistry';
import { createEmptyTitrationState } from '../utils/workEvaluation';
import { ChemText } from './ChemText';

interface TitrationWorkspaceProps {
  problemId: string;
  spec: TitrationWorkSpec;
  state: TitrationWorkState;
  scaffolded: boolean;
  disabled?: boolean;
  onChange: (next: TitrationWorkState) => void;
}

export const TitrationWorkspace: React.FC<TitrationWorkspaceProps> = ({
  problemId,
  spec,
  state,
  scaffolded,
  disabled = false,
  onChange,
}) => {
  const updateField = (field: keyof TitrationWorkState, value: string) => {
    onChange({ ...state, [field]: value });
  };

  const handleClear = () => {
    if (disabled) return;
    onChange(createEmptyTitrationState(spec, scaffolded));
  };

  const K = spec.knownFormula;
  const U = spec.unknownFormula;

  const acidTerm =
    spec.acidCoeff > 1
      ? `${spec.acidCoeff} ${spec.acidFormula}(aq)`
      : `${spec.acidFormula}(aq)`;
  const baseTerm =
    spec.baseCoeff > 1
      ? `${spec.baseCoeff} ${spec.baseFormula}(aq)`
      : `${spec.baseFormula}(aq)`;

  const step1Options = ['M', 'L', 'mL', 'g', `mol ${K}`, `mol ${U}`];
  const step2Options = [`mol ${K}`, `mol ${U}`, `L ${K}`, `L ${U}`, 'M', 'g'];
  const step3Options = [
    `mol ${K}`,
    `mol ${U}`,
    `L ${K}`,
    `L ${U}`,
    `mL ${K}`,
    `mL ${U}`,
    'M',
  ];

  const renderSelect = (
    value: string,
    field: keyof TitrationWorkState,
    options: string[],
    ariaLabel: string,
    compact = false
  ) => (
    <select
      aria-label={ariaLabel}
      value={value}
      disabled={disabled}
      onChange={(e) => updateField(field, e.target.value)}
      className={`shrink-0 font-mono text-slate-800 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100 ${
        compact ? 'h-8 px-1.5 text-[11px]' : 'h-9 px-1.5 text-xs'
      }`}
    >
      <option value="">Unit...</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );

  const toggleQuestion = (field: 'setupAcidM' | 'setupBaseM', currentVal: string) => {
    if (disabled) return;
    updateField(field, currentVal.trim() === '?' ? '' : '?');
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            {scaffolded
              ? 'Titration Setup & 3-Step Solving Process'
              : 'Show Your Work'}
          </h3>
          <p className="text-xs text-slate-500">
            {scaffolded
              ? 'First pull out your knowns and unknown (?) under the balanced equation, then solve in 3 steps.'
              : 'Organize knowns and unknown (?) under the balanced equation, then complete each step with values, units, and substances.'}
          </p>
        </div>

        {!disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="h-8 px-2.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 text-xs font-medium rounded-lg inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear</span>
          </button>
        )}
      </div>

      <div className="space-y-3">
        {/* 1st: Pull out knowns & unknown directly under the balanced equation */}
        <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 space-y-3">
          <div>
            <div className="text-xs font-semibold text-slate-800">
              1st: Pull out what you know and what you are solving for (?)
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Enter the volume (mL) and molarity (M) — or mark ? — directly beneath each reactant in the balanced equation.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 overflow-x-auto">
            <div className="inline-flex items-start gap-2.5 sm:gap-3 min-w-max">
              {/* Acid Reactant Column */}
              <div className="flex flex-col items-start gap-2 min-w-[138px]">
                <div className="font-mono text-xs sm:text-sm font-semibold text-slate-900 h-7 flex items-center whitespace-nowrap">
                  <ChemText text={acidTerm} />
                </div>

                <div className="flex items-center gap-1.5 w-full">
                  <input
                    id={`tit-setup-acid-vol-${problemId}`}
                    aria-label={`${spec.acidFormula} volume in mL`}
                    type="text"
                    inputMode="decimal"
                    value={state.setupAcidVol}
                    disabled={disabled}
                    onChange={(e) => updateField('setupAcidVol', e.target.value)}
                    placeholder="Value"
                    className="w-20 h-8 px-2 text-center font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
                  />
                  <span className="font-mono text-xs text-slate-600 select-none">
                    mL
                  </span>
                </div>

                <div className="flex items-center gap-1 w-full">
                  <input
                    id={`tit-setup-acid-m-${problemId}`}
                    aria-label={`${spec.acidFormula} molarity or unknown question mark`}
                    type="text"
                    value={state.setupAcidM}
                    disabled={disabled}
                    onChange={(e) => updateField('setupAcidM', e.target.value)}
                    placeholder="M or ?"
                    className={`w-20 h-8 px-2 text-center font-mono tabular-nums text-xs rounded-md border focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100 ${
                      state.setupAcidM.trim() === '?'
                        ? 'bg-sky-50 border-sky-400 text-sky-800 font-bold'
                        : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                  <span className="font-mono text-xs text-slate-600 select-none mr-0.5">
                    M
                  </span>
                  {!disabled && (
                    <button
                      type="button"
                      onClick={() => toggleQuestion('setupAcidM', state.setupAcidM)}
                      title={`Mark ${spec.acidFormula} as unknown (?)`}
                      aria-label={`Mark ${spec.acidFormula} molarity as unknown`}
                      aria-pressed={state.setupAcidM.trim() === '?'}
                      className={`w-6 h-6 rounded border font-mono text-xs font-bold transition-colors ${
                        state.setupAcidM.trim() === '?'
                          ? 'bg-sky-600 border-sky-600 text-white'
                          : 'bg-slate-50 border-slate-300 text-slate-600 hover:border-slate-400 hover:text-slate-900'
                      }`}
                    >
                      ?
                    </button>
                  )}
                </div>
              </div>

              {/* + sign */}
              <div className="font-mono text-sm font-semibold text-slate-500 h-7 flex items-center select-none">
                +
              </div>

              {/* Base Reactant Column */}
              <div className="flex flex-col items-start gap-2 min-w-[138px]">
                <div className="font-mono text-xs sm:text-sm font-semibold text-slate-900 h-7 flex items-center whitespace-nowrap">
                  <ChemText text={baseTerm} />
                </div>

                <div className="flex items-center gap-1.5 w-full">
                  <input
                    id={`tit-setup-base-vol-${problemId}`}
                    aria-label={`${spec.baseFormula} volume in mL`}
                    type="text"
                    inputMode="decimal"
                    value={state.setupBaseVol}
                    disabled={disabled}
                    onChange={(e) => updateField('setupBaseVol', e.target.value)}
                    placeholder="Value"
                    className="w-20 h-8 px-2 text-center font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
                  />
                  <span className="font-mono text-xs text-slate-600 select-none">
                    mL
                  </span>
                </div>

                <div className="flex items-center gap-1 w-full">
                  <input
                    id={`tit-setup-base-m-${problemId}`}
                    aria-label={`${spec.baseFormula} molarity or unknown question mark`}
                    type="text"
                    value={state.setupBaseM}
                    disabled={disabled}
                    onChange={(e) => updateField('setupBaseM', e.target.value)}
                    placeholder="M or ?"
                    className={`w-20 h-8 px-2 text-center font-mono tabular-nums text-xs rounded-md border focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100 ${
                      state.setupBaseM.trim() === '?'
                        ? 'bg-sky-50 border-sky-400 text-sky-800 font-bold'
                        : 'bg-white border-slate-300 text-slate-900'
                    }`}
                  />
                  <span className="font-mono text-xs text-slate-600 select-none mr-0.5">
                    M
                  </span>
                  {!disabled && (
                    <button
                      type="button"
                      onClick={() => toggleQuestion('setupBaseM', state.setupBaseM)}
                      title={`Mark ${spec.baseFormula} as unknown (?)`}
                      aria-label={`Mark ${spec.baseFormula} molarity as unknown`}
                      aria-pressed={state.setupBaseM.trim() === '?'}
                      className={`w-6 h-6 rounded border font-mono text-xs font-bold transition-colors ${
                        state.setupBaseM.trim() === '?'
                          ? 'bg-sky-600 border-sky-600 text-white'
                          : 'bg-slate-50 border-slate-300 text-slate-600 hover:border-slate-400 hover:text-slate-900'
                      }`}
                    >
                      ?
                    </button>
                  )}
                </div>
              </div>

              {/* Arrow + Products on the exact same line */}
              <div className="font-mono text-xs sm:text-sm font-medium text-slate-800 h-7 flex items-center gap-2 whitespace-nowrap">
                <span className="text-slate-500">→</span>
                <ChemText text={spec.productsText} />
              </div>
            </div>
          </div>
        </div>

        {/* Step 1 */}
        <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 space-y-2.5">
          <div className="text-xs font-semibold text-slate-800">
            {scaffolded ? (
              <>
                Step 1: Find moles of known <ChemText text={K} /> (n = M × V in L)
              </>
            ) : (
              'Step 1'
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1">
              <input
                id={`tit-km-${problemId}`}
                aria-label="Step 1 first value"
                type="text"
                inputMode="decimal"
                value={state.knownM}
                disabled={disabled}
                onChange={(e) => updateField('knownM', e.target.value)}
                placeholder={scaffolded ? 'M' : 'Value'}
                className="w-20 h-9 px-2 font-mono tabular-nums text-xs sm:text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
              />
              {scaffolded ? (
                <span className="font-mono text-xs text-slate-600 px-1">M</span>
              ) : (
                renderSelect(
                  state.knownMUnit,
                  'knownMUnit',
                  step1Options,
                  'Step 1 first unit'
                )
              )}
            </div>

            <span className="text-sm font-semibold text-slate-400">×</span>

            <div className="flex items-center gap-1">
              <input
                id={`tit-kv-${problemId}`}
                aria-label="Step 1 second value"
                type="text"
                inputMode="decimal"
                value={state.knownVolL}
                disabled={disabled}
                onChange={(e) => updateField('knownVolL', e.target.value)}
                placeholder={scaffolded ? 'Liters' : 'Value'}
                className="w-24 h-9 px-2 font-mono tabular-nums text-xs sm:text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
              />
              {scaffolded ? (
                <span className="font-mono text-xs text-slate-600 px-1">L</span>
              ) : (
                renderSelect(
                  state.knownVolUnit,
                  'knownVolUnit',
                  step1Options,
                  'Step 1 second unit'
                )
              )}
            </div>

            <span className="text-sm font-semibold text-slate-400">=</span>

            <div className="flex items-center gap-1.5 flex-1 min-w-[175px]">
              <input
                id={`tit-kn-${problemId}`}
                aria-label="Step 1 result value"
                type="text"
                inputMode="decimal"
                value={state.knownMoles}
                disabled={disabled}
                onChange={(e) => updateField('knownMoles', e.target.value)}
                placeholder={scaffolded ? 'Moles' : 'Value'}
                className="min-w-0 flex-1 h-9 px-2.5 font-mono tabular-nums text-xs sm:text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
              />
              {scaffolded ? (
                <span className="font-mono text-xs text-slate-600 whitespace-nowrap">
                  mol <ChemText text={K} />
                </span>
              ) : (
                renderSelect(
                  state.knownMolesUnit,
                  'knownMolesUnit',
                  step1Options,
                  'Step 1 result unit'
                )
              )}
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 space-y-2.5">
          <div className="text-xs font-semibold text-slate-800">
            {scaffolded ? (
              <>
                Step 2: Show the mole ratio to find moles of <ChemText text={U} />
              </>
            ) : (
              'Step 2'
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="flex items-center gap-1 whitespace-nowrap">
              <input
                aria-label="Step 2 starting value"
                type="text"
                inputMode="decimal"
                value={state.ratioKnownMoles}
                disabled={disabled}
                onChange={(e) => updateField('ratioKnownMoles', e.target.value)}
                placeholder={scaffolded ? 'Moles' : 'Val'}
                className="w-20 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
              />
              {scaffolded ? (
                <span className="font-mono text-[11px] text-slate-600 whitespace-nowrap">
                  mol <ChemText text={K} />
                </span>
              ) : (
                renderSelect(
                  state.ratioKnownMolesUnit,
                  'ratioKnownMolesUnit',
                  step2Options,
                  'Step 2 starting unit',
                  true
                )
              )}
            </div>

            <span className="text-xs font-semibold text-slate-400">×</span>

            {/* Mole ratio fraction */}
            <div className="bg-white border border-slate-200 rounded-lg px-2 py-1.5 space-y-1">
              <div className="flex items-center gap-1 whitespace-nowrap">
                <input
                  aria-label="Step 2 ratio numerator value"
                  type="text"
                  inputMode="decimal"
                  value={state.ratioUnknownCoeff}
                  disabled={disabled}
                  onChange={(e) =>
                    updateField('ratioUnknownCoeff', e.target.value)
                  }
                  placeholder={scaffolded ? 'Coeff' : 'Val'}
                  className="w-14 h-7 px-1.5 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600"
                />
                {scaffolded ? (
                  <span className="font-mono text-[11px] text-slate-600 whitespace-nowrap">
                    mol <ChemText text={U} />
                  </span>
                ) : (
                  renderSelect(
                    state.ratioTopUnit,
                    'ratioTopUnit',
                    step2Options,
                    'Step 2 ratio numerator unit',
                    true
                  )
                )}
              </div>
              <div aria-hidden="true" className="h-[1.5px] bg-slate-300" />
              <div className="flex items-center gap-1 whitespace-nowrap">
                <input
                  aria-label="Step 2 ratio denominator value"
                  type="text"
                  inputMode="decimal"
                  value={state.ratioKnownCoeff}
                  disabled={disabled}
                  onChange={(e) => updateField('ratioKnownCoeff', e.target.value)}
                  placeholder={scaffolded ? 'Coeff' : 'Val'}
                  className="w-14 h-7 px-1.5 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600"
                />
                {scaffolded ? (
                  <span className="font-mono text-[11px] text-slate-600 whitespace-nowrap">
                    mol <ChemText text={K} />
                  </span>
                ) : (
                  renderSelect(
                    state.ratioBottomUnit,
                    'ratioBottomUnit',
                    step2Options,
                    'Step 2 ratio denominator unit',
                    true
                  )
                )}
              </div>
            </div>

            <span className="text-xs font-semibold text-slate-400">=</span>

            <div className="flex items-center gap-1 flex-1 min-w-[150px] whitespace-nowrap">
              <input
                aria-label="Step 2 result value"
                type="text"
                inputMode="decimal"
                value={state.unknownMoles}
                disabled={disabled}
                onChange={(e) => updateField('unknownMoles', e.target.value)}
                placeholder={scaffolded ? 'Moles' : 'Val'}
                className="min-w-0 flex-1 max-w-[130px] h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
              />
              {scaffolded ? (
                <span className="font-mono text-[11px] text-slate-600 whitespace-nowrap">
                  mol <ChemText text={U} />
                </span>
              ) : (
                renderSelect(
                  state.unknownMolesUnit,
                  'unknownMolesUnit',
                  step2Options,
                  'Step 2 result unit',
                  true
                )
              )}
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 space-y-2.5">
          <div className="text-xs font-semibold text-slate-800">
            {scaffolded ? (
              <>
                Step 3: Use the molarity equation again for <ChemText text={U} /> (M = n / V)
              </>
            ) : (
              'Step 3'
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white border border-slate-200 rounded-lg px-3 py-2 space-y-1.5">
              <div className="flex items-center gap-1.5">
                <input
                  aria-label="Step 3 numerator value"
                  type="text"
                  inputMode="decimal"
                  value={state.calcUnknownMoles}
                  disabled={disabled}
                  onChange={(e) =>
                    updateField('calcUnknownMoles', e.target.value)
                  }
                  placeholder={scaffolded ? 'Moles' : 'Value'}
                  className="w-24 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600"
                />
                {scaffolded ? (
                  <span className="font-mono text-[11px] text-slate-600 whitespace-nowrap">
                    mol <ChemText text={U} />
                  </span>
                ) : (
                  renderSelect(
                    state.calcUnknownMolesUnit,
                    'calcUnknownMolesUnit',
                    step3Options,
                    'Step 3 numerator unit',
                    true
                  )
                )}
              </div>
              <div aria-hidden="true" className="h-[1.5px] bg-slate-300" />
              <div className="flex items-center gap-1.5">
                <input
                  aria-label="Step 3 denominator value"
                  type="text"
                  inputMode="decimal"
                  value={state.unknownVolL}
                  disabled={disabled}
                  onChange={(e) => updateField('unknownVolL', e.target.value)}
                  placeholder={scaffolded ? 'Liters' : 'Value'}
                  className="w-24 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600"
                />
                {scaffolded ? (
                  <span className="font-mono text-[11px] text-slate-600 whitespace-nowrap">
                    L <ChemText text={U} />
                  </span>
                ) : (
                  renderSelect(
                    state.unknownVolUnit,
                    'unknownVolUnit',
                    step3Options,
                    'Step 3 denominator unit',
                    true
                  )
                )}
              </div>
            </div>
            {scaffolded && (
              <span className="text-xs text-slate-500">
                Divide to enter the final molarity of <ChemText text={U} /> below.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
