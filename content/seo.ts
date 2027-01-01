import type { Locale } from '@/lib/i18n';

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
    id: { title: 'Produk SAIKI: CargoGrid, JobSeek Studio, apick, LulusCPNS', description: 'Empat produk digital yang dibangun dan dijalankan SAIKI: sistem logistik, latihan interview, tes rekrutmen online, dan belajar CPNS.' },
    en: { title: 'SAIKI products: CargoGrid, JobSeek Studio, apick, LulusCPNS', description: 'Four digital products built and run by SAIKI: logistics operations, interview practice, online hiring tests and civil service exam practice.' },
  },
  jobseek: {
    id: { title: 'JobSeek Studio | Persiapan Karier & Interview dengan AI', description: 'Analisis CV dan lowongan, siapkan pertanyaan interview dan latih jawaban berdasarkan pengalamanmu dengan JobSeek Studio.' },
    en: { title: 'JobSeek Studio | AI Career & Interview Preparation', description: 'Analyze your CV and target vacancy, prepare interview questions and practice answers based on your career experience with JobSeek Studio.' },
  },
  home: {
    id: {
      title: 'SAIKI Group | Studio kreatif: produk digital, brand, dan karier',
      description: 'SAIKI membangun CargoGrid, JobSeek Studio, apick, dan LulusCPNS, serta mengerjakan identitas brand, sistem bisnis, dan arah karier untuk klien.',
      keywords: ['konsultansi karier', 'branding', 'teknologi', 'SAIKI Group', 'pengembangan bisnis', 'pemasaran digital', 'software development'],
    },
    en: {
      title: 'SAIKI Group | Creative studio: digital products, brands and careers',
      description: 'SAIKI builds CargoGrid, JobSeek Studio, apick and LulusCPNS, and works with clients on brand identity, business systems and career direction.',
      keywords: ['career consultancy', 'branding', 'technology', 'SAIKI Group', 'business development', 'digital marketing', 'software development'],
    },
  },
  about: {
    id: {
      title: 'Tentang SAIKI | Saiki artinya sekarang',
      description: 'Cerita di balik nama SAIKI, arti ribuan jarum di situs ini, dan cara kami bekerja dengan klien.',
      keywords: ['tentang SAIKI', 'profil perusahaan', 'ekosistem bisnis', 'konsultansi Indonesia'],
    },
    en: {
      title: 'About SAIKI | Saiki means now',
      description: 'The story behind the SAIKI name, what the thousands of pins mean and how we work with clients.',
      keywords: ['about SAIKI', 'company profile', 'business ecosystem', 'Indonesia consultancy'],
    },
  },
  services: {
    id: {
      title: 'Layanan SAIKI | Technology, Imagery, Consultancy',
      description: 'Tiga layanan SAIKI: pembuatan aplikasi dan sistem, identitas brand dan kampanye, serta pendampingan arah karier.',
      keywords: ['layanan konsultansi', 'jasa branding', 'pengembangan software', 'layanan teknologi', 'SAIKI services'],
    },
    en: {
      title: 'SAIKI services | Technology, Imagery, Consultancy',
      description: 'Three SAIKI services: applications and systems, brand identity and campaigns, and career direction.',
      keywords: ['consultancy services', 'branding services', 'software development', 'technology services', 'SAIKI services'],
    },
  },
  consultancy: {
    id: {
      title: 'SAIKI Consultancy | Konsultansi & Arah Karier',
      description: 'Konsultansi karier strategis: arah karier, pengembangan profesional, persiapan kerja, dan positioning yang tepat.',
      keywords: ['konsultansi karier', 'arah karier', 'pengembangan profesional', 'persiapan kerja', 'career coaching Indonesia'],
    },
    en: {
      title: 'SAIKI Consultancy | Career Direction & Consulting',
      description: 'Strategic career consultancy: career direction, professional development, job readiness, and smart positioning.',
      keywords: ['career consultancy', 'career direction', 'professional development', 'job readiness', 'career coaching'],
    },
  },
  imagery: {
    id: {
      title: 'SAIKI Imagery | Branding & Pemasaran',
      description: 'Branding dan pemasaran yang membangun koneksi: identitas brand, strategi komunikasi, kampanye, dan konten.',
      keywords: ['branding', 'pemasaran digital', 'identitas brand', 'strategi komunikasi', 'desain grafis', 'konten marketing'],
    },
    en: {
      title: 'SAIKI Imagery | Branding & Marketing',
      description: 'Branding and marketing that builds connections: brand identity, communication strategy, campaigns, and content.',
      keywords: ['branding', 'digital marketing', 'brand identity', 'communication strategy', 'graphic design', 'content marketing'],
    },
  },
  technology: {
    id: {
      title: 'SAIKI Technology | Pengembangan Software',
      description: 'Solusi software untuk kebutuhan nyata: custom development, white-label, sistem bisnis internal, dan customization.',
      keywords: ['pengembangan software', 'custom development', 'white-label', 'sistem bisnis', 'aplikasi web', 'teknologi Indonesia'],
    },
    en: {
      title: 'SAIKI Technology | Software Development',
      description: 'Software solutions for real needs: custom development, white-label, internal business systems, and customization.',
      keywords: ['software development', 'custom development', 'white-label', 'business systems', 'web applications', 'Indonesia tech'],
    },
  },
  insights: {
    id: {
      title: 'Insights SAIKI | Karier, brand, dan teknologi',
      description: 'Catatan tim SAIKI soal karier, brand, dan teknologi, ditulis dari pekerjaan sehari-hari.',
      keywords: ['artikel bisnis', 'insight karier', 'branding tips', 'teknologi terbaru', 'blog SAIKI'],
    },
    en: {
      title: 'SAIKI insights | Careers, brands and technology',
      description: 'Notes from the SAIKI team on careers, brands and technology, written from everyday work.',
      keywords: ['business articles', 'career insights', 'branding tips', 'latest technology', 'SAIKI blog'],
    },
  },
  projects: {
    id: {
      title: 'Proyek SAIKI | Studi kasus klien',
      description: 'Masalah, keputusan, dan cara kerja di balik proyek brand, sistem, dan karier SAIKI. Nama klien dirahasiakan.',
      keywords: ['portfolio SAIKI', 'studi kasus', 'project teknologi', 'project branding', 'konsultansi bisnis'],
    },
    en: {
      title: 'SAIKI projects | Client case studies',
      description: 'The problems, decisions and work behind SAIKI brand, system and career projects. Client names are confidential.',
      keywords: ['SAIKI portfolio', 'case studies', 'technology projects', 'branding projects', 'business consultancy'],
    },
  },
  privacy: {
    id: {
      title: 'Kebijakan Privasi | SAIKI Group',
      description: 'Kebijakan privasi SAIKI Group: bagaimana kami mengumpulkan, menggunakan, dan melindungi data Anda.',
      keywords: ['kebijakan privasi', 'privasi data', 'SAIKI Group'],
    },
    en: {
      title: 'Privacy Policy | SAIKI Group',
      description: 'SAIKI Group privacy policy: how we collect, use, and protect your data.',
      keywords: ['privacy policy', 'data privacy', 'SAIKI Group'],
    },
  },
  terms: {
    id: {
      title: 'Syarat & Ketentuan | SAIKI Group',
      description: 'Syarat dan ketentuan penggunaan situs web SAIKI Group.',
      keywords: ['syarat ketentuan', 'terms of service', 'SAIKI Group'],
    },
    en: {
      title: 'Terms & Conditions | SAIKI Group',
      description: 'Terms and conditions for using the SAIKI Group website.',
      keywords: ['terms conditions', 'terms of service', 'SAIKI Group'],
    },
  },
  contact: {
    id: {
      title: 'Kontak SAIKI | Ceritakan kebutuhan kamu',
      description: 'Isi formulir atau chat lewat WhatsApp. Kami balas dalam 1 sampai 2 hari kerja, dan obrolan pertama gratis.',
      keywords: ['kontak SAIKI', 'hubungi kami', 'konsultasi gratis', 'kolaborasi bisnis'],
    },
    en: {
      title: 'Contact SAIKI | Tell us what you need',
      description: 'Fill in the form or chat on WhatsApp. We reply within 1 to 2 working days, and the first conversation is free.',
      keywords: ['contact SAIKI', 'get in touch', 'free consultation', 'business collaboration'],
    },
  },
};

export function getPageSeo(page: string, locale: Locale): PageSeo {
  return seoData[page]?.[locale] ?? seoData.home[locale];
}
