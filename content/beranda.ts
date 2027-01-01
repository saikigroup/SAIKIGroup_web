import type { Locale } from '@/lib/i18n';

/** Teks khusus beranda. Nama, ringkasan, dan fitur produk diambil dari content/rincian.ts. */
const id = {
  judul: 'Creative agency yang membangun produknya sendiri.',
  isi: 'Kami merancang brand dan software untuk bisnis, dan mendampingi orang menata karier. Empat produk kami sendiri sudah jalan.',
  tentang: {
    judul: 'Saiki artinya sekarang.',
    isi: 'Nama ini dari bahasa Jawa. Logonya lima potong, dan lima potong itu juga yang menyusun halaman ini.',
    data: [['Yang kami kerjakan', 'Brand, software, pendampingan karier'], ['Yang kami jalankan', 'CargoGrid, JobSeek Studio, apick, LulusCPNS'], ['Untuk siapa', 'Bisnis yang sedang tumbuh dan orang yang sedang menata karier']],
    tombol: 'Cerita SAIKI',
  },
  jobseek: { soal: 'Apa yang pernah kamu perbaiki di tempat kerja?', jawab: ['Jadi sebenarnya gini,', 'saya kelola Instagram toko.', 'Terus ya kurang lebih gitu,', 'saya susun ulang jadwalnya,', 'jadi tayang 3 kali seminggu.'], potong: 'Potong basa-basinya', balik: 'Kembalikan', contoh: 'Contoh jawaban.' },
  apick: { tanya: 'Bisa\ntanpa\nAI?', tutup: 'Soal\nditutup.', potong: 'Coba pindah jendela', balik: 'Kembali ke soal' },
  cpns: { soal: 'Lanjutkan deretnya. Pilih satu.', contoh: 'Soal contoh, bukan dari bank soal LulusCPNS.' },
  layanan: { judul: 'Atau kerjakan bareng kami.', gabung: 'Bisa satu saja, bisa digabung kalau memang perlu.' },
  proyek: { judul: 'Nama klien kami tutup. Kerjanya boleh dilihat.', tutup: 'Dirahasiakan' },
  insights: { judul: 'Catatan dari meja kerja.' },
  kontak: { judul: 'Ada yang mau dikerjakan sekarang?' },
};
const en: typeof id = {
  judul: 'A creative agency that builds its own products.',
  isi: 'We design brands and software for businesses, and help people shape their careers. Four products of our own are already running.',
  tentang: {
    judul: 'Saiki means now.',
    isi: 'The name is Javanese. The logo has five pieces, and the same five pieces put this page together.',
    data: [['What we do', 'Brands, software, career support'], ['What we run', 'CargoGrid, JobSeek Studio, apick, LulusCPNS'], ['Who it is for', 'Growing businesses and people shaping their careers']],
    tombol: 'The SAIKI story',
  },
  jobseek: { soal: 'What have you fixed at work?', jawab: ['So basically, well,', 'I ran the shop’s Instagram.', 'And, you know, sort of,', 'I rebuilt the schedule,', 'so we post 3 times a week.'], potong: 'Cut the filler', balik: 'Put it back', contoh: 'A sample answer.' },
  apick: { tanya: 'Without\nAI, can\nyou?', tutup: 'Question\nclosed.', potong: 'Try switching windows', balik: 'Back to the question' },
  cpns: { soal: 'Continue the series. Pick one.', contoh: 'A sample question, not from the LulusCPNS bank.' },
  layanan: { judul: 'Or build it with us.', gabung: 'Take one, or combine them when the work calls for it.' },
  proyek: { judul: 'Client names stay covered. The work is open.', tutup: 'Confidential' },
  insights: { judul: 'Notes from our desk.' },
  kontak: { judul: 'Something to get done now?' },
};
export const teksBeranda = (l: Locale) => (l === 'en' ? en : id);
