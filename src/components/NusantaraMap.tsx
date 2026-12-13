import React, { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { AreaCodeEntry, INDONESIA_AREA_CODES, TimezoneID } from '../data/areaCodes';

interface NusantaraMapProps {
  targetLat: number;
  targetLng: number;
  targetLabel: string;
  targetTimezone: TimezoneID;
  radiusKm: number;
  dmsCoordinates: string;
  googleMapsUrl: string;
  openStreetMapUrl: string;
  isExactLocation: boolean;
  onSelectCity?: (entry: AreaCodeEntry) => void;
}

const LNG_MIN = 94.5;
const LNG_MAX = 141.5;
const LAT_MAX = 6.5;
const LAT_MIN = -11.5;
const SVG_W = 940;
const SVG_H = 360;

function project(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * SVG_W;
  const y = ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * SVG_H;
  return { x, y };
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const HUB_CODES = [
  '0651', '061', '0751', '0761', '0778', '0711', '0721', '021', '022', '024',
  '0274', '031', '0361', '0370', '0380', '0561', '0536', '0511', '0542', '0551',
  '0411', '0451', '0431', '0401', '0911', '0921', '0951', '0967', '0971',
];

export const NusantaraMap: React.FC<NusantaraMapProps> = ({
  targetLat,
  targetLng,
  targetLabel,
  targetTimezone,
  radiusKm,
  dmsCoordinates,
  googleMapsUrl,
  openStreetMapUrl,
  isExactLocation,
  onSelectCity,
}) => {
  const [mapMode, setMapMode] = useState<'nusantara' | 'radius'>('nusantara');

  const target = project(targetLat, targetLng);
  const wibLine = project(0, 114.8).x;
  const witLine = project(0, 126.2).x;
  const hubEntries = INDONESIA_AREA_CODES.filter((a) => HUB_CODES.includes(a.code));

  const nearestCities = useMemo(() => {
    return INDONESIA_AREA_CODES.map((entry) => ({
      entry,
      distanceKm: haversineKm(targetLat, targetLng, entry.lat, entry.lng),
    }))
      .sort((a, b) => a.distanceKm - b.distanceKm)
      .slice(0, 5);
  }, [targetLat, targetLng]);

  return (
    <div className="relative w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2.5 text-xs">
        <div className="flex items-center gap-1 rounded-md bg-slate-100 p-0.5">
          <button
            type="button"
            onClick={() => setMapMode('nusantara')}
            className={`whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
              mapMode === 'nusantara' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Peta Nusantara
          </button>
          <button
            type="button"
            onClick={() => setMapMode('radius')}
            className={`whitespace-nowrap rounded px-2.5 py-1 text-xs font-medium transition-colors ${
              mapMode === 'radius' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Detail Radius &amp; Sentral
          </button>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-slate-600 tabular-nums">
          <span>{targetLat.toFixed(4)}°, {targetLng.toFixed(4)}°</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="font-semibold text-blue-700">{targetTimezone}</span>
        </div>
      </div>

      {mapMode === 'nusantara' ? (
        <div className="relative w-full bg-[#F1F5F9]">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="block h-auto w-full select-none"
            role="img"
            aria-label={`Peta Indonesia menyoroti wilayah ${targetLabel}`}
          >
            {[95, 100, 105, 110, 115, 120, 125, 130, 135, 140].map((lon) => {
              const { x } = project(0, lon);
              return (
                <line
                  key={`lon-${lon}`}
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={SVG_H}
                  stroke="#CBD5E1"
                  strokeOpacity={0.45}
                  strokeWidth={0.75}
                />
              );
            })}
            {[5, 0, -5, -10].map((lat) => {
              const { y } = project(lat, 100);
              return (
                <line
                  key={`lat-${lat}`}
                  x1={0}
                  y1={y}
                  x2={SVG_W}
                  y2={y}
                  stroke={lat === 0 ? '#94A3B8' : '#CBD5E1'}
                  strokeDasharray={lat === 0 ? '4 4' : undefined}
                  strokeOpacity={lat === 0 ? 0.65 : 0.45}
                  strokeWidth={0.75}
                />
              );
            })}

            <line x1={wibLine} y1={18} x2={wibLine} y2={SVG_H - 12} stroke="#94A3B8" strokeDasharray="3 3" strokeWidth={1} />
            <line x1={witLine} y1={18} x2={witLine} y2={SVG_H - 12} stroke="#94A3B8" strokeDasharray="3 3" strokeWidth={1} />

            <text x={wibLine * 0.45} y={24} className="fill-slate-400 font-mono text-[10px] font-semibold" textAnchor="middle">
              WIB (UTC+7)
            </text>
            <text x={(wibLine + witLine) / 2} y={24} className="fill-slate-400 font-mono text-[10px] font-semibold" textAnchor="middle">
              WITA (UTC+8)
            </text>
            <text x={(witLine + SVG_W) / 2} y={24} className="fill-slate-400 font-mono text-[10px] font-semibold" textAnchor="middle">
              WIT (UTC+9)
            </text>

            <g fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1.1} strokeLinejoin="round">
              <polygon
                points={[
                  project(5.55, 95.3), project(5.1, 97.2), project(3.6, 98.7), project(2.0, 100.1),
                  project(0.8, 102.5), project(-1.0, 104.2), project(-2.8, 105.9), project(-5.8, 105.7),
                  project(-5.4, 104.2), project(-3.8, 102.2), project(-1.0, 100.2), project(1.7, 98.7), project(4.1, 96.1),
                ].map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[project(-1.6, 105.3), project(-2.2, 106.5), project(-3.0, 106.4), project(-2.4, 105.2)]
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[project(1.15, 103.9), project(1.1, 104.6), project(0.8, 104.5), project(0.9, 103.9)]
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[
                  project(-6.1, 105.9), project(-6.0, 107.0), project(-6.3, 108.4), project(-6.9, 110.4),
                  project(-6.7, 111.5), project(-7.2, 112.8), project(-7.7, 114.4), project(-8.6, 114.4),
                  project(-8.3, 112.5), project(-8.0, 110.5), project(-7.7, 108.6), project(-7.1, 106.4),
                ].map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[project(-6.9, 112.7), project(-6.9, 114.0), project(-7.2, 113.9), project(-7.2, 112.7)]
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[project(-8.1, 114.5), project(-8.2, 115.6), project(-8.8, 115.3), project(-8.4, 114.4)]
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[project(-8.3, 116.0), project(-8.4, 116.6), project(-8.9, 116.4), project(-8.8, 115.9)]
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[project(-8.3, 116.8), project(-8.3, 119.0), project(-9.0, 118.9), project(-9.0, 116.8)]
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[project(-8.4, 119.8), project(-8.2, 123.0), project(-8.7, 122.9), project(-8.9, 119.9)]
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[project(-9.4, 119.1), project(-9.6, 120.7), project(-10.2, 120.4), project(-9.8, 119.0)]
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[project(-9.2, 124.8), project(-8.4, 127.0), project(-9.3, 126.5), project(-10.4, 123.5)]
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[
                  project(1.4, 108.9), project(1.0, 110.5), project(1.2, 113.0), project(4.2, 117.7),
                  project(2.0, 118.0), project(0.5, 117.6), project(-1.3, 116.9), project(-3.5, 116.1),
                  project(-3.8, 114.6), project(-3.0, 111.7), project(-2.7, 110.1), project(0.0, 109.2),
                ].map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[
                  project(1.7, 125.1), project(1.0, 124.5), project(0.4, 122.9), project(1.2, 121.0),
                  project(0.6, 119.9), project(-1.0, 119.4), project(-2.7, 118.8), project(-5.6, 119.5),
                  project(-5.6, 120.4), project(-3.6, 120.4), project(-3.0, 121.4), project(-4.8, 122.4),
                  project(-3.8, 122.7), project(-2.5, 121.8), project(-1.4, 122.5), project(-0.8, 123.4),
                  project(-0.5, 121.8), project(-1.3, 120.7), project(-0.5, 120.2), project(0.5, 123.0), project(1.4, 125.1),
                ].map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[project(2.0, 127.8), project(1.4, 128.7), project(0.5, 128.0), project(0.2, 128.8), project(-0.6, 128.0), project(0.7, 127.4)]
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[project(-2.9, 128.0), project(-3.1, 130.8), project(-3.7, 130.6), project(-3.5, 127.9)]
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[project(-3.1, 126.0), project(-3.3, 127.2), project(-3.8, 126.9), project(-3.6, 126.0)]
                  .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
              <polygon
                points={[
                  project(-0.4, 132.2), project(-0.8, 134.1), project(-1.6, 134.2), project(-2.5, 134.6),
                  project(-2.2, 136.4), project(-1.8, 138.8), project(-2.6, 141.0), project(-9.0, 141.0),
                  project(-8.2, 138.7), project(-6.2, 138.3), project(-4.9, 136.8), project(-4.1, 134.5),
                  project(-3.0, 132.2), project(-2.1, 133.5), project(-1.9, 132.0), project(-0.9, 131.1),
                ].map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
              />
            </g>

            {hubEntries.map((entry) => {
              const p = project(entry.lat, entry.lng);
              const isNearTarget =
                Math.abs(entry.lat - targetLat) < 0.35 && Math.abs(entry.lng - targetLng) < 0.35;
              return (
                <g key={entry.code} className="cursor-pointer" onClick={() => onSelectCity?.(entry)}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={isNearTarget ? 4.5 : 3}
                    fill={isNearTarget ? '#2563EB' : '#64748B'}
                    fillOpacity={isNearTarget ? 1 : 0.55}
                    stroke="#FFFFFF"
                    strokeWidth={1}
                  />
                  <title>{`${entry.city} (${entry.code}) · ${entry.province}`}</title>
                </g>
              );
            })}

            <g>
              <circle
                cx={target.x}
                cy={target.y}
                r={isExactLocation ? 16 : 26}
                fill="#2563EB"
                fillOpacity={0.12}
                stroke="#2563EB"
                strokeOpacity={0.45}
                strokeWidth={1}
                strokeDasharray={isExactLocation ? undefined : '3 3'}
              />
              <circle cx={target.x} cy={target.y} r={6.5} fill="#2563EB" stroke="#FFFFFF" strokeWidth={2} />

              {(() => {
                const labelOnLeft = target.x > SVG_W * 0.72;
                const labelX = labelOnLeft ? target.x - 14 : target.x + 14;
                const labelY = Math.max(38, Math.min(SVG_H - 18, target.y + 4));
                return (
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor={labelOnLeft ? 'end' : 'start'}
                    className="fill-slate-900 text-[11px] font-semibold"
                    style={{ paintOrder: 'stroke', stroke: '#F1F5F9', strokeWidth: '4px' }}
                  >
                    {targetLabel}
                  </text>
                );
              })()}
            </g>
          </svg>
        </div>
      ) : (
        /* Zoomed Radius & Nearby STO View */
        <div className="bg-white p-4">
          <div className="relative overflow-hidden rounded-md border border-slate-200 bg-[#F8FAFC] p-4">
            <svg viewBox="0 0 400 220" className="mx-auto block h-auto w-full max-w-md select-none">
              <defs>
                <pattern id="smallGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2E8F0" strokeWidth="0.6" />
                </pattern>
              </defs>
              <rect width="400" height="220" fill="url(#smallGrid)" />
              <line x1="200" y1="0" x2="200" y2="220" stroke="#CBD5E1" strokeDasharray="3 3" strokeWidth="1" />
              <line x1="0" y1="110" x2="400" y2="110" stroke="#CBD5E1" strokeDasharray="3 3" strokeWidth="1" />

              {/* Concentric Radius Rings */}
              <circle cx="200" cy="110" r="88" fill="#2563EB" fillOpacity="0.04" stroke="#93C5FD" strokeDasharray="4 4" />
              <circle cx="200" cy="110" r="56" fill="#2563EB" fillOpacity="0.06" stroke="#60A5FA" strokeDasharray="3 3" />
              <circle cx="200" cy="110" r="26" fill="#2563EB" fillOpacity="0.1" stroke="#2563EB" strokeWidth="1.2" />

              <circle cx="200" cy="110" r="5.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2" />

              <text x="200" y="18" textAnchor="middle" className="fill-slate-400 font-mono text-[9px]">
                UTARA (N)
              </text>
              <text x="200" y="130" textAnchor="middle" className="fill-slate-900 text-[10px] font-semibold">
                {targetLabel}
              </text>
              <text x="200" y="143" textAnchor="middle" className="fill-blue-700 font-mono text-[9px]">
                Radius Cakupan ±{radiusKm} km
              </text>
              <text x="256" y="106" className="fill-slate-500 font-mono text-[8.5px]">
                ±{(radiusKm * 0.6).toFixed(1)} km
              </text>
              <text x="290" y="106" className="fill-slate-400 font-mono text-[8.5px]">
                ±{radiusKm} km
              </text>
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5 text-[11px] text-slate-600">
              <span className="font-mono tabular-nums">{dmsCoordinates}</span>
              <span className="font-medium text-slate-700">Radius estimasi ±{radiusKm} km</span>
            </div>
          </div>

          <div className="mt-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Sentral Kode Area Terdekat dari Titik Koordinat
            </h4>
            <ul className="mt-2 divide-y divide-slate-100 text-xs">
              {nearestCities.map(({ entry, distanceKm }) => (
                <li key={entry.code} className="flex items-center justify-between py-1.5">
                  <button
                    type="button"
                    onClick={() => onSelectCity?.(entry)}
                    className="text-left font-medium text-slate-800 hover:text-blue-700"
                  >
                    <span className="font-mono font-semibold text-blue-700">{entry.code}</span> · {entry.city}
                  </button>
                  <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                    {distanceKm < 1 ? '0 km (Pusat)' : `${Math.round(distanceKm)} km`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Map Footer with Direct Google Maps & OSM Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-2.5 text-xs">
        <span className="text-slate-500">
          {mapMode === 'nusantara'
            ? 'Klik titik hub di peta untuk cek wilayah PSTN'
            : 'Buka koordinat sentral pada peta eksternal:'}
        </span>
        <div className="flex items-center gap-3">
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-800 hover:underline"
          >
            <span>Google Maps</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <a
            href={openStreetMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-slate-700 hover:text-slate-900 hover:underline"
          >
            <span>OpenStreetMap</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
