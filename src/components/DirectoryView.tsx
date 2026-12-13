import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { INDONESIA_AREA_CODES } from '../data/areaCodes';
import { MOBILE_PREFIXES, OFFICIAL_NUMBERS } from '../data/indonesiaTelecom';

interface DirectoryViewProps {
  onTestNumber: (num: string) => void;
}

type DirectoryTab = 'area' | 'mobile' | 'official';
type IslandFilter =
  | 'Semua'
  | 'Jawa'
  | 'Sumatera'
  | 'Kalimantan'
  | 'Sulawesi'
  | 'Bali & Nusa Tenggara'
  | 'Maluku & Papua';

const ISLANDS: IslandFilter[] = [
  'Semua',
  'Jawa',
  'Sumatera',
  'Kalimantan',
  'Sulawesi',
  'Bali & Nusa Tenggara',
  'Maluku & Papua',
];

export const DirectoryView: React.FC<DirectoryViewProps> = ({ onTestNumber }) => {
  const [tab, setTab] = useState<DirectoryTab>('area');
  const [searchTerm, setSearchTerm] = useState('');
  const [islandFilter, setIslandFilter] = useState<IslandFilter>('Semua');

  const filteredAreaCodes = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return INDONESIA_AREA_CODES.filter((item) => {
      if (islandFilter !== 'Semua' && item.island !== islandFilter) return false;
      if (!q) return true;
      return (
        item.code.includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.province.toLowerCase().includes(q) ||
        item.coverage.toLowerCase().includes(q)
      );
    });
  }, [searchTerm, islandFilter]);

  const filteredMobilePrefixes = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return MOBILE_PREFIXES;
    return MOBILE_PREFIXES.filter(
      (item) =>
        item.prefix.includes(q) ||
        item.operator.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const filteredOfficial = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return OFFICIAL_NUMBERS;
    return OFFICIAL_NUMBERS.filter(
      (item) =>
        item.number.includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Direktori Kode Area, Prefiks Seluler &amp; Nomor Resmi
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Basis data lengkap penomoran telekomunikasi Indonesia ({INDONESIA_AREA_CODES.length} kode area PSTN,{' '}
              {MOBILE_PREFIXES.length} prefiks seluler, dan {OFFICIAL_NUMBERS.length} call center resmi).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {[
              { id: 'area', label: 'Kode Area PSTN' },
              { id: 'mobile', label: 'Prefiks Seluler (08xx)' },
              { id: 'official', label: 'Call Center Resmi' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as DirectoryTab)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  tab === item.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                tab === 'area'
                  ? 'Cari kode area, kota, atau provinsi (cth: 021, Bandung, Papua)...'
                  : tab === 'mobile'
                    ? 'Cari prefiks atau operator (cth: 0812, Telkomsel, XL, Tri)...'
                    : 'Cari instansi atau nomor resmi (cth: BCA, 112, PLN)...'
              }
              aria-label="Filter direktori kode telepon"
              className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
            />
          </div>
        </div>

        {tab === 'area' && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {ISLANDS.map((island) => (
              <button
                key={island}
                type="button"
                onClick={() => setIslandFilter(island)}
                className={`whitespace-nowrap rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  islandFilter === island
                    ? 'border-blue-700 bg-blue-700 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {island}
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        {tab === 'area' && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <th className="px-6 py-3 font-semibold">Kode</th>
                  <th className="px-4 py-3 font-semibold">Kota / Wilayah Utama</th>
                  <th className="px-4 py-3 font-semibold">Cakupan Daerah</th>
                  <th className="px-4 py-3 font-semibold">Provinsi</th>
                  <th className="px-4 py-3 font-semibold">Zona</th>
                  <th className="px-6 py-3 text-right font-semibold">Uji Nomor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredAreaCodes.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-slate-500">
                      Tidak ditemukan kode area yang sesuai pencarian.
                    </td>
                  </tr>
                ) : (
                  filteredAreaCodes.map((row) => (
                    <tr key={row.code} className="hover:bg-slate-50/80">
                      <td className="px-6 py-3 font-mono font-semibold text-blue-700 tabular-nums whitespace-nowrap">
                        {row.code}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">{row.city}</td>
                      <td className="px-4 py-3 text-slate-600">{row.coverage}</td>
                      <td className="px-4 py-3 text-slate-700 whitespace-nowrap">{row.province}</td>
                      <td className="px-4 py-3 font-mono text-slate-700 whitespace-nowrap">{row.timezone}</td>
                      <td className="px-6 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onTestNumber(`${row.code}-5550123`)}
                          className="font-semibold text-blue-700 hover:text-blue-800 hover:underline"
                        >
                          Lacak
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'mobile' && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <th className="px-6 py-3 font-semibold">Prefiks</th>
                  <th className="px-4 py-3 font-semibold">Operator</th>
                  <th className="px-4 py-3 font-semibold">Produk / Merek</th>
                  <th className="px-4 py-3 font-semibold">Jaringan</th>
                  <th className="px-4 py-3 font-semibold">Panjang Digit</th>
                  <th className="px-4 py-3 font-semibold">Call Center</th>
                  <th className="px-6 py-3 text-right font-semibold">Uji Nomor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredMobilePrefixes.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-10 text-center text-slate-500">
                      Tidak ditemukan prefiks seluler yang sesuai pencarian.
                    </td>
                  </tr>
                ) : (
                  filteredMobilePrefixes.map((row) => (
                    <tr key={row.prefix} className="hover:bg-slate-50/80">
                      <td className="px-6 py-3 font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                        {row.prefix}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">{row.operator}</td>
                      <td className="px-4 py-3 text-slate-700">{row.brand}</td>
                      <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{row.network}</td>
                      <td className="px-4 py-3 font-mono text-slate-700 tabular-nums whitespace-nowrap">
                        {row.minDigits}–{row.maxDigits} digit
                      </td>
                      <td className="px-4 py-3 font-mono text-slate-700 tabular-nums whitespace-nowrap">
                        {row.callCenter}
                      </td>
                      <td className="px-6 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onTestNumber(`${row.prefix}12345678`)}
                          className="font-semibold text-blue-700 hover:text-blue-800 hover:underline"
                        >
                          Lacak
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'official' && (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                  <th className="px-6 py-3 font-semibold">Nomor Resmi</th>
                  <th className="px-4 py-3 font-semibold">Instansi / Perusahaan</th>
                  <th className="px-4 py-3 font-semibold">Kategori</th>
                  <th className="px-4 py-3 font-semibold">Keterangan</th>
                  <th className="px-6 py-3 text-right font-semibold">Uji Nomor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredOfficial.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-slate-500">
                      Tidak ditemukan nomor resmi yang sesuai pencarian.
                    </td>
                  </tr>
                ) : (
                  filteredOfficial.map((row) => (
                    <tr key={row.number} className="hover:bg-slate-50/80">
                      <td className="px-6 py-3 font-mono font-semibold text-emerald-700 tabular-nums whitespace-nowrap">
                        {row.number}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-900 whitespace-nowrap">{row.name}</td>
                      <td className="px-4 py-3 text-slate-700 whitespace-nowrap">{row.category}</td>
                      <td className="px-4 py-3 text-slate-600">{row.note}</td>
                      <td className="px-6 py-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onTestNumber(row.number)}
                          className="font-semibold text-blue-700 hover:text-blue-800 hover:underline"
                        >
                          Lacak
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
