export type TopicId = 'molarity' | 'titration' | 'ppm' | 'precipitation' | 'all';
export type CoreTopicId = 'molarity' | 'titration' | 'ppm' | 'precipitation';
export type PracticeTier = 'foundational' | 'regular' | 'challenging';

export interface ReagentInfo {
  formula: string;
  name: string;
  molarMass: number; // g/mol
  category: 'salt' | 'acid' | 'base' | 'molecular';
}

export interface GivenValue {
  label: string;
  value: string;
}

export interface SolutionStep {
  title: string;
  expression: string;
  note?: string;
}

export interface UnitOption {
  id: string;
  label: string;
  chemText: string;
}

export interface StartingUnitOption {
  id: string;
  label: string;
  chemText: string;
  unitCounts: Record<string, number>;
}

export interface ConversionStep {
  topValue: string;
  topUnit: string;
  bottomValue: string;
  bottomUnit: string;
}

export type MolarityProblemKind =
  | 'find_molarity_from_moles'
  | 'find_molarity_from_mass'
  | 'find_mass'
  | 'find_volume';

export interface MolarityWorkSpec {
  kind: MolarityProblemKind;
  soluteFormula: string;
  soluteName: string;
  expectedMoles: number;
  expectedLiters: number;
  givenMoles?: number;
  givenMassG?: number;
  givenVolMl?: number;
  givenMolarity?: number;
  molarMass: number;
}

export interface TitrationWorkSpec {
  acidCoeff: number;
  acidFormula: string;
  baseCoeff: number;
  baseFormula: string;
  productsText: string;
  solveForAcid: boolean;
  knownFormula: string;
  unknownFormula: string;
  knownM: number;
  knownVolMl: number;
  knownVolL: number;
  buretInitialMl: number;
  buretFinalMl: number;
  readBuretVolume: boolean;
  expectedKnownMoles: number;
  unknownCoeff: number;
  knownCoeff: number;
  expectedUnknownMoles: number;
  unknownVolMl: number;
  unknownVolL: number;
}

export interface PpmWorkSpec {
  compoundName: string;
  compoundFormula: string;
  compoundMolarityDisplay: string;
  ionName: string;
  ionFormula: string;
  ionMolarMass: number;
  startingUnitOptions: StartingUnitOption[];
  unitOptions: UnitOption[];
  minConversionSteps: number;
  maxConversionSteps: number;
  targetUnitCounts: Record<string, number>;
  workedStartingAmount: {
    value: string;
    unit: string;
  };
  workedSteps: ConversionStep[];
}

export type PrecipitationProblemKind = 'find_solid_mass' | 'find_solution_volume';

export interface PrecipitationReagentOption {
  formula: string;
  name: string;
  molarMass: number;
  molarity?: number;
  formsSolid: boolean;
}

export interface PrecipitationWorkSpec {
  kind: PrecipitationProblemKind;
  cationFormula: string;
  cationName: string;
  sourceSaltFormula: string;
  reagentFormula: string;
  reagentName: string;
  reagentMolarMass: number;
  reagentMolarity?: number;
  precipitateFormula: string;
  precipitateColor: string;
  spectatorFormula: string;
  sourceCoeff: number;
  reagentCoeff: number;
  precipCoeff: number;
  spectatorCoeff: number;
  productFormulaOptions: string[];
  availableReagents: PrecipitationReagentOption[];
  cationM: number;
  solutionVolMl: number;
  solutionVolL: number;
  expectedCationMoles: number;
  expectedReagentMoles: number;
  expectedReagentL?: number;
  expectedReagentMl?: number;
  expectedSolidMassG?: number;
}

export interface MolarityWorkState {
  moles: string;
  molesUnit: string;
  liters: string;
  litersUnit: string;
  calcTop: string;
  calcTopUnit: string;
  calcBottom: string;
  calcBottomUnit: string;
}

export interface TitrationWorkState {
  setupAcidVol: string;
  setupAcidM: string;
  setupBaseVol: string;
  setupBaseM: string;
  knownM: string;
  knownMUnit: string;
  knownVolL: string;
  knownVolUnit: string;
  knownMoles: string;
  knownMolesUnit: string;
  ratioKnownMoles: string;
  ratioKnownMolesUnit: string;
  ratioUnknownCoeff: string;
  ratioTopUnit: string;
  ratioKnownCoeff: string;
  ratioBottomUnit: string;
  unknownMoles: string;
  unknownMolesUnit: string;
  calcUnknownMoles: string;
  calcUnknownMolesUnit: string;
  unknownVolL: string;
  unknownVolUnit: string;
}

export interface PpmWorkState {
  startValue: string;
  startUnit: string;
  steps: ConversionStep[];
}

export interface PrecipitationWorkState {
  eqSourceCoeff: string;
  eqReagentCoeff: string;
  eqProd1Coeff: string;
  eqProd1Formula: string;
  eqProd1State: string;
  eqProd2Coeff: string;
  eqProd2Formula: string;
  eqProd2State: string;
  cationM: string;
  cationMUnit: string;
  solutionVolL: string;
  solutionVolUnit: string;
  cationMoles: string;
  cationMolesUnit: string;
  ratioCationMoles: string;
  ratioCationMolesUnit: string;
  ratioReagentCoeff: string;
  ratioTopUnit: string;
  ratioSourceCoeff: string;
  ratioBottomUnit: string;
  reagentMoles: string;
  reagentMolesUnit: string;
  calcTop: string;
  calcTopUnit: string;
  calcBottom: string;
  calcBottomUnit: string;
  reagentVolL: string;
  reagentVolUnit: string;
}

export type TopicWorkState =
  | { topic: 'molarity'; data: MolarityWorkState }
  | { topic: 'titration'; data: TitrationWorkState }
  | { topic: 'ppm'; data: PpmWorkState }
  | { topic: 'precipitation'; data: PrecipitationWorkState };

export interface ChemProblem {
  id: string;
  topic: CoreTopicId;
  topicLabel: string;
  focusLabel: string;
  tier: PracticeTier;
  scaffolded: boolean;
  prompt: string;
  equation?: string;
  givens: GivenValue[];
  targetLabel: string;
  targetUnit: string;
  exactAnswer: number;
  hints: string[];
  solutionSteps: SolutionStep[];
  molaritySpec?: MolarityWorkSpec;
  titrationSpec?: TitrationWorkSpec;
  ppmSpec?: PpmWorkSpec;
  precipitationSpec?: PrecipitationWorkSpec;
  finalFormatted: string;
  reagentsUsed: ReagentInfo[];
}

export interface TopicStat {
  attempted: number;
  correct: number;
}

export interface PracticeStats {
  totalAttempted: number;
  totalCorrect: number;
  currentStreak: number;
  bestStreak: number;
  byTopic: Record<CoreTopicId, TopicStat>;
}

export interface QuizConfig {
  questionCount: 5 | 10 | 15;
  topic: TopicId;
  timed: boolean;
  minutes: number;
}

export interface QuizQuestionRecord {
  problem: ChemProblem;
  userInput: string;
  parsedValue: number | null;
  isCorrect: boolean;
  workSummary?: string;
  workIsValid?: boolean;
  answerIsValid?: boolean;
}

export interface PracticeAttemptRecord extends QuizQuestionRecord {
  answeredAt: string;
}

export interface QuizAttemptSummary {
  id: string;
  completedAt: string;
  elapsedSeconds: number;
  records: QuizQuestionRecord[];
}
