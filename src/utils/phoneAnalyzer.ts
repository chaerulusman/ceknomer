import { AreaCodeEntry, INDONESIA_AREA_CODES, TimezoneID } from '../data/areaCodes';
import {
  CITY_POSTAL_META,
  DetailedAddressMatch,
  HLR_DETAILED_SUBHUBS,
  OFFICIAL_DETAILED_ADDRESSES,
  PSTN_EXCHANGE_RULES,
} from '../data/detailedAddresses';
import {
  MOBILE_PREFIXES,
  MobilePrefixInfo,
  OFFICIAL_NUMBERS,
  OfficialNumberEntry,
  resolveHlrRegion,
} from '../data/indonesiaTelecom';

export type NumberCategory =
  | 'mobile'
  | 'landline'
  | 'toll_free'
  | 'official_shortcode'
  | 'foreign'
  | 'invalid';

export interface AnalyzedPhone {
  rawInput: string;
  normalizedNational: string;
  e164: string;
  internationalFormatted: string;
  nationalFormatted: string;
  rfc3966: string;
  digitCount: number;
  isValid: boolean;
  validationNotes: string[];
  category: NumberCategory;
  categoryLabel: string;
  operator: string;
  brand: string;
  network: string;
  operatorCallCenter?: string;
  operatorWebsite?: string;
  accentHex: string;
  prefixUsed: string;
  regionName: string;
  cityHub: string;
  province: string;
  island?: string;
  coverageDetail: string;
  locationAccuracy: 'Alamat Kantor Resmi (Jalan)' | 'Akurat (Sentral STO / Kecamatan)' | 'Akurat (Kode Area Tetap)' | 'Estimasi HLR (Registrasi Awal)' | 'Nasional / Layanan Pusat' | 'Luar Negeri / Tidak Dikenal';
  timezone: TimezoneID;
  lat: number;
  lng: number;
  dmsCoordinates: string;
  detailedAddress: DetailedAddressMatch;
  officialMatch?: OfficialNumberEntry;
  areaCodeMatch?: AreaCodeEntry;
  mobilePrefixMatch?: MobilePrefixInfo;
  riskFlags: string[];
  whatsappUrl: string | null;
  googleOsintUrl: string;
  googleAddressOsintUrl: string;
  googleMapsUrl: string;
  openStreetMapUrl: string;
}

const FOREIGN_COUNTRY_HINTS: Array<{ code: string; country: string }> = [
  { code: '65', country: 'Singapura (+65)' },
  { code: '60', country: 'Malaysia (+60)' },
  { code: '66', country: 'Thailand (+66)' },
  { code: '63', country: 'Filipina (+63)' },
  { code: '61', country: 'Australia (+61)' },
  { code: '81', country: 'Jepang (+81)' },
  { code: '82', country: 'Korea Selatan (+82)' },
  { code: '86', country: 'Tiongkok (+86)' },
  { code: '91', country: 'India (+91)' },
  { code: '44', country: 'Inggris (+44)' },
  { code: '1', country: 'Amerika Serikat / Kanada (+1)' },
];

function formatGroupedDigits(digits: string, prefixLen: number): string {
  const head = digits.slice(0, prefixLen);
  const rest = digits.slice(prefixLen);
  if (!rest) return head;
  if (rest.length <= 4) return `${head}-${rest}`;
  if (rest.length <= 8) return `${head}-${rest.slice(0, 4)}-${rest.slice(4)}`;
  return `${head}-${rest.slice(0, 4)}-${rest.slice(4, 8)}-${rest.slice(8)}`;
}

export function formatDMS(lat: number, lng: number): string {
  const toDms = (val: number, pos: string, neg: string) => {
    const dir = val >= 0 ? pos : neg;
    const abs = Math.abs(val);
    const deg = Math.floor(abs);
    const minFloat = (abs - deg) * 60;
    const min = Math.floor(minFloat);
    const sec = ((minFloat - min) * 60).toFixed(1);
    return `${deg}°${String(min).padStart(2, '0')}'${sec.padStart(4, '0')}"${dir}`;
  };
  return `${toDms(lat, 'LU', 'LS')} · ${toDms(lng, 'BT', 'BB')}`;
}

export function getTimezoneTime(tz: TimezoneID): { offset: string; timeStr: string; iana: string } {
  const map: Record<TimezoneID, { offset: string; iana: string }> = {
    WIB: { offset: 'UTC+7', iana: 'Asia/Jakarta' },
    WITA: { offset: 'UTC+8', iana: 'Asia/Makassar' },
    WIT: { offset: 'UTC+9', iana: 'Asia/Jayapura' },
  };
  const info = map[tz];
  try {
    const timeStr = new Intl.DateTimeFormat('id-ID', {
      timeZone: info.iana,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
    return { ...info, timeStr };
  } catch {
    return { ...info, timeStr: '--:--:--' };
  }
}

function buildMapUrls(lat: number, lng: number, zoom = 14) {
  return {
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
    openStreetMapUrl: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=${zoom}/${lat}/${lng}`,
  };
}

function resolveDetailedPstnAddress(areaMatch: AreaCodeEntry, subscriberPart: string): DetailedAddressMatch {
  // 1. Check specific local STO exchange rule (3-digit then 2-digit prefix)
  const candidates = [subscriberPart.slice(0, 3), subscriberPart.slice(0, 2)];
  for (const ex of candidates) {
    const rule = PSTN_EXCHANGE_RULES.find(
      (r) => r.areaCode === areaMatch.code && r.exchangePrefixes.includes(ex)
    );
    if (rule) {
      return {
        levelLabel: `Sentral Telepon Otomat (Blok ${areaMatch.code}-${ex}xx)`,
        streetOrFacility: rule.streetOrFacility,
        subdistrict: rule.subdistrict,
        district: rule.district,
        city: rule.city,
        province: rule.province,
        postalCode: rule.postalCode,
        stoOrNode: rule.stoOrNode,
        radiusKm: rule.radiusKm,
        lat: rule.lat,
        lng: rule.lng,
        precisionType: 'Sentral Lokal PSTN / STO (Presisi Kecamatan)',
      };
    }
  }

  // 2. Fallback to City/Kabupaten Postal Meta
  const cityMeta = CITY_POSTAL_META[areaMatch.code];
  return {
    levelLabel: `Area Kode Telepon Tetap ${areaMatch.code}`,
    streetOrFacility: `Wilayah Layanan Sentral ${areaMatch.city}`,
    subdistrict: cityMeta ? cityMeta.subdistrict : areaMatch.coverage,
    district: cityMeta ? cityMeta.district : `Kecamatan di wilayah ${areaMatch.city}`,
    city: areaMatch.city,
    province: areaMatch.province,
    postalCode: cityMeta ? cityMeta.postalCode : 'Kode Pos Lokal Wilayah',
    stoOrNode: cityMeta ? cityMeta.stoOrNode : `STO Utama ${areaMatch.city}`,
    radiusKm: 12,
    lat: areaMatch.lat,
    lng: areaMatch.lng,
    precisionType: 'Kota / Kabupaten PSTN (Presisi Wilayah)',
  };
}

function resolveDetailedMobileAddress(digits: string, hlrFallback: ReturnType<typeof resolveHlrRegion>): DetailedAddressMatch {
  for (const len of [6, 5]) {
    const sub = digits.slice(0, len);
    const match = HLR_DETAILED_SUBHUBS.find((h) => h.blockPrefixes.includes(sub));
    if (match) {
      return {
        levelLabel: `Blok HLR Seluler (${sub}xxxxxx)`,
        streetOrFacility: match.streetOrFacility,
        subdistrict: match.subdistrict,
        district: match.district,
        city: match.city,
        province: match.province,
        postalCode: match.postalCode,
        stoOrNode: match.stoOrNode,
        radiusKm: match.radiusKm,
        lat: match.lat,
        lng: match.lng,
        precisionType: 'Sub-Blok HLR Seluler (Presisi Kota/Hub)',
      };
    }
  }

  return {
    levelLabel: `Alokasi Nasional (${digits.slice(0, 4)}xxxxxx)`,
    streetOrFacility: 'Gerbang Registrasi Nasional / SIM Digital Terpusat',
    subdistrict: 'Distribusi Seluruh Wilayah Indonesia',
    district: 'Hub Pusat Jakarta (Registrasi Terpusat)',
    city: hlrFallback.cityHub,
    province: hlrFallback.province,
    postalCode: '10110 – 12950 (Hub Pusat)',
    stoOrNode: 'Core HLR Nasional',
    radiusKm: 80,
    lat: hlrFallback.lat,
    lng: hlrFallback.lng,
    precisionType: 'Sub-Blok HLR Seluler (Presisi Kota/Hub)',
  };
}

export function analyzeIndonesianPhone(input: string): AnalyzedPhone {
  const rawInput = input.trim();
  const hasPlus = rawInput.startsWith('+');
  let digits = rawInput.replace(/\D/g, '');

  if (digits.startsWith('0062')) {
    digits = '0' + digits.slice(4);
  } else if (digits.startsWith('62') && digits.length >= 9) {
    digits = '0' + digits.slice(2);
  } else if (hasPlus && !digits.startsWith('62')) {
    const foreignMatch = FOREIGN_COUNTRY_HINTS.find((f) => digits.startsWith(f.code));
    const countryLabel = foreignMatch ? foreignMatch.country : `Kode Negara +${digits.slice(0, 3)}`;
    const maps = buildMapUrls(-6.2088, 106.8456, 5);
    return {
      rawInput,
      normalizedNational: '+' + digits,
      e164: '+' + digits,
      internationalFormatted: '+' + digits,
      nationalFormatted: '+' + digits,
      rfc3966: `tel:+${digits}`,
      digitCount: digits.length,
      isValid: false,
      validationNotes: [`Nomor terdeteksi berasal dari luar Indonesia (${countryLabel}).`],
      category: 'foreign',
      categoryLabel: 'Nomor Internasional (Non-Indonesia)',
      operator: countryLabel,
      brand: 'Operator Luar Negeri',
      network: 'Internasional',
      accentHex: '#64748B',
      prefixUsed: '+' + digits.slice(0, 2),
      regionName: countryLabel,
      cityHub: 'Luar Negeri',
      province: 'Non-Indonesia',
      coverageDetail: 'Bukan bagian dari rencana penomoran telekomunikasi Indonesia (+62).',
      locationAccuracy: 'Luar Negeri / Tidak Dikenal',
      timezone: 'WIB',
      lat: -6.2088,
      lng: 106.8456,
      dmsCoordinates: formatDMS(-6.2088, 106.8456),
      detailedAddress: {
        levelLabel: 'Wilayah Internasional',
        streetOrFacility: `Di luar yurisdiksi alamat Indonesia (${countryLabel})`,
        subdistrict: '-',
        district: '-',
        city: 'Luar Negeri',
        province: countryLabel,
        postalCode: '-',
        stoOrNode: 'International Gateway',
        radiusKm: 100,
        lat: -6.2088,
        lng: 106.8456,
        precisionType: 'Sub-Blok HLR Seluler (Presisi Kota/Hub)',
      },
      riskFlags: ['Nomor berasal dari kode negara non-+62; berhati-hati jika mengatasnamakan instansi Indonesia.'],
      whatsappUrl: digits.length >= 8 ? `https://wa.me/${digits}` : null,
      googleOsintUrl: `https://www.google.com/search?q=${encodeURIComponent(`"+${digits}"`)}`,
      googleAddressOsintUrl: `https://www.google.com/search?q=${encodeURIComponent(`"+${digits}" ("alamat" OR "address" OR "location")`)}`,
      ...maps,
    };
  } else if (!digits.startsWith('0') && digits.startsWith('8') && digits.length >= 9 && digits.length <= 12) {
    digits = '0' + digits;
  }

  // 1. Official Shortcodes & Call Centers
  const strippedAreaOfficial = digits.startsWith('021') && digits.length >= 8 ? digits.slice(3) : digits;
  const officialMatch = OFFICIAL_NUMBERS.find(
    (item) => item.number === digits || item.number === strippedAreaOfficial
  );

  if (officialMatch) {
    const e164 = digits.startsWith('0') ? `+62${digits.slice(1)}` : `+62${digits}`;
    const officialAddr: DetailedAddressMatch = OFFICIAL_DETAILED_ADDRESSES[officialMatch.number] ?? {
      levelLabel: `Layanan Resmi ${officialMatch.category}`,
      streetOrFacility: `${officialMatch.name} (Pusat Layanan Nasional)`,
      subdistrict: 'Kawasan Bisnis / Pemerintahan Pusat',
      district: 'Jakarta Pusat / Jakarta Selatan',
      city: 'DKI Jakarta',
      province: 'DKI Jakarta',
      postalCode: '10110 – 12950',
      stoOrNode: `${officialMatch.name} (${officialMatch.number})`,
      radiusKm: 0.5,
      lat: -6.2088,
      lng: 106.8456,
      precisionType: 'Alamat Kantor Resmi (Presisi Jalan)',
    };
    const maps = buildMapUrls(officialAddr.lat, officialAddr.lng, 16);

    return {
      rawInput,
      normalizedNational: digits,
      e164,
      internationalFormatted: digits.startsWith('0') ? `+62 ${digits.slice(1)}` : digits,
      nationalFormatted: digits,
      rfc3966: `tel:${e164}`,
      digitCount: digits.length,
      isValid: true,
      validationNotes: ['Cocok dengan basis data nomor panggilan resmi / darurat di Indonesia.'],
      category: 'official_shortcode',
      categoryLabel: officialMatch.category,
      operator: officialMatch.name,
      brand: officialMatch.category,
      network: 'Jaringan Layanan Resmi / PSTN',
      accentHex: '#16A34A',
      prefixUsed: officialMatch.number,
      regionName: officialAddr.city,
      cityHub: officialAddr.district,
      province: officialAddr.province,
      coverageDetail: officialMatch.note,
      locationAccuracy: OFFICIAL_DETAILED_ADDRESSES[officialMatch.number]
        ? 'Alamat Kantor Resmi (Jalan)'
        : 'Nasional / Layanan Pusat',
      timezone: 'WIB',
      lat: officialAddr.lat,
      lng: officialAddr.lng,
      dmsCoordinates: formatDMS(officialAddr.lat, officialAddr.lng),
      detailedAddress: officialAddr,
      officialMatch,
      riskFlags: [],
      whatsappUrl: null,
      googleOsintUrl: `https://www.google.com/search?q=${encodeURIComponent(`"${officialMatch.number}" "${officialMatch.name}"`)}`,
      googleAddressOsintUrl: `https://www.google.com/search?q=${encodeURIComponent(`"${officialMatch.name}" alamat kantor pusat`)}`,
      ...maps,
    };
  }

  // 2. Toll-Free / Shared Cost / Premium
  if (/^080[0479]/.test(digits)) {
    const code4 = digits.slice(0, 4);
    const serviceMap: Record<string, { label: string; desc: string; risk?: string }> = {
      '0800': {
        label: 'Bebas Pulsa (Toll-Free)',
        desc: 'Biaya panggilan ditanggung penuh oleh pemilik layanan/korporasi.',
      },
      '0804': {
        label: 'Layanan Akses Nasional (Shared Cost)',
        desc: 'Nomor korporasi/call center nasional dengan tarif lokal.',
      },
      '0807': {
        label: 'Nomor Akses Internet / Korporat',
        desc: 'Nomor layanan akses terpadu nasional.',
      },
      '0809': {
        label: 'Layanan Tarif Premium',
        desc: 'Nomor berbayar tarif khusus per menit.',
        risk: 'Nomor 0809 mengenakan tarif premium lebih tinggi dari tarif normal.',
      },
    };
    const meta = serviceMap[code4];
    const isValid = digits.length >= 9 && digits.length <= 12;
    const e164 = `+62${digits.slice(1)}`;
    const maps = buildMapUrls(-6.2305, 106.8186, 14);
    return {
      rawInput,
      normalizedNational: digits,
      e164,
      internationalFormatted: `+62 ${formatGroupedDigits(digits.slice(1), 3)}`,
      nationalFormatted: formatGroupedDigits(digits, 4),
      rfc3966: `tel:${e164}`,
      digitCount: digits.length,
      isValid,
      validationNotes: isValid
        ? ['Format layanan khusus nasional Indonesia valid.']
        : ['Panjang digit di luar standar umum layanan khusus (9–12 digit).'],
      category: 'toll_free',
      categoryLabel: meta.label,
      operator: 'Telkom Indonesia / Operator Nasional',
      brand: meta.label,
      network: 'PSTN / IN Platform',
      accentHex: '#0284C7',
      prefixUsed: code4,
      regionName: 'Nasional Indonesia',
      cityHub: 'Jakarta (Gateway Nasional)',
      province: 'Seluruh Indonesia',
      coverageDetail: meta.desc,
      locationAccuracy: 'Nasional / Layanan Pusat',
      timezone: 'WIB',
      lat: -6.2305,
      lng: 106.8186,
      dmsCoordinates: formatDMS(-6.2305, 106.8186),
      detailedAddress: {
        levelLabel: `Gateway Layanan Khusus ${code4}`,
        streetOrFacility: 'Intelligent Network (IN) Gateway Korporat Nasional',
        subdistrict: 'Kuningan Barat / Pusat Layanan Terpadu',
        district: 'Kec. Mampang Prapatan (Gateway Utama)',
        city: 'Kota Adm. Jakarta Selatan',
        province: 'DKI Jakarta (Rute Nasional)',
        postalCode: '12710',
        stoOrNode: `Platform IN ${code4} Telkom / Operator`,
        radiusKm: 25,
        lat: -6.2305,
        lng: 106.8186,
        precisionType: 'Kota / Kabupaten PSTN (Presisi Wilayah)',
      },
      riskFlags: meta.risk ? [meta.risk] : [],
      whatsappUrl: null,
      googleOsintUrl: `https://www.google.com/search?q=${encodeURIComponent(`"${digits}" OR "${formatGroupedDigits(digits, 4)}"`)}`,
      googleAddressOsintUrl: `https://www.google.com/search?q=${encodeURIComponent(`("${digits}" OR "${formatGroupedDigits(digits, 4)}") ("alamat" OR "jl." OR "kantor")`)}`,
      ...maps,
    };
  }

  // 3. Mobile Numbers (08xx)
  if (digits.startsWith('08')) {
    const prefix4 = digits.slice(0, 4);
    const mobileMatch = MOBILE_PREFIXES.find((p) => p.prefix === prefix4);
    const hlr = resolveHlrRegion(digits);
    const detailedAddress = resolveDetailedMobileAddress(digits, hlr);
    const e164 = `+62${digits.slice(1)}`;
    const nationalFormatted = formatGroupedDigits(digits, 4);
    const internationalFormatted = `+62 ${formatGroupedDigits(digits.slice(1), 3)}`;

    const minD = mobileMatch?.minDigits ?? 10;
    const maxD = mobileMatch?.maxDigits ?? 13;
    const isValid = Boolean(mobileMatch) && digits.length >= minD && digits.length <= maxD;

    const validationNotes: string[] = [];
    if (!mobileMatch) {
      validationNotes.push(`Prefiks ${prefix4} tidak terdaftar pada alokasi operator seluler resmi Indonesia.`);
    } else if (digits.length < minD) {
      validationNotes.push(`Nomor terlalu pendek (${digits.length} digit). Standar ${mobileMatch.operator} minimal ${minD} digit.`);
    } else if (digits.length > maxD) {
      validationNotes.push(`Nomor terlalu panjang (${digits.length} digit). Standar ${mobileMatch.operator} maksimal ${maxD} digit.`);
    } else {
      validationNotes.push(`Panjang digit valid (${digits.length} digit, standar ${minD}–${maxD} digit) untuk ${mobileMatch.operator}.`);
    }

    const riskFlags: string[] = [];
    if (/(\d)\1{5,}/.test(digits)) {
      riskFlags.push('Pola digit berulang tidak wajar (6+ angka sama berturut-turut); kemungkinan nomor contoh atau tidak aktif.');
    }
    if (!isValid) {
      riskFlags.push('Format atau prefiks tidak sesuai standar penomoran seluler Kominfo.');
    }

    const maps = buildMapUrls(detailedAddress.lat, detailedAddress.lng, 11);

    return {
      rawInput,
      normalizedNational: digits,
      e164,
      internationalFormatted,
      nationalFormatted,
      rfc3966: `tel:${e164}`,
      digitCount: digits.length,
      isValid,
      validationNotes,
      category: 'mobile',
      categoryLabel: 'Nomor Seluler Indonesia',
      operator: mobileMatch?.operator ?? 'Tidak Teridentifikasi',
      brand: mobileMatch?.brand ?? `Prefiks ${prefix4} tidak dikenal`,
      network: mobileMatch?.network ?? '-',
      operatorCallCenter: mobileMatch?.callCenter,
      operatorWebsite: mobileMatch?.website,
      accentHex: mobileMatch?.accentHex ?? '#64748B',
      prefixUsed: prefix4,
      regionName: hlr.regionName,
      cityHub: detailedAddress.city,
      province: detailedAddress.province,
      coverageDetail: `Estimasi lokasi registrasi awal SIM (HLR ${digits.slice(0, 6)}): ${hlr.regionName}. Alamat rumah pribadi pelanggan tidak tersedia di publik sesuai UU PDP.`,
      locationAccuracy: 'Estimasi HLR (Registrasi Awal)',
      timezone: hlr.timezone,
      lat: detailedAddress.lat,
      lng: detailedAddress.lng,
      dmsCoordinates: formatDMS(detailedAddress.lat, detailedAddress.lng),
      detailedAddress,
      mobilePrefixMatch: mobileMatch,
      riskFlags,
      whatsappUrl: isValid ? `https://wa.me/${e164.slice(1)}` : null,
      googleOsintUrl: `https://www.google.com/search?q=${encodeURIComponent(`"${digits}" OR "${e164}" OR "${nationalFormatted}"`)}`,
      googleAddressOsintUrl: `https://www.google.com/search?q=${encodeURIComponent(`("${digits}" OR "${e164}" OR "${nationalFormatted}") ("alamat" OR "jl." OR "jalan" OR "kelurahan" OR "kecamatan" OR "toko")`)}`,
      ...maps,
    };
  }

  // 4. Landline PSTN Area Codes
  const sortedAreaCodes = [...INDONESIA_AREA_CODES].sort((a, b) => b.code.length - a.code.length);
  const areaMatch = sortedAreaCodes.find((a) => digits.startsWith(a.code));

  if (areaMatch) {
    const subscriberPart = digits.slice(areaMatch.code.length);
    const detailedAddress = resolveDetailedPstnAddress(areaMatch, subscriberPart);
    const isValid = digits.length >= 8 && digits.length <= 12 && subscriberPart.length >= 5;
    const e164 = `+62${digits.slice(1)}`;
    const formattedSub =
      subscriberPart.length > 4
        ? `${subscriberPart.slice(0, 4)}-${subscriberPart.slice(4)}`
        : subscriberPart;
    const nationalFormatted = `(${areaMatch.code}) ${formattedSub}`;
    const internationalFormatted = `+62 ${areaMatch.code.slice(1)} ${formattedSub}`;

    const validationNotes: string[] = [];
    if (isValid) {
      validationNotes.push(`Kode area PSTN ${areaMatch.code} dan sentral lokal teridentifikasi untuk ${detailedAddress.city}.`);
    } else {
      validationNotes.push(`Kode area ${areaMatch.code} dikenali, namun panjang nomor pelanggan (${subscriberPart.length} digit) belum lengkap.`);
    }

    const riskFlags: string[] = [];
    if (areaMatch.code === '021' && /^(50|30|29|806)/.test(subscriberPart)) {
      riskFlags.push('Blok nomor 021-50xx/30xx/29xx/806x umumnya berupa Cloud PBX / SIP Trunking korporat yang dapat diteruskan ke lokasi mana saja.');
    }

    const maps = buildMapUrls(detailedAddress.lat, detailedAddress.lng, 14);
    const isStoLevel = detailedAddress.precisionType === 'Sentral Lokal PSTN / STO (Presisi Kecamatan)';

    return {
      rawInput,
      normalizedNational: digits,
      e164,
      internationalFormatted,
      nationalFormatted,
      rfc3966: `tel:${e164}`,
      digitCount: digits.length,
      isValid,
      validationNotes,
      category: 'landline',
      categoryLabel: 'Telepon Tetap / Kantor (PSTN)',
      operator: 'Telkom Indonesia / Operator Fixed Line (Indosat, XL, Biznet, MyRepublic)',
      brand: `PSTN Kode Area ${areaMatch.code}`,
      network: 'Fixed Wireline / VoIP SIP Trunk',
      accentHex: '#2563EB',
      prefixUsed: areaMatch.code,
      regionName: detailedAddress.city,
      cityHub: detailedAddress.district,
      province: detailedAddress.province,
      island: areaMatch.island,
      coverageDetail: `Cakupan area ${areaMatch.code}: ${areaMatch.coverage}.`,
      locationAccuracy: isStoLevel ? 'Akurat (Sentral STO / Kecamatan)' : 'Akurat (Kode Area Tetap)',
      timezone: areaMatch.timezone,
      lat: detailedAddress.lat,
      lng: detailedAddress.lng,
      dmsCoordinates: formatDMS(detailedAddress.lat, detailedAddress.lng),
      detailedAddress,
      areaCodeMatch: areaMatch,
      riskFlags,
      whatsappUrl: isValid ? `https://wa.me/${e164.slice(1)}` : null,
      googleOsintUrl: `https://www.google.com/search?q=${encodeURIComponent(`"${digits}" OR "${nationalFormatted}"`)}`,
      googleAddressOsintUrl: `https://www.google.com/search?q=${encodeURIComponent(`("${digits}" OR "${nationalFormatted}") ("alamat" OR "jl." OR "jalan" OR "gedung" OR "kantor")`)}`,
      ...maps,
    };
  }

  // 5. Fallback Invalid
  const maps = buildMapUrls(-2.5, 118, 5);
  return {
    rawInput,
    normalizedNational: digits || rawInput,
    e164: digits.startsWith('0') ? `+62${digits.slice(1)}` : `+62${digits}`,
    internationalFormatted: digits,
    nationalFormatted: digits,
    rfc3966: `tel:${digits}`,
    digitCount: digits.length,
    isValid: false,
    validationNotes: ['Format atau prefiks nomor tidak dikenali dalam rencana penomoran Indonesia (+62).'],
    category: 'invalid',
    categoryLabel: 'Format Tidak Valid / Tidak Dikenal',
    operator: 'Tidak Diketahui',
    brand: '-',
    network: '-',
    accentHex: '#DC2626',
    prefixUsed: digits.slice(0, 4) || '-',
    regionName: 'Tidak Teridentifikasi',
    cityHub: '-',
    province: '-',
    coverageDetail: 'Pastikan nomor diawali 08xx (seluler), kode area 02x–09x (telepon rumah/kantor), +62, atau kode layanan resmi.',
    locationAccuracy: 'Luar Negeri / Tidak Dikenal',
    timezone: 'WIB',
    lat: -2.5,
    lng: 118,
    dmsCoordinates: formatDMS(-2.5, 118),
    detailedAddress: {
      levelLabel: 'Tidak Teridentifikasi',
      streetOrFacility: 'Format nomor belum sesuai standar telekomunikasi Indonesia',
      subdistrict: '-',
      district: '-',
      city: '-',
      province: '-',
      postalCode: '-',
      stoOrNode: '-',
      radiusKm: 0,
      lat: -2.5,
      lng: 118,
      precisionType: 'Kota / Kabupaten PSTN (Presisi Wilayah)',
    },
    riskFlags: ['Nomor tidak valid sesuai standar Kominfo / ITU-T E.164 Indonesia.'],
    whatsappUrl: null,
    googleOsintUrl: `https://www.google.com/search?q=${encodeURIComponent(`"${rawInput}"`)}`,
    googleAddressOsintUrl: `https://www.google.com/search?q=${encodeURIComponent(`"${rawInput}" alamat`)}`,
    ...maps,
  };
}

export function extractPhoneNumbersFromText(text: string): string[] {
  const matches = text.match(/(?:\+?62|0062|0)[\d\s\-().]{6,18}\d|\b(?:110|112|113|115|118|119|121|123|135|147|175|188|185|817|888|140\d{2}|1500\d{3})\b/g);
  if (!matches) return [];
  const seen = new Set<string>();
  const results: string[] = [];
  for (const m of matches) {
    const cleaned = m.trim();
    const key = cleaned.replace(/\D/g, '').replace(/^62/, '0');
    if (key.length >= 3 && !seen.has(key)) {
      seen.add(key);
      results.push(cleaned);
    }
  }
  return results.slice(0, 100);
}
