import React from 'react';
import { PpmWorkSpec } from '../types/chemistry';
import { ChemText } from './ChemText';

interface PpmApparatusProps {
  equation?: string;
  spec: PpmWorkSpec;
  scaffolded: boolean;
}

function capitalize(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export const PpmApparatus: React.FC<PpmApparatusProps> = ({
  equation,
  spec,
  scaffolded,
}) => {
  const ionDots = [
    { cx: 80, cy: 108, primary: true },
    { cx: 98, cy: 102, primary: false },
    { cx: 118, cy: 112, primary: true },
    { cx: 74, cy: 126, primary: false },
    { cx: 92, cy: 124, primary: true },
    { cx: 110, cy: 132, primary: false },
    { cx: 128, cy: 124, primary: true },
    { cx: 68, cy: 146, primary: true },
    { cx: 88, cy: 142, primary: false },
    { cx: 106, cy: 152, primary: true },
    { cx: 126, cy: 146, primary: false },
    { cx: 78, cy: 164, primary: true },
    { cx: 98, cy: 168, primary: true },
    { cx: 118, cy: 164, primary: false },
    { cx: 134, cy: 160, primary: true },
  ];

  return (
    <div className="border-t border-slate-100 pt-4 space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">
          Sample Analysis Breakdown
        </h3>
        <p className="text-xs text-slate-500">
          Visualizing the aqueous salt solution, dissociation equation, and dissolved ion concentration.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Left Beaker Diagram */}
        <div className="md:col-span-5 bg-slate-50/70 border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 200 198"
            className="w-full max-w-[195px] h-auto"
            role="img"
            aria-label={`Beaker containing aqueous ${spec.compoundName} solution`}
          >
            {/* Lab surface baseline */}
            <line
              x1="20"
              y1="184"
              x2="180"
              y2="184"
              stroke="#94A3B8"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Liquid fill */}
            <path
              d="M52 72 L148 72 L148 168 C148 175 142 178 134 178 L66 178 C58 178 52 175 52 168 Z"
              fill="#E0F2FE"
              fillOpacity="0.78"
            />
            {/* Top meniscus ellipse */}
            <ellipse
              cx="100"
              cy="72"
              rx="48"
              ry="4.5"
              fill="#BAE6FD"
              fillOpacity="0.85"
            />

            {/* Dissolved ion particles */}
            {ionDots.map((dot, idx) => (
              <circle
                key={idx}
                cx={dot.cx}
                cy={dot.cy}
                r={dot.primary ? 2.7 : 2.1}
                fill={dot.primary ? '#0284C7' : '#64748B'}
                fillOpacity={dot.primary ? 0.85 : 0.45}
              />
            ))}

            {/* Beaker glass walls & flared rim */}
            <path
              d="M44 40 L52 50 L52 168 C52 175 58 178 66 178 L134 178 C142 178 148 175 148 168 L148 50 L156 40"
              fill="none"
              stroke="#334155"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Beaker graduations */}
            {[72, 100, 128, 154].map((y) => (
              <line
                key={y}
                x1="52"
                y1={y}
                x2="64"
                y2={y}
                stroke="#64748B"
                strokeWidth="1.4"
              />
            ))}
          </svg>

          <div className="mt-2 text-center space-y-0.5">
            <div className="text-xs font-medium text-slate-800">
              {capitalize(spec.compoundName)} ·{' '}
              <span className="font-mono text-slate-600">
                <ChemText text={spec.compoundFormula} />
              </span>
            </div>
            <div className="text-[11px] text-slate-500">
              {scaffolded ? (
                <>
                  Target ion:{' '}
                  <span className="font-mono font-medium text-slate-700">
                    <ChemText text={spec.ionFormula} />
                  </span>
                </>
              ) : (
                'Aqueous dissociated solution'
              )}
            </div>
          </div>
        </div>

        {/* Right Data Breakdown */}
        <div className="md:col-span-7 flex flex-col justify-center gap-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-medium text-slate-500">
                Concentration (ppm)
              </div>
              <div className="font-mono tabular-nums text-lg sm:text-xl font-bold text-sky-700 mt-1.5">
                {scaffolded ? '? ppm' : '?'}
              </div>
              <div className="font-mono text-[11px] text-slate-500 mt-1">
                1 ppm = 1 mg/L
              </div>
            </div>

            <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
              <div className="text-xs font-medium text-slate-500">
                Compound Molarity
              </div>
              <div className="font-mono tabular-nums text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
                {spec.compoundMolarityDisplay}
              </div>
              <div className="font-mono text-[11px] text-slate-500 mt-1">
                <ChemText text={spec.compoundFormula} /> (aq)
              </div>
            </div>
          </div>

          {equation && (
            <div className="bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-3">
              <div className="text-xs font-medium text-slate-500 mb-1">
                Dissociation Equation
              </div>
              <div className="font-mono text-sm font-medium text-slate-900 overflow-x-auto">
                <ChemText text={equation} />
              </div>
            </div>
          )}

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl px-4 py-3 flex items-center justify-between gap-3">
            <div className="text-xs font-medium text-slate-600">
              {scaffolded ? (
                <>
                  Ion Molar Mass (<ChemText text={spec.ionFormula} />)
                </>
              ) : (
                'Given Ion Molar Mass'
              )}
            </div>
            <div className="font-mono tabular-nums text-sm font-semibold text-slate-900">
              {spec.ionMolarMass} g/mol
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
