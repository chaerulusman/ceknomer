/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { BatchView } from './components/BatchView';
import { DirectoryView } from './components/DirectoryView';
import { HistoryView } from './components/HistoryView';
import { LookupView } from './components/LookupView';
import { LookupHistoryItem, SavedPhoneNote, UserTrustTag } from './types/storage';
import { analyzeIndonesianPhone } from './utils/phoneAnalyzer';

type ActiveView = 'lookup' | 'batch' | 'directory' | 'history';

const HISTORY_STORAGE_KEY = 'lacaknomor_history_v1';
const NOTES_STORAGE_KEY = 'lacaknomor_notes_v1';
const DEFAULT_QUERY = '0812-8450-9123';

export function App() {
  const [activeView, setActiveView] = useState<ActiveView>('lookup');
  const [query, setQuery] = useState<string>(DEFAULT_QUERY);
  const [submittedNumber, setSubmittedNumber] = useState<string>(DEFAULT_QUERY);

  const [history, setHistory] = useState<LookupHistoryItem[]>(() => {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as LookupHistoryItem[]) : [];
    } catch {
      return [];
    }
  });

  const [notesMap, setNotesMap] = useState<Record<string, SavedPhoneNote>>(() => {
    try {
      const raw = localStorage.getItem(NOTES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, SavedPhoneNote>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notesMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [notesMap]);

  const currentResult = useMemo(() => analyzeIndonesianPhone(submittedNumber), [submittedNumber]);

  const handleAnalyze = (input: string) => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setSubmittedNumber(trimmed);
    const analyzed = analyzeIndonesianPhone(trimmed);

    setHistory((prev) => {
      const nextItem: LookupHistoryItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        rawInput: trimmed,
        normalized: analyzed.normalizedNational,
        e164: analyzed.e164,
        operator: analyzed.operator,
        regionName: analyzed.regionName,
        categoryLabel: analyzed.categoryLabel,
        isValid: analyzed.isValid,
        checkedAt: new Date().toISOString(),
      };
      const deduped = prev.filter((item) => item.normalized !== analyzed.normalizedNational);
      return [nextItem, ...deduped].slice(0, 50);
    });
  };

  const handleSaveNote = (normalized: string, tag: UserTrustTag, note: string) => {
    setNotesMap((prev) => ({
      ...prev,
      [normalized]: {
        normalized,
        tag,
        note,
        updatedAt: new Date().toISOString(),
      },
    }));
  };

  const handleInspectFromElsewhere = (num: string) => {
    setQuery(num);
    handleAnalyze(num);
    setActiveView('lookup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExportCurrentOrHistoryCsv = () => {
    const rowsToExport =
      history.length > 0
        ? history.map((h) => [
            h.normalized,
            h.e164,
            h.operator,
            h.regionName,
            h.categoryLabel,
            h.isValid ? 'Valid' : 'Tidak Valid',
            notesMap[h.normalized]?.tag ?? 'unmarked',
            notesMap[h.normalized]?.note ?? '',
            h.checkedAt,
          ])
        : [
            [
              currentResult.normalizedNational,
              currentResult.e164,
              currentResult.operator,
              `${currentResult.detailedAddress.streetOrFacility}, ${currentResult.detailedAddress.district}, ${currentResult.detailedAddress.city} (${currentResult.detailedAddress.postalCode})`,
              currentResult.categoryLabel,
              currentResult.isValid ? 'Valid' : 'Tidak Valid',
              notesMap[currentResult.normalizedNational]?.tag ?? 'unmarked',
              notesMap[currentResult.normalizedNational]?.note ?? '',
              new Date().toISOString(),
            ],
          ];

    const header = ['Nasional', 'E.164', 'Operator', 'Wilayah/HLR', 'Kategori', 'Status', 'Label', 'Catatan', 'Waktu'];
    const csv = [header, ...rowsToExport]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `lacak-nomor-indonesia-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const navItems: Array<{ id: ActiveView; label: string }> = [
    { id: 'lookup', label: 'Lacak Nomor' },
    { id: 'batch', label: 'Cek Massal' },
    { id: 'directory', label: 'Direktori Kode' },
    { id: 'history', label: `Riwayat (${history.length})` },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setActiveView('lookup')}
            className="font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            LacakNomor
          </button>

          <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi Utama">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-blue-700 text-slate-900'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleExportCurrentOrHistoryCsv}
            className="whitespace-nowrap shrink-0 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Ekspor CSV
          </button>
        </div>

        {/* Responsive Mobile Navigation Row */}
        <nav className="flex items-center gap-4 overflow-x-auto border-t border-slate-100 px-4 py-2 md:hidden" aria-label="Navigasi Mobile">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-xs font-medium ${
                  isActive ? 'border-blue-700 text-slate-900' : 'border-transparent text-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Workspace */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {activeView === 'lookup' && (
          <LookupView
            query={query}
            onQueryChange={setQuery}
            onAnalyze={handleAnalyze}
            result={currentResult}
            savedNote={notesMap[currentResult.normalizedNational]}
            onSaveNote={handleSaveNote}
          />
        )}
        {activeView === 'batch' && <BatchView onInspectSingle={handleInspectFromElsewhere} />}
        {activeView === 'directory' && <DirectoryView onTestNumber={handleInspectFromElsewhere} />}
        {activeView === 'history' && (
          <HistoryView
            history={history}
            notesMap={notesMap}
            onSelectNumber={handleInspectFromElsewhere}
            onRemoveItem={(id) => setHistory((prev) => prev.filter((item) => item.id !== id))}
            onClearAll={() => setHistory([])}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <span>LacakNomor Indonesia — Direktori Penomoran Telekomunikasi Nusantara (+62).</span>
          <span>Data tersimpan lokal di perangkat Anda. Gunakan untuk verifikasi komunikasi secara bijak.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
