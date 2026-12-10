import React from 'react';
import { RotateCcw } from 'lucide-react';
import {
  PrecipitationWorkSpec,
  PrecipitationWorkState,
} from '../types/chemistry';
import { createEmptyPrecipitationState } from '../utils/workEvaluation';
import { ChemText } from './ChemText';

interface PrecipitationWorkspaceProps {
  problemId: string;
  spec: PrecipitationWorkSpec;
  state: PrecipitationWorkState;
  scaffolded: boolean;
  disabled?: boolean;
  onChange: (next: PrecipitationWorkState) => void;
}

export const PrecipitationWorkspace: React.FC<PrecipitationWorkspaceProps> = ({
  problemId,
  spec,
  state,
  scaffolded,
  disabled = false,
  onChange,
}) => {
  const updateField = (field: keyof PrecipitationWorkState, value: string) => {
    onChange({ ...state, [field]: value });
  };

  const handleClear = () => {
    if (disabled) return;
    onChange(createEmptyPrecipitationState(spec, scaffolded));
  };

  const S = spec.sourceSaltFormula;
  const R = spec.reagentFormula;
  const isSolid = spec.kind === 'find_solid_mass';

  const step1Options = ['M', 'L', 'mL', 'g', `mol ${S}`, `mol ${R}`];
  const step2Options = [`mol ${S}`, `mol ${R}`, `L ${S}`, `L ${R}`, 'M', 'g'];
  const step3Options = [`mol ${S}`, `mol ${R}`, `L ${S}`, `L ${R}`, 'g/mol', 'M'];

  const renderSelect = (
    value: string,
    field: keyof PrecipitationWorkState,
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
        compact ? 'h-7 px-1 text-[11px]' : 'h-8 px-1.5 text-xs'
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

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Double Replacement Equation &amp; Guided Steps
          </h3>
          <p className="text-xs text-slate-500">
            First write and balance the double replacement precipitation reaction, then calculate moles and final {isSolid ? 'solid mass' : 'solution volume'}.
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

      {/* 1st: Write & balance double replacement equation */}
      <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 space-y-2.5">
        <div>
          <div className="text-xs font-semibold text-slate-800">
            1st: Write &amp; Balance the Double Replacement Reaction
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Swap the ions to form the solid precipitate (s) and aqueous byproduct (aq), then enter the balancing coefficients.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-3 overflow-x-auto">
          <div className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm whitespace-nowrap min-w-max">
            <input
              id={`precip-eq-s-${problemId}`}
              aria-label={`Coefficient for ${S}`}
              type="text"
              inputMode="numeric"
              value={state.eqSourceCoeff}
              disabled={disabled}
              onChange={(e) => updateField('eqSourceCoeff', e.target.value)}
              placeholder="1"
              className="w-10 h-8 px-1 text-center font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
            />
            <span className="font-semibold text-slate-900">
              <ChemText text={`${S}(aq)`} />
            </span>

            <span className="text-slate-400 px-0.5">+</span>

            <input
              id={`precip-eq-r-${problemId}`}
              aria-label={`Coefficient for ${R}`}
              type="text"
              inputMode="numeric"
              value={state.eqReagentCoeff}
              disabled={disabled}
              onChange={(e) => updateField('eqReagentCoeff', e.target.value)}
              placeholder="1"
              className="w-10 h-8 px-1 text-center font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
            />
            <span className="font-semibold text-slate-900">
              <ChemText text={`${R}(aq)`} />
            </span>

            <span className="text-slate-500 px-1">→</span>

            <input
              id={`precip-eq-p1c-${problemId}`}
              aria-label="First product coefficient"
              type="text"
              inputMode="numeric"
              value={state.eqProd1Coeff}
              disabled={disabled}
              onChange={(e) => updateField('eqProd1Coeff', e.target.value)}
              placeholder="1"
              className="w-10 h-8 px-1 text-center font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
            />
            <select
              aria-label="First product formula"
              value={state.eqProd1Formula}
              disabled={disabled}
              onChange={(e) => updateField('eqProd1Formula', e.target.value)}
              className="h-8 px-1.5 font-mono text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
            >
              <option value="">Formula...</option>
              {spec.productFormulaOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <select
              aria-label="First product state"
              value={state.eqProd1State}
              disabled={disabled}
              onChange={(e) => updateField('eqProd1State', e.target.value)}
              className="h-8 px-1 font-mono text-xs text-slate-700 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
            >
              <option value="(s)">(s)</option>
              <option value="(aq)">(aq)</option>
            </select>

            <span className="text-slate-400 px-0.5">+</span>

            <input
              id={`precip-eq-p2c-${problemId}`}
              aria-label="Second product coefficient"
              type="text"
              inputMode="numeric"
              value={state.eqProd2Coeff}
              disabled={disabled}
              onChange={(e) => updateField('eqProd2Coeff', e.target.value)}
              placeholder="1"
              className="w-10 h-8 px-1 text-center font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
            />
            <select
              aria-label="Second product formula"
              value={state.eqProd2Formula}
              disabled={disabled}
              onChange={(e) => updateField('eqProd2Formula', e.target.value)}
              className="h-8 px-1.5 font-mono text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
            >
              <option value="">Formula...</option>
              {spec.productFormulaOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <select
              aria-label="Second product state"
              value={state.eqProd2State}
              disabled={disabled}
              onChange={(e) => updateField('eqProd2State', e.target.value)}
              className="h-8 px-1 font-mono text-xs text-slate-700 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
            >
              <option value="(aq)">(aq)</option>
              <option value="(s)">(s)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Step 1: Moles of cation to remove */}
      <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 space-y-2">
        <div className="text-xs font-semibold text-slate-800">
          Step 1: Find moles of <ChemText text={spec.cationFormula} /> (<ChemText text={S} />) to remove (n = M × V in L)
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 whitespace-nowrap">
            <input
              aria-label="Step 1 concentration"
              type="text"
              inputMode="decimal"
              value={state.cationM}
              disabled={disabled}
              onChange={(e) => updateField('cationM', e.target.value)}
              placeholder="M"
              className="w-20 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
            />
            {scaffolded ? (
              <span className="font-mono text-xs text-slate-600 px-1">M</span>
            ) : (
              renderSelect(state.cationMUnit, 'cationMUnit', step1Options, 'Step 1 concentration unit', true)
            )}
          </div>

          <span className="text-xs font-semibold text-slate-400">×</span>

          <div className="flex items-center gap-1 whitespace-nowrap">
            <input
              aria-label="Step 1 volume in liters"
              type="text"
              inputMode="decimal"
              value={state.solutionVolL}
              disabled={disabled}
              onChange={(e) => updateField('solutionVolL', e.target.value)}
              placeholder="Liters"
              className="w-20 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
            />
            {scaffolded ? (
              <span className="font-mono text-xs text-slate-600 px-1">L</span>
            ) : (
              renderSelect(state.solutionVolUnit, 'solutionVolUnit', step1Options, 'Step 1 volume unit', true)
            )}
          </div>

          <span className="text-xs font-semibold text-slate-400">=</span>

          <div className="flex items-center gap-1.5 flex-1 min-w-[160px] whitespace-nowrap">
            <input
              aria-label="Step 1 moles result"
              type="text"
              inputMode="decimal"
              value={state.cationMoles}
              disabled={disabled}
              onChange={(e) => updateField('cationMoles', e.target.value)}
              placeholder="Moles"
              className="min-w-0 flex-1 max-w-[130px] h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
            />
            {scaffolded ? (
              <span className="font-mono text-xs text-slate-600 whitespace-nowrap">
                mol <ChemText text={S} />
              </span>
            ) : (
              renderSelect(state.cationMolesUnit, 'cationMolesUnit', step1Options, 'Step 1 moles unit', true)
            )}
          </div>
        </div>
      </div>

      {/* Step 2: Mole ratio */}
      <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 space-y-2">
        <div className="text-xs font-semibold text-slate-800">
          Step 2: Apply the mole ratio to find moles of <ChemText text={R} /> needed
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center gap-1 whitespace-nowrap">
            <input
              aria-label="Step 2 starting moles"
              type="text"
              inputMode="decimal"
              value={state.ratioCationMoles}
              disabled={disabled}
              onChange={(e) => updateField('ratioCationMoles', e.target.value)}
              placeholder="Moles"
              className="w-20 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
            />
            {scaffolded ? (
              <span className="font-mono text-[11px] text-slate-600 whitespace-nowrap">
                mol <ChemText text={S} />
              </span>
            ) : (
              renderSelect(state.ratioCationMolesUnit, 'ratioCationMolesUnit', step2Options, 'Step 2 starting unit', true)
            )}
          </div>

          <span className="text-xs font-semibold text-slate-400">×</span>

          <div className="bg-white border border-slate-200 rounded-lg px-2 py-1.5 space-y-1">
            <div className="flex items-center gap-1 whitespace-nowrap">
              <input
                aria-label="Step 2 ratio numerator value"
                type="text"
                inputMode="decimal"
                value={state.ratioReagentCoeff}
                disabled={disabled}
                onChange={(e) => updateField('ratioReagentCoeff', e.target.value)}
                placeholder="Coeff"
                className="w-14 h-7 px-1.5 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600"
              />
              {scaffolded ? (
                <span className="font-mono text-[11px] text-slate-600 whitespace-nowrap">
                  mol <ChemText text={R} />
                </span>
              ) : (
                renderSelect(state.ratioTopUnit, 'ratioTopUnit', step2Options, 'Step 2 ratio top unit', true)
              )}
            </div>
            <div aria-hidden="true" className="h-[1.5px] bg-slate-300" />
            <div className="flex items-center gap-1 whitespace-nowrap">
              <input
                aria-label="Step 2 ratio denominator value"
                type="text"
                inputMode="decimal"
                value={state.ratioSourceCoeff}
                disabled={disabled}
                onChange={(e) => updateField('ratioSourceCoeff', e.target.value)}
                placeholder="Coeff"
                className="w-14 h-7 px-1.5 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600"
              />
              {scaffolded ? (
                <span className="font-mono text-[11px] text-slate-600 whitespace-nowrap">
                  mol <ChemText text={S} />
                </span>
              ) : (
                renderSelect(state.ratioBottomUnit, 'ratioBottomUnit', step2Options, 'Step 2 ratio bottom unit', true)
              )}
            </div>
          </div>

          <span className="text-xs font-semibold text-slate-400">=</span>

          <div className="flex items-center gap-1 flex-1 min-w-[150px] whitespace-nowrap">
            <input
              aria-label="Step 2 result moles"
              type="text"
              inputMode="decimal"
              value={state.reagentMoles}
              disabled={disabled}
              onChange={(e) => updateField('reagentMoles', e.target.value)}
              placeholder="Moles"
              className="min-w-0 flex-1 max-w-[130px] h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
            />
            {scaffolded ? (
              <span className="font-mono text-[11px] text-slate-600 whitespace-nowrap">
                mol <ChemText text={R} />
              </span>
            ) : (
              renderSelect(state.reagentMolesUnit, 'reagentMolesUnit', step2Options, 'Step 2 result unit', true)
            )}
          </div>
        </div>
      </div>

      {/* Step 3: Mass of Solid OR Volume of Solution */}
      <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 space-y-2">
        <div className="text-xs font-semibold text-slate-800">
          {isSolid ? (
            <>
              Step 3: Convert moles of <ChemText text={R} /> to grams (mass = mol × MM)
            </>
          ) : (
            <>
              Step 3: Calculate volume of <ChemText text={R} /> solution in liters (V = n / M)
            </>
          )}
        </div>

        {isSolid ? (
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 whitespace-nowrap">
              <input
                aria-label="Step 3 moles of reagent"
                type="text"
                inputMode="decimal"
                value={state.calcTop}
                disabled={disabled}
                onChange={(e) => updateField('calcTop', e.target.value)}
                placeholder="mol"
                className="w-24 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
              />
              {scaffolded ? (
                <span className="font-mono text-xs text-slate-600 whitespace-nowrap">
                  mol <ChemText text={R} />
                </span>
              ) : (
                renderSelect(state.calcTopUnit, 'calcTopUnit', step3Options, 'Step 3 first unit', true)
              )}
            </div>

            <span className="text-xs font-semibold text-slate-400">×</span>

            <div className="flex items-center gap-1 whitespace-nowrap">
              <input
                aria-label="Step 3 reagent molar mass"
                type="text"
                inputMode="decimal"
                value={state.calcBottom}
                disabled={disabled}
                onChange={(e) => updateField('calcBottom', e.target.value)}
                placeholder="g/mol"
                className="w-24 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
              />
              {scaffolded ? (
                <span className="font-mono text-xs text-slate-600 whitespace-nowrap">
                  g/mol
                </span>
              ) : (
                renderSelect(state.calcBottomUnit, 'calcBottomUnit', step3Options, 'Step 3 second unit', true)
              )}
            </div>

            <span className="text-xs text-slate-500">
              Multiply to enter grams below.
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 space-y-1">
              <div className="flex items-center gap-1 whitespace-nowrap">
                <input
                  aria-label="Step 3 numerator moles"
                  type="text"
                  inputMode="decimal"
                  value={state.calcTop}
                  disabled={disabled}
                  onChange={(e) => updateField('calcTop', e.target.value)}
                  placeholder="mol"
                  className="w-20 h-7 px-1.5 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600"
                />
                {scaffolded ? (
                  <span className="font-mono text-[11px] text-slate-600 whitespace-nowrap">
                    mol <ChemText text={R} />
                  </span>
                ) : (
                  renderSelect(state.calcTopUnit, 'calcTopUnit', step3Options, 'Step 3 numerator unit', true)
                )}
              </div>
              <div aria-hidden="true" className="h-[1.5px] bg-slate-300" />
              <div className="flex items-center gap-1 whitespace-nowrap">
                <input
                  aria-label="Step 3 denominator molarity"
                  type="text"
                  inputMode="decimal"
                  value={state.calcBottom}
                  disabled={disabled}
                  onChange={(e) => updateField('calcBottom', e.target.value)}
                  placeholder="M"
                  className="w-20 h-7 px-1.5 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded focus:outline-none focus:border-sky-600"
                />
                {scaffolded ? (
                  <span className="font-mono text-[11px] text-slate-600 whitespace-nowrap">
                    M
                  </span>
                ) : (
                  renderSelect(state.calcBottomUnit, 'calcBottomUnit', step3Options, 'Step 3 denominator unit', true)
                )}
              </div>
            </div>

            <span className="text-xs font-semibold text-slate-400">=</span>

            <div className="flex items-center gap-1 whitespace-nowrap">
              <input
                aria-label="Step 3 volume in liters"
                type="text"
                inputMode="decimal"
                value={state.reagentVolL}
                disabled={disabled}
                onChange={(e) => updateField('reagentVolL', e.target.value)}
                placeholder="Liters"
                className="w-24 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 disabled:bg-slate-100"
              />
              {scaffolded ? (
                <span className="font-mono text-xs text-slate-600 whitespace-nowrap">
                  L <ChemText text={R} />
                </span>
              ) : (
                renderSelect(state.reagentVolUnit, 'reagentVolUnit', step3Options, 'Step 3 volume unit', true)
              )}
            </div>

            <span className="text-xs text-slate-500">
              Convert L to mL below.
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
