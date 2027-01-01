'use client';

import { useParams } from 'next/navigation';
import { teks } from '@/content/antarmuka';
import { Adegan, Judul, Tombol } from '@/components/situs/Dasar';

export default function TakAda() {
  const locale = useParams<{ locale: string }>()?.locale === 'en' ? 'en' : 'id';
  const t = teks(locale);
  return <Adegan pose="hilang"><Judul sebagai="h1">{t.takAda.judul}</Judul><p className="lead">{t.takAda.isi}</p><div className="aksi"><Tombol href={`/${locale}`}>{t.tombol.kembaliBeranda}</Tombol></div></Adegan>;
}
