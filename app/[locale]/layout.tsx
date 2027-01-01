import { notFound } from 'next/navigation';
import { isValidLocale } from '@/lib/i18n';
import { AnalyticsProvider } from '@/components/layout/Analytics';
import { Kepala } from '@/components/situs/Kepala';
import { Kaki } from '@/components/situs/Kaki';
import { Latar } from '@/components/situs/Latar';
import { organizationSchema, websiteSchema } from '@/lib/metadata';
import { jsonLd } from '@/lib/jalur';
import '../situs.css';

export function generateStaticParams() {
  return [{ locale: 'id' }, { locale: 'en' }];
}

/** Dijalankan sebelum halaman digambar, supaya warna sesuai jam Jakarta tanpa kedip. */
const WAKTU = `(function(){var d=document.documentElement,w;try{w=sessionStorage.getItem('waktu')}catch(e){}if(!/^(pagi|siang|sore|malam)$/.test(w||'')){var j=(new Date().getUTCHours()+7)%24+new Date().getUTCMinutes()/60;w=j<4.5||j>=18.5?'malam':j<10?'pagi':j<15.5?'siang':'sore'}d.dataset.waktu=w;d.classList.add('js')})()`;

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const schema = await Promise.all([organizationSchema(), websiteSchema()]);

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script dangerouslySetInnerHTML={{ __html: WAKTU }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      </head>
      <body className="situs">
        <AnalyticsProvider locale={locale} />
        <Kepala locale={locale} />
        <main id="saiki-locale-main"><div id="isi" tabIndex={-1}>{children}</div></main>
        <Kaki locale={locale} />
        {/* Sesudah isi: bagian halaman sudah ada saat bentuk kain dipilih. */}
        <Latar />
      </body>
    </html>
  );
}
