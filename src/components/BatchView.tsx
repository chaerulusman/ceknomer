import React, { useMemo, useState } from 'react';
import { CheckCircle2, Download, FileText, Trash2, XCircle } from 'lucide-react';
import { AnalyzedPhone, analyzeIndonesianPhone, extractPhoneNumbersFromText } from '../utils/phoneAnalyzer';

interface BatchViewProps {
  onInspectSingle: (number: string) => void;
}

const SAMPLE_BATCH_TEXT = `Daftar Kontak Pelanggan Nusantara:
- Budi Santoso: 0812-8450-1122 (Jakarta)
- Sinta Dewi: +62 857-2610-9988 (Jawa Tengah)
- Kantor Cabang Surabaya: (031) 534-9012
- Layanan Konsumen: 1500888
- Nomor Asing: +65 8123 4567
- Nomor Tidak Lengkap: 081234
- Gudang Bali: 0361-754321`;

type BatchFilter = 'all' | 'valid' | 'mobile' | 'landline' | 'invalid';

export const BatchView: React.FC<BatchViewProps> = ({ onInspectSingle }) => {
  const [rawText, setRawText] = useState(SAMPLE_BATCH_TEXT);
  const [filter, setFilter] = useState<BatchFilter>('all');

  const analyzedList = useMemo<AnalyzedPhone[]>(() => {
    const extracted = extractPhoneNumbersFromText(rawText);
    return extracted.map((num) => analyzeIndonesianPhone(num));
  }, [rawText]);

  const filteredList = useMemo(() => {
    if (filter === 'all') return analyzedList;
    if (filter === 'valid') return analyzedList.filter((item) => item.isValid);
    if (filter === 'mobile') return analyzedList.filter((item) => item.category === 'mobile');
    if (filter === 'landline') return analyzedList.filter((item) => item.category === 'landline');
    return analyzedList.filter((item) => !item.isValid);
  }, [analyzedList, filter]);

  const stats = useMemo(() => {
    const total = analyzedList.length;
    const valid = analyzedList.filter((i) => i.isValid).length;
    const mobile = analyzedList.filter((i) => i.category === 'mobile').length;
    const landline = analyzedList.filter((i) => i.category === 'landline').length;
    return { total, valid, mobile, landline };
  }, [analyzedList]);

  const handleExportCsv = () => {
    if (filteredList.length === 0) return;
    const header = [
      'Input',
      'Nasional',
      'E.164',
      'Valid',
      'Kategori',
      'Operator',
      'Sentral/Fasilitas',
      'Kecamatan',
      'Kota/Kabupaten',
      'Provinsi',
      'Kode Pos',
      'Koordinat',
      'Zona Waktu',
    ];
    const rows = filteredList.map((r) => [
      r.rawInput,
      r.nationalFormatted,
      r.e164,
      r.isValid ? 'Valid' : 'Tidak Valid',
      r.categoryLabel,
      r.operator,
      r.detailedAddress.streetOrFacility,
      r.detailedAddress.district,
      r.detailedAddress.city,
      r.detailedAddress.province,
      r.detailedAddress.postalCode,
      `${r.lat.toFixed(5)}, ${r.lng.toFixed(5)}`,
      r.timezone,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `hasil-lacak-massal-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Ekstraksi &amp; Cek Nomor Massal</h1>
            <p className="mt-1 text-sm text-slate-600">
              Tempel teks bebas, ekspor chat WhatsApp, atau daftar kontak (maks. 100 nomor unik). Sistem otomatis
              mengekstrak nomor, menormalisasi ke format E.164, dan mengidentifikasi operator serta wilayahnya.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRawText(SAMPLE_BATCH_TEXT)}
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Muat Contoh</span>
            </button>
            <button
              type="button"
              onClick={() => setRawText('')}
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Bersihkan</span>
            </button>
          </div>
        </div>

        <textarea
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          rows={6}
          placeholder="Tempel teks berisi beberapa nomor telepon di sini..."
          aria-label="Teks input cek nomor massal"
          className="mt-4 w-full rounded-lg border border-slate-300 bg-slate-50/50 p-3.5 font-mono text-xs leading-relaxed text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15"
        />

        {/* Summary Metrics Bar (Unboxed with subtle dividers) */}
        <div className="mt-5 grid grid-cols-2 divide-y divide-slate-200 border-t border-slate-200 pt-4 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="py-2 sm:pr-4">
            <span className="block text-xs text-slate-500">Nomor Terdeteksi</span>
            <span className="mt-0.5 block font-mono text-xl font-bold text-slate-900 tabular-nums">{stats.total}</span>
          </div>
          <div className="py-2 sm:px-4">
            <span className="block text-xs text-slate-500">Format Valid</span>
            <span className="mt-0.5 block font-mono text-xl font-bold text-emerald-700 tabular-nums">{stats.valid}</span>
          </div>
          <div className="py-2 sm:px-4">
            <span className="block text-xs text-slate-500">Seluler (08xx)</span>
            <span className="mt-0.5 block font-mono text-xl font-bold text-slate-900 tabular-nums">{stats.mobile}</span>
          </div>
          <div className="py-2 sm:pl-4">
            <span className="block text-xs text-slate-500">PSTN / Kode Area</span>
            <span className="mt-0.5 block font-mono text-xl font-bold text-slate-900 tabular-nums">{stats.landline}</span>
          </div>
        </div>
      </section>

      {/* Results Table */}
      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {[
              { id: 'all', label: 'Semua' },
              { id: 'valid', label: 'Valid' },
              { id: 'mobile', label: 'Seluler' },
              { id: 'landline', label: 'PSTN' },
              { id: 'invalid', label: 'Tidak Valid' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as BatchFilter)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === tab.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredList.length === 0}
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Ekspor CSV ({filteredList.length})</span>
          </button>
        </div>

        {filteredList.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-700">Tidak ada nomor yang cocok dengan filter ini.</p>
            <p className="mt-1 text-xs text-slate-500">
              Tempel teks yang memuat nomor Indonesia (08xx, +62, atau kode area) di kolom atas.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <th className="px-6 py-3 font-semibold">Nomor Nasional</th>
                  <th className="px-4 py-3 font-semibold">Format E.164</th>
                  <th className="px-4 py-3 font-semibold">Operator / Instansi</th>
                  <th className="px-4 py-3 font-semibold">Wilayah / HLR</th>
                  <th className="px-4 py-3 font-semibold">Zona</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-6 py-3 text-right font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredList.map((item, idx) => (
                  <tr key={`${item.e164}-${idx}`} className="hover:bg-slate-50/80">
                    <td className="px-6 py-3 font-mono font-medium text-slate-900 tabular-nums whitespace-nowrap">
                      {item.nationalFormatted}
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-600 tabular-nums whitespace-nowrap">{item.e164}</td>
                    <td className="px-4 py-3 text-slate-800">
                      <span className="font-medium">{item.operator}</span>
                      <span className="block text-[11px] text-slate-500">{item.brand}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      <span>{item.regionName}</span>
                      <span className="block text-[11px] text-slate-500">{item.locationAccuracy}</span>
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-700 whitespace-nowrap">{item.timezone}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {item.isValid ? (
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Valid</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-medium text-red-700">
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Tidak Valid</span>
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onInspectSingle(item.rawInput)}
                        className="font-semibold text-blue-700 hover:text-blue-800 hover:underline"
                      >
                        Detail
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
