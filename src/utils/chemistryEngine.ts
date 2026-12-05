import {
  ChemProblem,
  CoreTopicId,
  PracticeTier,
  ReagentInfo,
  StartingUnitOption,
  TopicId,
  UnitOption,
} from '../types/chemistry';
import { formatChemNumber, formatStepValue } from './numberParser';

export const REAGENTS: Record<string, ReagentInfo> = {
  NaCl: { formula: 'NaCl', name: 'sodium chloride', molarMass: 58.44, category: 'salt' },
  KNO3: { formula: 'KNO3', name: 'potassium nitrate', molarMass: 101.1, category: 'salt' },
  CuSO4: { formula: 'CuSO4', name: 'copper(II) sulfate', molarMass: 159.61, category: 'salt' },
  CaCO3: { formula: 'CaCO3', name: 'calcium carbonate', molarMass: 100.09, category: 'salt' },
  NaF: { formula: 'NaF', name: 'sodium fluoride', molarMass: 41.99, category: 'salt' },
  Na2CO3: { formula: 'Na2CO3', name: 'sodium carbonate', molarMass: 105.99, category: 'salt' },
  CaCl2: { formula: 'CaCl2', name: 'calcium chloride', molarMass: 110.98, category: 'salt' },
  PbNO3_2: { formula: 'Pb(NO3)2', name: 'lead(II) nitrate', molarMass: 331.2, category: 'salt' },
  FeCl3: { formula: 'FeCl3', name: 'iron(III) chloride', molarMass: 162.2, category: 'salt' },
  C6H12O6: { formula: 'C6H12O6', name: 'glucose', molarMass: 180.16, category: 'molecular' },
  HCl: { formula: 'HCl', name: 'hydrochloric acid', molarMass: 36.46, category: 'acid' },
  HBr: { formula: 'HBr', name: 'hydrobromic acid', molarMass: 80.91, category: 'acid' },
  HNO3: { formula: 'HNO3', name: 'nitric acid', molarMass: 63.01, category: 'acid' },
  H2SO4: { formula: 'H2SO4', name: 'sulfuric acid', molarMass: 98.08, category: 'acid' },
  H3PO4: { formula: 'H3PO4', name: 'phosphoric acid', molarMass: 98.0, category: 'acid' },
  CH3COOH: { formula: 'CH3COOH', name: 'acetic acid', molarMass: 60.05, category: 'acid' },
  NaOH: { formula: 'NaOH', name: 'sodium hydroxide', molarMass: 40.0, category: 'base' },
  KOH: { formula: 'KOH', name: 'potassium hydroxide', molarMass: 56.11, category: 'base' },
  LiOH: { formula: 'LiOH', name: 'lithium hydroxide', molarMass: 23.95, category: 'base' },
  CaOH2: { formula: 'Ca(OH)2', name: 'calcium hydroxide', molarMass: 74.09, category: 'base' },
  BaOH2: { formula: 'Ba(OH)2', name: 'barium hydroxide', molarMass: 171.34, category: 'base' },
  SrOH2: { formula: 'Sr(OH)2', name: 'strontium hydroxide', molarMass: 121.63, category: 'base' },
};

interface TitrationReaction {
  acid: ReagentInfo;
  base: ReagentInfo;
  acidCoeff: number;
  baseCoeff: number;
  equation: string;
  tier: 'simple' | 'multi';
  ratioLabel: string;
}

const TITRATION_REACTIONS: TitrationReaction[] = [
  // Only 3 1:1 equations
  {
    acid: REAGENTS.HCl,
    base: REAGENTS.NaOH,
    acidCoeff: 1,
    baseCoeff: 1,
    equation: 'HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)',
    tier: 'simple',
    ratioLabel: '1:1 Ratio',
  },
  {
    acid: REAGENTS.HNO3,
    base: REAGENTS.KOH,
    acidCoeff: 1,
    baseCoeff: 1,
    equation: 'HNO3(aq) + KOH(aq) -> KNO3(aq) + H2O(l)',
    tier: 'simple',
    ratioLabel: '1:1 Ratio',
  },
  {
    acid: REAGENTS.CH3COOH,
    base: REAGENTS.NaOH,
    acidCoeff: 1,
    baseCoeff: 1,
    equation: 'CH3COOH(aq) + NaOH(aq) -> NaCH3COO(aq) + H2O(l)',
    tier: 'simple',
    ratioLabel: '1:1 Ratio',
  },
  // 12 varied non-1:1 equations
  {
    acid: REAGENTS.H2SO4,
    base: REAGENTS.NaOH,
    acidCoeff: 1,
    baseCoeff: 2,
    equation: 'H2SO4(aq) + 2 NaOH(aq) -> Na2SO4(aq) + 2 H2O(l)',
    tier: 'multi',
    ratioLabel: '1:2 Ratio',
  },
  {
    acid: REAGENTS.H2SO4,
    base: REAGENTS.KOH,
    acidCoeff: 1,
    baseCoeff: 2,
    equation: 'H2SO4(aq) + 2 KOH(aq) -> K2SO4(aq) + 2 H2O(l)',
    tier: 'multi',
    ratioLabel: '1:2 Ratio',
  },
  {
    acid: REAGENTS.H2SO4,
    base: REAGENTS.LiOH,
    acidCoeff: 1,
    baseCoeff: 2,
    equation: 'H2SO4(aq) + 2 LiOH(aq) -> Li2SO4(aq) + 2 H2O(l)',
    tier: 'multi',
    ratioLabel: '1:2 Ratio',
  },
  {
    acid: REAGENTS.HCl,
    base: REAGENTS.CaOH2,
    acidCoeff: 2,
    baseCoeff: 1,
    equation: '2 HCl(aq) + Ca(OH)2(aq) -> CaCl2(aq) + 2 H2O(l)',
    tier: 'multi',
    ratioLabel: '2:1 Ratio',
  },
  {
    acid: REAGENTS.HCl,
    base: REAGENTS.BaOH2,
    acidCoeff: 2,
    baseCoeff: 1,
    equation: '2 HCl(aq) + Ba(OH)2(aq) -> BaCl2(aq) + 2 H2O(l)',
    tier: 'multi',
    ratioLabel: '2:1 Ratio',
  },
  {
    acid: REAGENTS.HBr,
    base: REAGENTS.SrOH2,
    acidCoeff: 2,
    baseCoeff: 1,
    equation: '2 HBr(aq) + Sr(OH)2(aq) -> SrBr2(aq) + 2 H2O(l)',
    tier: 'multi',
    ratioLabel: '2:1 Ratio',
  },
  {
    acid: REAGENTS.HNO3,
    base: REAGENTS.BaOH2,
    acidCoeff: 2,
    baseCoeff: 1,
    equation: '2 HNO3(aq) + Ba(OH)2(aq) -> Ba(NO3)2(aq) + 2 H2O(l)',
    tier: 'multi',
    ratioLabel: '2:1 Ratio',
  },
  {
    acid: REAGENTS.HNO3,
    base: REAGENTS.CaOH2,
    acidCoeff: 2,
    baseCoeff: 1,
    equation: '2 HNO3(aq) + Ca(OH)2(aq) -> Ca(NO3)2(aq) + 2 H2O(l)',
    tier: 'multi',
    ratioLabel: '2:1 Ratio',
  },
  {
    acid: REAGENTS.CH3COOH,
    base: REAGENTS.CaOH2,
    acidCoeff: 2,
    baseCoeff: 1,
    equation: '2 CH3COOH(aq) + Ca(OH)2(aq) -> Ca(CH3COO)2(aq) + 2 H2O(l)',
    tier: 'multi',
    ratioLabel: '2:1 Ratio',
  },
  {
    acid: REAGENTS.H3PO4,
    base: REAGENTS.NaOH,
    acidCoeff: 1,
    baseCoeff: 3,
    equation: 'H3PO4(aq) + 3 NaOH(aq) -> Na3PO4(aq) + 3 H2O(l)',
    tier: 'multi',
    ratioLabel: '1:3 Ratio',
  },
  {
    acid: REAGENTS.H3PO4,
    base: REAGENTS.KOH,
    acidCoeff: 1,
    baseCoeff: 3,
    equation: 'H3PO4(aq) + 3 KOH(aq) -> K3PO4(aq) + 3 H2O(l)',
    tier: 'multi',
    ratioLabel: '1:3 Ratio',
  },
  {
    acid: REAGENTS.H3PO4,
    base: REAGENTS.LiOH,
    acidCoeff: 1,
    baseCoeff: 3,
    equation: 'H3PO4(aq) + 3 LiOH(aq) -> Li3PO4(aq) + 3 H2O(l)',
    tier: 'multi',
    ratioLabel: '1:3 Ratio',
  },
  {
    acid: REAGENTS.HBr,
    base: REAGENTS.CaOH2,
    acidCoeff: 2,
    baseCoeff: 1,
    equation: '2 HBr(aq) + Ca(OH)2(aq) -> CaBr2(aq) + 2 H2O(l)',
    tier: 'multi',
    ratioLabel: '2:1 Ratio',
  },
  {
    acid: REAGENTS.HBr,
    base: REAGENTS.BaOH2,
    acidCoeff: 2,
    baseCoeff: 1,
    equation: '2 HBr(aq) + Ba(OH)2(aq) -> BaBr2(aq) + 2 H2O(l)',
    tier: 'multi',
    ratioLabel: '2:1 Ratio',
  },
  {
    acid: REAGENTS.HNO3,
    base: REAGENTS.SrOH2,
    acidCoeff: 2,
    baseCoeff: 1,
    equation: '2 HNO3(aq) + Sr(OH)2(aq) -> Sr(NO3)2(aq) + 2 H2O(l)',
    tier: 'multi',
    ratioLabel: '2:1 Ratio',
  },
  {
    acid: REAGENTS.CH3COOH,
    base: REAGENTS.BaOH2,
    acidCoeff: 2,
    baseCoeff: 1,
    equation: '2 CH3COOH(aq) + Ba(OH)2(aq) -> Ba(CH3COO)2(aq) + 2 H2O(l)',
    tier: 'multi',
    ratioLabel: '2:1 Ratio',
  },
];

interface IonSource {
  compoundName: string;
  compoundFormula: string;
  ionName: string;
  ionFormula: string;
  ionDisplayLabel: string;
  counterIonFormula: string;
  counterIonLabel: string;
  ionMolarMass: number;
  ionsPerFormulaUnit: number;
  dissociationEquation: string;
  tier: 'simple' | 'multi';
}

const ION_SOURCES: IonSource[] = [
  {
    compoundName: 'sodium fluoride',
    compoundFormula: 'NaF',
    ionName: 'fluoride ions',
    ionFormula: 'F^-',
    ionDisplayLabel: 'F-',
    counterIonFormula: 'Na^+',
    counterIonLabel: 'Na+',
    ionMolarMass: 19.0,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'NaF(aq) -> Na^+(aq) + F^-(aq)',
    tier: 'simple',
  },
  {
    compoundName: 'sodium chloride',
    compoundFormula: 'NaCl',
    ionName: 'chloride ions',
    ionFormula: 'Cl^-',
    ionDisplayLabel: 'Cl-',
    counterIonFormula: 'Na^+',
    counterIonLabel: 'Na+',
    ionMolarMass: 35.45,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'NaCl(aq) -> Na^+(aq) + Cl^-(aq)',
    tier: 'simple',
  },
  {
    compoundName: 'potassium nitrate',
    compoundFormula: 'KNO3',
    ionName: 'potassium ions',
    ionFormula: 'K^+',
    ionDisplayLabel: 'K+',
    counterIonFormula: 'NO3^-',
    counterIonLabel: 'NO3-',
    ionMolarMass: 39.1,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'KNO3(aq) -> K^+(aq) + NO3^-(aq)',
    tier: 'simple',
  },
  {
    compoundName: 'copper(II) sulfate',
    compoundFormula: 'CuSO4',
    ionName: 'copper(II) ions',
    ionFormula: 'Cu^2+',
    ionDisplayLabel: 'Cu2+',
    counterIonFormula: 'SO4^2-',
    counterIonLabel: 'SO4 2-',
    ionMolarMass: 63.55,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'CuSO4(aq) -> Cu^2+(aq) + SO4^2-(aq)',
    tier: 'simple',
  },
  {
    compoundName: 'calcium carbonate',
    compoundFormula: 'CaCO3',
    ionName: 'calcium ions',
    ionFormula: 'Ca^2+',
    ionDisplayLabel: 'Ca2+',
    counterIonFormula: 'CO3^2-',
    counterIonLabel: 'CO3 2-',
    ionMolarMass: 40.08,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'CaCO3(aq) -> Ca^2+(aq) + CO3^2-(aq)',
    tier: 'simple',
  },
  {
    compoundName: 'calcium chloride',
    compoundFormula: 'CaCl2',
    ionName: 'chloride ions',
    ionFormula: 'Cl^-',
    ionDisplayLabel: 'Cl-',
    counterIonFormula: 'Ca^2+',
    counterIonLabel: 'Ca2+',
    ionMolarMass: 35.45,
    ionsPerFormulaUnit: 2,
    dissociationEquation: 'CaCl2(aq) -> Ca^2+(aq) + 2 Cl^-(aq)',
    tier: 'multi',
  },
  {
    compoundName: 'sodium carbonate',
    compoundFormula: 'Na2CO3',
    ionName: 'sodium ions',
    ionFormula: 'Na^+',
    ionDisplayLabel: 'Na+',
    counterIonFormula: 'CO3^2-',
    counterIonLabel: 'CO3 2-',
    ionMolarMass: 22.99,
    ionsPerFormulaUnit: 2,
    dissociationEquation: 'Na2CO3(aq) -> 2 Na^+(aq) + CO3^2-(aq)',
    tier: 'multi',
  },
  {
    compoundName: 'lead(II) nitrate',
    compoundFormula: 'Pb(NO3)2',
    ionName: 'nitrate ions',
    ionFormula: 'NO3^-',
    ionDisplayLabel: 'NO3-',
    counterIonFormula: 'Pb^2+',
    counterIonLabel: 'Pb2+',
    ionMolarMass: 62.0,
    ionsPerFormulaUnit: 2,
    dissociationEquation: 'Pb(NO3)2(aq) -> Pb^2+(aq) + 2 NO3^-(aq)',
    tier: 'multi',
  },
  {
    compoundName: 'lead(II) nitrate',
    compoundFormula: 'Pb(NO3)2',
    ionName: 'lead(II) ions',
    ionFormula: 'Pb^2+',
    ionDisplayLabel: 'Pb2+',
    counterIonFormula: 'NO3^-',
    counterIonLabel: 'NO3-',
    ionMolarMass: 207.2,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'Pb(NO3)2(aq) -> Pb^2+(aq) + 2 NO3^-(aq)',
    tier: 'multi',
  },
  {
    compoundName: 'iron(III) chloride',
    compoundFormula: 'FeCl3',
    ionName: 'chloride ions',
    ionFormula: 'Cl^-',
    ionDisplayLabel: 'Cl-',
    counterIonFormula: 'Fe^3+',
    counterIonLabel: 'Fe3+',
    ionMolarMass: 35.45,
    ionsPerFormulaUnit: 3,
    dissociationEquation: 'FeCl3(aq) -> Fe^3+(aq) + 3 Cl^-(aq)',
    tier: 'multi',
  },
  {
    compoundName: 'copper(II) sulfate',
    compoundFormula: 'CuSO4',
    ionName: 'sulfate ions',
    ionFormula: 'SO4^2-',
    ionDisplayLabel: 'SO4 2-',
    counterIonFormula: 'Cu^2+',
    counterIonLabel: 'Cu2+',
    ionMolarMass: 96.06,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'CuSO4(aq) -> Cu^2+(aq) + SO4^2-(aq)',
    tier: 'multi',
  },
];

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function pickDistinct<T>(
  items: T[],
  getKey: (item: T) => string,
  excludeKeys?: Set<string>
): T {
  if (!excludeKeys || excludeKeys.size === 0) return pickRandom(items);
  const filtered = items.filter((item) => !excludeKeys.has(getKey(item)));
  return filtered.length > 0 ? pickRandom(filtered) : pickRandom(items);
}

function makeId(): string {
  return `prob_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function generateMolarityProblem(
  tier: PracticeTier,
  indexInTier: number,
  excludeSolutes?: Set<string>
): ChemProblem {
  const scaffolded = tier === 'foundational';
  const simpleSolutes = [REAGENTS.NaCl, REAGENTS.KNO3, REAGENTS.NaOH, REAGENTS.NaF];
  const complexSolutes = [REAGENTS.CuSO4, REAGENTS.CaCl2, REAGENTS.Na2CO3, REAGENTS.C6H12O6, REAGENTS.FeCl3];

  let variant: 'molarity_from_moles' | 'molarity_from_mass' | 'mass_from_molarity' | 'volume_from_mass';
  if (tier === 'foundational') {
    variant = indexInTier < 2 ? 'molarity_from_moles' : 'molarity_from_mass';
  } else if (tier === 'regular') {
    variant = indexInTier === 0 ? 'molarity_from_mass' : 'mass_from_molarity';
  } else {
    variant = indexInTier === 0 ? 'mass_from_molarity' : 'volume_from_mass';
  }

  const solutePool = tier === 'foundational' ? simpleSolutes : complexSolutes;
  const solute = pickDistinct(solutePool, (s) => s.formula, excludeSolutes);
  excludeSolutes?.add(solute.formula);

  if (variant === 'molarity_from_moles') {
    const moles = pickRandom([0.15, 0.25, 0.36, 0.48, 0.6, 0.75, 0.9, 1.2]);
    const volMl = pickRandom([200, 250, 400, 500, 750, 1500]);
    const volL = volMl / 1000;
    const molarity = moles / volL;

    return {
      id: makeId(),
      topic: 'molarity',
      topicLabel: 'Molarity Calculations',
      focusLabel: 'Molarity from moles',
      tier,
      scaffolded,
      prompt: `A student dissolves ${moles} mol of ${solute.name} (${solute.formula}) in water to make ${volMl} mL of solution. What is the molarity of the solution?`,
      givens: [
        { label: 'Moles of solute (n)', value: `${moles} mol` },
        { label: 'Solution volume (V)', value: `${volMl} mL` },
      ],
      targetLabel: 'Solution Molarity',
      targetUnit: 'M',
      exactAnswer: molarity,
      hints: [
        `Step 1: Identify moles of solute (${moles} mol ${solute.formula}).`,
        `Step 2: Convert ${volMl} mL to liters by dividing by 1000 (${volL} L).`,
        'Step 3: Substitute moles and liters into M = n / V.',
      ],
      solutionSteps: [
        {
          title: 'Step 1: Identify moles of solute',
          expression: `n = ${moles} mol ${solute.formula}`,
        },
        {
          title: 'Step 2: Convert solution volume to liters',
          expression: `V = ${volMl} mL / 1000 = ${volL} L`,
        },
        {
          title: 'Step 3: Calculate molarity (M = n / V)',
          expression: `M = ${moles} mol / ${volL} L = ${formatChemNumber(molarity)} M`,
        },
      ],
      molaritySpec: {
        kind: 'find_molarity_from_moles',
        soluteFormula: solute.formula,
        soluteName: solute.name,
        expectedMoles: moles,
        expectedLiters: volL,
        givenMoles: moles,
        givenVolMl: volMl,
        molarMass: solute.molarMass,
      },
      finalFormatted: `${formatChemNumber(molarity)} M`,
      reagentsUsed: [solute],
    };
  }

  if (variant === 'molarity_from_mass') {
    const targetM =
      tier === 'foundational'
        ? pickRandom([0.2, 0.25, 0.4, 0.5, 0.75, 0.8])
        : pickRandom([0.085, 0.14, 0.22, 0.34, 0.48]);
    const volMl =
      tier === 'foundational'
        ? pickRandom([250, 500, 750, 1000])
        : pickRandom([125, 175, 350, 450, 650]);
    const volL = volMl / 1000;
    const massG = Number((targetM * volL * solute.molarMass).toFixed(2));
    const moles = massG / solute.molarMass;
    const exactM = moles / volL;

    return {
      id: makeId(),
      topic: 'molarity',
      topicLabel: 'Molarity Calculations',
      focusLabel: 'Molarity from mass',
      tier,
      scaffolded,
      prompt: `You dissolve ${massG} g of ${solute.name} (${solute.formula}, molar mass = ${solute.molarMass} g/mol) in enough water to produce ${volMl} mL of solution. Calculate the molarity.`,
      givens: [
        { label: `Mass of ${solute.formula}`, value: `${massG} g` },
        { label: 'Molar mass', value: `${solute.molarMass} g/mol` },
        { label: 'Solution volume', value: `${volMl} mL` },
      ],
      targetLabel: 'Solution Molarity',
      targetUnit: 'M',
      exactAnswer: exactM,
      hints: [
        `Step 1: Find moles by dividing mass by molar mass (${massG} g / ${solute.molarMass} g/mol).`,
        `Step 2: Convert ${volMl} mL to liters (${volL} L).`,
        'Step 3: Put your moles and liters into M = n / V.',
      ],
      solutionSteps: [
        {
          title: 'Step 1: Find moles of solute (n = mass / molar mass)',
          expression: `n = ${massG} g / ${solute.molarMass} g/mol = ${formatStepValue(moles)} mol`,
        },
        {
          title: 'Step 2: Convert volume to liters',
          expression: `V = ${volMl} mL / 1000 = ${volL} L`,
        },
        {
          title: 'Step 3: Calculate molarity (M = n / V)',
          expression: `M = ${formatStepValue(moles)} mol / ${volL} L = ${formatChemNumber(exactM)} M`,
        },
      ],
      molaritySpec: {
        kind: 'find_molarity_from_mass',
        soluteFormula: solute.formula,
        soluteName: solute.name,
        expectedMoles: moles,
        expectedLiters: volL,
        givenMassG: massG,
        givenVolMl: volMl,
        molarMass: solute.molarMass,
      },
      finalFormatted: `${formatChemNumber(exactM)} M`,
      reagentsUsed: [solute],
    };
  }

  if (variant === 'mass_from_molarity') {
    const molarity =
      tier === 'challenging'
        ? pickRandom([0.085, 0.135, 0.245, 0.375])
        : pickRandom([0.14, 0.22, 0.34, 0.48, 0.65]);
    const volMl = pickRandom([125, 175, 250, 350, 450, 650]);
    const volL = volMl / 1000;
    const moles = molarity * volL;
    const massG = moles * solute.molarMass;

    return {
      id: makeId(),
      topic: 'molarity',
      topicLabel: 'Molarity Calculations',
      focusLabel: 'Mass from molarity',
      tier,
      scaffolded,
      prompt: `How many grams of ${solute.name} (${solute.formula}, molar mass = ${solute.molarMass} g/mol) are required to prepare ${volMl} mL of a ${molarity} M solution?`,
      givens: [
        { label: 'Target molarity (M)', value: `${molarity} M` },
        { label: 'Target volume (V)', value: `${volMl} mL` },
        { label: 'Molar mass', value: `${solute.molarMass} g/mol` },
      ],
      targetLabel: `Mass of ${solute.formula}`,
      targetUnit: 'g',
      exactAnswer: massG,
      hints: [
        `Step 1: Convert ${volMl} mL to liters (${volL} L).`,
        `Step 2: Rearrange M = n / V to find moles (n = M × V = ${molarity} M × ${volL} L).`,
        `Step 3: Multiply moles by molar mass (${solute.molarMass} g/mol) to find grams.`,
      ],
      solutionSteps: [
        {
          title: 'Step 1: Convert volume to liters',
          expression: `V = ${volMl} mL / 1000 = ${volL} L`,
        },
        {
          title: 'Step 2: Find moles needed (n = M × V)',
          expression: `n = ${molarity} mol/L × ${volL} L = ${formatStepValue(moles)} mol`,
        },
        {
          title: 'Step 3: Convert moles to grams',
          expression: `mass = ${formatStepValue(moles)} mol × ${solute.molarMass} g/mol = ${formatChemNumber(massG)} g`,
        },
      ],
      molaritySpec: {
        kind: 'find_mass',
        soluteFormula: solute.formula,
        soluteName: solute.name,
        expectedMoles: moles,
        expectedLiters: volL,
        givenMolarity: molarity,
        givenVolMl: volMl,
        molarMass: solute.molarMass,
      },
      finalFormatted: `${formatChemNumber(massG)} g`,
      reagentsUsed: [solute],
    };
  }

  // volume_from_mass
  const targetM = pickRandom([0.12, 0.18, 0.25, 0.35, 0.45, 0.6]);
  const targetVolMl = pickRandom([150, 200, 300, 450, 600, 750]);
  const massG = Number((targetM * (targetVolMl / 1000) * solute.molarMass).toFixed(2));
  const moles = massG / solute.molarMass;
  const volL = moles / targetM;
  const exactVolMl = volL * 1000;

  return {
    id: makeId(),
    topic: 'molarity',
    topicLabel: 'Molarity Calculations',
    focusLabel: 'Volume from mass',
    tier,
    scaffolded,
    prompt: `A chemist weighs out ${massG} g of ${solute.name} (${solute.formula}, molar mass = ${solute.molarMass} g/mol). What total volume of solution (in mL) must be prepared to achieve a concentration of ${targetM} M?`,
    givens: [
      { label: `Mass of ${solute.formula}`, value: `${massG} g` },
      { label: 'Molar mass', value: `${solute.molarMass} g/mol` },
      { label: 'Target molarity', value: `${targetM} M` },
    ],
    targetLabel: 'Solution Volume',
    targetUnit: 'mL',
    exactAnswer: exactVolMl,
    hints: [
      `Step 1: Find moles of ${solute.formula} by dividing ${massG} g by ${solute.molarMass} g/mol.`,
      'Step 2: Solve for liters using V = n / M.',
      'Step 3: Convert liters to milliliters by multiplying by 1000 mL/L.',
    ],
    solutionSteps: [
      {
        title: 'Step 1: Find moles of solute',
        expression: `n = ${massG} g / ${solute.molarMass} g/mol = ${formatStepValue(moles)} mol`,
      },
      {
        title: 'Step 2: Solve for volume in liters (V = n / M)',
        expression: `V = ${formatStepValue(moles)} mol / ${targetM} mol/L = ${formatStepValue(volL)} L`,
      },
      {
        title: 'Step 3: Convert liters to milliliters',
        expression: `V(mL) = ${formatStepValue(volL)} L × 1000 mL/L = ${formatChemNumber(exactVolMl)} mL`,
      },
    ],
    molaritySpec: {
      kind: 'find_volume',
      soluteFormula: solute.formula,
      soluteName: solute.name,
      expectedMoles: moles,
      expectedLiters: volL,
      givenMassG: massG,
      givenMolarity: targetM,
      molarMass: solute.molarMass,
    },
    finalFormatted: `${formatChemNumber(exactVolMl)} mL`,
    reagentsUsed: [solute],
  };
}

function generateTitrationProblem(
  tier: PracticeTier,
  indexInTier: number,
  excludeEquations?: Set<string>
): ChemProblem {
  const scaffolded = tier === 'foundational';
  const simplePool = TITRATION_REACTIONS.filter((r) => r.tier === 'simple');
  const multiPool = TITRATION_REACTIONS.filter((r) => r.tier === 'multi');

  // Keep 1:1 ratios rare (only first foundational item uses 1:1; all others use multi-step ratios)
  const hasUnused = (items: TitrationReaction[]) =>
    items.some((r) => !excludeEquations?.has(r.equation));

  let pool: TitrationReaction[];
  if (tier === 'foundational' && indexInTier === 0 && hasUnused(simplePool)) {
    pool = simplePool;
  } else if (tier === 'challenging') {
    const triprotic = multiPool.filter((r) => r.acidCoeff + r.baseCoeff >= 4);
    pool =
      indexInTier === 2 && hasUnused(triprotic)
        ? triprotic
        : hasUnused(multiPool)
        ? multiPool
        : TITRATION_REACTIONS;
  } else {
    pool = hasUnused(multiPool) ? multiPool : TITRATION_REACTIONS;
  }

  const rxn = pickDistinct(pool, (r) => r.equation, excludeEquations);
  excludeEquations?.add(rxn.equation);

  // On more difficult problems (challenging, plus 3rd problem of regular), read volume from buret
  const readBuretVolume =
    tier === 'challenging' || (tier === 'regular' && indexInTier >= 2);

  const solveForAcid = Math.random() < 0.5;
  const knownM = pickRandom([0.1, 0.125, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]);
  const knownVolMl = readBuretVolume
    ? pickRandom([14.5, 18.0, 21.5, 24.0, 26.5, 28.5, 32.0, 35.5])
    : pickRandom([14.5, 18.0, 21.4, 24.6, 28.5, 32.0, 36.4, 41.2]);
  const unknownVolMl = pickRandom([15.0, 20.0, 25.0, 30.0, 50.0]);
  const buretInitialMl = readBuretVolume
    ? pickRandom([1.0, 2.0, 3.5, 4.0, 5.5, 6.0])
    : pickRandom([1.0, 2.0, 4.0, 5.0, 6.0]);
  const buretFinalMl = Number((buretInitialMl + knownVolMl).toFixed(1));

  const knownReagent = solveForAcid ? rxn.base : rxn.acid;
  const unknownReagent = solveForAcid ? rxn.acid : rxn.base;
  const knownCoeff = solveForAcid ? rxn.baseCoeff : rxn.acidCoeff;
  const unknownCoeff = solveForAcid ? rxn.acidCoeff : rxn.baseCoeff;

  const knownVolL = knownVolMl / 1000;
  const unknownVolL = unknownVolMl / 1000;
  const molesKnown = knownM * knownVolL;
  const molesUnknown = molesKnown * (unknownCoeff / knownCoeff);
  const unknownM = molesUnknown / unknownVolL;

  const K = knownReagent.formula;
  const U = unknownReagent.formula;
  const ratioStr = `${unknownCoeff} mol ${U} / ${knownCoeff} mol ${K}`;

  const prompt = readBuretVolume
    ? solveForAcid
      ? `In a titration experiment, a student delivers a ${knownM} M ${knownReagent.name} (${K}) solution from a buret to completely neutralize ${unknownVolMl.toFixed(1)} mL of ${unknownReagent.name} (${U}) of unknown concentration. Read the initial and final buret volumes below to determine how much ${K} was added, then calculate the molarity of ${U}.`
      : `A student titrates ${unknownVolMl.toFixed(1)} mL of an unknown ${unknownReagent.name} (${U}) solution with ${knownM} M ${knownReagent.name} (${K}) from a buret. Use the initial and final buret meniscus readings below to determine the volume of ${K} added, then calculate the molarity of ${U}.`
    : solveForAcid
    ? `In a titration experiment, ${knownVolMl} mL of a ${knownM} M ${knownReagent.name} (${K}) solution is required to completely neutralize ${unknownVolMl} mL of ${unknownReagent.name} (${U}) of unknown concentration. What is the molarity of the ${U} solution?`
    : `A student titrates ${unknownVolMl} mL of an unknown ${unknownReagent.name} (${U}) solution using ${knownM} M ${knownReagent.name} (${K}). Reaching the equivalence point requires ${knownVolMl} mL of ${K}. Calculate the molarity of the ${U} solution.`;

  const hints: string[] = readBuretVolume
    ? [
        `Step 1: Subtract Initial Reading (${buretInitialMl.toFixed(1)} mL) from Final Reading (${buretFinalMl.toFixed(1)} mL) to get ${knownVolMl.toFixed(1)} mL (${knownVolL} L) of ${K}, then multiply by ${knownM} M.`,
        `Step 2: Multiply moles of ${K} by the mole ratio (${ratioStr}) to find moles of ${U}.`,
        `Step 3: Divide moles of ${U} by its volume in liters (${unknownVolL} L) using M = n / V.`,
      ]
    : [
        `Step 1: Convert ${knownVolMl} mL of ${K} to liters (${knownVolL} L) and multiply by ${knownM} M to find moles of ${K}.`,
        `Step 2: Multiply moles of ${K} by the mole ratio (${ratioStr}) to find moles of ${U}.`,
        `Step 3: Divide moles of ${U} by its volume in liters (${unknownVolL} L) using M = n / V.`,
      ];

  const givens = readBuretVolume
    ? [
        { label: `Known ${K} molarity`, value: `${knownM} M` },
        { label: `Known ${K} volume`, value: 'Read from buret' },
        { label: `Unknown ${U} volume`, value: `${unknownVolMl.toFixed(1)} mL` },
      ]
    : [
        { label: `Known ${K} molarity`, value: `${knownM} M` },
        { label: `Known ${K} volume`, value: `${knownVolMl} mL` },
        { label: `Unknown ${U} volume`, value: `${unknownVolMl} mL` },
      ];

  const solutionSteps = readBuretVolume
    ? [
        {
          title: `Step 1: Read buret volume and find moles of known ${K}`,
          expression: `V(${K}) = ${buretFinalMl.toFixed(1)} mL - ${buretInitialMl.toFixed(1)} mL = ${knownVolMl.toFixed(1)} mL (${knownVolL} L);  n(${K}) = ${knownM} M × ${knownVolL} L = ${formatStepValue(molesKnown)} mol`,
        },
        {
          title: `Step 2: Apply balanced mole ratio to find moles of ${U}`,
          expression: `n(${U}) = ${formatStepValue(molesKnown)} mol ${K} × (${ratioStr}) = ${formatStepValue(molesUnknown)} mol`,
        },
        {
          title: `Step 3: Use molarity equation for ${U} (M = n / V)`,
          expression: `M(${U}) = ${formatStepValue(molesUnknown)} mol / ${unknownVolL} L = ${formatChemNumber(unknownM)} M`,
        },
      ]
    : [
        {
          title: `Step 1: Find moles of known ${K} (n = M × V)`,
          expression: `n(${K}) = ${knownM} M × ${knownVolL} L = ${formatStepValue(molesKnown)} mol`,
        },
        {
          title: `Step 2: Apply balanced mole ratio to find moles of ${U}`,
          expression: `n(${U}) = ${formatStepValue(molesKnown)} mol ${K} × (${ratioStr}) = ${formatStepValue(molesUnknown)} mol`,
        },
        {
          title: `Step 3: Use molarity equation for ${U} (M = n / V)`,
          expression: `M(${U}) = ${formatStepValue(molesUnknown)} mol / ${unknownVolL} L = ${formatChemNumber(unknownM)} M`,
        },
      ];

  return {
    id: makeId(),
    topic: 'titration',
    topicLabel: 'Titration Stoichiometry',
    focusLabel: readBuretVolume ? `${rxn.ratioLabel} · Buret Reading` : rxn.ratioLabel,
    tier,
    scaffolded,
    prompt,
    equation: rxn.equation,
    givens,
    targetLabel: `Molarity of ${U}`,
    targetUnit: 'M',
    exactAnswer: unknownM,
    hints,
    solutionSteps,
    titrationSpec: {
      acidCoeff: rxn.acidCoeff,
      acidFormula: rxn.acid.formula,
      baseCoeff: rxn.baseCoeff,
      baseFormula: rxn.base.formula,
      productsText: rxn.equation.split('->')[1]?.trim() ?? '',
      solveForAcid,
      knownFormula: K,
      unknownFormula: U,
      knownM,
      knownVolMl,
      knownVolL,
      buretInitialMl,
      buretFinalMl,
      readBuretVolume,
      expectedKnownMoles: molesKnown,
      unknownCoeff,
      knownCoeff,
      expectedUnknownMoles: molesUnknown,
      unknownVolMl,
      unknownVolL,
    },
    finalFormatted: `${formatChemNumber(unknownM)} M`,
    reagentsUsed: [rxn.acid, rxn.base],
  };
}

function generatePpmProblem(
  tier: PracticeTier,
  excludeSources?: Set<string>
): ChemProblem {
  const scaffolded = tier === 'foundational';
  const simplePool = ION_SOURCES.filter((item) => item.tier === 'simple');
  const multiPool = ION_SOURCES.filter((item) => item.tier === 'multi');
  const pool =
    tier === 'foundational'
      ? simplePool
      : tier === 'regular'
      ? multiPool.filter((i) => i.ionsPerFormulaUnit >= 2)
      : multiPool;

  const source = pickDistinct(
    pool,
    (s) => `${s.compoundFormula}_${s.ionFormula}`,
    excludeSources
  );
  excludeSources?.add(`${source.compoundFormula}_${source.ionFormula}`);

  let compoundMolarity: number;
  let compoundMolarityDisplay: string;
  let compoundMolarityTrackValue: string;

  if (tier !== 'challenging') {
    compoundMolarity = pickRandom([0.0005, 0.0012, 0.0025, 0.004, 0.0075, 0.015]);
    compoundMolarityDisplay = `${compoundMolarity} M`;
    compoundMolarityTrackValue = String(compoundMolarity);
  } else {
    const mantissa = pickRandom([1.4, 2.6, 3.8, 5.2, 6.5, 8.4]);
    const exp = pickRandom([-4, -5]);
    compoundMolarity = mantissa * Math.pow(10, exp);
    compoundMolarityDisplay = `${mantissa} × 10^${exp} M`;
    compoundMolarityTrackValue = `${mantissa} × 10^${exp}`;
  }

  const ionMolarity = compoundMolarity * source.ionsPerFormulaUnit;
  const gramsPerL = ionMolarity * source.ionMolarMass;
  const ppm = gramsPerL * 1000;

  const startingUnitOptions: StartingUnitOption[] = [
    {
      id: 'mol_cmpd_per_L',
      label: `mol ${source.compoundFormula} / L`,
      chemText: `mol ${source.compoundFormula} / L`,
      unitCounts: { mol_cmpd: 1, L: -1 },
    },
    {
      id: 'mol_cmpd',
      label: `mol ${source.compoundFormula}`,
      chemText: `mol ${source.compoundFormula}`,
      unitCounts: { mol_cmpd: 1 },
    },
    {
      id: 'mol_ion_per_L',
      label: `mol ${source.ionDisplayLabel} / L`,
      chemText: `mol ${source.ionFormula} / L`,
      unitCounts: { mol_ion: 1, L: -1 },
    },
    {
      id: 'g_ion_per_L',
      label: `g ${source.ionDisplayLabel} / L`,
      chemText: `g ${source.ionFormula} / L`,
      unitCounts: { g_ion: 1, L: -1 },
    },
  ];

  if (!scaffolded) {
    startingUnitOptions.push({
      id: 'mol_counter_per_L',
      label: `mol ${source.counterIonLabel} / L`,
      chemText: `mol ${source.counterIonFormula} / L`,
      unitCounts: { mol_counter: 1, L: -1 },
    });
  }

  const unitOptions: UnitOption[] = [
    { id: 'none', label: '— (1)', chemText: '1' },
    {
      id: 'mol_cmpd',
      label: `mol ${source.compoundFormula}`,
      chemText: `mol ${source.compoundFormula}`,
    },
    {
      id: 'mol_ion',
      label: `mol ${source.ionDisplayLabel}`,
      chemText: `mol ${source.ionFormula}`,
    },
    {
      id: 'g_ion',
      label: `g ${source.ionDisplayLabel}`,
      chemText: `g ${source.ionFormula}`,
    },
    {
      id: 'mg_ion',
      label: `mg ${source.ionDisplayLabel}`,
      chemText: `mg ${source.ionFormula}`,
    },
  ];

  if (!scaffolded) {
    unitOptions.push(
      {
        id: 'mol_counter',
        label: `mol ${source.counterIonLabel}`,
        chemText: `mol ${source.counterIonFormula}`,
      },
      {
        id: 'g_counter',
        label: `g ${source.counterIonLabel}`,
        chemText: `g ${source.counterIonFormula}`,
      },
      {
        id: 'mg_counter',
        label: `mg ${source.counterIonLabel}`,
        chemText: `mg ${source.counterIonFormula}`,
      }
    );
  }

  unitOptions.push({ id: 'L', label: 'L', chemText: 'L' });

  const focusLabel =
    source.ionsPerFormulaUnit > 1
      ? `${source.ionsPerFormulaUnit}:1 Ion Dissociation`
      : '1:1 Ion Dissociation';

  const hints: string[] = [
    `Starting Amount: Enter ${compoundMolarityTrackValue} with unit mol ${source.compoundFormula} / L.`,
    source.ionsPerFormulaUnit > 1
      ? `Conversion Step 1: Multiply by the dissociation ratio (${source.ionsPerFormulaUnit} mol ${source.ionFormula} / 1 mol ${source.compoundFormula}).`
      : `Conversion Step 1: Show the 1:1 dissociation ratio (1 mol ${source.ionFormula} / 1 mol ${source.compoundFormula}).`,
    `Next Steps: Multiply by molar mass (${source.ionMolarMass} g ${source.ionFormula} / 1 mol ${source.ionFormula}) and convert g to mg (1000 mg ${source.ionFormula} / 1 g ${source.ionFormula}) to leave mg/L (ppm).`,
  ];

  const solutionSteps = [
    {
      title: `Step 1: Dissociation mole ratio (${source.ionFormula})`,
      expression: `[${source.ionFormula}] = ${source.ionsPerFormulaUnit} × ${compoundMolarityDisplay} = ${formatStepValue(ionMolarity)} mol/L`,
    },
    {
      title: `Step 2: Convert ion molarity to g/L using ${source.ionFormula} molar mass`,
      expression: `${formatStepValue(ionMolarity)} mol/L × ${source.ionMolarMass} g/mol = ${formatStepValue(gramsPerL)} g/L`,
    },
    {
      title: 'Step 3: Convert g/L to mg/L (ppm)',
      expression: `${formatStepValue(gramsPerL)} g/L × (1000 mg / 1 g) = ${formatChemNumber(ppm)} mg/L = ${formatChemNumber(ppm)} ppm`,
    },
  ];

  return {
    id: makeId(),
    topic: 'ppm',
    topicLabel: 'Ion ppm Conversions',
    focusLabel,
    tier,
    scaffolded,
    prompt: `An aqueous solution of ${source.compoundName} (${source.compoundFormula}) has a molarity of ${compoundMolarityDisplay}. Assuming complete dissociation, express the concentration of ${source.ionName} (${source.ionFormula}, molar mass = ${source.ionMolarMass} g/mol) in parts per million (ppm).`,
    equation: source.dissociationEquation,
    givens: [
      { label: `Molarity of ${source.compoundFormula}`, value: compoundMolarityDisplay },
      { label: `Ion molar mass (${source.ionFormula})`, value: `${source.ionMolarMass} g/mol` },
      { label: 'Aqueous equivalence', value: '1 ppm = 1 mg/L' },
    ],
    targetLabel: `Concentration of ${source.ionFormula}`,
    targetUnit: 'ppm',
    exactAnswer: ppm,
    hints,
    solutionSteps,
    ppmSpec: {
      compoundName: source.compoundName,
      compoundFormula: source.compoundFormula,
      compoundMolarityDisplay,
      ionName: source.ionName,
      ionFormula: source.ionFormula,
      ionMolarMass: source.ionMolarMass,
      startingUnitOptions,
      unitOptions,
      minConversionSteps: source.ionsPerFormulaUnit > 1 ? 3 : 2,
      maxConversionSteps: 5,
      targetUnitCounts: { mg_ion: 1, L: -1 },
      workedStartingAmount: {
        value: compoundMolarityTrackValue,
        unit: 'mol_cmpd_per_L',
      },
      workedSteps: [
        {
          topValue: String(source.ionsPerFormulaUnit),
          topUnit: 'mol_ion',
          bottomValue: '1',
          bottomUnit: 'mol_cmpd',
        },
        {
          topValue: String(source.ionMolarMass),
          topUnit: 'g_ion',
          bottomValue: '1',
          bottomUnit: 'mol_ion',
        },
        {
          topValue: '1000',
          topUnit: 'mg_ion',
          bottomValue: '1',
          bottomUnit: 'g_ion',
        },
      ],
    },
    finalFormatted: `${formatChemNumber(ppm)} ppm`,
    reagentsUsed: [],
  };
}

export function generatePracticeSet(
  topicFilter: TopicId,
  tier: PracticeTier,
  previousExcludeEquations?: Set<string>
): ChemProblem[] {
  const usedSolutes = new Set<string>();
  const usedEquations = new Set<string>(previousExcludeEquations ?? []);
  const usedIonSources = new Set<string>();
  const coreTopics: CoreTopicId[] = ['molarity', 'titration', 'ppm'];

  if (topicFilter === 'all') {
    const problems: ChemProblem[] = [
      generateMolarityProblem(tier, 1, usedSolutes),
      generateTitrationProblem(tier, 1, usedEquations),
      generatePpmProblem(tier, usedIonSources),
    ];
    for (let i = problems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [problems[i], problems[j]] = [problems[j], problems[i]];
    }
    return problems;
  }

  return Array.from({ length: 3 }, (_, idx) => {
    if (topicFilter === 'molarity') {
      return generateMolarityProblem(tier, idx, usedSolutes);
    }
    if (topicFilter === 'titration') {
      return generateTitrationProblem(tier, idx, usedEquations);
    }
    if (topicFilter === 'ppm') {
      return generatePpmProblem(tier, usedIonSources);
    }
    const t = coreTopics[idx % coreTopics.length];
    if (t === 'molarity') return generateMolarityProblem(tier, idx, usedSolutes);
    if (t === 'titration') return generateTitrationProblem(tier, idx, usedEquations);
    return generatePpmProblem(tier, usedIonSources);
  });
}

export function generateProblem(
  topicFilter: TopicId,
  progressIndex = 0
): ChemProblem {
  const tier: PracticeTier =
    progressIndex < 2 ? 'foundational' : progressIndex < 4 ? 'regular' : 'challenging';
  const coreTopics: CoreTopicId[] = ['molarity', 'titration', 'ppm'];
  const chosenTopic: CoreTopicId =
    topicFilter === 'all' ? pickRandom(coreTopics) : topicFilter;

  if (chosenTopic === 'molarity') return generateMolarityProblem(tier, progressIndex % 3);
  if (chosenTopic === 'titration') return generateTitrationProblem(tier, progressIndex % 3);
  return generatePpmProblem(tier);
}

export function generateQuizSet(
  count: number,
  topicFilter: TopicId
): ChemProblem[] {
  const problems: ChemProblem[] = [];
  const coreTopics: CoreTopicId[] = ['molarity', 'titration', 'ppm'];
  const usedEquations = new Set<string>();
  const usedSolutes = new Set<string>();
  const usedIonSources = new Set<string>();

  const foundationalLimit = Math.ceil(count / 3);
  const regularLimit = Math.ceil((2 * count) / 3);

  for (let i = 0; i < count; i++) {
    const topic: CoreTopicId =
      topicFilter === 'all' ? coreTopics[i % coreTopics.length] : topicFilter;
    const tier: PracticeTier =
      i < foundationalLimit
        ? 'foundational'
        : i < regularLimit
        ? 'regular'
        : 'challenging';
    const indexInTier = i < foundationalLimit ? i : i < regularLimit ? i - foundationalLimit : i - regularLimit;

    if (topic === 'molarity') {
      problems.push(generateMolarityProblem(tier, indexInTier, usedSolutes));
    } else if (topic === 'titration') {
      problems.push(generateTitrationProblem(tier, indexInTier, usedEquations));
    } else {
      problems.push(generatePpmProblem(tier, usedIonSources));
    }
  }

  if (topicFilter === 'all') {
    for (let i = problems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [problems[i], problems[j]] = [problems[j], problems[i]];
    }
  }

  return problems;
}
