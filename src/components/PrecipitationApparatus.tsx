import React from 'react';
import { PrecipitationWorkSpec } from '../types/chemistry';
import { ChemText } from './ChemText';

interface PrecipitationApparatusProps {
  spec: PrecipitationWorkSpec;
  scaffolded: boolean;
  isChallenging?: boolean;
}

export const PrecipitationApparatus: React.FC<PrecipitationApparatusProps> = ({
  spec,
  scaffolded,
  isChallenging = false,
}) => {
  const isSolid = spec.kind === 'find_solid_mass';
  const cationMDisplay = `${spec.cationM.toFixed(3).replace(/0$/, '')} M`;
  const volDisplay = `${spec.solutionVolMl.toFixed(1)} mL`;
  const reagentMDisplay =
    typeof spec.reagentMolarity === 'number'
      ? `${spec.reagentMolarity.toFixed(3).replace(/0$/, '')} M`
      : null;

  const unknownBadge = isSolid
    ? scaffolded
      ? '? g'
      : '?'
    : scaffolded
    ? '? mL'
    : '?';

  const precipGrains = [
    { cx: 74, cy: 196, r: 3.1 },
    { cx: 84, cy: 200, r: 2.8 },
    { cx: 95, cy: 197, r: 3.3 },
    { cx: 106, cy: 201, r: 2.9 },
    { cx: 117, cy: 196, r: 3.2 },
    { cx: 128, cy: 200, r: 2.7 },
    { cx: 138, cy: 197, r: 3.0 },
    { cx: 90, cy: 192, r: 2.4 },
    { cx: 111, cy: 193, r: 2.5 },
    { cx: 123, cy: 192, r: 2.3 },
  ];

  return (
    <div className="border-t border-slate-100 pt-4 space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">
          Precipitation Apparatus &amp; Solution Data
        </h3>
        <p className="text-xs text-slate-500">
          {isChallenging
            ? 'Identify which reagent forms a solid precipitate with the target cation, then calculate the amount needed.'
            : 'Visualize the target cation solution, precipitating reagent addition, and solid precipitate formed.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Beaker Precipitation Diagram */}
        <div className="md:col-span-5 bg-slate-50/70 border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center">
          <svg
            viewBox="0 0 220 235"
            className="w-full max-w-[210px] h-auto"
            role="img"
            aria-label={`Precipitation beaker containing ${spec.cationName} ions`}
          >
            <defs>
              <clipPath id="precip-beaker-clip">
                <rect x="64" y="96" width="84" height="112" rx="6" />
              </clipPath>
            </defs>

            {/* Bench surface */}
            <line
              x1="34"
              y1="216"
              x2="180"
              y2="216"
              stroke="#94A3B8"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Reagent Addition at top (weigh boat for solid OR pipet for solution) */}
            {isSolid ? (
              <g>
                <path
                  d="M72 32 L116 32 L108 44 L80 44 Z"
                  fill="#F8FAFC"
                  stroke="#475569"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <circle cx="94" cy="37" r="2.2" fill="#64748B" />
                <circle cx="100" cy="36" r="2" fill="#64748B" />
                <circle cx="98" cy="54" r="1.8" fill="#64748B" />
                <circle cx="103" cy="65" r="1.8" fill="#64748B" />
                <circle cx="100" cy="76" r="1.8" fill="#64748B" />
                <text
                  x="126"
                  y="40"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                  fill="#0284C7"
                >
                  {isChallenging ? 'Solid ?' : `${spec.reagentFormula} (${unknownBadge})`}
                </text>
              </g>
            ) : (
              <g>
                <rect
                  x="101"
                  y="20"
                  width="10"
                  height="34"
                  rx="2"
                  fill="#E0F2FE"
                  stroke="#475569"
                  strokeWidth="1.6"
                />
                <path
                  d="M101 54 L106 67 L111 54 Z"
                  fill="#BAE6FD"
                  stroke="#475569"
                  strokeWidth="1.4"
                />
                <circle cx="106" cy="76" r="2.2" fill="#0284C7" />
                <circle cx="106" cy="88" r="2.2" fill="#0284C7" />
                <text
                  x="119"
                  y="42"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                  fill="#0284C7"
                >
                  {isChallenging ? 'Soln ?' : `${spec.reagentFormula} (${unknownBadge})`}
                </text>
              </g>
            )}

            {/* Aqueous solution inside beaker */}
            <g clipPath="url(#precip-beaker-clip)">
              <rect
                x="62"
                y="112"
                width="88"
                height="98"
                fill="#E0F2FE"
                fillOpacity="0.65"
              />
              <ellipse
                cx="106"
                cy="112"
                rx="43"
                ry="3.5"
                fill="#BAE6FD"
                fillOpacity="0.8"
              />
              {/* Settled precipitate bed */}
              <rect
                x="62"
                y="192"
                width="88"
                height="18"
                fill={spec.precipitateColor}
                fillOpacity="0.85"
              />
              {precipGrains.map((g, idx) => (
                <circle
                  key={idx}
                  cx={g.cx}
                  cy={g.cy}
                  r={g.r}
                  fill={spec.precipitateColor}
                  stroke="#64748B"
                  strokeWidth="0.6"
                />
              ))}
            </g>

            {/* Beaker outline */}
            <path
              d="M60 92 L64 96 L64 202 C64 206 67 208 71 208 L141 208 C145 208 148 206 148 202 L148 96 L152 92"
              fill="none"
              stroke="#334155"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Graduation marks */}
            <line x1="65" y1="130" x2="73" y2="130" stroke="#64748B" strokeWidth="1.2" />
            <line x1="65" y1="156" x2="73" y2="156" stroke="#64748B" strokeWidth="1.2" />
            <line x1="65" y1="182" x2="73" y2="182" stroke="#64748B" strokeWidth="1.2" />

            {/* Beaker label */}
            <rect
              x="74"
              y="138"
              width="64"
              height="30"
              rx="5"
              fill="#FFFFFF"
              fillOpacity="0.95"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />
            <text
              x="106"
              y="151"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
              fill="#0F172A"
            >
              {spec.sourceSaltFormula}
            </text>
            <text
              x="106"
              y="163"
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
              fill="#0369A1"
            >
              {cationMDisplay}
            </text>

            {/* Volume callout */}
            <line
              x1="46"
              y1="114"
              x2="62"
              y2="114"
              stroke="#0284C7"
              strokeWidth="1.3"
              strokeDasharray="2.5 2.5"
            />
            <text
              x="43"
              y="117"
              textAnchor="end"
              fontSize="9.5"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
              fill="#0369A1"
            >
              {volDisplay}
            </text>
          </svg>

          <div className="mt-2 text-xs font-medium text-slate-700 text-center">
            {scaffolded ? (
              <>
                Solid Formed:{' '}
                <span className="font-mono font-semibold text-slate-900">
                  <ChemText text={`${spec.precipitateFormula}(s)`} />
                </span>
              </>
            ) : (
              'Double Replacement Precipitation'
            )}
          </div>
        </div>

        {/* Data Cards */}
        <div className="md:col-span-7 grid grid-cols-2 gap-3 content-center">
          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500">
              Cation to Remove
            </div>
            <div className="font-mono tabular-nums text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
              <ChemText text={spec.cationFormula} />
            </div>
            <div className="font-mono text-[11px] text-slate-500 mt-0.5">
              Source: <ChemText text={spec.sourceSaltFormula} />
            </div>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500">
              Ion Solution Knowns
            </div>
            <div className="font-mono tabular-nums text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
              {cationMDisplay}
            </div>
            <div className="font-mono tabular-nums text-[11px] text-slate-500 mt-0.5">
              Volume: {volDisplay}
            </div>
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500">
              {isChallenging ? 'Available Reagents' : 'Precipitating Substance'}
            </div>
            {isChallenging ? (
              <div className="mt-1.5 space-y-1">
                {spec.availableReagents.map((opt) => (
                  <div
                    key={opt.formula}
                    className="font-mono tabular-nums text-xs font-semibold text-slate-800 flex items-center justify-between gap-2"
                  >
                    <span>
                      <ChemText text={opt.formula} />
                    </span>
                    <span className="text-slate-500 font-normal">
                      {isSolid ? `${opt.molarMass} g/mol` : reagentMDisplay}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className="font-mono tabular-nums text-lg sm:text-xl font-bold text-slate-900 mt-1.5">
                  <ChemText text={spec.reagentFormula} />
                </div>
                <div className="font-mono tabular-nums text-[11px] text-slate-500 mt-0.5">
                  {isSolid
                    ? `Solid · MM: ${spec.reagentMolarMass} g/mol`
                    : `Solution · ${reagentMDisplay}`}
                </div>
              </>
            )}
          </div>

          <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
            <div className="text-xs font-medium text-slate-500">
              {isSolid ? 'Solid Mass Needed' : 'Solution Volume Needed'}
            </div>
            <div className="font-mono tabular-nums text-lg sm:text-xl font-bold text-sky-700 mt-1.5">
              {unknownBadge}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {scaffolded
                ? isSolid
                  ? `Grams of ${spec.reagentFormula}`
                  : `Milliliters of ${spec.reagentFormula}`
                : 'Solve using balanced equation'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
