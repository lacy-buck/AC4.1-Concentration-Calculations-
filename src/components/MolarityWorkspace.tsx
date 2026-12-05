import React from 'react';
import { RotateCcw } from 'lucide-react';
import { MolarityWorkSpec, MolarityWorkState } from '../types/chemistry';
import { createEmptyMolarityState } from '../utils/workEvaluation';
import { ChemText } from './ChemText';

interface MolarityWorkspaceProps {
  problemId: string;
  spec: MolarityWorkSpec;
  state: MolarityWorkState;
  scaffolded: boolean;
  disabled?: boolean;
  onChange: (next: MolarityWorkState) => void;
}

const MOLARITY_UNIT_OPTIONS = ['mol', 'L', 'mL', 'g', 'g/mol', 'M'];

export const MolarityWorkspace: React.FC<MolarityWorkspaceProps> = ({
  problemId,
  spec,
  state,
  scaffolded,
  disabled = false,
  onChange,
}) => {
  const updateField = (field: keyof MolarityWorkState, value: string) => {
    onChange({ ...state, [field]: value });
  };

  const handleClear = () => {
    if (disabled) return;
    onChange(createEmptyMolarityState(spec, scaffolded));
  };

  const isFindMass = spec.kind === 'find_mass';
  const isFindVolume = spec.kind === 'find_volume';

  const renderUnitOrSelect = (
    fixedUnit: string,
    selectedUnit: string,
    field: keyof MolarityWorkState,
    ariaLabel: string,
    compact = false
  ) => {
    if (scaffolded) {
      return (
        <span
          className={`shrink-0 px-2 font-mono text-slate-600 select-none ${
            compact ? 'text-[11px]' : 'text-xs'
          }`}
        >
          {fixedUnit}
        </span>
      );
    }
    return (
      <select
        aria-label={ariaLabel}
        value={selectedUnit}
        disabled={disabled}
        onChange={(e) => updateField(field, e.target.value)}
        className={`shrink-0 font-mono text-slate-800 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100 ${
          compact ? 'h-8 px-1.5 text-[11px]' : 'h-9 px-2 text-xs'
        }`}
      >
        <option value="">Unit...</option>
        {MOLARITY_UNIT_OPTIONS.map((u) => (
          <option key={u} value={u}>
            {u}
          </option>
        ))}
      </select>
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Show Your Work
          </h3>
          <p className="text-xs text-slate-500">
            {!scaffolded
              ? 'Complete each step with both numeric values and units before calculating your final answer.'
              : isFindMass
              ? 'Convert volume to liters, calculate moles, then solve for mass.'
              : isFindVolume
              ? 'Find moles first, then use molarity to find liters before converting to mL.'
              : 'Find moles and liters first, then substitute both values into the molarity equation.'}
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

      {/* Find Molarity 3-step layout */}
      {!isFindMass && !isFindVolume && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Step 1: Find Moles */}
          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 space-y-2">
            <div className="text-xs font-semibold text-slate-700">
              {scaffolded ? '1. Find Moles (n)' : 'Step 1'}
            </div>
            {scaffolded && (
              <p className="text-[11px] text-slate-500">
                {spec.kind === 'find_molarity_from_mass'
                  ? 'n = mass (g) ÷ molar mass'
                  : 'Identify moles of solute'}
              </p>
            )}
            <div className="flex items-center gap-1.5">
              <input
                id={`mol-n-${problemId}`}
                aria-label="Step 1 value"
                type="text"
                inputMode="decimal"
                value={state.moles}
                disabled={disabled}
                onChange={(e) => updateField('moles', e.target.value)}
                placeholder={scaffolded ? 'Moles' : 'Value'}
                className="min-w-0 flex-1 h-9 px-2.5 font-mono tabular-nums text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
              />
              {renderUnitOrSelect('mol', state.molesUnit, 'molesUnit', 'Step 1 unit')}
            </div>
          </div>

          {/* Step 2: Find Liters */}
          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 space-y-2">
            <div className="text-xs font-semibold text-slate-700">
              {scaffolded ? '2. Find Liters (V)' : 'Step 2'}
            </div>
            {scaffolded && (
              <p className="text-[11px] text-slate-500">
                Convert mL to liters (÷ 1000)
              </p>
            )}
            <div className="flex items-center gap-1.5">
              <input
                id={`mol-v-${problemId}`}
                aria-label="Step 2 value"
                type="text"
                inputMode="decimal"
                value={state.liters}
                disabled={disabled}
                onChange={(e) => updateField('liters', e.target.value)}
                placeholder={scaffolded ? 'Liters' : 'Value'}
                className="min-w-0 flex-1 h-9 px-2.5 font-mono tabular-nums text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
              />
              {renderUnitOrSelect('L', state.litersUnit, 'litersUnit', 'Step 2 unit')}
            </div>
          </div>

          {/* Step 3: Calculate Molarity */}
          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 space-y-2">
            <div className="text-xs font-semibold text-slate-700">
              {scaffolded ? '3. Calculate Molarity (M = n / V)' : 'Step 3'}
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <input
                  id={`mol-calc-top-${problemId}`}
                  aria-label="Step 3 numerator value"
                  type="text"
                  inputMode="decimal"
                  value={state.calcTop}
                  disabled={disabled}
                  onChange={(e) => updateField('calcTop', e.target.value)}
                  placeholder={scaffolded ? 'Moles' : 'Value'}
                  className="min-w-0 flex-1 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
                />
                {renderUnitOrSelect('mol', state.calcTopUnit, 'calcTopUnit', 'Step 3 numerator unit', true)}
              </div>
              <div aria-hidden="true" className="h-[1.5px] bg-slate-300" />
              <div className="flex items-center gap-1.5">
                <input
                  id={`mol-calc-bot-${problemId}`}
                  aria-label="Step 3 denominator value"
                  type="text"
                  inputMode="decimal"
                  value={state.calcBottom}
                  disabled={disabled}
                  onChange={(e) => updateField('calcBottom', e.target.value)}
                  placeholder={scaffolded ? 'Liters' : 'Value'}
                  className="min-w-0 flex-1 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
                />
                {renderUnitOrSelect('L', state.calcBottomUnit, 'calcBottomUnit', 'Step 3 denominator unit', true)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Progressive: Find Mass */}
      {isFindMass && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 space-y-2">
            <div className="text-xs font-semibold text-slate-700">
              {scaffolded ? '1. Find Liters (V)' : 'Step 1'}
            </div>
            {scaffolded && (
              <p className="text-[11px] text-slate-500">
                Convert mL to liters (÷ 1000)
              </p>
            )}
            <div className="flex items-center gap-1.5">
              <input
                aria-label="Step 1 value"
                type="text"
                inputMode="decimal"
                value={state.liters}
                disabled={disabled}
                onChange={(e) => updateField('liters', e.target.value)}
                placeholder={scaffolded ? 'Liters' : 'Value'}
                className="min-w-0 flex-1 h-9 px-2.5 font-mono tabular-nums text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
              />
              {renderUnitOrSelect('L', state.litersUnit, 'litersUnit', 'Step 1 unit')}
            </div>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 space-y-2">
            <div className="text-xs font-semibold text-slate-700">
              {scaffolded ? '2. Find Moles (n = M × V)' : 'Step 2'}
            </div>
            {scaffolded && (
              <p className="text-[11px] text-slate-500">
                Multiply molarity by liters
              </p>
            )}
            <div className="flex items-center gap-1.5">
              <input
                aria-label="Step 2 value"
                type="text"
                inputMode="decimal"
                value={state.moles}
                disabled={disabled}
                onChange={(e) => updateField('moles', e.target.value)}
                placeholder={scaffolded ? 'Moles' : 'Value'}
                className="min-w-0 flex-1 h-9 px-2.5 font-mono tabular-nums text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
              />
              {renderUnitOrSelect('mol', state.molesUnit, 'molesUnit', 'Step 2 unit')}
            </div>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 space-y-2">
            <div className="text-xs font-semibold text-slate-700">
              {scaffolded ? (
                <>
                  3. Calculate Mass (<ChemText text={spec.soluteFormula} />)
                </>
              ) : (
                'Step 3'
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-1">
                <input
                  aria-label="Step 3 first factor value"
                  type="text"
                  inputMode="decimal"
                  value={state.calcTop}
                  disabled={disabled}
                  onChange={(e) => updateField('calcTop', e.target.value)}
                  placeholder={scaffolded ? 'mol' : 'Value'}
                  className="min-w-0 flex-1 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600"
                />
                {renderUnitOrSelect('mol', state.calcTopUnit, 'calcTopUnit', 'Step 3 first factor unit', true)}
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold text-slate-400 px-1">×</span>
                <input
                  aria-label="Step 3 second factor value"
                  type="text"
                  inputMode="decimal"
                  value={state.calcBottom}
                  disabled={disabled}
                  onChange={(e) => updateField('calcBottom', e.target.value)}
                  placeholder={scaffolded ? 'g/mol' : 'Value'}
                  className="min-w-0 flex-1 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600"
                />
                {renderUnitOrSelect('g/mol', state.calcBottomUnit, 'calcBottomUnit', 'Step 3 second factor unit', true)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Progressive: Find Volume */}
      {isFindVolume && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 space-y-2">
            <div className="text-xs font-semibold text-slate-700">
              {scaffolded ? '1. Find Moles (n)' : 'Step 1'}
            </div>
            {scaffolded && (
              <p className="text-[11px] text-slate-500">
                n = mass (g) ÷ molar mass
              </p>
            )}
            <div className="flex items-center gap-1.5">
              <input
                aria-label="Step 1 value"
                type="text"
                inputMode="decimal"
                value={state.moles}
                disabled={disabled}
                onChange={(e) => updateField('moles', e.target.value)}
                placeholder={scaffolded ? 'Moles' : 'Value'}
                className="min-w-0 flex-1 h-9 px-2.5 font-mono tabular-nums text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
              />
              {renderUnitOrSelect('mol', state.molesUnit, 'molesUnit', 'Step 1 unit')}
            </div>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 space-y-2">
            <div className="text-xs font-semibold text-slate-700">
              {scaffolded ? '2. Setup V = n / M' : 'Step 2'}
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <input
                  aria-label="Step 2 numerator value"
                  type="text"
                  inputMode="decimal"
                  value={state.calcTop}
                  disabled={disabled}
                  onChange={(e) => updateField('calcTop', e.target.value)}
                  placeholder={scaffolded ? 'Moles' : 'Value'}
                  className="min-w-0 flex-1 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600"
                />
                {renderUnitOrSelect('mol', state.calcTopUnit, 'calcTopUnit', 'Step 2 numerator unit', true)}
              </div>
              <div aria-hidden="true" className="h-[1.5px] bg-slate-300" />
              <div className="flex items-center gap-1.5">
                <input
                  aria-label="Step 2 denominator value"
                  type="text"
                  inputMode="decimal"
                  value={state.calcBottom}
                  disabled={disabled}
                  onChange={(e) => updateField('calcBottom', e.target.value)}
                  placeholder={scaffolded ? 'Molarity' : 'Value'}
                  className="min-w-0 flex-1 h-8 px-2 font-mono tabular-nums text-xs text-slate-900 bg-white border border-slate-300 rounded-md focus:outline-none focus:border-sky-600"
                />
                {renderUnitOrSelect('M', state.calcBottomUnit, 'calcBottomUnit', 'Step 2 denominator unit', true)}
              </div>
            </div>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 space-y-2">
            <div className="text-xs font-semibold text-slate-700">
              {scaffolded ? '3. Find Liters (V)' : 'Step 3'}
            </div>
            {scaffolded && (
              <p className="text-[11px] text-slate-500">
                Then convert L to mL below
              </p>
            )}
            <div className="flex items-center gap-1.5">
              <input
                aria-label="Step 3 value"
                type="text"
                inputMode="decimal"
                value={state.liters}
                disabled={disabled}
                onChange={(e) => updateField('liters', e.target.value)}
                placeholder={scaffolded ? 'Liters' : 'Value'}
                className="min-w-0 flex-1 h-9 px-2.5 font-mono tabular-nums text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 disabled:bg-slate-100"
              />
              {renderUnitOrSelect('L', state.litersUnit, 'litersUnit', 'Step 3 unit')}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
