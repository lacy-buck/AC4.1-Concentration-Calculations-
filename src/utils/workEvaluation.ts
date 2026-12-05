import {
  ChemProblem,
  ConversionStep,
  MolarityWorkSpec,
  MolarityWorkState,
  PpmWorkSpec,
  PpmWorkState,
  TitrationWorkSpec,
  TitrationWorkState,
  TopicWorkState,
  UnitOption,
} from '../types/chemistry';
import {
  evaluateNumericAnswer,
  formatChemNumber,
  parseNumericInput,
} from './numberParser';

export interface WorkEvaluationResult {
  isComplete: boolean;
  validationError: string | null;
  isValid: boolean;
  feedbackDetail?: string;
}

export function getExpectedMolarityUnits(spec: MolarityWorkSpec): {
  molesUnit: string;
  litersUnit: string;
  calcTopUnit: string;
  calcBottomUnit: string;
} {
  if (spec.kind === 'find_mass') {
    return {
      molesUnit: 'mol',
      litersUnit: 'L',
      calcTopUnit: 'mol',
      calcBottomUnit: 'g/mol',
    };
  }
  if (spec.kind === 'find_volume') {
    return {
      molesUnit: 'mol',
      litersUnit: 'L',
      calcTopUnit: 'mol',
      calcBottomUnit: 'M',
    };
  }
  return {
    molesUnit: 'mol',
    litersUnit: 'L',
    calcTopUnit: 'mol',
    calcBottomUnit: 'L',
  };
}

export function createEmptyMolarityState(
  spec: MolarityWorkSpec,
  scaffolded: boolean
): MolarityWorkState {
  if (scaffolded) {
    const units = getExpectedMolarityUnits(spec);
    return {
      moles: '',
      molesUnit: units.molesUnit,
      liters: '',
      litersUnit: units.litersUnit,
      calcTop: '',
      calcTopUnit: units.calcTopUnit,
      calcBottom: '',
      calcBottomUnit: units.calcBottomUnit,
    };
  }
  return {
    moles: '',
    molesUnit: '',
    liters: '',
    litersUnit: '',
    calcTop: '',
    calcTopUnit: '',
    calcBottom: '',
    calcBottomUnit: '',
  };
}

export function getExpectedTitrationUnits(spec: TitrationWorkSpec): {
  knownMUnit: string;
  knownVolUnit: string;
  knownMolesUnit: string;
  ratioKnownMolesUnit: string;
  ratioTopUnit: string;
  ratioBottomUnit: string;
  unknownMolesUnit: string;
  calcUnknownMolesUnit: string;
  unknownVolUnit: string;
} {
  const K = spec.knownFormula;
  const U = spec.unknownFormula;
  return {
    knownMUnit: 'M',
    knownVolUnit: 'L',
    knownMolesUnit: `mol ${K}`,
    ratioKnownMolesUnit: `mol ${K}`,
    ratioTopUnit: `mol ${U}`,
    ratioBottomUnit: `mol ${K}`,
    unknownMolesUnit: `mol ${U}`,
    calcUnknownMolesUnit: `mol ${U}`,
    unknownVolUnit: `L ${U}`,
  };
}

export function createEmptyTitrationState(
  spec: TitrationWorkSpec,
  scaffolded: boolean
): TitrationWorkState {
  if (scaffolded) {
    const u = getExpectedTitrationUnits(spec);
    return {
      setupAcidVol: '',
      setupAcidM: '',
      setupBaseVol: '',
      setupBaseM: '',
      knownM: '',
      knownMUnit: u.knownMUnit,
      knownVolL: '',
      knownVolUnit: u.knownVolUnit,
      knownMoles: '',
      knownMolesUnit: u.knownMolesUnit,
      ratioKnownMoles: '',
      ratioKnownMolesUnit: u.ratioKnownMolesUnit,
      ratioUnknownCoeff: '',
      ratioTopUnit: u.ratioTopUnit,
      ratioKnownCoeff: '',
      ratioBottomUnit: u.ratioBottomUnit,
      unknownMoles: '',
      unknownMolesUnit: u.unknownMolesUnit,
      calcUnknownMoles: '',
      calcUnknownMolesUnit: u.calcUnknownMolesUnit,
      unknownVolL: '',
      unknownVolUnit: u.unknownVolUnit,
    };
  }
  return {
    setupAcidVol: '',
    setupAcidM: '',
    setupBaseVol: '',
    setupBaseM: '',
    knownM: '',
    knownMUnit: '',
    knownVolL: '',
    knownVolUnit: '',
    knownMoles: '',
    knownMolesUnit: '',
    ratioKnownMoles: '',
    ratioKnownMolesUnit: '',
    ratioUnknownCoeff: '',
    ratioTopUnit: '',
    ratioKnownCoeff: '',
    ratioBottomUnit: '',
    unknownMoles: '',
    unknownMolesUnit: '',
    calcUnknownMoles: '',
    calcUnknownMolesUnit: '',
    unknownVolL: '',
    unknownVolUnit: '',
  };
}

export function createEmptyPpmState(
  spec: PpmWorkSpec,
  scaffolded: boolean
): PpmWorkState {
  if (scaffolded) {
    return {
      startValue: '',
      startUnit: spec.workedStartingAmount.unit,
      steps: spec.workedSteps.map((s) => ({
        topValue: '',
        topUnit: s.topUnit,
        bottomValue: '',
        bottomUnit: s.bottomUnit,
      })),
    };
  }
  return {
    startValue: '',
    startUnit: '',
    steps: createEmptyConversionSteps(1),
  };
}

export function createInitialWorkState(problem: ChemProblem): TopicWorkState {
  if (problem.topic === 'molarity' && problem.molaritySpec) {
    return {
      topic: 'molarity',
      data: createEmptyMolarityState(problem.molaritySpec, problem.scaffolded),
    };
  }
  if (problem.topic === 'titration' && problem.titrationSpec) {
    return {
      topic: 'titration',
      data: createEmptyTitrationState(problem.titrationSpec, problem.scaffolded),
    };
  }
  if (problem.topic === 'ppm' && problem.ppmSpec) {
    return {
      topic: 'ppm',
      data: createEmptyPpmState(problem.ppmSpec, problem.scaffolded),
    };
  }
  return {
    topic: 'ppm',
    data: {
      startValue: '',
      startUnit: '',
      steps: createEmptyConversionSteps(1),
    },
  };
}

export function createEmptyConversionSteps(count = 1): ConversionStep[] {
  return Array.from({ length: count }, () => ({
    topValue: '',
    topUnit: '',
    bottomValue: '',
    bottomUnit: '',
  }));
}

export function resizeConversionSteps(
  current: ConversionStep[],
  nextCount: number
): ConversionStep[] {
  if (nextCount <= current.length) {
    return current.slice(0, nextCount);
  }
  return [...current, ...createEmptyConversionSteps(nextCount - current.length)];
}

function isPositiveNum(val: string): number | null {
  const n = parseNumericInput(val);
  if (n === null || n <= 0) return null;
  return n;
}

export function isMolarityWorkFilled(
  state: MolarityWorkState,
  _spec: MolarityWorkSpec,
  scaffolded: boolean
): boolean {
  const numbersFilled =
    isPositiveNum(state.moles) !== null &&
    isPositiveNum(state.liters) !== null &&
    isPositiveNum(state.calcTop) !== null &&
    isPositiveNum(state.calcBottom) !== null;
  if (!numbersFilled) return false;
  if (scaffolded) return true;
  return (
    state.molesUnit !== '' &&
    state.litersUnit !== '' &&
    state.calcTopUnit !== '' &&
    state.calcBottomUnit !== ''
  );
}

export function evaluateMolarityWork(
  state: MolarityWorkState,
  spec: MolarityWorkSpec,
  scaffolded: boolean
): WorkEvaluationResult {
  const moles = parseNumericInput(state.moles);
  const liters = parseNumericInput(state.liters);
  const calcTop = parseNumericInput(state.calcTop);
  const calcBottom = parseNumericInput(state.calcBottom);

  if (
    moles === null ||
    liters === null ||
    calcTop === null ||
    calcBottom === null ||
    moles <= 0 ||
    liters <= 0 ||
    calcTop <= 0 ||
    calcBottom <= 0
  ) {
    return {
      isComplete: false,
      validationError:
        'Fill in all three work steps (numbers and units) before checking.',
      isValid: false,
    };
  }

  if (
    !scaffolded &&
    (!state.molesUnit ||
      !state.litersUnit ||
      !state.calcTopUnit ||
      !state.calcBottomUnit)
  ) {
    return {
      isComplete: false,
      validationError:
        'Select units for every box in your work steps before checking.',
      isValid: false,
    };
  }

  const expectedUnits = getExpectedMolarityUnits(spec);
  const molesOk = evaluateNumericAnswer(moles, spec.expectedMoles).isCorrect;
  const litersOk = evaluateNumericAnswer(liters, spec.expectedLiters).isCorrect;

  if (spec.kind === 'find_molarity_from_moles' || spec.kind === 'find_molarity_from_mass') {
    const calcMolesOk = evaluateNumericAnswer(calcTop, spec.expectedMoles).isCorrect;
    const calcLitersOk = evaluateNumericAnswer(calcBottom, spec.expectedLiters).isCorrect;
    if (!molesOk || (!scaffolded && state.molesUnit !== expectedUnits.molesUnit)) {
      return {
        isComplete: true,
        validationError: null,
        isValid: false,
        feedbackDetail: !scaffolded && state.molesUnit !== expectedUnits.molesUnit
          ? 'Check Step 1: verify both your value and unit for moles (mol).'
          : 'Check Step 1: your moles (n) value is incorrect.',
      };
    }
    if (!litersOk || (!scaffolded && state.litersUnit !== expectedUnits.litersUnit)) {
      return {
        isComplete: true,
        validationError: null,
        isValid: false,
        feedbackDetail: !scaffolded && state.litersUnit !== expectedUnits.litersUnit
          ? 'Check Step 2: verify your volume value and unit (L).'
          : 'Check Step 2: convert solution volume from mL to L (divide by 1000).',
      };
    }
    if (
      !calcMolesOk ||
      !calcLitersOk ||
      (!scaffolded &&
        (state.calcTopUnit !== expectedUnits.calcTopUnit ||
          state.calcBottomUnit !== expectedUnits.calcBottomUnit))
    ) {
      return {
        isComplete: true,
        validationError: null,
        isValid: false,
        feedbackDetail:
          'Check Step 3: enter your moles (mol) in the numerator and liters (L) in the denominator of M = n / V.',
      };
    }
    return { isComplete: true, validationError: null, isValid: true };
  }

  if (spec.kind === 'find_mass') {
    const calcMolesOk = evaluateNumericAnswer(calcTop, spec.expectedMoles).isCorrect;
    const calcMmOk = evaluateNumericAnswer(calcBottom, spec.molarMass).isCorrect;
    if (!litersOk || (!scaffolded && state.litersUnit !== expectedUnits.litersUnit)) {
      return {
        isComplete: true,
        validationError: null,
        isValid: false,
        feedbackDetail: 'Check Step 1: convert solution volume from mL to liters (L).',
      };
    }
    if (!molesOk || (!scaffolded && state.molesUnit !== expectedUnits.molesUnit)) {
      return {
        isComplete: true,
        validationError: null,
        isValid: false,
        feedbackDetail: 'Check Step 2: multiply molarity (M) by volume (L) to find moles (mol).',
      };
    }
    if (
      !calcMolesOk ||
      !calcMmOk ||
      (!scaffolded &&
        (state.calcTopUnit !== expectedUnits.calcTopUnit ||
          state.calcBottomUnit !== expectedUnits.calcBottomUnit))
    ) {
      return {
        isComplete: true,
        validationError: null,
        isValid: false,
        feedbackDetail:
          'Check Step 3: multiply your moles (mol) by the molar mass (g/mol) to find grams.',
      };
    }
    return { isComplete: true, validationError: null, isValid: true };
  }

  // find_volume
  const calcMolesOk = evaluateNumericAnswer(calcTop, spec.expectedMoles).isCorrect;
  const calcMolarityOk =
    typeof spec.givenMolarity === 'number' &&
    evaluateNumericAnswer(calcBottom, spec.givenMolarity).isCorrect;
  if (!molesOk || (!scaffolded && state.molesUnit !== expectedUnits.molesUnit)) {
    return {
      isComplete: true,
      validationError: null,
      isValid: false,
      feedbackDetail: 'Check Step 1: divide mass (g) by molar mass (g/mol) to find moles (mol).',
    };
  }
  if (
    !calcMolesOk ||
    !calcMolarityOk ||
    (!scaffolded &&
      (state.calcTopUnit !== expectedUnits.calcTopUnit ||
        state.calcBottomUnit !== expectedUnits.calcBottomUnit))
  ) {
    return {
      isComplete: true,
      validationError: null,
      isValid: false,
      feedbackDetail:
        'Check Step 2: place moles (mol) in the numerator and molarity (M) in the denominator of V = n / M.',
    };
  }
  if (!litersOk || (!scaffolded && state.litersUnit !== expectedUnits.litersUnit)) {
    return {
      isComplete: true,
      validationError: null,
      isValid: false,
      feedbackDetail: 'Check Step 3: record your solution volume in liters (L).',
    };
  }
  return { isComplete: true, validationError: null, isValid: true };
}

function isQuestionMark(val: string): boolean {
  const cleaned = val.trim().toLowerCase().replace(/\s+/g, '');
  return cleaned === '?' || cleaned === '?m';
}

function isPositiveOrQuestion(val: string): boolean {
  return isQuestionMark(val) || isPositiveNum(val) !== null;
}

export function isTitrationWorkFilled(
  state: TitrationWorkState,
  scaffolded: boolean
): boolean {
  const setupFilled =
    isPositiveNum(state.setupAcidVol) !== null &&
    isPositiveNum(state.setupBaseVol) !== null &&
    isPositiveOrQuestion(state.setupAcidM) &&
    isPositiveOrQuestion(state.setupBaseM);
  if (!setupFilled) return false;

  const numbersFilled =
    isPositiveNum(state.knownM) !== null &&
    isPositiveNum(state.knownVolL) !== null &&
    isPositiveNum(state.knownMoles) !== null &&
    isPositiveNum(state.ratioKnownMoles) !== null &&
    isPositiveNum(state.ratioUnknownCoeff) !== null &&
    isPositiveNum(state.ratioKnownCoeff) !== null &&
    isPositiveNum(state.unknownMoles) !== null &&
    isPositiveNum(state.calcUnknownMoles) !== null &&
    isPositiveNum(state.unknownVolL) !== null;
  if (!numbersFilled) return false;
  if (scaffolded) return true;
  return (
    state.knownMUnit !== '' &&
    state.knownVolUnit !== '' &&
    state.knownMolesUnit !== '' &&
    state.ratioKnownMolesUnit !== '' &&
    state.ratioTopUnit !== '' &&
    state.ratioBottomUnit !== '' &&
    state.unknownMolesUnit !== '' &&
    state.calcUnknownMolesUnit !== '' &&
    state.unknownVolUnit !== ''
  );
}

export function evaluateTitrationWork(
  state: TitrationWorkState,
  spec: TitrationWorkSpec,
  scaffolded: boolean
): WorkEvaluationResult {
  const acidVolNum = parseNumericInput(state.setupAcidVol);
  const baseVolNum = parseNumericInput(state.setupBaseVol);
  const acidMIsQ = isQuestionMark(state.setupAcidM);
  const baseMIsQ = isQuestionMark(state.setupBaseM);
  const acidMNum = acidMIsQ ? null : parseNumericInput(state.setupAcidM);
  const baseMNum = baseMIsQ ? null : parseNumericInput(state.setupBaseM);

  if (
    acidVolNum === null ||
    acidVolNum <= 0 ||
    baseVolNum === null ||
    baseVolNum <= 0 ||
    (!acidMIsQ && (acidMNum === null || acidMNum <= 0)) ||
    (!baseMIsQ && (baseMNum === null || baseMNum <= 0))
  ) {
    return {
      isComplete: false,
      validationError:
        'Fill in the volume (mL) and molarity (or ?) under both reactants in the balanced equation first.',
      isValid: false,
    };
  }

  const knownM = parseNumericInput(state.knownM);
  const knownVolL = parseNumericInput(state.knownVolL);
  const knownMoles = parseNumericInput(state.knownMoles);
  const ratioKnownMoles = parseNumericInput(state.ratioKnownMoles);
  const ratioU = parseNumericInput(state.ratioUnknownCoeff);
  const ratioK = parseNumericInput(state.ratioKnownCoeff);
  const unknownMoles = parseNumericInput(state.unknownMoles);
  const calcUnknownMoles = parseNumericInput(state.calcUnknownMoles);
  const unknownVolL = parseNumericInput(state.unknownVolL);

  const allVals = [
    knownM,
    knownVolL,
    knownMoles,
    ratioKnownMoles,
    ratioU,
    ratioK,
    unknownMoles,
    calcUnknownMoles,
    unknownVolL,
  ];
  if (allVals.some((v) => v === null || v <= 0)) {
    return {
      isComplete: false,
      validationError:
        'Complete all three titration steps before checking.',
      isValid: false,
    };
  }

  if (
    !scaffolded &&
    (!state.knownMUnit ||
      !state.knownVolUnit ||
      !state.knownMolesUnit ||
      !state.ratioKnownMolesUnit ||
      !state.ratioTopUnit ||
      !state.ratioBottomUnit ||
      !state.unknownMolesUnit ||
      !state.calcUnknownMolesUnit ||
      !state.unknownVolUnit)
  ) {
    return {
      isComplete: false,
      validationError:
        'Select units and substances for every step in your titration work before checking.',
      isValid: false,
    };
  }

  const setupKnownVol = spec.solveForAcid ? baseVolNum : acidVolNum;
  const setupKnownM = spec.solveForAcid ? baseMNum : acidMNum;
  const setupUnknownVol = spec.solveForAcid ? acidVolNum : baseVolNum;
  const setupUnknownIsQ = spec.solveForAcid ? acidMIsQ : baseMIsQ;

  const setupOk =
    evaluateNumericAnswer(setupKnownVol!, spec.knownVolMl).isCorrect &&
    setupKnownM !== null &&
    evaluateNumericAnswer(setupKnownM, spec.knownM).isCorrect &&
    evaluateNumericAnswer(setupUnknownVol!, spec.unknownVolMl).isCorrect &&
    setupUnknownIsQ;

  if (!setupOk) {
    return {
      isComplete: true,
      validationError: null,
      isValid: false,
      feedbackDetail:
        'Check the 1st section under the balanced equation: make sure each volume (mL), known molarity (M), and ? mark is placed under the matching substance.',
    };
  }

  const expectedUnits = getExpectedTitrationUnits(spec);

  const step1InputsOk =
    evaluateNumericAnswer(knownM!, spec.knownM).isCorrect &&
    evaluateNumericAnswer(knownVolL!, spec.knownVolL).isCorrect;
  const step1MolesOk = evaluateNumericAnswer(
    knownMoles!,
    spec.expectedKnownMoles
  ).isCorrect;
  const step1UnitsOk =
    scaffolded ||
    (state.knownMUnit === expectedUnits.knownMUnit &&
      state.knownVolUnit === expectedUnits.knownVolUnit &&
      state.knownMolesUnit === expectedUnits.knownMolesUnit);

  if (!step1InputsOk || !step1MolesOk || !step1UnitsOk) {
    return {
      isComplete: true,
      validationError: null,
      isValid: false,
      feedbackDetail: `Check Step 1: convert ${spec.knownFormula} volume to liters (L) and multiply M × L to find mol ${spec.knownFormula}.`,
    };
  }

  const ratioKnownMatch = evaluateNumericAnswer(
    ratioKnownMoles!,
    spec.expectedKnownMoles
  ).isCorrect;
  const ratioFractionMatch = evaluateNumericAnswer(
    ratioU! / ratioK!,
    spec.unknownCoeff / spec.knownCoeff
  ).isCorrect;
  const step2MolesOk = evaluateNumericAnswer(
    unknownMoles!,
    spec.expectedUnknownMoles
  ).isCorrect;
  const step2UnitsOk =
    scaffolded ||
    (state.ratioKnownMolesUnit === expectedUnits.ratioKnownMolesUnit &&
      state.ratioTopUnit === expectedUnits.ratioTopUnit &&
      state.ratioBottomUnit === expectedUnits.ratioBottomUnit &&
      state.unknownMolesUnit === expectedUnits.unknownMolesUnit);

  if (!ratioKnownMatch || !ratioFractionMatch || !step2MolesOk || !step2UnitsOk) {
    return {
      isComplete: true,
      validationError: null,
      isValid: false,
      feedbackDetail: `Check Step 2: verify your balanced mole ratio (${spec.unknownCoeff} mol ${spec.unknownFormula} / ${spec.knownCoeff} mol ${spec.knownFormula}) and resulting mol ${spec.unknownFormula}.`,
    };
  }

  const step3MolesOk = evaluateNumericAnswer(
    calcUnknownMoles!,
    spec.expectedUnknownMoles
  ).isCorrect;
  const step3VolOk = evaluateNumericAnswer(
    unknownVolL!,
    spec.unknownVolL
  ).isCorrect;
  const step3UnitsOk =
    scaffolded ||
    (state.calcUnknownMolesUnit === expectedUnits.calcUnknownMolesUnit &&
      state.unknownVolUnit === expectedUnits.unknownVolUnit);

  if (!step3MolesOk || !step3VolOk || !step3UnitsOk) {
    return {
      isComplete: true,
      validationError: null,
      isValid: false,
      feedbackDetail: `Check Step 3: divide mol ${spec.unknownFormula} by volume in liters (L ${spec.unknownFormula}).`,
    };
  }

  return { isComplete: true, validationError: null, isValid: true };
}

export function isPpmWorkFilled(
  state: PpmWorkState,
  spec: PpmWorkSpec
): boolean {
  if (isPositiveNum(state.startValue) === null || !state.startUnit) {
    return false;
  }
  if (state.steps.length < spec.minConversionSteps) return false;
  for (const step of state.steps) {
    if (isPositiveNum(step.topValue) === null) return false;
    if (isPositiveNum(step.bottomValue) === null) return false;
    if (!step.topUnit || !step.bottomUnit) return false;
    if (step.topUnit === step.bottomUnit) return false;
  }
  return true;
}

export function evaluatePpmWork(
  state: PpmWorkState,
  spec: PpmWorkSpec,
  exactAnswer: number
): WorkEvaluationResult {
  const startNum = parseNumericInput(state.startValue);
  if (state.startValue.trim() === '' || !state.startUnit) {
    return {
      isComplete: false,
      validationError:
        'Enter your starting amount and select its unit before checking.',
      isValid: false,
    };
  }
  if (startNum === null || startNum <= 0) {
    return {
      isComplete: false,
      validationError: 'Starting amount must be a valid positive number.',
      isValid: false,
    };
  }

  const startOpt = spec.startingUnitOptions.find(
    (u) => u.id === state.startUnit
  );
  if (!startOpt) {
    return {
      isComplete: false,
      validationError: 'Select a valid unit for your starting amount.',
      isValid: false,
    };
  }

  let numeratorProduct = startNum;
  let denominatorProduct = 1;
  const netCounts: Record<string, number> = { ...startOpt.unitCounts };

  for (let i = 0; i < state.steps.length; i++) {
    const step = state.steps[i];
    const topNum = parseNumericInput(step.topValue);
    const botNum = parseNumericInput(step.bottomValue);

    if (
      step.topValue.trim() === '' ||
      step.bottomValue.trim() === '' ||
      !step.topUnit ||
      !step.bottomUnit
    ) {
      return {
        isComplete: false,
        validationError:
          'Fill in every numerator and denominator number and unit in your dimensional analysis steps.',
        isValid: false,
      };
    }

    if (topNum === null || botNum === null || topNum <= 0 || botNum <= 0) {
      return {
        isComplete: false,
        validationError: `Check Step ${i + 1}: enter valid positive numbers in both top and bottom.`,
        isValid: false,
      };
    }

    if (step.topUnit === step.bottomUnit) {
      return {
        isComplete: false,
        validationError: `Step ${i + 1} has the same unit on top and bottom. Fix the unit or reduce your step count.`,
        isValid: false,
      };
    }

    numeratorProduct *= topNum;
    denominatorProduct *= botNum;

    if (step.topUnit !== 'none') {
      netCounts[step.topUnit] = (netCounts[step.topUnit] ?? 0) + 1;
    }
    if (step.bottomUnit !== 'none') {
      netCounts[step.bottomUnit] = (netCounts[step.bottomUnit] ?? 0) - 1;
    }
  }

  if (state.steps.length < spec.minConversionSteps) {
    return {
      isComplete: false,
      validationError:
        'Show all dimensional analysis conversion steps needed after your starting amount.',
      isValid: false,
    };
  }

  const computedProduct = numeratorProduct / denominatorProduct;
  const valueMatches = evaluateNumericAnswer(computedProduct, exactAnswer).isCorrect;

  let unitsMatch = true;
  const allUnitKeys = new Set([
    ...Object.keys(netCounts),
    ...Object.keys(spec.targetUnitCounts),
  ]);
  for (const key of allUnitKeys) {
    if (key === 'none') continue;
    if ((netCounts[key] ?? 0) !== (spec.targetUnitCounts[key] ?? 0)) {
      unitsMatch = false;
      break;
    }
  }

  if (!unitsMatch) {
    const unitMap = new Map<string, UnitOption>();
    spec.unitOptions.forEach((opt) => unitMap.set(opt.id, opt));
    return {
      isComplete: true,
      validationError: null,
      isValid: false,
      feedbackDetail: `Check your units: your setup simplified to "${formatNetUnits(netCounts, unitMap)}" instead of mg ${spec.ionFormula} / L.`,
    };
  }

  if (!valueMatches) {
    return {
      isComplete: true,
      validationError: null,
      isValid: false,
      feedbackDetail:
        'Your units cancel correctly, but the values in your starting amount or conversion steps do not multiply to the correct answer.',
    };
  }

  return { isComplete: true, validationError: null, isValid: true };
}

function formatNetUnits(
  netCounts: Record<string, number>,
  unitMap: Map<string, UnitOption>
): string {
  const numParts: string[] = [];
  const denParts: string[] = [];

  for (const [unitId, count] of Object.entries(netCounts)) {
    if (unitId === 'none' || count === 0) continue;
    const label = unitMap.get(unitId)?.label ?? unitId;
    if (count > 0) {
      numParts.push(count > 1 ? `${label}^${count}` : label);
    } else {
      const abs = Math.abs(count);
      denParts.push(abs > 1 ? `${label}^${abs}` : label);
    }
  }

  if (numParts.length === 0 && denParts.length === 0) return 'unitless';
  const numStr = numParts.length > 0 ? numParts.join(' · ') : '1';
  if (denParts.length === 0) return numStr;
  return `${numStr} / ${denParts.join(' · ')}`;
}

export function isTopicWorkFilled(
  problem: ChemProblem,
  work: TopicWorkState
): boolean {
  if (work.topic === 'molarity' && problem.molaritySpec) {
    return isMolarityWorkFilled(work.data, problem.molaritySpec, problem.scaffolded);
  }
  if (work.topic === 'titration') {
    return isTitrationWorkFilled(work.data, problem.scaffolded);
  }
  if (work.topic === 'ppm' && problem.ppmSpec) {
    return isPpmWorkFilled(work.data, problem.ppmSpec);
  }
  return false;
}

export function evaluateTopicWork(
  problem: ChemProblem,
  work: TopicWorkState
): WorkEvaluationResult {
  if (work.topic === 'molarity' && problem.molaritySpec) {
    return evaluateMolarityWork(work.data, problem.molaritySpec, problem.scaffolded);
  }
  if (work.topic === 'titration' && problem.titrationSpec) {
    return evaluateTitrationWork(work.data, problem.titrationSpec, problem.scaffolded);
  }
  if (work.topic === 'ppm' && problem.ppmSpec) {
    return evaluatePpmWork(work.data, problem.ppmSpec, problem.exactAnswer);
  }
  return {
    isComplete: false,
    validationError: 'Complete your work before checking.',
    isValid: false,
  };
}

export function formatWorkSummary(
  problem: ChemProblem,
  work: TopicWorkState
): string {
  if (work.topic === 'molarity' && problem.molaritySpec) {
    const d = work.data;
    const mU = d.molesUnit || 'mol';
    const lU = d.litersUnit || 'L';
    const tU = d.calcTopUnit || 'mol';
    const bU = d.calcBottomUnit || 'L';
    if (problem.molaritySpec.kind === 'find_mass') {
      return `V = ${d.liters} ${lU} | n = ${d.moles} ${mU} | mass = ${d.calcTop} ${tU} × ${d.calcBottom} ${bU}`;
    }
    if (problem.molaritySpec.kind === 'find_volume') {
      return `n = ${d.moles} ${mU} | V = ${d.calcTop} ${tU} / ${d.calcBottom} ${bU} = ${d.liters} ${lU}`;
    }
    return `n = ${d.moles} ${mU} | V = ${d.liters} ${lU} | M = ${d.calcTop} ${tU} / ${d.calcBottom} ${bU}`;
  }

  if (work.topic === 'titration' && problem.titrationSpec) {
    const d = work.data;
    const s = problem.titrationSpec;
    const K = s.knownFormula;
    const U = s.unknownFormula;
    const setupPart = `Knowns: ${s.acidFormula} (${d.setupAcidVol} mL, ${d.setupAcidM} M) & ${s.baseFormula} (${d.setupBaseVol} mL, ${d.setupBaseM} M)`;
    return `${setupPart}  |  1) ${d.knownM} ${d.knownMUnit || 'M'} × ${d.knownVolL} ${d.knownVolUnit || 'L'} = ${d.knownMoles} ${d.knownMolesUnit || `mol ${K}`}  |  2) ${d.ratioKnownMoles} ${d.ratioKnownMolesUnit || `mol ${K}`} × (${d.ratioUnknownCoeff} ${d.ratioTopUnit || `mol ${U}`} / ${d.ratioKnownCoeff} ${d.ratioBottomUnit || `mol ${K}`}) = ${d.unknownMoles} ${d.unknownMolesUnit || `mol ${U}`}  |  3) ${d.calcUnknownMoles} ${d.calcUnknownMolesUnit || `mol ${U}`} / ${d.unknownVolL} ${d.unknownVolUnit || `L ${U}`}`;
  }

  if (work.topic === 'ppm' && problem.ppmSpec) {
    const d = work.data;
    const startOpt = problem.ppmSpec.startingUnitOptions.find(
      (u) => u.id === d.startUnit
    );
    const unitMap = new Map<string, UnitOption>();
    problem.ppmSpec.unitOptions.forEach((opt) => unitMap.set(opt.id, opt));
    const startStr = `${d.startValue.trim() || '?'} ${startOpt?.label ?? d.startUnit}`;
    const stepsStr = d.steps
      .map((s) => {
        const topLabel =
          s.topUnit === 'none' || !s.topUnit
            ? ''
            : ` ${unitMap.get(s.topUnit)?.label ?? s.topUnit}`;
        const botLabel =
          s.bottomUnit === 'none' || !s.bottomUnit
            ? ''
            : ` ${unitMap.get(s.bottomUnit)?.label ?? s.bottomUnit}`;
        return `(${s.topValue.trim() || '?'}${topLabel} / ${s.bottomValue.trim() || '?'}${botLabel})`;
      })
      .join(' × ');
    return `${startStr} × ${stepsStr}`;
  }

  return '';
}

export function computeCancelledPpmUnits(
  startUnitCounts: Record<string, number>,
  steps: ConversionStep[]
): {
  startCancelledNumerator: boolean;
  startCancelledDenominator: boolean;
  topCancelled: boolean[];
  bottomCancelled: boolean[];
} {
  const topCancelled = steps.map(() => false);
  const bottomCancelled = steps.map(() => false);
  let startCancelledNumerator = false;
  let startCancelledDenominator = false;

  const startNumTokens: string[] = [];
  const startDenTokens: string[] = [];
  for (const [unitId, count] of Object.entries(startUnitCounts)) {
    if (unitId === 'none' || count === 0) continue;
    if (count > 0) startNumTokens.push(unitId);
    else startDenTokens.push(unitId);
  }

  for (const u of startNumTokens) {
    for (let j = 0; j < steps.length; j++) {
      if (!bottomCancelled[j] && steps[j].bottomUnit === u) {
        startCancelledNumerator = true;
        bottomCancelled[j] = true;
        break;
      }
    }
  }

  for (const u of startDenTokens) {
    for (let i = 0; i < steps.length; i++) {
      if (!topCancelled[i] && steps[i].topUnit === u) {
        startCancelledDenominator = true;
        topCancelled[i] = true;
        break;
      }
    }
  }

  for (let i = 0; i < steps.length; i++) {
    if (topCancelled[i]) continue;
    const tUnit = steps[i].topUnit;
    if (!tUnit || tUnit === 'none') continue;
    for (let j = 0; j < steps.length; j++) {
      if (bottomCancelled[j]) continue;
      if (steps[j].bottomUnit === tUnit) {
        topCancelled[i] = true;
        bottomCancelled[j] = true;
        break;
      }
    }
  }

  return {
    startCancelledNumerator,
    startCancelledDenominator,
    topCancelled,
    bottomCancelled,
  };
}

export function formatWorkedMolarityValue(n: number): string {
  return formatChemNumber(n);
}
