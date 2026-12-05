import React from 'react';
import { MolarityWorkSpec } from '../types/chemistry';
import { ChemText } from './ChemText';

interface MolarityApparatusProps {
  spec: MolarityWorkSpec;
  scaffolded: boolean;
}

function capitalize(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export const MolarityApparatus: React.FC<MolarityApparatusProps> = ({
  spec,
  scaffolded,
}) => {
  const unknownBadge =
    spec.kind === 'find_mass'
      ? scaffolded
        ? '? g'
        : '?'
      : spec.kind === 'find_volume'
      ? scaffolded
        ? '? mL'
        : '?'
      : scaffolded
      ? '? M'
      : '?';

  const volLabel =
    typeof spec.givenVolMl === 'number'
      ? `${spec.givenVolMl} mL`
      : scaffolded
      ? '? mL'
      : '?';

  const particlePositions = [
    { cx: 88, cy: 138, r: 2.3 },
    { cx: 105, cy: 130, r: 2.1 },
    { cx: 120, cy: 142, r: 2.5 },
    { cx: 74, cy: 156, r: 2.2 },
    { cx: 92, cy: 154, r: 2.0 },
    { cx: 112, cy: 158, r: 2.6 },
    { cx: 128, cy: 152, r: 2.1 },
    { cx: 65, cy: 174, r: 2.4 },
    { cx: 82, cy: 170, r: 1.9 },
    { cx: 134, cy: 172, r: 2.3 },
    { cx: 60, cy: 192, r: 2.2 },
    { cx: 76, cy: 198, r: 2.5 },
    { cx: 95, cy: 204, r: 2.0 },
    { cx: 118, cy: 202, r: 2.4 },
    { cx: 138, cy: 192, r: 2.1 },
    { cx: 145, cy: 180, r: 2.0 },
  ];

  return (
    <div className="border-t border-slate-100 pt-4 space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">
          Problem Apparatus View
        </h3>
        <p className="text-xs text-slate-500">
          Visualizing the known values and target unknown (?) in your volumetric flask.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Volumetric Flask Diagram */}
        <div className="md:col-span-5 bg-slate-50/70 border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 220 235"
            className="w-full max-w-[210px] h-auto"
            role="img"
            aria-label={`Volumetric flask containing ${spec.soluteName} solution`}
          >
            <defs>
              <clipPath id="flask-liquid-clip">
                <path d="M90 100 L118 100 L118 112 C118 122 152 145 152 178 C152 204 134 214 104 214 C74 214 56 204 56 178 C56 145 90 122 90 112 Z" />
              </clipPath>
            </defs>

            {/* Lab surface baseline */}
            <line
              x1="28"
              y1="222"
              x2="188"
              y2="222"
              stroke="#94A3B8"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Amber aqueous solution fill */}
            <g clipPath="url(#flask-liquid-clip)">
              <rect
                x="48"
                y="96"
                width="112"
                height="122"
                fill="#FDE68A"
                fillOpacity="0.6"
              />
              <rect
                x="48"
                y="96"
                width="112"
                height="7"
                fill="#F59E0B"
                fillOpacity="0.45"
              />
              {particlePositions.map((p, i) => (
                <circle
                  key={i}
                  cx={p.cx}
                  cy={p.cy}
                  r={p.r}
                  fill="#D97706"
                  fillOpacity="0.72"
                />
              ))}
            </g>

            {/* Meniscus highlight line at fill level */}
            <path
              d="M91 97 Q104 101 117 97"
              fill="none"
              stroke="#B45309"
              strokeWidth="1.5"
            />

            {/* Flask outline */}
            <path
              d="M90 48 L90 112 C90 122 56 145 56 178 C56 204 74 214 104 214 C134 214 152 204 152 178 C152 145 118 122 118 112 L118 48"
              fill="none"
              stroke="#334155"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Rim */}
            <rect
              x="86"
              y="42"
              width="36"
              height="6"
              rx="2.5"
              fill="#FFFFFF"
              stroke="#334155"
              strokeWidth="2.2"
            />

            {/* Neck calibration lines */}
            <line
              x1="92"
              y1="78"
              x2="116"
              y2="78"
              stroke="#334155"
              strokeWidth="1.3"
              strokeDasharray="3 2"
            />
            <text
              x="124"
              y="81"
              fontSize="9"
              fontFamily="IBM Plex Mono, monospace"
              fill="#64748B"
            >
              1000 mL
            </text>

            <line
              x1="95"
              y1="106"
              x2="113"
              y2="106"
              stroke="#64748B"
              strokeWidth="1.2"
            />
            <text
              x="124"
              y="109"
              fontSize="9"
              fontFamily="IBM Plex Mono, monospace"
              fill="#64748B"
            >
              500 mL
            </text>

            {/* Dashed volume callout on left */}
            <line
              x1="54"
              y1="97"
              x2="86"
              y2="97"
              stroke="#0284C7"
              strokeWidth="1.4"
              strokeDasharray="2.5 2.5"
            />
            <text
              x="50"
              y="100"
              textAnchor="end"
              fontSize="10"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
              fill="#0369A1"
            >
              {volLabel}
            </text>

            {/* Label badge inside flask */}
            <rect
              x="72"
              y="164"
              width="64"
              height="30"
              rx="5"
              fill="#FFFFFF"
              fillOpacity="0.95"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <text
              x="104"
              y="177"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
              fill="#0F172A"
            >
              {spec.soluteFormula}
            </text>
            <text
              x="104"
              y="189"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
              fill={
                typeof spec.givenMolarity === 'number' ? '#0F172A' : '#0284C7'
              }
            >
              {typeof spec.givenMolarity === 'number'
                ? `${spec.givenMolarity} M`
                : unknownBadge}
            </text>
          </svg>

          <div className="mt-2 text-xs font-medium text-slate-700 text-center">
            {capitalize(spec.soluteName)} ·{' '}
            <span className="font-mono text-slate-600">
              <ChemText text={spec.soluteFormula} />
            </span>
          </div>
        </div>

        {/* 2x2 Data Cards */}
        <div className="md:col-span-7 grid grid-cols-2 gap-3 content-center">
          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500">
              Concentration (M)
            </div>
            <div
              className={`font-mono tabular-nums text-lg sm:text-xl font-bold mt-1.5 ${
                typeof spec.givenMolarity === 'number'
                  ? 'text-slate-900'
                  : 'text-sky-700'
              }`}
            >
              {typeof spec.givenMolarity === 'number'
                ? `${spec.givenMolarity} M`
                : scaffolded
                ? '? M'
                : '?'}
            </div>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500">
              Solution Volume (V)
            </div>
            <div
              className={`font-mono tabular-nums text-lg sm:text-xl font-bold mt-1.5 ${
                typeof spec.givenVolMl === 'number'
                  ? 'text-slate-900'
                  : 'text-sky-700'
              }`}
            >
              {typeof spec.givenVolMl === 'number'
                ? `${spec.givenVolMl} mL`
                : scaffolded
                ? '? mL'
                : '?'}
            </div>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500">
              Moles of Solute (n)
            </div>
            <div className="font-mono tabular-nums text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
              {typeof spec.givenMoles === 'number'
                ? `${spec.givenMoles} mol`
                : '—'}
            </div>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500">
              Solute Mass (m)
            </div>
            <div
              className={`font-mono tabular-nums text-lg sm:text-xl font-bold mt-1.5 ${
                spec.kind === 'find_mass' ? 'text-sky-700' : 'text-slate-900'
              }`}
            >
              {typeof spec.givenMassG === 'number'
                ? `${spec.givenMassG} g`
                : spec.kind === 'find_mass'
                ? scaffolded
                  ? '? g'
                  : '?'
                : '—'}
            </div>
            {spec.kind !== 'find_molarity_from_moles' && (
              <div className="font-mono tabular-nums text-[11px] text-slate-500 mt-0.5">
                MM: {spec.molarMass} g/mol
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
