import Link from 'next/link';
import { getLocalizedPath, type Locale } from '@/lib/i18n';
import { teks } from '@/content/antarmuka';
import { LAYANAN, PRODUK } from '@/content/rincian';
import { jalurRincian } from '@/lib/jalur';
import { WA } from './Dasar';

export function Kaki({ locale }: { locale: Locale }) {
  const t = teks(locale);
  const tautan = (href: string, isi: string) => <li key={href}><Link href={href}>{isi}</Link></li>;
  return (
    <footer className="kaki" data-lembar>
      <div className="kaki-kolom">
        <nav aria-label={t.nav.produk}><h2><Link href={getLocalizedPath('products', locale)}>{t.nav.produk}</Link></h2><ul>{PRODUK.map((r) => tautan(jalurRincian(r, locale), r.nama))}</ul></nav>
        <nav aria-label={t.nav.layanan}><h2><Link href={getLocalizedPath('services', locale)}>{t.nav.layanan}</Link></h2><ul>{LAYANAN.map((r) => tautan(jalurRincian(r, locale), r.nama))}</ul></nav>
        <nav aria-label="SAIKI"><h2>SAIKI</h2><ul>{([['about', 'tentang'], ['projects', 'proyek'], ['insights', 'insights'], ['contact', 'kontak']] as const).map(([r, k]) => tautan(getLocalizedPath(r, locale), t.nav[k]))}</ul></nav>
        <div><h2>{t.nav.kontak}</h2><ul><li><a href="mailto:info@saiki.id">info@saiki.id</a></li><li><a href={WA} target="_blank" rel="noopener noreferrer">0877 8898 0088</a></li></ul></div>
      </div>
      <div className="kaki-bawah">
        <p>© {new Date().getFullYear()} SAIKI Group. {t.kaki.hak}</p>
        <p><Link href={getLocalizedPath('privacy', locale)}>{t.kaki.privasi}</Link><Link href={getLocalizedPath('terms', locale)}>{t.kaki.syarat}</Link></p>
      </div>
    </footer>
  );
}
