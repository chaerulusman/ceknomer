import { TimezoneID } from './areaCodes';

export interface MobilePrefixInfo {
  prefix: string;
  operator: string;
  brand: string;
  network: string;
  callCenter: string;
  website: string;
  accentHex: string;
  minDigits: number;
  maxDigits: number;
}

export const MOBILE_PREFIXES: MobilePrefixInfo[] = [
  // Telkomsel
  { prefix: '0811', operator: 'Telkomsel', brand: 'Telkomsel Halo (Pascabayar)', network: '4G LTE / 5G NR', callCenter: '188', website: 'telkomsel.com', accentHex: '#DC2626', minDigits: 10, maxDigits: 12 },
  { prefix: '0812', operator: 'Telkomsel', brand: 'Telkomsel PraBayar (Simpati)', network: '4G LTE / 5G NR', callCenter: '188', website: 'telkomsel.com', accentHex: '#DC2626', minDigits: 10, maxDigits: 13 },
  { prefix: '0813', operator: 'Telkomsel', brand: 'Telkomsel PraBayar (Simpati)', network: '4G LTE / 5G NR', callCenter: '188', website: 'telkomsel.com', accentHex: '#DC2626', minDigits: 10, maxDigits: 13 },
  { prefix: '0821', operator: 'Telkomsel', brand: 'Telkomsel PraBayar (Simpati)', network: '4G LTE / 5G NR', callCenter: '188', website: 'telkomsel.com', accentHex: '#DC2626', minDigits: 11, maxDigits: 13 },
  { prefix: '0822', operator: 'Telkomsel', brand: 'Telkomsel PraBayar (Loop / Simpati)', network: '4G LTE / 5G NR', callCenter: '188', website: 'telkomsel.com', accentHex: '#DC2626', minDigits: 11, maxDigits: 13 },
  { prefix: '0823', operator: 'Telkomsel', brand: 'Telkomsel PraBayar (Kartu AS)', network: '4G LTE / 5G NR', callCenter: '188', website: 'telkomsel.com', accentHex: '#DC2626', minDigits: 11, maxDigits: 13 },
  { prefix: '0851', operator: 'Telkomsel', brand: 'by.U / Kartu AS (Telkomsel Digital)', network: '4G LTE / 5G NR', callCenter: '188', website: 'byu.id', accentHex: '#0284C7', minDigits: 11, maxDigits: 13 },
  { prefix: '0852', operator: 'Telkomsel', brand: 'Telkomsel PraBayar (Kartu AS)', network: '4G LTE / 5G NR', callCenter: '188', website: 'telkomsel.com', accentHex: '#DC2626', minDigits: 11, maxDigits: 13 },
  { prefix: '0853', operator: 'Telkomsel', brand: 'Telkomsel PraBayar (Kartu AS)', network: '4G LTE / 5G NR', callCenter: '188', website: 'telkomsel.com', accentHex: '#DC2626', minDigits: 11, maxDigits: 13 },

  // Indosat Ooredoo Hutchison (IM3 & Tri)
  { prefix: '0814', operator: 'Indosat Ooredoo Hutchison', brand: 'IM3 / Indosat M2 Broadband', network: '4G LTE / 5G NR', callCenter: '185', website: 'im3.id', accentHex: '#D97706', minDigits: 10, maxDigits: 12 },
  { prefix: '0815', operator: 'Indosat Ooredoo Hutchison', brand: 'IM3 / Mentari / Matrix', network: '4G LTE / 5G NR', callCenter: '185', website: 'im3.id', accentHex: '#D97706', minDigits: 10, maxDigits: 12 },
  { prefix: '0816', operator: 'Indosat Ooredoo Hutchison', brand: 'IM3 / Mentari / Matrix', network: '4G LTE / 5G NR', callCenter: '185', website: 'im3.id', accentHex: '#D97706', minDigits: 10, maxDigits: 12 },
  { prefix: '0855', operator: 'Indosat Ooredoo Hutchison', brand: 'IM3 Postpaid (Matrix)', network: '4G LTE / 5G NR', callCenter: '185', website: 'im3.id', accentHex: '#D97706', minDigits: 10, maxDigits: 12 },
  { prefix: '0856', operator: 'Indosat Ooredoo Hutchison', brand: 'IM3 Ooredoo', network: '4G LTE / 5G NR', callCenter: '185', website: 'im3.id', accentHex: '#D97706', minDigits: 10, maxDigits: 13 },
  { prefix: '0857', operator: 'Indosat Ooredoo Hutchison', brand: 'IM3 Ooredoo', network: '4G LTE / 5G NR', callCenter: '185', website: 'im3.id', accentHex: '#D97706', minDigits: 11, maxDigits: 13 },
  { prefix: '0858', operator: 'Indosat Ooredoo Hutchison', brand: 'IM3 (eks-Mentari)', network: '4G LTE / 5G NR', callCenter: '185', website: 'im3.id', accentHex: '#D97706', minDigits: 11, maxDigits: 13 },
  { prefix: '0895', operator: 'Indosat Ooredoo Hutchison', brand: 'Tri (3 Indonesia)', network: '4G LTE / 5G NR', callCenter: '132', website: 'tri.co.id', accentHex: '#7C3AED', minDigits: 11, maxDigits: 13 },
  { prefix: '0896', operator: 'Indosat Ooredoo Hutchison', brand: 'Tri (3 Indonesia)', network: '4G LTE / 5G NR', callCenter: '132', website: 'tri.co.id', accentHex: '#7C3AED', minDigits: 11, maxDigits: 13 },
  { prefix: '0897', operator: 'Indosat Ooredoo Hutchison', brand: 'Tri (3 Indonesia)', network: '4G LTE / 5G NR', callCenter: '132', website: 'tri.co.id', accentHex: '#7C3AED', minDigits: 11, maxDigits: 12 },
  { prefix: '0898', operator: 'Indosat Ooredoo Hutchison', brand: 'Tri (3 Indonesia)', network: '4G LTE / 5G NR', callCenter: '132', website: 'tri.co.id', accentHex: '#7C3AED', minDigits: 11, maxDigits: 12 },
  { prefix: '0899', operator: 'Indosat Ooredoo Hutchison', brand: 'Tri (3 Indonesia)', network: '4G LTE / 5G NR', callCenter: '132', website: 'tri.co.id', accentHex: '#7C3AED', minDigits: 11, maxDigits: 12 },

  // XL Axiata (XL, AXIS, Live.On)
  { prefix: '0817', operator: 'XL Axiata', brand: 'XL Prioritas / Prabayar', network: '4G LTE / 5G Ready', callCenter: '817', website: 'xl.co.id', accentHex: '#1D4ED8', minDigits: 10, maxDigits: 12 },
  { prefix: '0818', operator: 'XL Axiata', brand: 'XL Prabayar / Prioritas', network: '4G LTE / 5G Ready', callCenter: '817', website: 'xl.co.id', accentHex: '#1D4ED8', minDigits: 10, maxDigits: 12 },
  { prefix: '0819', operator: 'XL Axiata', brand: 'XL Prabayar', network: '4G LTE / 5G Ready', callCenter: '817', website: 'xl.co.id', accentHex: '#1D4ED8', minDigits: 10, maxDigits: 12 },
  { prefix: '0859', operator: 'XL Axiata', brand: 'XL Prabayar / Live.On', network: '4G LTE / 5G Ready', callCenter: '817', website: 'xl.co.id', accentHex: '#1D4ED8', minDigits: 11, maxDigits: 13 },
  { prefix: '0877', operator: 'XL Axiata', brand: 'XL Prabayar', network: '4G LTE / 5G Ready', callCenter: '817', website: 'xl.co.id', accentHex: '#1D4ED8', minDigits: 11, maxDigits: 13 },
  { prefix: '0878', operator: 'XL Axiata', brand: 'XL Prabayar', network: '4G LTE / 5G Ready', callCenter: '817', website: 'xl.co.id', accentHex: '#1D4ED8', minDigits: 11, maxDigits: 13 },
  { prefix: '0831', operator: 'XL Axiata', brand: 'AXIS', network: '4G LTE', callCenter: '838', website: 'axis.co.id', accentHex: '#9333EA', minDigits: 11, maxDigits: 13 },
  { prefix: '0832', operator: 'XL Axiata', brand: 'AXIS', network: '4G LTE', callCenter: '838', website: 'axis.co.id', accentHex: '#9333EA', minDigits: 11, maxDigits: 13 },
  { prefix: '0833', operator: 'XL Axiata', brand: 'AXIS', network: '4G LTE', callCenter: '838', website: 'axis.co.id', accentHex: '#9333EA', minDigits: 11, maxDigits: 13 },
  { prefix: '0838', operator: 'XL Axiata', brand: 'AXIS', network: '4G LTE', callCenter: '838', website: 'axis.co.id', accentHex: '#9333EA', minDigits: 11, maxDigits: 13 },

  // Smartfren
  { prefix: '0881', operator: 'Smartfren', brand: 'Smartfren 4G LTE', network: '4G LTE Only', callCenter: '888', website: 'smartfren.com', accentHex: '#E11D48', minDigits: 11, maxDigits: 13 },
  { prefix: '0882', operator: 'Smartfren', brand: 'Smartfren 4G LTE', network: '4G LTE Only', callCenter: '888', website: 'smartfren.com', accentHex: '#E11D48', minDigits: 11, maxDigits: 13 },
  { prefix: '0883', operator: 'Smartfren', brand: 'Smartfren 4G LTE', network: '4G LTE Only', callCenter: '888', website: 'smartfren.com', accentHex: '#E11D48', minDigits: 11, maxDigits: 13 },
  { prefix: '0884', operator: 'Smartfren', brand: 'Smartfren 4G LTE', network: '4G LTE Only', callCenter: '888', website: 'smartfren.com', accentHex: '#E11D48', minDigits: 11, maxDigits: 13 },
  { prefix: '0885', operator: 'Smartfren', brand: 'Smartfren 4G LTE', network: '4G LTE Only', callCenter: '888', website: 'smartfren.com', accentHex: '#E11D48', minDigits: 11, maxDigits: 13 },
  { prefix: '0886', operator: 'Smartfren', brand: 'Smartfren 4G LTE', network: '4G LTE Only', callCenter: '888', website: 'smartfren.com', accentHex: '#E11D48', minDigits: 11, maxDigits: 13 },
  { prefix: '0887', operator: 'Smartfren', brand: 'Smartfren 4G LTE', network: '4G LTE Only', callCenter: '888', website: 'smartfren.com', accentHex: '#E11D48', minDigits: 11, maxDigits: 13 },
  { prefix: '0888', operator: 'Smartfren', brand: 'Smartfren 4G LTE', network: '4G LTE Only', callCenter: '888', website: 'smartfren.com', accentHex: '#E11D48', minDigits: 11, maxDigits: 13 },
  { prefix: '0889', operator: 'Smartfren', brand: 'Smartfren 4G LTE', network: '4G LTE Only', callCenter: '888', website: 'smartfren.com', accentHex: '#E11D48', minDigits: 11, maxDigits: 13 },

  // Khusus / Lainnya
  { prefix: '0868', operator: 'PSN (Pasifik Satelit Nusantara)', brand: 'Byru / PASTI Satelit', network: 'Satelit L-Band', callCenter: '021-89908111', website: 'psn.co.id', accentHex: '#0F766E', minDigits: 10, maxDigits: 12 },
  { prefix: '0828', operator: 'Net1 Indonesia (Historis)', brand: 'Net1 / Ceria CDMA 450', network: 'Legacy 4G 450MHz', callCenter: '-', website: '-', accentHex: '#64748B', minDigits: 10, maxDigits: 12 },
];

export interface HlrRegionMatch {
  regionName: string;
  cityHub: string;
  province: string;
  timezone: TimezoneID;
  lat: number;
  lng: number;
  confidence: 'Tinggi (HLR Blok Kota)' | 'Sedang (HLR Regional)' | 'Nasional (Distribusi Terpusat)';
}

interface HlrRule {
  prefixes: string[];
  regionName: string;
  cityHub: string;
  province: string;
  timezone: TimezoneID;
  lat: number;
  lng: number;
}

const HLR_REGION_HUBS: Record<string, Omit<HlrRule, 'prefixes'>> = {
  jabodetabek: {
    regionName: 'Jabodetabek & Banten',
    cityHub: 'Jakarta',
    province: 'DKI Jakarta / Banten',
    timezone: 'WIB',
    lat: -6.2088,
    lng: 106.8456,
  },
  jabar: {
    regionName: 'Jawa Barat',
    cityHub: 'Bandung',
    province: 'Jawa Barat',
    timezone: 'WIB',
    lat: -6.9175,
    lng: 107.6191,
  },
  jateng: {
    regionName: 'Jawa Tengah & DI Yogyakarta',
    cityHub: 'Semarang / Yogyakarta',
    province: 'Jawa Tengah / DIY',
    timezone: 'WIB',
    lat: -7.25,
    lng: 110.4,
  },
  jatim: {
    regionName: 'Jawa Timur',
    cityHub: 'Surabaya / Malang',
    province: 'Jawa Timur',
    timezone: 'WIB',
    lat: -7.2575,
    lng: 112.7521,
  },
  sumbagut: {
    regionName: 'Sumatera Bagian Utara (Sumut & Aceh)',
    cityHub: 'Medan',
    province: 'Sumatera Utara / Aceh',
    timezone: 'WIB',
    lat: 3.5952,
    lng: 98.6722,
  },
  sumbagteng: {
    regionName: 'Sumatera Bagian Tengah (Riau, Kepri, Sumbar)',
    cityHub: 'Pekanbaru / Batam / Padang',
    province: 'Riau / Kepri / Sumbar',
    timezone: 'WIB',
    lat: 0.5071,
    lng: 101.4478,
  },
  sumbagsel: {
    regionName: 'Sumatera Bagian Selatan (Sumsel, Lampung, Jambi)',
    cityHub: 'Palembang / Bandar Lampung',
    province: 'Sumatera Selatan / Lampung',
    timezone: 'WIB',
    lat: -2.9761,
    lng: 104.7754,
  },
  kalimantan: {
    regionName: 'Kalimantan',
    cityHub: 'Balikpapan / Banjarmasin / Pontianak',
    province: 'Kalimantan',
    timezone: 'WITA',
    lat: -1.2379,
    lng: 116.8529,
  },
  sulawesi: {
    regionName: 'Sulawesi',
    cityHub: 'Makassar / Manado',
    province: 'Sulawesi',
    timezone: 'WITA',
    lat: -5.1477,
    lng: 119.4327,
  },
  balinusra: {
    regionName: 'Bali & Nusa Tenggara',
    cityHub: 'Denpasar / Mataram / Kupang',
    province: 'Bali / NTB / NTT',
    timezone: 'WITA',
    lat: -8.6705,
    lng: 115.2126,
  },
  malukupapua: {
    regionName: 'Maluku & Papua',
    cityHub: 'Ambon / Jayapura / Sorong',
    province: 'Maluku / Papua',
    timezone: 'WIT',
    lat: -2.5916,
    lng: 140.669,
  },
};

// Authentic Indonesian HLR block patterns (6-digit prefixes)
const HLR_BLOCK_MAP: Array<{ block: string; hub: keyof typeof HLR_REGION_HUBS }> = [
  // Telkomsel 0811 / 0812 / 0813 / 0821 / 0822 / 0852 / 0853
  { block: '08111', hub: 'jabodetabek' },
  { block: '08118', hub: 'jabodetabek' },
  { block: '08119', hub: 'jabodetabek' },
  { block: '08112', hub: 'jabar' },
  { block: '08113', hub: 'jatim' },
  { block: '08114', hub: 'sulawesi' },
  { block: '08115', hub: 'kalimantan' },
  { block: '08116', hub: 'sumbagut' },
  { block: '08117', hub: 'sumbagsel' },

  { block: '081210', hub: 'jabodetabek' },
  { block: '081211', hub: 'jabodetabek' },
  { block: '081212', hub: 'jabodetabek' },
  { block: '081213', hub: 'jabodetabek' },
  { block: '081218', hub: 'jabodetabek' },
  { block: '081219', hub: 'jabodetabek' },
  { block: '08128', hub: 'jabodetabek' },
  { block: '08129', hub: 'jabodetabek' },
  { block: '081220', hub: 'jabar' },
  { block: '081221', hub: 'jabar' },
  { block: '081222', hub: 'jabar' },
  { block: '081223', hub: 'jabar' },
  { block: '081224', hub: 'jabar' },
  { block: '081225', hub: 'jateng' },
  { block: '081226', hub: 'jateng' },
  { block: '081227', hub: 'jateng' },
  { block: '081228', hub: 'jateng' },
  { block: '081229', hub: 'jateng' },
  { block: '081230', hub: 'jatim' },
  { block: '081231', hub: 'jatim' },
  { block: '081232', hub: 'jatim' },
  { block: '081233', hub: 'jatim' },
  { block: '081234', hub: 'jatim' },
  { block: '081235', hub: 'jatim' },
  { block: '081236', hub: 'balinusra' },
  { block: '081237', hub: 'balinusra' },
  { block: '081238', hub: 'balinusra' },
  { block: '081239', hub: 'balinusra' },
  { block: '081240', hub: 'malukupapua' },
  { block: '081241', hub: 'sulawesi' },
  { block: '081242', hub: 'sulawesi' },
  { block: '081243', hub: 'sulawesi' },
  { block: '081244', hub: 'sulawesi' },
  { block: '081245', hub: 'sulawesi' },
  { block: '081247', hub: 'malukupapua' },
  { block: '081248', hub: 'malukupapua' },
  { block: '081250', hub: 'kalimantan' },
  { block: '081251', hub: 'kalimantan' },
  { block: '081252', hub: 'kalimantan' },
  { block: '081253', hub: 'kalimantan' },
  { block: '081254', hub: 'kalimantan' },
  { block: '081255', hub: 'kalimantan' },
  { block: '081256', hub: 'kalimantan' },
  { block: '081257', hub: 'kalimantan' },
  { block: '081258', hub: 'kalimantan' },
  { block: '081260', hub: 'sumbagut' },
  { block: '081261', hub: 'sumbagut' },
  { block: '081262', hub: 'sumbagut' },
  { block: '081263', hub: 'sumbagut' },
  { block: '081264', hub: 'sumbagut' },
  { block: '081265', hub: 'sumbagut' },
  { block: '081266', hub: 'sumbagteng' },
  { block: '081267', hub: 'sumbagteng' },
  { block: '081268', hub: 'sumbagteng' },
  { block: '081269', hub: 'sumbagteng' },
  { block: '081270', hub: 'sumbagsel' },
  { block: '081271', hub: 'sumbagsel' },
  { block: '081272', hub: 'sumbagsel' },
  { block: '081273', hub: 'sumbagsel' },
  { block: '081274', hub: 'sumbagsel' },
  { block: '081275', hub: 'sumbagteng' },
  { block: '081276', hub: 'sumbagteng' },
  { block: '081277', hub: 'sumbagteng' },
  { block: '081278', hub: 'sumbagsel' },
  { block: '081279', hub: 'sumbagsel' },

  // 0813
  { block: '08131', hub: 'jabodetabek' },
  { block: '08138', hub: 'jabodetabek' },
  { block: '08139', hub: 'jabodetabek' },
  { block: '081320', hub: 'jabar' },
  { block: '081321', hub: 'jabar' },
  { block: '081322', hub: 'jabar' },
  { block: '081323', hub: 'jabar' },
  { block: '081324', hub: 'jabar' },
  { block: '081325', hub: 'jateng' },
  { block: '081326', hub: 'jateng' },
  { block: '081327', hub: 'jateng' },
  { block: '081328', hub: 'jateng' },
  { block: '081329', hub: 'jateng' },
  { block: '081330', hub: 'jatim' },
  { block: '081331', hub: 'jatim' },
  { block: '081332', hub: 'jatim' },
  { block: '081333', hub: 'jatim' },
  { block: '081334', hub: 'jatim' },
  { block: '081335', hub: 'jatim' },
  { block: '081337', hub: 'balinusra' },
  { block: '081338', hub: 'balinusra' },
  { block: '081339', hub: 'balinusra' },
  { block: '081340', hub: 'malukupapua' },
  { block: '081341', hub: 'sulawesi' },
  { block: '081342', hub: 'sulawesi' },
  { block: '081343', hub: 'sulawesi' },
  { block: '081344', hub: 'malukupapua' },
  { block: '081345', hub: 'kalimantan' },
  { block: '081346', hub: 'kalimantan' },
  { block: '081347', hub: 'kalimantan' },
  { block: '081348', hub: 'kalimantan' },
  { block: '081349', hub: 'kalimantan' },
  { block: '081350', hub: 'kalimantan' },
  { block: '081351', hub: 'kalimantan' },
  { block: '081352', hub: 'kalimantan' },
  { block: '081354', hub: 'sulawesi' },
  { block: '081355', hub: 'sulawesi' },
  { block: '081356', hub: 'sulawesi' },
  { block: '081357', hub: 'jatim' },
  { block: '081358', hub: 'jatim' },
  { block: '081360', hub: 'sumbagut' },
  { block: '081361', hub: 'sumbagut' },
  { block: '081362', hub: 'sumbagut' },
  { block: '081363', hub: 'sumbagteng' },
  { block: '081364', hub: 'sumbagteng' },
  { block: '081365', hub: 'sumbagteng' },
  { block: '081366', hub: 'sumbagsel' },
  { block: '081367', hub: 'sumbagsel' },
  { block: '081368', hub: 'sumbagsel' },
  { block: '081369', hub: 'sumbagsel' },
  { block: '081370', hub: 'sumbagut' },
  { block: '081371', hub: 'sumbagteng' },
  { block: '081372', hub: 'sumbagteng' },
  { block: '081373', hub: 'sumbagsel' },
  { block: '081374', hub: 'sumbagteng' },
  { block: '081375', hub: 'sumbagut' },
  { block: '081376', hub: 'sumbagut' },
  { block: '081377', hub: 'sumbagsel' },
  { block: '081378', hub: 'sumbagteng' },
  { block: '081379', hub: 'sumbagsel' },

  // 0821 / 0822 / 0823 / 0852 / 0853
  { block: '08211', hub: 'jabodetabek' },
  { block: '08212', hub: 'jabar' },
  { block: '08213', hub: 'jateng' },
  { block: '08214', hub: 'jatim' },
  { block: '08215', hub: 'kalimantan' },
  { block: '08216', hub: 'sumbagut' },
  { block: '08217', hub: 'sumbagteng' },
  { block: '08218', hub: 'sumbagsel' },
  { block: '08219', hub: 'sulawesi' },
  { block: '08221', hub: 'jabodetabek' },
  { block: '08222', hub: 'jateng' },
  { block: '08223', hub: 'jatim' },
  { block: '08224', hub: 'jatim' },
  { block: '08225', hub: 'kalimantan' },
  { block: '08226', hub: 'sumbagut' },
  { block: '08227', hub: 'sumbagut' },
  { block: '08228', hub: 'sumbagteng' },
  { block: '08229', hub: 'sulawesi' },
  { block: '08521', hub: 'jabodetabek' },
  { block: '08522', hub: 'jabar' },
  { block: '08523', hub: 'jatim' },
  { block: '08524', hub: 'kalimantan' },
  { block: '08525', hub: 'sulawesi' },
  { block: '08526', hub: 'sumbagut' },
  { block: '08527', hub: 'sumbagsel' },
  { block: '08528', hub: 'jabodetabek' },
  { block: '08529', hub: 'jateng' },
  { block: '08531', hub: 'jabodetabek' },
  { block: '08532', hub: 'jabar' },
  { block: '08533', hub: 'jatim' },
  { block: '08534', hub: 'sulawesi' },
  { block: '08535', hub: 'kalimantan' },
  { block: '08536', hub: 'sumbagut' },
  { block: '08537', hub: 'sumbagsel' },
  { block: '08538', hub: 'sumbagsel' },
  { block: '08539', hub: 'sulawesi' },

  // Indosat 0856 / 0857 / 0815 / 0816
  { block: '08561', hub: 'jabodetabek' },
  { block: '08562', hub: 'jabar' },
  { block: '08563', hub: 'jatim' },
  { block: '08564', hub: 'jateng' },
  { block: '08565', hub: 'kalimantan' },
  { block: '08566', hub: 'sumbagsel' },
  { block: '08567', hub: 'jabodetabek' },
  { block: '08568', hub: 'jabodetabek' },
  { block: '08569', hub: 'jabodetabek' },
  { block: '08571', hub: 'jabodetabek' },
  { block: '08572', hub: 'jateng' },
  { block: '08573', hub: 'jatim' },
  { block: '08574', hub: 'jateng' },
  { block: '08575', hub: 'kalimantan' },
  { block: '08576', hub: 'sumbagsel' },
  { block: '08577', hub: 'jabodetabek' },
  { block: '08578', hub: 'jabodetabek' },
  { block: '08579', hub: 'jabar' },
  { block: '08151', hub: 'jabodetabek' },
  { block: '08158', hub: 'jabodetabek' },
  { block: '08159', hub: 'jabodetabek' },
  { block: '08157', hub: 'jabar' },
  { block: '08156', hub: 'jateng' },
  { block: '08155', hub: 'jatim' },

  // XL 0817 / 0818 / 0819 / 0877 / 0878
  { block: '08170', hub: 'jabodetabek' },
  { block: '08171', hub: 'jabodetabek' },
  { block: '08172', hub: 'jabar' },
  { block: '08174', hub: 'jateng' },
  { block: '08175', hub: 'jatim' },
  { block: '08176', hub: 'jabodetabek' },
  { block: '08177', hub: 'jabodetabek' },
  { block: '08178', hub: 'jabodetabek' },
  { block: '08179', hub: 'jabodetabek' },
  { block: '08777', hub: 'jabodetabek' },
  { block: '08778', hub: 'jabodetabek' },
  { block: '08788', hub: 'jabodetabek' },
  { block: '08787', hub: 'jabodetabek' },
  { block: '08782', hub: 'jabar' },
  { block: '08783', hub: 'jateng' },
  { block: '08785', hub: 'jatim' },
  { block: '08771', hub: 'jabar' },
  { block: '08772', hub: 'jabar' },
  { block: '08773', hub: 'jateng' },
  { block: '08774', hub: 'jateng' },
  { block: '08775', hub: 'jatim' },
  { block: '08776', hub: 'balinusra' },
];

export function resolveHlrRegion(nationalNumber: string): HlrRegionMatch {
  // Match longest block first (6 digits then 5 digits)
  for (const len of [6, 5]) {
    const candidate = nationalNumber.slice(0, len);
    const hit = HLR_BLOCK_MAP.find((item) => item.block === candidate);
    if (hit) {
      const hub = HLR_REGION_HUBS[hit.hub];
      return {
        ...hub,
        confidence: len === 6 ? 'Tinggi (HLR Blok Kota)' : 'Sedang (HLR Regional)',
      };
    }
  }

  // Fallback for newer digital / distributed SIM allocations (e.g. by.U 08515+, Tri 0895+, Smartfren 0881+)
  return {
    regionName: 'Distribusi Nasional (Alokasi Terpusat)',
    cityHub: 'Jakarta (Pusat Registrasi)',
    province: 'Nasional Indonesia',
    timezone: 'WIB',
    lat: -6.2088,
    lng: 106.8456,
    confidence: 'Nasional (Distribusi Terpusat)',
  };
}

export interface OfficialNumberEntry {
  number: string;
  name: string;
  category: 'Darurat Nasional' | 'Layanan Publik & BUMN' | 'Perbankan Resmi' | 'Bebas Pulsa / Korporat';
  note: string;
}

export const OFFICIAL_NUMBERS: OfficialNumberEntry[] = [
  { number: '110', name: 'Kepolisian Negara RI (Polri)', category: 'Darurat Nasional', note: 'Layanan darurat kepolisian 24 jam bebas pulsa.' },
  { number: '112', name: 'Layanan Darurat Nasional Kominfo', category: 'Darurat Nasional', note: 'Nomor panggilan darurat terpadu di kabupaten/kota Indonesia.' },
  { number: '113', name: 'Pemadam Kebakaran (Damkar)', category: 'Darurat Nasional', note: 'Panggilan darurat kebakaran dan penyelamatan.' },
  { number: '115', name: 'BASARNAS (SAR Nasional)', category: 'Darurat Nasional', note: 'Badan Nasional Pencarian dan Pertolongan.' },
  { number: '118', name: 'Ambulans & Gawat Darurat Medis', category: 'Darurat Nasional', note: 'Layanan ambulans darurat rumah sakit.' },
  { number: '119', name: 'SPGDT Kemenkes RI', category: 'Darurat Nasional', note: 'Sistem Penanggulangan Gawat Darurat Terpadu.' },
  { number: '123', name: 'Contact Center PLN', category: 'Layanan Publik & BUMN', note: 'Pengaduan gangguan listrik dan layanan PLN (kode area + 123).' },
  { number: '147', name: 'Telkom Indonesia / IndiHome', category: 'Layanan Publik & BUMN', note: 'Layanan pelanggan telepon rumah dan IndiHome.' },
  { number: '121', name: 'Contact Center KAI', category: 'Layanan Publik & BUMN', note: 'Informasi tiket dan layanan PT Kereta Api Indonesia.' },
  { number: '135', name: 'Pertamina Call Center', category: 'Layanan Publik & BUMN', note: 'Layanan informasi dan pengaduan PT Pertamina.' },
  { number: '175', name: 'BPJS Ketenagakerjaan', category: 'Layanan Publik & BUMN', note: 'Pusat layanan informasi BPJS Ketenagakerjaan.' },
  { number: '1500454', name: 'BPJS Kesehatan Care Center', category: 'Layanan Publik & BUMN', note: 'Layanan resmi kepesertaan JKN-KIS.' },
  { number: '1500567', name: 'Halo Kemenkes', category: 'Layanan Publik & BUMN', note: 'Layanan informasi Kementerian Kesehatan RI.' },
  { number: '1500888', name: 'Halo BCA', category: 'Perbankan Resmi', note: 'Call center resmi Bank Central Asia (waspada nomor 08xx yang mengaku Halo BCA).' },
  { number: '14017', name: 'Contact BRI', category: 'Perbankan Resmi', note: 'Call center resmi Bank Rakyat Indonesia (alternatif: 1500017).' },
  { number: '1500017', name: 'Contact BRI', category: 'Perbankan Resmi', note: 'Call center resmi Bank Rakyat Indonesia.' },
  { number: '14000', name: 'Mandiri Call', category: 'Perbankan Resmi', note: 'Call center resmi Bank Mandiri.' },
  { number: '1500046', name: 'BNI Call', category: 'Perbankan Resmi', note: 'Call center resmi Bank Negara Indonesia.' },
  { number: '14040', name: 'BSI Call', category: 'Perbankan Resmi', note: 'Call center resmi Bank Syariah Indonesia.' },
  { number: '14041', name: 'CIMB Niaga Call Center', category: 'Perbankan Resmi', note: 'Call center resmi Bank CIMB Niaga.' },
  { number: '1500286', name: 'BTN Call', category: 'Perbankan Resmi', note: 'Call center resmi Bank Tabungan Negara.' },
  { number: '1500090', name: 'Hello Danamon', category: 'Perbankan Resmi', note: 'Call center resmi Bank Danamon.' },
  { number: '1500111', name: 'PermataTel', category: 'Perbankan Resmi', note: 'Call center resmi Bank Permata.' },
  { number: '1500365', name: 'Jenius / SMBC Indonesia Help', category: 'Perbankan Resmi', note: 'Call center resmi Jenius / Bank SMBC Indonesia.' },
  { number: '1500999', name: 'Tanya OCBC', category: 'Perbankan Resmi', note: 'Call center resmi Bank OCBC Indonesia.' },
  { number: '188', name: 'Call Center Telkomsel', category: 'Bebas Pulsa / Korporat', note: 'Layanan pelanggan resmi Telkomsel.' },
  { number: '185', name: 'Call Center Indosat IM3', category: 'Bebas Pulsa / Korporat', note: 'Layanan pelanggan resmi Indosat Ooredoo Hutchison.' },
  { number: '817', name: 'Call Center XL Axiata', category: 'Bebas Pulsa / Korporat', note: 'Layanan pelanggan resmi XL Axiata.' },
  { number: '888', name: 'Call Center Smartfren', category: 'Bebas Pulsa / Korporat', note: 'Layanan pelanggan resmi Smartfren.' },
];
