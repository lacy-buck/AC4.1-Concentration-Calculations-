import {
  ChemProblem,
  CoreTopicId,
  DifficultyFilter,
  ProblemLevel,
  ReagentInfo,
  TopicId,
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
  HNO3: { formula: 'HNO3', name: 'nitric acid', molarMass: 63.01, category: 'acid' },
  H2SO4: { formula: 'H2SO4', name: 'sulfuric acid', molarMass: 98.08, category: 'acid' },
  H3PO4: { formula: 'H3PO4', name: 'phosphoric acid', molarMass: 98.0, category: 'acid' },
  CH3COOH: { formula: 'CH3COOH', name: 'acetic acid', molarMass: 60.05, category: 'acid' },
  NaOH: { formula: 'NaOH', name: 'sodium hydroxide', molarMass: 40.0, category: 'base' },
  KOH: { formula: 'KOH', name: 'potassium hydroxide', molarMass: 56.11, category: 'base' },
  CaOH2: { formula: 'Ca(OH)2', name: 'calcium hydroxide', molarMass: 74.09, category: 'base' },
  BaOH2: { formula: 'Ba(OH)2', name: 'barium hydroxide', molarMass: 171.34, category: 'base' },
};

interface TitrationReaction {
  acid: ReagentInfo;
  base: ReagentInfo;
  acidCoeff: number;
  baseCoeff: number;
  equation: string;
  level: ProblemLevel;
  ratioLabel: string;
}

const TITRATION_REACTIONS: TitrationReaction[] = [
  {
    acid: REAGENTS.HCl,
    base: REAGENTS.NaOH,
    acidCoeff: 1,
    baseCoeff: 1,
    equation: 'HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)',
    level: 'level1',
    ratioLabel: '1:1 Ratio',
  },
  {
    acid: REAGENTS.HNO3,
    base: REAGENTS.KOH,
    acidCoeff: 1,
    baseCoeff: 1,
    equation: 'HNO3(aq) + KOH(aq) -> KNO3(aq) + H2O(l)',
    level: 'level1',
    ratioLabel: '1:1 Ratio',
  },
  {
    acid: REAGENTS.CH3COOH,
    base: REAGENTS.NaOH,
    acidCoeff: 1,
    baseCoeff: 1,
    equation: 'CH3COOH(aq) + NaOH(aq) -> NaCH3COO(aq) + H2O(l)',
    level: 'level1',
    ratioLabel: '1:1 Ratio',
  },
  {
    acid: REAGENTS.H2SO4,
    base: REAGENTS.NaOH,
    acidCoeff: 1,
    baseCoeff: 2,
    equation: 'H2SO4(aq) + 2 NaOH(aq) -> Na2SO4(aq) + 2 H2O(l)',
    level: 'level2',
    ratioLabel: '1:2 Ratio',
  },
  {
    acid: REAGENTS.H2SO4,
    base: REAGENTS.KOH,
    acidCoeff: 1,
    baseCoeff: 2,
    equation: 'H2SO4(aq) + 2 KOH(aq) -> K2SO4(aq) + 2 H2O(l)',
    level: 'level2',
    ratioLabel: '1:2 Ratio',
  },
  {
    acid: REAGENTS.HCl,
    base: REAGENTS.CaOH2,
    acidCoeff: 2,
    baseCoeff: 1,
    equation: '2 HCl(aq) + Ca(OH)2(aq) -> CaCl2(aq) + 2 H2O(l)',
    level: 'level2',
    ratioLabel: '2:1 Ratio',
  },
  {
    acid: REAGENTS.HNO3,
    base: REAGENTS.BaOH2,
    acidCoeff: 2,
    baseCoeff: 1,
    equation: '2 HNO3(aq) + Ba(OH)2(aq) -> Ba(NO3)2(aq) + 2 H2O(l)',
    level: 'level2',
    ratioLabel: '2:1 Ratio',
  },
  {
    acid: REAGENTS.H3PO4,
    base: REAGENTS.NaOH,
    acidCoeff: 1,
    baseCoeff: 3,
    equation: 'H3PO4(aq) + 3 NaOH(aq) -> Na3PO4(aq) + 3 H2O(l)',
    level: 'level2',
    ratioLabel: '1:3 Ratio',
  },
  {
    acid: REAGENTS.H3PO4,
    base: REAGENTS.KOH,
    acidCoeff: 1,
    baseCoeff: 3,
    equation: 'H3PO4(aq) + 3 KOH(aq) -> K3PO4(aq) + 3 H2O(l)',
    level: 'level2',
    ratioLabel: '1:3 Ratio',
  },
];

interface IonSource {
  compoundName: string;
  compoundFormula: string;
  ionName: string;
  ionFormula: string;
  ionMolarMass: number;
  ionsPerFormulaUnit: number;
  dissociationEquation: string;
  level: ProblemLevel;
}

const ION_SOURCES: IonSource[] = [
  {
    compoundName: 'sodium fluoride',
    compoundFormula: 'NaF',
    ionName: 'fluoride ions',
    ionFormula: 'F^-',
    ionMolarMass: 19.0,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'NaF(aq) -> Na^+(aq) + F^-(aq)',
    level: 'level1',
  },
  {
    compoundName: 'sodium chloride',
    compoundFormula: 'NaCl',
    ionName: 'chloride ions',
    ionFormula: 'Cl^-',
    ionMolarMass: 35.45,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'NaCl(aq) -> Na^+(aq) + Cl^-(aq)',
    level: 'level1',
  },
  {
    compoundName: 'potassium nitrate',
    compoundFormula: 'KNO3',
    ionName: 'potassium ions',
    ionFormula: 'K^+',
    ionMolarMass: 39.1,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'KNO3(aq) -> K^+(aq) + NO3^-(aq)',
    level: 'level1',
  },
  {
    compoundName: 'copper(II) sulfate',
    compoundFormula: 'CuSO4',
    ionName: 'copper(II) ions',
    ionFormula: 'Cu^2+',
    ionMolarMass: 63.55,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'CuSO4(aq) -> Cu^2+(aq) + SO4^2-(aq)',
    level: 'level1',
  },
  {
    compoundName: 'calcium carbonate',
    compoundFormula: 'CaCO3',
    ionName: 'calcium ions',
    ionFormula: 'Ca^2+',
    ionMolarMass: 40.08,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'CaCO3(aq) -> Ca^2+(aq) + CO3^2-(aq)',
    level: 'level1',
  },
  {
    compoundName: 'calcium chloride',
    compoundFormula: 'CaCl2',
    ionName: 'chloride ions',
    ionFormula: 'Cl^-',
    ionMolarMass: 35.45,
    ionsPerFormulaUnit: 2,
    dissociationEquation: 'CaCl2(aq) -> Ca^2+(aq) + 2 Cl^-(aq)',
    level: 'level2',
  },
  {
    compoundName: 'sodium carbonate',
    compoundFormula: 'Na2CO3',
    ionName: 'sodium ions',
    ionFormula: 'Na^+',
    ionMolarMass: 22.99,
    ionsPerFormulaUnit: 2,
    dissociationEquation: 'Na2CO3(aq) -> 2 Na^+(aq) + CO3^2-(aq)',
    level: 'level2',
  },
  {
    compoundName: 'lead(II) nitrate',
    compoundFormula: 'Pb(NO3)2',
    ionName: 'nitrate ions',
    ionFormula: 'NO3^-',
    ionMolarMass: 62.0,
    ionsPerFormulaUnit: 2,
    dissociationEquation: 'Pb(NO3)2(aq) -> Pb^2+(aq) + 2 NO3^-(aq)',
    level: 'level2',
  },
  {
    compoundName: 'lead(II) nitrate',
    compoundFormula: 'Pb(NO3)2',
    ionName: 'lead(II) ions',
    ionFormula: 'Pb^2+',
    ionMolarMass: 207.2,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'Pb(NO3)2(aq) -> Pb^2+(aq) + 2 NO3^-(aq)',
    level: 'level2',
  },
  {
    compoundName: 'iron(III) chloride',
    compoundFormula: 'FeCl3',
    ionName: 'chloride ions',
    ionFormula: 'Cl^-',
    ionMolarMass: 35.45,
    ionsPerFormulaUnit: 3,
    dissociationEquation: 'FeCl3(aq) -> Fe^3+(aq) + 3 Cl^-(aq)',
    level: 'level2',
  },
  {
    compoundName: 'copper(II) sulfate',
    compoundFormula: 'CuSO4',
    ionName: 'sulfate ions',
    ionFormula: 'SO4^2-',
    ionMolarMass: 96.06,
    ionsPerFormulaUnit: 1,
    dissociationEquation: 'CuSO4(aq) -> Cu^2+(aq) + SO4^2-(aq)',
    level: 'level2',
  },
];

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function makeId(): string {
  return `prob_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function chooseLevel(filter: DifficultyFilter): ProblemLevel {
  if (filter === 'level1') return 'level1';
  if (filter === 'level2') return 'level2';
  return Math.random() < 0.5 ? 'level1' : 'level2';
}

function generateMolarityProblem(level: ProblemLevel): ChemProblem {
  const level1Solutes = [REAGENTS.NaCl, REAGENTS.KNO3, REAGENTS.NaOH, REAGENTS.NaF];
  const level2Solutes = [REAGENTS.CuSO4, REAGENTS.CaCl2, REAGENTS.Na2CO3, REAGENTS.C6H12O6, REAGENTS.FeCl3];

  if (level === 'level1') {
    const variant = pickRandom(['molarity_from_moles', 'molarity_from_mass', 'mass_from_molarity'] as const);
    const solute = pickRandom(level1Solutes);

    if (variant === 'molarity_from_moles') {
      const moles = pickRandom([0.15, 0.25, 0.36, 0.48, 0.6, 0.75, 0.9, 1.2]);
      const volMl = pickRandom([200, 250, 400, 500, 750, 1500]);
      const volL = volMl / 1000;
      const molarity = moles / volL;

      return {
        id: makeId(),
        topic: 'molarity',
        topicLabel: 'Molarity Calculations',
        level: 'level1',
        levelDetail: 'Level 1',
        prompt: `A student dissolves ${moles} mol of ${solute.name} (${solute.formula}) in water to make ${volMl} mL of solution. What is the molarity of the solution?`,
        givens: [
          { label: 'Moles of solute (n)', value: `${moles} mol` },
          { label: 'Solution volume (V)', value: `${volMl} mL` },
        ],
        targetLabel: 'Solution Molarity',
        targetUnit: 'M',
        exactAnswer: molarity,
        hints: [
          'Convert the solution volume from milliliters (mL) to liters (L) by dividing by 1000.',
          'Apply the molarity formula: M = moles of solute / liters of solution.',
        ],
        solutionSteps: [
          {
            title: 'Step 1: Convert volume to liters',
            expression: `V = ${volMl} mL × (1 L / 1000 mL) = ${volL} L`,
          },
          {
            title: 'Step 2: Calculate molarity (M = n / V)',
            expression: `M = ${moles} mol / ${volL} L = ${formatChemNumber(molarity)} M`,
          },
        ],
        finalFormatted: `${formatChemNumber(molarity)} M`,
        reagentsUsed: [solute],
      };
    }

    if (variant === 'molarity_from_mass') {
      const targetM = pickRandom([0.2, 0.25, 0.4, 0.5, 0.75, 0.8, 1.2]);
      const volMl = pickRandom([250, 500, 750, 1000]);
      const volL = volMl / 1000;
      const massG = Number((targetM * volL * solute.molarMass).toFixed(2));
      const exactM = massG / solute.molarMass / volL;
      const moles = massG / solute.molarMass;

      return {
        id: makeId(),
        topic: 'molarity',
        topicLabel: 'Molarity Calculations',
        level: 'level1',
        levelDetail: 'Level 1',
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
          `First convert ${massG} g of ${solute.formula} to moles by dividing by its molar mass (${solute.molarMass} g/mol).`,
          'Convert the volume from mL to L, then divide moles by liters.',
        ],
        solutionSteps: [
          {
            title: 'Step 1: Convert mass to moles',
            expression: `n = ${massG} g / ${solute.molarMass} g/mol = ${formatStepValue(moles)} mol`,
          },
          {
            title: 'Step 2: Convert volume to liters',
            expression: `V = ${volMl} mL / 1000 = ${volL} L`,
          },
          {
            title: 'Step 3: Compute molarity',
            expression: `M = ${formatStepValue(moles)} mol / ${volL} L = ${formatChemNumber(exactM)} M`,
          },
        ],
        finalFormatted: `${formatChemNumber(exactM)} M`,
        reagentsUsed: [solute],
      };
    }

    // mass_from_molarity
    const molarity = pickRandom([0.15, 0.25, 0.35, 0.5, 0.75, 1.25]);
    const volMl = pickRandom([100, 250, 400, 500, 750]);
    const volL = volMl / 1000;
    const moles = molarity * volL;
    const massG = moles * solute.molarMass;

    return {
      id: makeId(),
      topic: 'molarity',
      topicLabel: 'Molarity Calculations',
      level: 'level1',
      levelDetail: 'Level 1',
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
        'Convert the target volume from mL to L, then multiply by molarity to find moles needed.',
        `Multiply the moles of ${solute.formula} by its molar mass (${solute.molarMass} g/mol) to find grams.`,
      ],
      solutionSteps: [
        {
          title: 'Step 1: Convert volume to liters',
          expression: `V = ${volMl} mL / 1000 = ${volL} L`,
        },
        {
          title: 'Step 2: Find moles of solute (n = M × V)',
          expression: `n = ${molarity} mol/L × ${volL} L = ${formatStepValue(moles)} mol`,
        },
        {
          title: 'Step 3: Convert moles to grams',
          expression: `mass = ${formatStepValue(moles)} mol × ${solute.molarMass} g/mol = ${formatChemNumber(massG)} g`,
        },
      ],
      finalFormatted: `${formatChemNumber(massG)} g`,
      reagentsUsed: [solute],
    };
  }

  // Level 2 molarity problems (no dilution problems)
  const variant = pickRandom(['volume_from_mass', 'molarity_from_mass_l2', 'mass_from_molarity_l2'] as const);
  const solute = pickRandom(level2Solutes);

  if (variant === 'volume_from_mass') {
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
      level: 'level2',
      levelDetail: 'Level 2',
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
        `Convert ${massG} g of ${solute.formula} into moles using its molar mass.`,
        'Rearrange M = n / V to solve for volume in liters: V = n / M.',
        'Convert your answer from liters to milliliters by multiplying by 1000.',
      ],
      solutionSteps: [
        {
          title: 'Step 1: Convert mass to moles',
          expression: `n = ${massG} g / ${solute.molarMass} g/mol = ${formatStepValue(moles)} mol`,
        },
        {
          title: 'Step 2: Solve for volume in liters (V = n / M)',
          expression: `V = ${formatStepValue(moles)} mol / ${targetM} mol/L = ${formatStepValue(volL)} L`,
        },
        {
          title: 'Step 3: Convert liters to milliliters',
          expression: `V = ${formatStepValue(volL)} L × 1000 mL/L = ${formatChemNumber(exactVolMl)} mL`,
        },
      ],
      finalFormatted: `${formatChemNumber(exactVolMl)} mL`,
      reagentsUsed: [solute],
    };
  }

  if (variant === 'mass_from_molarity_l2') {
    const molarity = pickRandom([0.085, 0.14, 0.22, 0.34, 0.48]);
    const volMl = pickRandom([125, 175, 350, 450, 650]);
    const volL = volMl / 1000;
    const moles = molarity * volL;
    const massG = moles * solute.molarMass;

    return {
      id: makeId(),
      topic: 'molarity',
      topicLabel: 'Molarity Calculations',
      level: 'level2',
      levelDetail: 'Level 2',
      prompt: `How many grams of ${solute.name} (${solute.formula}, molar mass = ${solute.molarMass} g/mol) must be dissolved to prepare ${volMl} mL of a ${molarity} M solution?`,
      givens: [
        { label: 'Target molarity (M)', value: `${molarity} M` },
        { label: 'Target volume (V)', value: `${volMl} mL` },
        { label: 'Molar mass', value: `${solute.molarMass} g/mol` },
      ],
      targetLabel: `Mass of ${solute.formula}`,
      targetUnit: 'g',
      exactAnswer: massG,
      hints: [
        'Convert the solution volume from mL to L first.',
        'Multiply molarity by volume in liters to get moles, then multiply by molar mass to get grams.',
      ],
      solutionSteps: [
        {
          title: 'Step 1: Convert volume to liters',
          expression: `V = ${volMl} mL / 1000 = ${volL} L`,
        },
        {
          title: 'Step 2: Calculate moles needed (n = M × V)',
          expression: `n = ${molarity} mol/L × ${volL} L = ${formatStepValue(moles)} mol`,
        },
        {
          title: 'Step 3: Convert moles to grams',
          expression: `mass = ${formatStepValue(moles)} mol × ${solute.molarMass} g/mol = ${formatChemNumber(massG)} g`,
        },
      ],
      finalFormatted: `${formatChemNumber(massG)} g`,
      reagentsUsed: [solute],
    };
  }

  // molarity_from_mass_l2
  const targetM = pickRandom([0.085, 0.14, 0.22, 0.34, 0.48]);
  const volMl = pickRandom([125, 175, 350, 450, 650]);
  const volL = volMl / 1000;
  const massG = Number((targetM * volL * solute.molarMass).toFixed(2));
  const moles = massG / solute.molarMass;
  const exactM = moles / volL;

  return {
    id: makeId(),
    topic: 'molarity',
    topicLabel: 'Molarity Calculations',
    level: 'level2',
    levelDetail: 'Level 2',
    prompt: `Calculate the molarity of a solution prepared by dissolving ${massG} g of ${solute.name} (${solute.formula}, molar mass = ${solute.molarMass} g/mol) in water to a final volume of ${volMl} mL.`,
    givens: [
      { label: `Mass of ${solute.formula}`, value: `${massG} g` },
      { label: 'Molar mass', value: `${solute.molarMass} g/mol` },
      { label: 'Final volume', value: `${volMl} mL` },
    ],
    targetLabel: 'Solution Molarity',
    targetUnit: 'M',
    exactAnswer: exactM,
    hints: [
      `Divide the mass (${massG} g) by the molar mass of ${solute.formula} (${solute.molarMass} g/mol) to find moles.`,
      'Convert the solution volume from mL to L, then divide moles by liters.',
    ],
    solutionSteps: [
      {
        title: 'Step 1: Calculate moles of solute',
        expression: `n = ${massG} g / ${solute.molarMass} g/mol = ${formatStepValue(moles)} mol`,
      },
      {
        title: 'Step 2: Convert volume to liters',
        expression: `V = ${volMl} mL / 1000 = ${volL} L`,
      },
      {
        title: 'Step 3: Calculate molarity',
        expression: `M = ${formatStepValue(moles)} mol / ${volL} L = ${formatChemNumber(exactM)} M`,
      },
    ],
    finalFormatted: `${formatChemNumber(exactM)} M`,
    reagentsUsed: [solute],
  };
}

function generateTitrationProblem(level: ProblemLevel): ChemProblem {
  const pool = TITRATION_REACTIONS.filter((r) => r.level === level);
  const rxn = pickRandom(pool);

  const solveForAcid = Math.random() < 0.5;
  const knownM = pickRandom([0.1, 0.125, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]);
  const knownVolMl = pickRandom([14.5, 18.0, 21.4, 24.6, 28.5, 32.0, 36.4, 41.2]);
  const unknownVolMl = pickRandom([15.0, 20.0, 25.0, 30.0, 50.0]);

  const knownReagent = solveForAcid ? rxn.base : rxn.acid;
  const unknownReagent = solveForAcid ? rxn.acid : rxn.base;
  const knownCoeff = solveForAcid ? rxn.baseCoeff : rxn.acidCoeff;
  const unknownCoeff = solveForAcid ? rxn.acidCoeff : rxn.baseCoeff;

  const knownVolL = knownVolMl / 1000;
  const unknownVolL = unknownVolMl / 1000;
  const molesKnown = knownM * knownVolL;
  const molesUnknown = molesKnown * (unknownCoeff / knownCoeff);
  const unknownM = molesUnknown / unknownVolL;

  const ratioStr = `${unknownCoeff} mol ${unknownReagent.formula} / ${knownCoeff} mol ${knownReagent.formula}`;
  const levelNum = level === 'level1' ? 'Level 1' : 'Level 2';

  const prompt = solveForAcid
    ? `In a titration experiment, ${knownVolMl} mL of a ${knownM} M ${knownReagent.name} (${knownReagent.formula}) solution is required to completely neutralize ${unknownVolMl} mL of ${unknownReagent.name} (${unknownReagent.formula}) of unknown concentration. What is the molarity of the ${unknownReagent.formula} solution?`
    : `A student titrates ${unknownVolMl} mL of an unknown ${unknownReagent.name} (${unknownReagent.formula}) solution using ${knownM} M ${knownReagent.name} (${knownReagent.formula}). Reaching the equivalence point requires ${knownVolMl} mL of ${knownReagent.formula}. Calculate the molarity of the ${unknownReagent.formula} solution.`;

  const hints: string[] = [
    `First find the moles of the known titrant (${knownReagent.formula}) using n = M × V(in liters).`,
    knownCoeff === unknownCoeff
      ? `Check the balanced equation: ${knownReagent.formula} and ${unknownReagent.formula} react in a 1:1 molar ratio.`
      : `Use the stoichiometry ratio from the balanced equation: ${unknownCoeff} mol ${unknownReagent.formula} reacts with ${knownCoeff} mol ${knownReagent.formula}.`,
    `Divide the moles of ${unknownReagent.formula} by its volume in liters (${unknownVolL} L) to get its molarity.`,
  ];

  return {
    id: makeId(),
    topic: 'titration',
    topicLabel: 'Titration Stoichiometry',
    level,
    levelDetail: `${levelNum} · ${rxn.ratioLabel}`,
    prompt,
    equation: rxn.equation,
    givens: [
      { label: `Known ${knownReagent.formula} molarity`, value: `${knownM} M` },
      { label: `Known ${knownReagent.formula} volume`, value: `${knownVolMl} mL` },
      { label: `Unknown ${unknownReagent.formula} volume`, value: `${unknownVolMl} mL` },
    ],
    targetLabel: `Molarity of ${unknownReagent.formula}`,
    targetUnit: 'M',
    exactAnswer: unknownM,
    hints,
    solutionSteps: [
      {
        title: `Step 1: Find moles of ${knownReagent.formula}`,
        expression: `n(${knownReagent.formula}) = ${knownM} mol/L × (${knownVolMl} mL / 1000) = ${formatStepValue(molesKnown)} mol`,
      },
      {
        title: `Step 2: Apply mole ratio to find moles of ${unknownReagent.formula}`,
        expression: `n(${unknownReagent.formula}) = ${formatStepValue(molesKnown)} mol × (${ratioStr}) = ${formatStepValue(molesUnknown)} mol`,
      },
      {
        title: `Step 3: Divide by unknown volume in liters (${unknownVolL} L)`,
        expression: `M(${unknownReagent.formula}) = ${formatStepValue(molesUnknown)} mol / ${unknownVolL} L = ${formatChemNumber(unknownM)} M`,
      },
    ],
    finalFormatted: `${formatChemNumber(unknownM)} M`,
    reagentsUsed: [rxn.acid, rxn.base],
  };
}

function generatePpmPpbProblem(level: ProblemLevel): ChemProblem {
  const toPpb = Math.random() < 0.5;
  const pool = ION_SOURCES.filter((item) => item.level === level);
  const source = pickRandom(pool);
  const levelNum = level === 'level1' ? 'Level 1' : 'Level 2';

  let compoundMolarity: number;
  let compoundMolarityDisplay: string;

  if (!toPpb) {
    if (level === 'level1') {
      compoundMolarity = pickRandom([0.0005, 0.0012, 0.0025, 0.004, 0.0075, 0.015]);
      compoundMolarityDisplay = `${compoundMolarity} M`;
    } else {
      const mantissa = pickRandom([1.4, 2.6, 3.8, 5.2, 6.5, 8.4]);
      const exp = pickRandom([-4, -5]);
      compoundMolarity = mantissa * Math.pow(10, exp);
      compoundMolarityDisplay = `${mantissa} × 10^${exp} M`;
    }

    const ionMolarity = compoundMolarity * source.ionsPerFormulaUnit;
    const gramsPerL = ionMolarity * source.ionMolarMass;
    const ppm = gramsPerL * 1000;

    const givens = [
      { label: `Molarity of ${source.compoundFormula}`, value: compoundMolarityDisplay },
      { label: `Ion molar mass (${source.ionFormula})`, value: `${source.ionMolarMass} g/mol` },
      { label: 'Aqueous equivalence', value: '1 ppm = 1 mg/L' },
    ];

    const hints: string[] = [];
    if (source.ionsPerFormulaUnit > 1) {
      hints.push(
        `Each mole of ${source.compoundFormula} dissociates into ${source.ionsPerFormulaUnit} moles of ${source.ionFormula} ions. Multiply the compound molarity by ${source.ionsPerFormulaUnit} to get [${source.ionFormula}].`
      );
    } else {
      hints.push(
        `Each mole of ${source.compoundFormula} yields 1 mole of ${source.ionFormula} ions, so [${source.ionFormula}] equals the compound molarity.`
      );
    }
    hints.push(
      `Multiply the ion molarity (mol/L) by the molar mass of ${source.ionFormula} (${source.ionMolarMass} g/mol) to convert to g/L.`
    );
    hints.push(
      'Convert g/L to mg/L by multiplying by 1000 (1 mg/L = 1 ppm).'
    );

    const solutionSteps =
      source.ionsPerFormulaUnit > 1
        ? [
            {
              title: `Step 1: Find molarity of ${source.ionFormula} ions from dissociation`,
              expression: `[${source.ionFormula}] = ${source.ionsPerFormulaUnit} × ${compoundMolarityDisplay} = ${formatStepValue(ionMolarity)} mol/L`,
            },
            {
              title: `Step 2: Convert ion molarity (mol/L) to g/L using ${source.ionFormula} molar mass`,
              expression: `${formatStepValue(ionMolarity)} mol/L × ${source.ionMolarMass} g/mol = ${formatStepValue(gramsPerL)} g/L`,
            },
            {
              title: 'Step 3: Convert g/L to mg/L (ppm)',
              expression: `${formatStepValue(gramsPerL)} g/L × (1000 mg / 1 g) = ${formatChemNumber(ppm)} mg/L = ${formatChemNumber(ppm)} ppm`,
            },
          ]
        : [
            {
              title: `Step 1: Determine ion molarity (${source.ionFormula})`,
              expression: `1:1 dissociation → [${source.ionFormula}] = ${compoundMolarityDisplay.replace(' M', '')} mol/L`,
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
      topic: 'ppm-ppb',
      topicLabel: 'ppm & ppb Conversions',
      level,
      levelDetail: `${levelNum} · Ion M to ppm`,
      prompt: `An aqueous solution of ${source.compoundName} (${source.compoundFormula}) has a molarity of ${compoundMolarityDisplay}. Assuming complete dissociation, express the concentration of ${source.ionName} (${source.ionFormula}, molar mass = ${source.ionMolarMass} g/mol) in parts per million (ppm).`,
      equation: source.dissociationEquation,
      givens,
      targetLabel: `Concentration of ${source.ionFormula}`,
      targetUnit: 'ppm',
      exactAnswer: ppm,
      hints,
      solutionSteps,
      finalFormatted: `${formatChemNumber(ppm)} ppm`,
      reagentsUsed: [],
    };
  }

  // Ion Molarity -> ppb
  if (level === 'level1') {
    const mantissa = pickRandom([1.5, 2.0, 3.5, 4.0, 5.0, 7.5]);
    const exp = -6;
    compoundMolarity = mantissa * Math.pow(10, exp);
    compoundMolarityDisplay = `${mantissa} × 10^${exp} M`;
  } else {
    const mantissa = pickRandom([1.2, 2.4, 3.6, 4.8, 6.2, 8.5]);
    const exp = pickRandom([-7, -8]);
    compoundMolarity = mantissa * Math.pow(10, exp);
    compoundMolarityDisplay = `${mantissa} × 10^${exp} M`;
  }

  const ionMolarity = compoundMolarity * source.ionsPerFormulaUnit;
  const gramsPerL = ionMolarity * source.ionMolarMass;
  const mgPerL = gramsPerL * 1000;
  const ppb = gramsPerL * 1_000_000;

  const hints: string[] = [];
  if (source.ionsPerFormulaUnit > 1) {
    hints.push(
      `Use the dissociation equation: 1 mol ${source.compoundFormula} produces ${source.ionsPerFormulaUnit} mol ${source.ionFormula}, so multiply the compound molarity by ${source.ionsPerFormulaUnit}.`
    );
  } else {
    hints.push(
      `Each mole of ${source.compoundFormula} yields 1 mole of ${source.ionFormula} ions, so [${source.ionFormula}] = ${compoundMolarityDisplay}.`
    );
  }
  hints.push(
    `Multiply [${source.ionFormula}] (mol/L) by the molar mass of ${source.ionFormula} (${source.ionMolarMass} g/mol) to get g/L.`
  );
  hints.push(
    'Convert g/L to µg/L by multiplying by 10^6, or multiply by 1000 to get mg/L and then 1000 again to get µg/L (1 µg/L = 1 ppb).'
  );

  const solutionSteps =
    source.ionsPerFormulaUnit > 1
      ? [
          {
            title: `Step 1: Find molarity of ${source.ionFormula} ions from dissociation`,
            expression: `[${source.ionFormula}] = ${source.ionsPerFormulaUnit} × ${compoundMolarityDisplay} = ${formatStepValue(ionMolarity)} mol/L`,
          },
          {
            title: `Step 2: Convert ion molarity (mol/L) to g/L using ${source.ionFormula} molar mass`,
            expression: `${formatStepValue(ionMolarity)} mol/L × ${source.ionMolarMass} g/mol = ${formatStepValue(gramsPerL)} g/L`,
          },
          {
            title: 'Step 3: Convert g/L to µg/L (ppb)',
            expression: `${formatStepValue(gramsPerL)} g/L × 10^6 µg/g = ${formatChemNumber(ppb)} µg/L = ${formatChemNumber(ppb)} ppb`,
          },
        ]
      : [
          {
            title: `Step 1: Determine ion molarity (${source.ionFormula})`,
            expression: `1:1 dissociation → [${source.ionFormula}] = ${compoundMolarityDisplay.replace(' M', '')} mol/L`,
          },
          {
            title: `Step 2: Convert ion molarity to g/L using ${source.ionFormula} molar mass`,
            expression: `${formatStepValue(ionMolarity)} mol/L × ${source.ionMolarMass} g/mol = ${formatStepValue(gramsPerL)} g/L`,
          },
          {
            title: 'Step 3: Convert g/L to mg/L, then µg/L (ppb)',
            expression: `${formatStepValue(gramsPerL)} g/L × 1000 = ${formatStepValue(mgPerL)} mg/L; × 1000 = ${formatChemNumber(ppb)} µg/L = ${formatChemNumber(ppb)} ppb`,
          },
        ];

  return {
    id: makeId(),
    topic: 'ppm-ppb',
    topicLabel: 'ppm & ppb Conversions',
    level,
    levelDetail: `${levelNum} · Ion M to ppb`,
    prompt: `A water sample contains ${source.compoundName} (${source.compoundFormula}) at a trace molarity of ${compoundMolarityDisplay}. Assuming complete dissociation, what is the concentration of ${source.ionName} (${source.ionFormula}, molar mass = ${source.ionMolarMass} g/mol) in parts per billion (ppb)?`,
    equation: source.dissociationEquation,
    givens: [
      { label: `Molarity of ${source.compoundFormula}`, value: compoundMolarityDisplay },
      { label: `Ion molar mass (${source.ionFormula})`, value: `${source.ionMolarMass} g/mol` },
      { label: 'Aqueous equivalence', value: '1 ppb = 1 µg/L' },
    ],
    targetLabel: `Concentration of ${source.ionFormula}`,
    targetUnit: 'ppb',
    exactAnswer: ppb,
    hints,
    solutionSteps,
    finalFormatted: `${formatChemNumber(ppb)} ppb`,
    reagentsUsed: [],
  };
}

export function generateProblem(
  topicFilter: TopicId,
  difficultyFilter: DifficultyFilter
): ChemProblem {
  const coreTopics: CoreTopicId[] = ['molarity', 'titration', 'ppm-ppb'];
  const chosenTopic: CoreTopicId =
    topicFilter === 'all' ? pickRandom(coreTopics) : topicFilter;
  const level = chooseLevel(difficultyFilter);

  if (chosenTopic === 'molarity') return generateMolarityProblem(level);
  if (chosenTopic === 'titration') return generateTitrationProblem(level);
  return generatePpmPpbProblem(level);
}

export function generateQuizSet(
  count: number,
  topicFilter: TopicId,
  difficultyFilter: DifficultyFilter
): ChemProblem[] {
  const problems: ChemProblem[] = [];
  const coreTopics: CoreTopicId[] = ['molarity', 'titration', 'ppm-ppb'];

  for (let i = 0; i < count; i++) {
    const topic: TopicId =
      topicFilter === 'all' ? coreTopics[i % coreTopics.length] : topicFilter;
    problems.push(generateProblem(topic, difficultyFilter));
  }

  if (topicFilter === 'all') {
    for (let i = problems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [problems[i], problems[j]] = [problems[j], problems[i]];
    }
  }

  return problems;
}
