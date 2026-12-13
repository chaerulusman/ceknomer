export type UserTrustTag = 'unmarked' | 'safe' | 'telemarketing' | 'spam';

export interface SavedPhoneNote {
  normalized: string;
  tag: UserTrustTag;
  note: string;
  updatedAt: string;
}

export interface LookupHistoryItem {
  id: string;
  rawInput: string;
  normalized: string;
  e164: string;
  operator: string;
  regionName: string;
  categoryLabel: string;
  isValid: boolean;
  checkedAt: string;
}

export const TAG_LABELS: Record<UserTrustTag, string> = {
  unmarked: 'Belum Ditandai',
  safe: 'Aman / Terverifikasi',
  telemarketing: 'Telemarketing / Penawaran',
  spam: 'Waspada Penipuan / Spam',
};
