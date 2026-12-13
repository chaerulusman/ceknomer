import React from 'react';
import { CheckCircle2, Trash2, XCircle } from 'lucide-react';
import { LookupHistoryItem, SavedPhoneNote, TAG_LABELS } from '../types/storage';

interface HistoryViewProps {
  history: LookupHistoryItem[];
  notesMap: Record<string, SavedPhoneNote>;
  onSelectNumber: (num: string) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  notesMap,
  onSelectNumber,
  onRemoveItem,
  onClearAll,
}) => {
  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Riwayat Pelacakan &amp; Catatan</h1>
            <p className="mt-1 text-sm text-slate-600">
              Daftar nomor yang pernah Anda periksa beserta label kepercayaan dan catatan pribadi (tersimpan lokal di
              browser ini).
            </p>
          </div>
          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-red-200 bg-white px-4 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Hapus Semua Riwayat</span>
            </button>
          )}
        </div>
      </section>

      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        {history.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="text-sm font-medium text-slate-700">Belum ada riwayat pelacakan nomor.</p>
            <p className="mt-1 text-xs text-slate-500">
              Lacak nomor telepon pertama Anda di tab Lacak Nomor untuk menyimpannya di sini.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <th className="px-6 py-3 font-semibold">Nomor</th>
                  <th className="px-4 py-3 font-semibold">Operator / Instansi</th>
                  <th className="px-4 py-3 font-semibold">Wilayah / HLR</th>
                  <th className="px-4 py-3 font-semibold">Label &amp; Catatan</th>
                  <th className="px-4 py-3 font-semibold">Waktu Cek</th>
                  <th className="px-4 py-3 font-semibold">Validitas</th>
                  <th className="px-6 py-3 text-right font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {history.map((item) => {
                  const saved = notesMap[item.normalized];
                  const dateLabel = new Intl.DateTimeFormat('id-ID', {
                    dateStyle: 'short',
                    timeStyle: 'short',
                  }).format(new Date(item.checkedAt));
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80">
                      <td className="px-6 py-3 font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                        {item.normalized}
                        <span className="block font-normal text-[11px] text-slate-500">{item.e164}</span>
                      </td>
                      <td className="px-4 py-3 text-slate-800">
                        <span className="font-medium">{item.operator}</span>
                        <span className="block text-[11px] text-slate-500">{item.categoryLabel}</span>
                      </td>
                      <td className="px-4 py-3 text-slate-700">{item.regionName}</td>
                      <td className="px-4 py-3 text-slate-700">
                        {saved ? (
                          <div>
                            <span
                              className={`font-medium ${
                                saved.tag === 'spam'
                                  ? 'text-red-700'
                                  : saved.tag === 'safe'
                                    ? 'text-emerald-700'
                                    : saved.tag === 'telemarketing'
                                      ? 'text-amber-700'
                                      : 'text-slate-700'
                              }`}
                            >
                              {TAG_LABELS[saved.tag]}
                            </span>
                            {saved.note && <span className="block text-[11px] text-slate-500">{saved.note}</span>}
                          </div>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 font-mono text-slate-600 tabular-nums whitespace-nowrap">{dateLabel}</td>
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
                        <div className="inline-flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onSelectNumber(item.rawInput)}
                            className="font-semibold text-blue-700 hover:text-blue-800 hover:underline"
                          >
                            Lacak Lagi
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Hapus ${item.normalized} dari riwayat`}
                            className="text-slate-400 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
