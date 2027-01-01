import type { Locale } from '@/lib/i18n';
import { SEMUA_RINCIAN } from './rincian';

type PageSeo = {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  keywords?: string[];
};

type SeoMap = Record<string, Record<Locale, PageSeo>>;

export const seoData: SeoMap = {
  products: {
    id: { ogTitle: 'Empat produk buatan SAIKI', ogDescription: 'CargoGrid, JobSeek Studio, apick, dan LulusCPNS. Semuanya sudah jalan dan bisa langsung dipakai.', keywords: ['CargoGrid', 'JobSeek Studio', 'apick', 'LulusCPNS', 'produk digital SAIKI'], title: 'Produk SAIKI: CargoGrid, JobSeek Studio, apick, LulusCPNS', description: 'Empat produk digital yang dibangun dan dijalankan SAIKI: sistem logistik, latihan interview, tes rekrutmen online, dan belajar CPNS.' },
    en: { ogTitle: 'Four products made by SAIKI', ogDescription: 'CargoGrid, JobSeek Studio, apick and LulusCPNS. All of them are running and ready to use.', keywords: ['CargoGrid', 'JobSeek Studio', 'apick', 'LulusCPNS', 'SAIKI digital products'], title: 'SAIKI products: CargoGrid, JobSeek Studio, apick, LulusCPNS', description: 'Four digital products built and run by SAIKI: logistics operations, interview practice, online hiring tests and civil service exam practice.' },
  },
  jobseek: {
    id: { ogTitle: 'Latihan interview pakai pengalaman kamu sendiri', ogDescription: 'Aplikasi Windows untuk menyiapkan CV, membaca lowongan, dan berlatih menjawab pertanyaan interview.', keywords: ['JobSeek Studio', 'latihan interview', 'persiapan karier', 'analisis CV'], title: 'JobSeek Studio | Persiapan Karier & Interview dengan AI', description: 'Analisis CV dan lowongan, siapkan pertanyaan interview dan latih jawaban berdasarkan pengalamanmu dengan JobSeek Studio.' },
    en: { ogTitle: 'Practise interviews with your own experience', ogDescription: 'A Windows app to prepare your CV, read a vacancy and rehearse interview answers.', keywords: ['JobSeek Studio', 'interview practice', 'career preparation', 'CV analysis'], title: 'JobSeek Studio | AI Career & Interview Preparation', description: 'Analyze your CV and target vacancy, prepare interview questions and practice answers based on your career experience with JobSeek Studio.' },
  },
  home: {
    id: {
      ogTitle: 'Satu grup untuk kebutuhan bisnis dan karier kamu',
      ogDescription: 'SAIKI membangun software, merancang brand, dan mendampingi karier. Ada juga empat produk digital yang bisa langsung kamu pakai.',
      title: 'SAIKI Group | Software, brand, karier, dan produk digital',
      description: 'SAIKI membangun CargoGrid, JobSeek Studio, apick, dan LulusCPNS, serta mengerjakan identitas brand, sistem bisnis, dan arah karier untuk klien.',
      keywords: ['SAIKI Group', 'jasa pembuatan software', 'jasa branding', 'konsultasi karier', 'CargoGrid', 'JobSeek Studio', 'apick', 'LulusCPNS'],
    },
    en: {
      ogTitle: 'One group for your business and your career',
      ogDescription: 'SAIKI builds software, designs brands and supports careers. We also run four digital products you can use right away.',
      title: 'SAIKI Group | Software, brands, careers and digital products',
      description: 'SAIKI builds CargoGrid, JobSeek Studio, apick and LulusCPNS, and works with clients on brand identity, business systems and career direction.',
      keywords: ['SAIKI Group', 'software development', 'branding', 'career consultancy', 'CargoGrid', 'JobSeek Studio', 'apick', 'LulusCPNS'],
    },
  },
  about: {
    id: {
      ogTitle: 'Saiki artinya sekarang',
      ogDescription: 'Nama kami dari bahasa Jawa. Baca cerita di balik nama, logo, dan cara kami bekerja.',
      title: 'Tentang SAIKI | Saiki artinya sekarang',
      description: 'Cerita di balik nama SAIKI, kenapa logonya lima potong, dan cara kami bekerja dengan klien.',
      keywords: ['tentang SAIKI', 'profil perusahaan', 'arti nama SAIKI', 'logo SAIKI'],
    },
    en: {
      ogTitle: 'Saiki means now',
      ogDescription: 'Our name comes from Javanese. Read the story behind the name, the logo and how we work.',
      title: 'About SAIKI | Saiki means now',
      description: 'The story behind the SAIKI name, why the logo has five pieces and how we work with clients.',
      keywords: ['about SAIKI', 'company profile', 'SAIKI name meaning', 'SAIKI logo'],
    },
  },
  services: {
    id: {
      ogTitle: 'Butuh dikerjakan khusus? Ada tiga layanan',
      ogDescription: 'Aplikasi dan sistem, identitas brand dan kampanye, serta pendampingan arah karier.',
      title: 'Layanan SAIKI | Technology, Imagery, Consultancy',
      description: 'Tiga layanan SAIKI: pembuatan aplikasi dan sistem, identitas brand dan kampanye, serta pendampingan arah karier.',
      keywords: ['jasa pembuatan aplikasi', 'jasa branding', 'konsultasi karier', 'SAIKI Technology', 'SAIKI Imagery', 'SAIKI Consultancy'],
    },
    en: {
      ogTitle: 'Need something made for you? We offer three services',
      ogDescription: 'Applications and systems, brand identity and campaigns, and career direction.',
      title: 'SAIKI services | Technology, Imagery, Consultancy',
      description: 'Three SAIKI services: applications and systems, brand identity and campaigns, and career direction.',
      keywords: ['software development', 'branding services', 'career consultancy', 'SAIKI Technology', 'SAIKI Imagery', 'SAIKI Consultancy'],
    },
  },
  insights: {
    id: {
      ogTitle: 'Tulisan soal karier, brand, dan teknologi',
      ogDescription: 'Panduan dan pengalaman dari pekerjaan tim SAIKI.',
      title: 'Insights SAIKI | Karier, brand, dan teknologi',
      description: 'Catatan tim SAIKI soal karier, brand, dan teknologi, ditulis dari pekerjaan sehari-hari.',
      keywords: ['artikel karier', 'artikel branding', 'artikel teknologi', 'blog SAIKI'],
    },
    en: {
      ogTitle: 'Writing on careers, brands and technology',
      ogDescription: 'Guides and lessons from the work of the SAIKI team.',
      title: 'SAIKI insights | Careers, brands and technology',
      description: 'Notes from the SAIKI team on careers, brands and technology, written from everyday work.',
      keywords: ['career articles', 'branding articles', 'technology articles', 'SAIKI blog'],
    },
  },
  projects: {
    id: {
      ogTitle: 'Proyek yang sudah kami kerjakan',
      ogDescription: 'Nama klien kami rahasiakan. Masalah dan cara kami menyelesaikannya bisa kamu baca.',
      title: 'Proyek SAIKI | Studi kasus klien',
      description: 'Masalah, keputusan, dan cara kerja di balik proyek brand, sistem, dan karier SAIKI. Nama klien dirahasiakan.',
      keywords: ['portfolio SAIKI', 'studi kasus', 'project teknologi', 'project branding', 'konsultansi bisnis'],
    },
    en: {
      ogTitle: 'Projects we have completed',
      ogDescription: 'We keep client names private. The problem and how we solved it are yours to read.',
      title: 'SAIKI projects | Client case studies',
      description: 'The problems, decisions and work behind SAIKI brand, system and career projects. Client names are confidential.',
      keywords: ['SAIKI portfolio', 'case studies', 'technology projects', 'branding projects', 'business consultancy'],
    },
  },
  privacy: {
    id: {
      ogTitle: 'Kebijakan privasi SAIKI Group',
      ogDescription: 'Data apa yang kami kumpulkan, untuk apa, dan bagaimana kami menjaganya.',
      title: 'Kebijakan Privasi | SAIKI Group',
      description: 'Kebijakan privasi SAIKI Group: bagaimana kami mengumpulkan, menggunakan, dan melindungi data Anda.',
      keywords: ['kebijakan privasi', 'privasi data', 'SAIKI Group'],
    },
    en: {
      ogTitle: 'SAIKI Group privacy policy',
      ogDescription: 'What data we collect, what we use it for and how we protect it.',
      title: 'Privacy Policy | SAIKI Group',
      description: 'SAIKI Group privacy policy: how we collect, use, and protect your data.',
      keywords: ['privacy policy', 'data privacy', 'SAIKI Group'],
    },
  },
  terms: {
    id: {
      ogTitle: 'Syarat dan ketentuan SAIKI Group',
      ogDescription: 'Aturan penggunaan situs web SAIKI Group.',
      title: 'Syarat & Ketentuan | SAIKI Group',
      description: 'Syarat dan ketentuan penggunaan situs web SAIKI Group.',
      keywords: ['syarat ketentuan', 'terms of service', 'SAIKI Group'],
    },
    en: {
      ogTitle: 'SAIKI Group terms and conditions',
      ogDescription: 'The rules for using the SAIKI Group website.',
      title: 'Terms & Conditions | SAIKI Group',
      description: 'Terms and conditions for using the SAIKI Group website.',
      keywords: ['terms conditions', 'terms of service', 'SAIKI Group'],
    },
  },
  contact: {
    id: {
      ogTitle: 'Ceritakan yang kamu butuhkan',
      ogDescription: 'Kirim lewat formulir atau WhatsApp. Kami balas dalam 1 sampai 2 hari kerja, dan obrolan pertama gratis.',
      title: 'Kontak SAIKI | Ceritakan kebutuhan kamu',
      description: 'Isi formulir atau chat lewat WhatsApp. Kami balas dalam 1 sampai 2 hari kerja, dan obrolan pertama gratis.',
      keywords: ['kontak SAIKI', 'WhatsApp SAIKI', 'konsultasi gratis'],
    },
    en: {
      ogTitle: 'Tell us what you need',
      ogDescription: 'Use the form or WhatsApp. We reply within 1 to 2 working days, and the first conversation is free.',
      title: 'Contact SAIKI | Tell us what you need',
      description: 'Fill in the form or chat on WhatsApp. We reply within 1 to 2 working days, and the first conversation is free.',
      keywords: ['contact SAIKI', 'SAIKI WhatsApp', 'free consultation'],
    },
  },
};

/** Kartu share dan kata kunci halaman detail. Judul dan deskripsinya ikut content/rincian.ts. */
const DETAIL: Record<string, Record<Locale, { ogTitle: string; ogDescription: string; keywords: string[] }>> = {
  technology: {
    id: { ogTitle: 'Aplikasi dan sistem yang mengikuti cara kerja tim kamu', ogDescription: 'Aplikasi khusus, software white-label, dan integrasi sistem dari SAIKI Technology.', keywords: ['jasa pembuatan aplikasi', 'pengembangan software', 'software white-label', 'integrasi sistem', 'SAIKI Technology'] },
    en: { ogTitle: 'Applications and systems that follow how your team works', ogDescription: 'Custom applications, white-label software and system integration from SAIKI Technology.', keywords: ['software development', 'custom applications', 'white-label software', 'system integration', 'SAIKI Technology'] },
  },
  imagery: {
    id: { ogTitle: 'Identitas visual dan konten supaya brand kamu mudah dikenali', ogDescription: 'Identitas visual, strategi komunikasi, konten, dan kampanye dari SAIKI Imagery.', keywords: ['jasa branding', 'identitas visual', 'strategi komunikasi', 'kampanye', 'SAIKI Imagery'] },
    en: { ogTitle: 'Visual identity and content that make your brand easy to recognise', ogDescription: 'Visual identity, communication strategy, content and campaigns from SAIKI Imagery.', keywords: ['brand identity', 'visual identity', 'communication strategy', 'campaigns', 'SAIKI Imagery'] },
  },
  consultancy: {
    id: { ogTitle: 'Tentukan arah karier, lalu mulai melamar', ogDescription: 'Pendampingan arah karier, CV, LinkedIn, dan interview. Obrolan pertama gratis.', keywords: ['konsultasi karier', 'arah karier', 'review CV', 'persiapan interview', 'SAIKI Consultancy'] },
    en: { ogTitle: 'Work out your career direction, then start applying', ogDescription: 'Support with career direction, CVs, LinkedIn and interviews. The first conversation is free.', keywords: ['career consultancy', 'career direction', 'CV review', 'interview preparation', 'SAIKI Consultancy'] },
  },
  cargogrid: {
    id: { ogTitle: 'Satu sistem logistik, dari permintaan harga sampai tagihan', ogDescription: 'CargoGrid menyatukan kerja sales, operasional, gudang, dan keuangan untuk freight forwarder, 3PL, dan perusahaan trucking.', keywords: ['CargoGrid', 'software logistik', 'software freight forwarder', 'sistem gudang', 'aplikasi trucking'] },
    en: { ogTitle: 'One logistics system, from rate request to invoice', ogDescription: 'CargoGrid connects sales, operations, warehouse and finance for freight forwarders, 3PLs and trucking companies.', keywords: ['CargoGrid', 'logistics software', 'freight forwarding software', 'warehouse system', 'trucking software'] },
  },
  'jobseek-studio': {
    id: { ogTitle: 'Latihan interview pakai pengalaman kamu sendiri', ogDescription: 'Siapkan CV, baca lowongan, dan latih jawaban interview di satu aplikasi Windows.', keywords: ['JobSeek Studio', 'latihan interview', 'pertanyaan interview', 'analisis CV', 'aplikasi persiapan kerja'] },
    en: { ogTitle: 'Practise interviews with your own experience', ogDescription: 'Prepare your CV, read a vacancy and rehearse interview answers in one Windows app.', keywords: ['JobSeek Studio', 'interview practice', 'interview questions', 'CV analysis', 'job preparation app'] },
  },
  apick: {
    id: { ogTitle: 'Tes rekrutmen online yang susah dicontek pakai AI', ogDescription: 'Soal tertutup saat pelamar pindah jendela, dan percobaannya tercatat di samping skor.', keywords: ['apick', 'tes rekrutmen online', 'tes karyawan', 'tes anti curang', 'software HR'] },
    en: { ogTitle: 'Online hiring tests that are hard to cheat with AI', ogDescription: 'Questions close when an applicant switches windows, and each attempt is noted next to the score.', keywords: ['apick', 'online hiring test', 'pre-employment test', 'anti-cheating test', 'HR software'] },
  },
  luluscpns: {
    id: { ogTitle: 'Belajar dan latihan SKD CPNS di satu tempat', ogDescription: 'Kelas dari dasar dan tryout CPNS 2026, dengan skor terpisah untuk TWK, TIU, dan TKP.', keywords: ['LulusCPNS', 'tryout CPNS 2026', 'latihan SKD', 'simulasi CAT', 'soal TWK TIU TKP'] },
    en: { ogTitle: 'Study and practise for the civil service test in one place', ogDescription: 'Lessons from zero and mock exams for 2026, with separate scores for each part of the test.', keywords: ['LulusCPNS', 'CPNS 2026', 'Indonesia civil service exam', 'SKD practice', 'CAT simulation'] },
  },
};
for (const r of SEMUA_RINCIAN) seoData[r.kunci] = { id: { ...r.isi.id.meta, ...DETAIL[r.kunci]?.id }, en: { ...r.isi.en.meta, ...DETAIL[r.kunci]?.en } };

export function getPageSeo(page: string, locale: Locale): PageSeo {
  return seoData[page]?.[locale] ?? seoData.home[locale];
}
