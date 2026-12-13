import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Search,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { AreaCodeEntry } from '../data/areaCodes';
import { SavedPhoneNote, TAG_LABELS, UserTrustTag } from '../types/storage';
import { AnalyzedPhone, getTimezoneTime } from '../utils/phoneAnalyzer';
import { NusantaraMap } from './NusantaraMap';

interface LookupViewProps {
  query: string;
  onQueryChange: (val: string) => void;
  onAnalyze: (input: string) => void;
  result: AnalyzedPhone;
  savedNote?: SavedPhoneNote;
  onSaveNote: (normalized: string, tag: UserTrustTag, note: string) => void;
}

const SAMPLE_PRESETS = [
  { label: 'Telkomsel Jakarta', number: '0812-8450-9123' },
  { label: 'Sudirman (021-529)', number: '(021) 5290-1122' },
  { label: 'Gambir (021-384)', number: '021-3841-900' },
  { label: 'Bandung (022-423)', number: '022-4231-555' },
  { label: 'Surabaya (031-534)', number: '031-5349-012' },
  { label: 'Kuta Bali (0361-754)', number: '0361-754321' },
  { label: 'Halo BCA', number: '1500888' },
  { label: 'Mandiri 14000', number: '14000' },
];

export const LookupView: React.FC<LookupViewProps> = ({
  query,
  onQueryChange,
  onAnalyze,
  result,
  savedNote,
  onSaveNote,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [liveTime, setLiveTime] = useState(() => getTimezoneTime(result.timezone));
  const [noteTag, setNoteTag] = useState<UserTrustTag>(savedNote?.tag ?? 'unmarked');
  const [noteText, setNoteText] = useState<string>(savedNote?.note ?? '');
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  useEffect(() => {
    setNoteTag(savedNote?.tag ?? 'unmarked');
    setNoteText(savedNote?.note ?? '');
    setNoteSavedFeedback(false);
  }, [result.normalizedNational, savedNote]);

  useEffect(() => {
    setLiveTime(getTimezoneTime(result.timezone));
    const timer = setInterval(() => {
      setLiveTime(getTimezoneTime(result.timezone));
    }, 1000);
    return () => clearInterval(timer);
  }, [result.timezone]);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onAnalyze(query);
    }
  };

  const handleSaveNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveNote(result.normalizedNational, noteTag, noteText.trim());
    setNoteSavedFeedback(true);
    setTimeout(() => setNoteSavedFeedback(false), 1800);
  };

  const handleMapCitySelect = (entry: AreaCodeEntry) => {
    const sampleNumber = `${entry.code}-5550123`;
    onQueryChange(sampleNumber);
    onAnalyze(sampleNumber);
  };

  const formattedFullAddress = [
    result.detailedAddress.streetOrFacility,
    result.detailedAddress.subdistrict !== '-' ? result.detailedAddress.subdistrict : null,
    result.detailedAddress.district !== '-' ? result.detailedAddress.district : null,
    result.detailedAddress.city !== '-' ? result.detailedAddress.city : null,
    result.detailedAddress.province !== '-' ? result.detailedAddress.province : null,
    result.detailedAddress.postalCode !== '-' ? `Kode Pos ${result.detailedAddress.postalCode}` : null,
    'Indonesia',
  ]
    .filter(Boolean)
    .join(', ');

  const copyFullReport = () => {
    const report = [
      `Laporan Pelacakan Alamat & Nomor Indonesia`,
      `Nomor Input: ${result.rawInput}`,
      `Format Nasional: ${result.nationalFormatted}`,
      `Format E.164: ${result.e164}`,
      `Status Validitas: ${result.isValid ? 'Valid' : 'Tidak Valid / Perlu Verifikasi'}`,
      `Kategori: ${result.categoryLabel}`,
      `Operator / Instansi: ${result.operator} (${result.brand})`,
      `Tingkat Presisi Lokasi: ${result.detailedAddress.precisionType}`,
      `Alamat Terperinci: ${formattedFullAddress}`,
      `Sentral / Node: ${result.detailedAddress.stoOrNode}`,
      `Koordinat: ${result.lat.toFixed(5)}, ${result.lng.toFixed(5)} (${result.dmsCoordinates})`,
      `Radius Cakupan: ±${result.detailedAddress.radiusKm} km`,
      `Zona Waktu: ${result.timezone} (${liveTime.offset})`,
      `Google Maps: ${result.googleMapsUrl}`,
      `Catatan Pribadi: ${TAG_LABELS[noteTag]}${noteText ? ` — ${noteText}` : ''}`,
    ].join('\n');
    handleCopy('full-report', report);
  };

  return (
    <div className="space-y-6">
      {/* Search Console */}
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="max-w-3xl">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl" style={{ textWrap: 'balance' }}>
            Pelacak Nomor &amp; Rincian Alamat Wilayah Indonesia
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Lacak hierarki alamat lengkap mulai dari sentral telepon (STO) / hub HLR, kelurahan, kecamatan,
            kota/kabupaten, provinsi, rentang kode pos, hingga koordinat peta dan penelusuran alamat terdaftar.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Masukkan nomor telepon (cth: (021) 5290-1122, 0812-8450-9123, 1500888)"
              aria-label="Nomor telepon Indonesia yang akan dilacak"
              className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
            />
          </div>
          <button
            type="submit"
            className="h-11 shrink-0 whitespace-nowrap rounded-lg bg-blue-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            Lacak Alamat &amp; Nomor
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
          <span className="text-xs font-medium text-slate-500">Contoh uji presisi:</span>
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                onQueryChange(preset.number);
                onAnalyze(preset.number);
              }}
              className="whitespace-nowrap shrink-0 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </section>

      {/* Main 2-Column Intelligence Output */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Detailed Address Hierarchy, Telecom Telemetry & OSINT */}
        <div className="space-y-6 lg:col-span-7">
          <section className="rounded-lg border border-slate-200 bg-white">
            {/* Header Identity */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{result.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>Prefiks {result.prefixUsed}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{result.digitCount} digit</span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
                  <h2 className="font-mono text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
                    {result.nationalFormatted}
                  </h2>
                  <span className="font-mono text-sm text-slate-500 tabular-nums">{result.e164}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold">
                {result.isValid ? (
                  <span className="inline-flex items-center gap-1.5 text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Format Valid</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-red-700">
                    <XCircle className="h-4 w-4 shrink-0" />
                    <span>Tidak Valid / Asing</span>
                  </span>
                )}
              </div>
            </div>

            {/* Rincian Alamat Administratif Lengkap */}
            <div className="border-b border-slate-200 px-6 py-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Rincian Alamat Administratif &amp; Sentral Jaringan
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {result.detailedAddress.precisionType} · {result.detailedAddress.levelLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('full-address', formattedFullAddress)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800"
                >
                  {copiedKey === 'full-address' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Alamat Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin Alamat</span>
                    </>
                  )}
                </button>
              </div>

              <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3.5 text-xs sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <dt className="font-medium text-slate-500">Jalan / Lokasi Fasilitas / Kawasan Sentral</dt>
                  <dd className="mt-1 flex items-start gap-2 text-sm font-semibold text-slate-900">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                    <span>{result.detailedAddress.streetOrFacility}</span>
                  </dd>
                </div>

                <div>
                  <dt className="font-medium text-slate-500">Kelurahan / Cakupan Kawasan</dt>
                  <dd className="mt-0.5 text-sm text-slate-800">{result.detailedAddress.subdistrict}</dd>
                </div>

                <div>
                  <dt className="font-medium text-slate-500">Kecamatan / Distrik</dt>
                  <dd className="mt-0.5 text-sm text-slate-800">{result.detailedAddress.district}</dd>
                </div>

                <div>
                  <dt className="font-medium text-slate-500">Kota / Kabupaten</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-slate-900">{result.detailedAddress.city}</dd>
                </div>

                <div>
                  <dt className="font-medium text-slate-500">Provinsi &amp; Negara</dt>
                  <dd className="mt-0.5 text-sm text-slate-800">
                    {result.detailedAddress.province}, Indonesia
                  </dd>
                </div>

                <div>
                  <dt className="font-medium text-slate-500">Kode Pos Wilayah</dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    {result.detailedAddress.postalCode}
                  </dd>
                </div>

                <div>
                  <dt className="font-medium text-slate-500">Sentral Telepon (STO) / Node</dt>
                  <dd className="mt-0.5 text-sm text-slate-800">{result.detailedAddress.stoOrNode}</dd>
                </div>

                <div>
                  <dt className="font-medium text-slate-500">Koordinat Titik Sentral (Desimal &amp; DMS)</dt>
                  <dd className="mt-0.5 font-mono text-xs text-slate-800 tabular-nums">
                    {result.lat.toFixed(5)}, {result.lng.toFixed(5)}
                    <span className="block text-[11px] text-slate-500">{result.dmsCoordinates}</span>
                  </dd>
                </div>

                <div>
                  <dt className="font-medium text-slate-500">Radius Estimasi &amp; Zona Waktu</dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 font-mono text-xs text-slate-800 tabular-nums">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span>
                      ±{result.detailedAddress.radiusKm} km · {result.timezone} ({liveTime.offset}) · {liveTime.timeStr}
                    </span>
                  </dd>
                </div>
              </dl>

              {/* Direct Map & Address Navigation Buttons */}
              <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                <a
                  href={result.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <Navigation className="h-3.5 w-3.5 text-blue-700" />
                  <span>Buka Titik di Google Maps</span>
                  <ExternalLink className="h-3 w-3 text-slate-400" />
                </a>
                <a
                  href={result.googleAddressOsintUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <MapPin className="h-3.5 w-3.5 text-emerald-700" />
                  <span>Cari Alamat Terdaftar di Google</span>
                  <ExternalLink className="h-3 w-3 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Operator & Network Technical Metadata */}
            <dl className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <div className="space-y-3 p-6">
                <div>
                  <dt className="text-xs font-medium text-slate-500">Operator / Pemilik Jaringan</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-slate-900">{result.operator}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Produk / Layanan</dt>
                  <dd className="mt-0.5 text-sm text-slate-800">{result.brand}</dd>
                </div>
              </div>

              <div className="space-y-3 p-6">
                <div>
                  <dt className="text-xs font-medium text-slate-500">Teknologi Jaringan</dt>
                  <dd className="mt-0.5 text-sm text-slate-800">{result.network}</dd>
                </div>
                {result.operatorCallCenter && (
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Call Center Resmi Operator</dt>
                    <dd className="mt-0.5 font-mono text-sm text-slate-800 tabular-nums">
                      {result.operatorCallCenter} · {result.operatorWebsite}
                    </dd>
                  </div>
                )}
              </div>
            </dl>

            {/* Coverage Description & Validation Notes */}
            <div className="border-t border-slate-200 bg-slate-50/70 px-6 py-4 text-sm text-slate-700">
              <p className="leading-relaxed">{result.coverageDetail}</p>
              <ul className="mt-2 space-y-1 text-xs text-slate-600">
                {result.validationNotes.map((note, idx) => (
                  <li key={idx}>• {note}</li>
                ))}
              </ul>
            </div>

            {/* Format Standar & Copy Bar */}
            <div className="border-t border-slate-200 px-6 py-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Format Standar &amp; Salin Cepat
                </h3>
                <button
                  type="button"
                  onClick={copyFullReport}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800"
                >
                  {copiedKey === 'full-report' ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Laporan Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin Laporan Lengkap</span>
                    </>
                  )}
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {[
                  { key: 'nat', label: 'Nasional', value: result.nationalFormatted },
                  { key: 'e164', label: 'E.164', value: result.e164 },
                  { key: 'intl', label: 'Internasional', value: result.internationalFormatted },
                  { key: 'uri', label: 'RFC3966 URI', value: result.rfc3966 },
                ].map((fmt) => (
                  <button
                    key={fmt.key}
                    type="button"
                    onClick={() => handleCopy(fmt.key, fmt.value)}
                    className="flex items-center justify-between gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-left transition-colors hover:border-slate-300 hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <span className="block text-[11px] font-medium text-slate-500">{fmt.label}</span>
                      <span className="block truncate font-mono text-xs font-medium text-slate-900 tabular-nums">
                        {fmt.value}
                      </span>
                    </div>
                    {copiedKey === fmt.key ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Security Risk Analysis & OSINT Verification */}
          <section className="rounded-lg border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-slate-900">Verifikasi Keamanan &amp; Jejak Publik (OSINT)</h3>
              <span className="text-xs text-slate-500">
                Status pribadi: <strong className="text-slate-800">{TAG_LABELS[noteTag]}</strong>
              </span>
            </div>

            {result.riskFlags.length > 0 ? (
              <div className="mt-4 space-y-2 rounded-md border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                {result.riskFlags.map((flag, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span>{flag}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 flex items-start gap-2 rounded-md border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-900">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span>
                  Tidak ditemukan anomali pola digit atau indikasi spoofing kode negara pada format nomor ini.
                </span>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2.5">
              {result.whatsappUrl && (
                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <span>Periksa Profil WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              )}
              <a
                href={result.googleOsintUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <Search className="h-4 w-4 text-blue-700" />
                <span>Cari Reputasi di Google</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              </a>
              <a
                href="https://aduannomor.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <ShieldAlert className="h-4 w-4 text-red-600" />
                <span>Lapor AduanNomor Kominfo</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              </a>
            </div>

            <form onSubmit={handleSaveNoteSubmit} className="mt-5 border-t border-slate-200 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="trust-note" className="text-xs font-semibold text-slate-700">
                  Tandai Nomor &amp; Simpan Catatan Lokal
                </label>
                {noteSavedFeedback && (
                  <span className="text-xs font-medium text-emerald-700">Catatan tersimpan di browser</span>
                )}
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1">
                {(Object.keys(TAG_LABELS) as UserTrustTag[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setNoteTag(key)}
                    className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      noteTag === key
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {TAG_LABELS[key]}
                  </button>
                ))}
              </div>

              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <input
                  id="trust-note"
                  type="text"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Contoh: Alamat toko di Jl. Sudirman No. 10, atau Modus penipuan CS Bank..."
                  className="h-10 flex-1 rounded-lg border border-slate-300 bg-white px-3.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                />
                <button
                  type="submit"
                  className="h-10 shrink-0 whitespace-nowrap rounded-lg bg-slate-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  Simpan Catatan
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Right Column: Interactive Nusantara & Radius Map + Precision Guide */}
        <div className="space-y-6 lg:col-span-5">
          <NusantaraMap
            targetLat={result.lat}
            targetLng={result.lng}
            targetLabel={result.detailedAddress.city !== '-' ? result.detailedAddress.city : result.regionName}
            targetTimezone={result.timezone}
            radiusKm={result.detailedAddress.radiusKm}
            dmsCoordinates={result.dmsCoordinates}
            googleMapsUrl={result.googleMapsUrl}
            openStreetMapUrl={result.openStreetMapUrl}
            isExactLocation={result.category === 'landline' || result.category === 'official_shortcode'}
            onSelectCity={handleMapCitySelect}
          />

          <section className="rounded-lg border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-semibold text-slate-900">Tingkat Presisi Alamat Pelacakan</h3>
            <dl className="mt-3 space-y-3 text-xs leading-relaxed text-slate-600">
              <div>
                <dt className="font-semibold text-slate-800">1. Nomor Resmi &amp; Instansi (Presisi Jalan)</dt>
                <dd className="mt-0.5">
                  Menampilkan alamat lengkap gedung, nama jalan, kelurahan, kecamatan, dan kode pos kantor pusat resmi
                  yang telah terverifikasi.
                </dd>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <dt className="font-semibold text-slate-800">2. Telepon Tetap PSTN (Presisi STO / Kecamatan)</dt>
                <dd className="mt-0.5">
                  Kombinasi kode area dan 2–3 digit awal nomor pelanggan memetakan sentral telepon (STO), kecamatan,
                  daftar kelurahan cakupan, serta rentang kode pos lokal (kecuali nomor virtual Cloud PBX).
                </dd>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <dt className="font-semibold text-slate-800">3. Nomor Seluler 08xx (Presisi Sub-Blok HLR &amp; OSINT)</dt>
                <dd className="mt-0.5">
                  Memetakan kota/hub registrasi awal kartu SIM serta kode pos pusat hub. Sesuai UU PDP No. 27/2022,
                  alamat rumah pribadi dan GPS real-time tidak dibuka untuk umum; gunakan tombol{' '}
                  <strong>Cari Alamat Terdaftar di Google</strong> jika nomor tersebut milik toko/bisnis publik.
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
};
