import React from 'react';
import { TitrationWorkSpec } from '../types/chemistry';
import { ChemText } from './ChemText';

interface TitrationApparatusProps {
  equation?: string;
  spec: TitrationWorkSpec;
  scaffolded: boolean;
}

interface MeniscusZoomProps {
  title: string;
  reading: number;
}

const MeniscusZoomSvg: React.FC<MeniscusZoomProps> = ({ title, reading }) => {
  const minVal = Math.max(0, Math.floor(reading) - 0.8);
  const maxVal = minVal + 2.1;

  const topY = 12;
  const bottomY = 132;
  const heightPx = bottomY - topY;

  const valueToY = (v: number) =>
    topY + ((v - minVal) / (maxVal - minVal)) * heightPx;

  const meniscusY = valueToY(reading);

  // Generate 0.1 mL ticks across visible range
  const firstTickTenths = Math.ceil(minVal * 10);
  const lastTickTenths = Math.floor(maxVal * 10);
  const ticks: { val: number; isMajor: boolean; isHalf: boolean; y: number }[] = [];
  for (let t = firstTickTenths; t <= lastTickTenths; t++) {
    const val = t / 10;
    const isMajor = t % 10 === 0;
    const isHalf = !isMajor && t % 5 === 0;
    ticks.push({
      val,
      isMajor,
      isHalf,
      y: valueToY(val),
    });
  }

  return (
    <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3 flex flex-col items-center">
      <div className="text-xs font-semibold text-slate-800 mb-2 text-center">
        {title}
      </div>
      <div className="bg-white border border-slate-200 rounded-lg p-1.5 w-full flex justify-center">
        <svg
          viewBox="0 0 154 144"
          className="w-full max-w-[156px] h-auto"
          role="img"
          aria-label={`${title}: ${reading.toFixed(1)} mL meniscus reading`}
        >
          {/* Blue liquid column below symmetric meniscus */}
          <path
            d={`M 26 ${meniscusY - 4} Q 59 ${meniscusY + 4} 92 ${meniscusY - 4} L 92 138 L 26 138 Z`}
            fill="#BAE6FD"
            fillOpacity="0.85"
          />

          {/* Curved meniscus top (bottom vertex at exact meniscusY) */}
          <path
            d={`M 26 ${meniscusY - 4} Q 59 ${meniscusY + 4} 92 ${meniscusY - 4}`}
            fill="none"
            stroke="#0284C7"
            strokeWidth="2"
          />

          {/* Dashed sight line tangent to bottom of meniscus */}
          <line
            x1="14"
            y1={meniscusY}
            x2="104"
            y2={meniscusY}
            stroke="#0284C7"
            strokeWidth="1.3"
            strokeDasharray="3 2"
          />

          {/* Buret glass vertical walls */}
          <line
            x1="26"
            y1="6"
            x2="26"
            y2="138"
            stroke="#475569"
            strokeWidth="1.6"
          />
          <line
            x1="92"
            y1="6"
            x2="92"
            y2="138"
            stroke="#475569"
            strokeWidth="1.6"
          />

          {/* Graduations */}
          {ticks.map((tick) => {
            const x2 = tick.isMajor ? 50 : tick.isHalf ? 43 : 36;
            return (
              <g key={tick.val}>
                <line
                  x1="26"
                  y1={tick.y}
                  x2={x2}
                  y2={tick.y}
                  stroke={tick.isMajor ? '#0F172A' : tick.isHalf ? '#334155' : '#64748B'}
                  strokeWidth={tick.isMajor ? 1.6 : tick.isHalf ? 1.3 : 0.95}
                />
                {tick.isMajor && (
                  <text
                    x="104"
                    y={tick.y + 4}
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="IBM Plex Mono, monospace"
                    fill="#0F172A"
                  >
                    {tick.val.toFixed(0)}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mt-2 font-mono text-[11px] text-slate-500 text-center">
        Read bottom of curve (0.1 mL ticks)
      </div>
    </div>
  );
};

export const TitrationApparatus: React.FC<TitrationApparatusProps> = ({
  equation,
  spec,
  scaffolded,
}) => {
  const unknownConcentrationText = scaffolded ? '? M' : '?';

  return (
    <div className="border-t border-slate-100 pt-4 space-y-3">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">
          Titration Apparatus &amp; Data
        </h3>
        <p className="text-xs text-slate-500">
          {spec.readBuretVolume
            ? 'Read the initial and final meniscus levels on the zoomed buret scales to find the volume delivered (Final − Initial).'
            : 'Examine the balanced neutralization equation, flask volume, and buret meniscus readings.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Ring Stand + Buret + Erlenmeyer Flask */}
        <div className="lg:col-span-5 bg-slate-50/70 border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
          <svg
            viewBox="0 0 265 250"
            className="w-full max-w-[260px] mx-auto h-auto"
            role="img"
            aria-label={`Titration setup with ${spec.knownFormula} in buret and ${spec.unknownFormula} in flask`}
          >
            {/* Ring stand base & rod */}
            <rect
              x="18"
              y="224"
              width="148"
              height="6"
              rx="2"
              fill="#475569"
            />
            <rect x="26" y="18" width="5" height="208" rx="2" fill="#64748B" />

            {/* Clamp arm */}
            <rect x="31" y="56" width="60" height="4" fill="#94A3B8" />
            <rect
              x="88"
              y="52"
              width="20"
              height="12"
              rx="2"
              fill="#334155"
            />

            {/* Buret liquid */}
            <rect
              x="93"
              y="72"
              width="10"
              height="48"
              fill="#BAE6FD"
              fillOpacity="0.85"
            />

            {/* Buret tube outline */}
            <rect
              x="92"
              y="20"
              width="12"
              height="100"
              fill="none"
              stroke="#334155"
              strokeWidth="1.8"
            />
            {/* Buret graduations */}
            {[0, 10, 20, 30, 40, 50].map((mark, idx) => {
              const y = 26 + idx * 18;
              return (
                <g key={mark}>
                  <line
                    x1="92"
                    y1={y}
                    x2="98"
                    y2={y}
                    stroke="#334155"
                    strokeWidth="1.1"
                  />
                  <text
                    x="110"
                    y={y + 3}
                    fontSize="8"
                    fontFamily="IBM Plex Mono, monospace"
                    fill="#64748B"
                  >
                    {mark}
                  </text>
                </g>
              );
            })}

            {/* Stopcock & tip */}
            <rect
              x="86"
              y="122"
              width="24"
              height="5"
              rx="2"
              fill="#0284C7"
            />
            <path
              d="M95 127 L101 127 L99 136 L97 136 Z"
              fill="#E2E8F0"
              stroke="#334155"
              strokeWidth="1.2"
            />

            {/* Buret reagent callout */}
            <text
              x="128"
              y="40"
              fontSize="10"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
              fill="#0F172A"
            >
              {spec.knownFormula} ({spec.knownM} M)
            </text>

            {/* Erlenmeyer flask with pale pink endpoint solution */}
            <path
              d="M84 176 L112 176 L132 212 C134 216 131 220 125 220 L71 220 C65 220 62 216 64 212 Z"
              fill="#FCE7F3"
              fillOpacity="0.95"
            />
            {/* Magnetic stir bar */}
            <rect
              x="90"
              y="212"
              width="16"
              height="4"
              rx="2"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1"
            />
            {/* Flask outline */}
            <path
              d="M89 152 L89 168 L64 212 C62 216 65 220 71 220 L125 220 C131 220 134 216 132 212 L107 168 L107 152"
              fill="none"
              stroke="#334155"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Flask rim */}
            <rect
              x="86"
              y="148"
              width="24"
              height="4"
              rx="1.5"
              fill="#FFFFFF"
              stroke="#334155"
              strokeWidth="1.6"
            />

            {/* Flask label */}
            <text
              x="138"
              y="200"
              fontSize="10"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
              fill="#0F172A"
            >
              {spec.unknownVolMl.toFixed(1)} mL {spec.unknownFormula}
            </text>
            <text
              x="138"
              y="213"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
              fill="#0284C7"
            >
              ({unknownConcentrationText})
            </text>
          </svg>

          <div className="mt-3 pt-2.5 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-700">
            <span
              aria-hidden="true"
              className="w-3.5 h-3.5 rounded-sm bg-pink-200 border border-pink-300 shrink-0"
            />
            <span>Indicator: Endpoint Reached (Pale Pink)</span>
          </div>
        </div>

        {/* Right: Equation, Zoomed Buret Meniscus Scales, Endpoint Cue */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          {equation && (
            <div className="bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-3">
              <div className="text-xs font-medium text-slate-500 mb-1">
                Balanced Neutralization Equation
              </div>
              <div className="font-mono text-xs sm:text-[13px] font-medium text-slate-900 whitespace-nowrap overflow-x-auto">
                <ChemText text={equation} />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <MeniscusZoomSvg
              title="Initial Buret Reading"
              reading={spec.buretInitialMl}
            />
            <MeniscusZoomSvg
              title="Final Buret Reading"
              reading={spec.buretFinalMl}
            />
          </div>

          <div className="bg-rose-50/60 border border-rose-200 rounded-xl px-4 py-3 text-xs text-rose-900 leading-relaxed">
            {spec.readBuretVolume ? (
              <>
                <span className="font-semibold">Buret Volume Delivered:</span>{' '}
                Read both meniscus curves above and calculate{' '}
                <span className="font-mono font-semibold">
                  Volume = Final − Initial
                </span>{' '}
                for <ChemText text={spec.knownFormula} />.
              </>
            ) : (
              <>
                <span className="font-semibold">Endpoint Cue:</span> Stop adding{' '}
                <ChemText text={spec.knownFormula} /> the moment a faint pink color persists for 30 seconds.
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
