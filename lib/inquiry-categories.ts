export const productCategories = [
  { value: 'cargogrid', label: 'CargoGrid' },
  { value: 'jobseek-studio', label: 'JobSeek Studio' },
  { value: 'apick', label: 'apick' },
  { value: 'luluscpns', label: 'LulusCPNS' },
  // Tidak aktif lagi: disimpan supaya pesan dan tautan lama tetap terbaca, tidak tampil di formulir.
  { value: 'blastmail', label: 'BlastMail' },
] as const;

export const inquiryCategoryValues = [
  'general', 'consultancy', 'imagery', 'technology', 'partnership', 'career',
  ...productCategories.map(product => product.value),
];

export function isInquiryCategory(value: unknown): value is string {
  return typeof value === 'string' && inquiryCategoryValues.includes(value);
}

export function getPreselectedCategory(value: unknown): string {
  return isInquiryCategory(value) ? value : '';
}

export function getJobSeekCTAContext(source: unknown, cta: unknown) {
  return source === 'jobseek-studio' && typeof cta === 'string' &&
    ['hero', 'access', 'final', 'navigation'].includes(cta) ? { source, cta } : null;
}
