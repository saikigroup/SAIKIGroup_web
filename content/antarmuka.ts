import type { Locale } from '@/lib/i18n';

/** Teks antarmuka dan halaman umum. Kedua bahasa memakai susunan yang sama. */
const id = {
  nav: { beranda: 'Beranda', produk: 'Produk', layanan: 'Layanan', proyek: 'Proyek', insights: 'Insights', tentang: 'Tentang', kontak: 'Kontak' },
  lewati: 'Langsung ke isi', menu: 'Menu', tutup: 'Tutup', keBeranda: 'SAIKI, ke beranda', bahasaLain: 'English', bahasaPendek: 'EN',
  cari: 'Cari', cariPetunjuk: 'Cari halaman atau artikel', cariKosong: 'Tidak ada yang cocok. Coba kata lain.',
  jam: 'Ganti suasana pagi, siang, sore, atau malam', waktu: { pagi: 'Pagi', siang: 'Siang', sore: 'Sore', malam: 'Malam' },
  tombol: { kontak: 'Hubungi kami', produk: 'Lihat produk', lihat: 'Lihat', situs: 'Buka situs', semuaProyek: 'Lihat semua proyek', semuaInsights: 'Baca semua insights', wa: 'Chat lewat WhatsApp', kembaliBeranda: 'Kembali ke beranda' },
  produk: {
    judul: 'Empat produk buatan SAIKI.', isi: 'Semuanya sudah jalan dan bisa langsung dipakai. Pilih satu untuk melihat isinya.',
    pilih: 'Pilih dari kebutuhan kamu',
    peta: [['Kiriman, gudang, dan tagihan masih dicatat di tempat berbeda', 'cargogrid'], ['Ada panggilan interview dan kamu mau latihan dulu', 'jobseek-studio'], ['Pelamar banyak, waktu menyaringnya sedikit', 'apick'], ['Kamu sedang menyiapkan SKD CPNS', 'luluscpns']],
  },
  layanan: {
    judul: 'Tiga layanan untuk bisnis dan karier.', isi: 'Kalau kamu butuh sesuatu yang dibuat khusus, kami mengerjakannya sebagai proyek. Bisa satu layanan, bisa digabung.',
    pilih: 'Mulai dari situasi kamu',
    peta: [['Pekerjaan tim kamu masih bergantung pada Excel dan chat', 'technology'], ['Produknya bagus, tapi brandnya belum dikenali', 'imagery'], ['Kamu ingin pindah arah, naik posisi, atau mulai melamar', 'consultancy']],
  },
  rincian: { situs: 'Buka situs', jobseek: 'Buka halaman JobSeek Studio', tanya: 'Pertanyaan yang sering masuk', terkait: 'Proyek dari layanan ini', berikut: 'Berikutnya', coba: 'Coba sebentar', bahas: 'Bahas kebutuhan kamu' },
  proyek: {
    judul: 'Proyek yang sudah kami kerjakan.', isi: 'Nama klien kami rahasiakan. Yang bisa kamu baca di sini: masalahnya, keputusannya, dan cara kami mengerjakannya.',
    semua: 'Semua', saring: 'Saring menurut layanan', ringkasan: 'Ringkasan', bidang: 'Bidang', tahun: 'Tahun', durasi: 'Durasi', layanan: 'Layanan', berikut: 'Proyek berikutnya', kembali: 'Semua proyek', tantangan: 'Tantangan', solusi: 'Solusi',
  },
  insights: { judul: 'Tulisan soal karier, brand, dan teknologi.', isi: 'Panduan dan pengalaman dari pekerjaan tim SAIKI.', lain: 'Baca juga', kembali: 'Semua insights', bagikan: 'Bagikan', tersalin: 'Tautan tersalin' },
  tentang: {
    judul: 'Saiki artinya sekarang.', isi: 'Nama ini kami ambil dari bahasa Jawa, dan kami pakai juga sebagai cara kerja.',
    cerita: ['SAIKI mulai dari masalah yang kami alami sendiri. Pernah bingung soal karier. Pernah melihat usaha yang bagus tapi tidak ada yang tahu. Pernah mengerjakan laporan yang sama di tiga file.', 'Dari situ kami membuka tiga layanan: Technology, Imagery, dan Consultancy. Beberapa masalah ternyata dialami banyak orang, jadi kami membuatnya menjadi produk: CargoGrid, JobSeek Studio, apick, dan LulusCPNS.'],
    potongJudul: 'Kenapa bentuknya selalu lima?', potongIsi: 'Logo SAIKI tersusun dari lima potong, sama seperti jumlah hurufnya. Di situs ini lima potong itu berubah mengikuti isi halaman: truk untuk CargoGrid, gembok untuk proyek rahasia, amplop untuk kontak.',
    prinsipJudul: 'Yang kami pegang saat bekerja',
    prinsip: [['Mulai dari masalahnya', 'Kami bertanya dulu sebelum mengusulkan apa pun, termasuk apakah kamu memang butuh kami.'], ['Bicara apa adanya', 'Kalau ada yang tidak bisa kami kerjakan, kami bilang. Kalau ada cara yang lebih hemat, kami usulkan.'], ['Sedikit dulu, lalu dipakai', 'Lebih baik satu bagian yang sudah dipakai daripada rencana besar yang belum jalan.'], ['Jaga kerahasiaan', 'Nama dan data klien tidak kami pakai untuk promosi.']],
  },
  kontak: {
    judul: 'Ceritakan yang kamu butuhkan.', isi: 'Tidak perlu tahu persis apa yang kamu butuhkan. Tulis situasinya, kami balas dalam 1 sampai 2 hari kerja.',
    form: 'Formulir', lain: 'Lebih suka langsung chat?', setelah: 'Setelah kamu kirim',
    langkah: ['Kami baca ceritanya dan cari orang yang paling cocok di tim.', 'Kami balas lewat email atau WhatsApp.', 'Kalau pas, kita atur obrolan pertama. Gratis.'],
    perlu: 'Kebutuhan', layanan: 'Layanan', produk: 'Produk', lainnya: 'Lainnya', wajib: 'Kolom bertanda * wajib diisi.', periksa: 'Masih ada yang perlu dilengkapi.',
  },
  ajakan: { judul: 'Mau mulai, atau tanya dulu?', isi: 'Obrolan pertama gratis. Kami balas dalam 1 sampai 2 hari kerja.' },
  kaki: { hak: 'Hak cipta dilindungi.', privasi: 'Kebijakan privasi', syarat: 'Syarat dan ketentuan' },
  takAda: { judul: 'Halaman ini tidak ketemu.', isi: 'Mungkin alamatnya berubah atau salah ketik.' },
  kategori: { technology: 'Technology', imagery: 'Imagery', consultancy: 'Consultancy' } as Record<string, string>,
  soal: { pilihan: ['49', '57', '65', '66', '68'], benar: 2, tepat: 'Tepat.', belum: 'Belum tepat.', bahas: 'Selisihnya 2, 4, 8, 16, lalu 32. Jadi 33 + 32 = 65.' },
  coba: {
    cargogrid: { judul: 'Coba portal CargoGrid', isi: 'Buka empat tab ini berurutan: hitung harga, tugaskan sopir, lacak kiriman, lalu cetak tagihannya. Harga yang kamu pilih di awal ikut sampai ke tagihan.', contoh: 'Tampilannya sama dengan demo di cargogrid.net. Semua nama dan angkanya contoh.' },
    jobseek: { judul: 'Coba Practice Lab', isi: 'Ini Practice Lab JobSeek Studio yang asli. Isi pengalaman kamu atau pakai contohnya, cocokkan dengan lowongan, lalu latihan interview.', contoh: 'Yang kamu tulis tetap di browser kamu. Tidak ada yang dikirim atau disimpan.' },
    apick: { judul: 'Kerjakan tes apick, lalu coba curang', isi: 'Ini layar yang dilihat kandidat. Pindah ke tab lain sebentar, atau tempel teks di soal terakhir, lalu lihat catatan yang diterima tim rekrutmen.', contoh: 'Tesnya contoh. Jawaban dan catatannya hanya ada di halaman ini.' },
    luluscpns: { judul: 'Kerjakan simulasi CAT mini', isi: 'Layarnya sama dengan ruang ujian LulusCPNS. Bedanya di sini cuma enam soal, sedangkan paket aslinya 110 soal dalam 100 menit.', contoh: 'Soal contoh buatan kami, bukan dari paket LulusCPNS.' },
  },
};
type Teks = typeof id;
const en: Teks = {
  nav: { beranda: 'Home', produk: 'Products', layanan: 'Services', proyek: 'Projects', insights: 'Insights', tentang: 'About', kontak: 'Contact' },
  lewati: 'Skip to content', menu: 'Menu', tutup: 'Close', keBeranda: 'SAIKI, back to home', bahasaLain: 'Bahasa Indonesia', bahasaPendek: 'ID',
  cari: 'Search', cariPetunjuk: 'Search pages or articles', cariKosong: 'Nothing matches. Try another word.',
  jam: 'Switch between morning, noon, sunset and night', waktu: { pagi: 'Morning', siang: 'Noon', sore: 'Sunset', malam: 'Night' },
  tombol: { kontak: 'Contact us', produk: 'See the products', lihat: 'See', situs: 'Open site', semuaProyek: 'See all projects', semuaInsights: 'Read all insights', wa: 'Chat on WhatsApp', kembaliBeranda: 'Back to home' },
  produk: {
    judul: 'Four products made by SAIKI.', isi: 'All of them are running and ready to use. Pick one to see what is inside.',
    pilih: 'Choose by what you need',
    peta: [['Shipments, stock and invoices are kept in different places', 'cargogrid'], ['You have an interview coming and want to practise', 'jobseek-studio'], ['There are many applicants and little time to screen them', 'apick'], ['You are preparing for the Indonesian civil service test', 'luluscpns']],
  },
  layanan: {
    judul: 'Three services for businesses and careers.', isi: 'When you need something made for you, we take it on as a project. Choose one service or combine them.',
    pilih: 'Start from your situation',
    peta: [['Your team still runs on spreadsheets and chat', 'technology'], ['The product is good, but nobody recognises the brand', 'imagery'], ['You want a new direction, a bigger role or a first job', 'consultancy']],
  },
  rincian: { situs: 'Open', jobseek: 'Open the JobSeek Studio page', tanya: 'Questions we often get', terkait: 'Projects from this service', berikut: 'Next', coba: 'Give it a try', bahas: 'Talk about your needs' },
  proyek: {
    judul: 'Projects we have completed.', isi: 'We keep client names private. What you can read here is the problem, the decisions and how we did the work.',
    semua: 'All', saring: 'Filter by service', ringkasan: 'Overview', bidang: 'Industry', tahun: 'Year', durasi: 'Duration', layanan: 'Service', berikut: 'Next project', kembali: 'All projects', tantangan: 'Challenges', solusi: 'Solutions',
  },
  insights: { judul: 'Writing on careers, brands and technology.', isi: 'Guides and lessons from the work of the SAIKI team.', lain: 'Read next', kembali: 'All insights', bagikan: 'Share', tersalin: 'Link copied' },
  tentang: {
    judul: 'Saiki means now.', isi: 'We took the name from Javanese, and we use it as a way of working too.',
    cerita: ['SAIKI began with problems we had ourselves. Not knowing where a career was heading. Watching a good business go unnoticed. Typing the same report into three files.', 'From there we opened three services: Technology, Imagery and Consultancy. Some of those problems turned out to be shared by many people, so we turned them into products: CargoGrid, JobSeek Studio, apick and LulusCPNS.'],
    potongJudul: 'Why are there always five shapes?', potongIsi: 'The SAIKI logo is made of five pieces, the same as the number of letters. On this site those five pieces change with the page: a truck for CargoGrid, a padlock for confidential projects, an envelope for contact.',
    prinsipJudul: 'What we hold on to',
    prinsip: [['Start with the problem', 'We ask before we propose anything, including whether you need us at all.'], ['Speak plainly', 'If we cannot do something, we say so. If there is a cheaper way, we suggest it.'], ['Small first, then in use', 'One part that people already use beats a big plan that has not started.'], ['Keep it confidential', 'We do not use client names or data to promote ourselves.']],
  },
  kontak: {
    judul: 'Tell us what you need.', isi: 'You do not need to know exactly what you want. Describe the situation and we reply within 1 to 2 working days.',
    form: 'Form', lain: 'Rather chat directly?', setelah: 'After you send it',
    langkah: ['We read your message and find the right person on the team.', 'We reply by email or WhatsApp.', 'If it fits, we set up a first conversation. It is free.'],
    perlu: 'What you need', layanan: 'Services', produk: 'Products', lainnya: 'Other', wajib: 'Fields marked * are required.', periksa: 'A few things still need filling in.',
  },
  ajakan: { judul: 'Ready to start, or just have a question?', isi: 'The first conversation is free. We reply within 1 to 2 working days.' },
  kaki: { hak: 'All rights reserved.', privasi: 'Privacy policy', syarat: 'Terms and conditions' },
  takAda: { judul: 'We cannot find this page.', isi: 'The address may have changed or been mistyped.' },
  kategori: id.kategori,
  soal: { pilihan: ['49', '57', '65', '66', '68'], benar: 2, tepat: 'Correct.', belum: 'Not quite.', bahas: 'The gaps are 2, 4, 8, 16, then 32. So 33 + 32 = 65.' },
  coba: {
    cargogrid: { judul: 'Try the CargoGrid portal', isi: 'Open the four tabs in order: work out a price, assign a driver, track the shipment, then create its invoice. The price you choose first carries through to the invoice.', contoh: 'It looks the same as the demo on cargogrid.net. All names and figures are samples.' },
    jobseek: { judul: 'Try the Practice Lab', isi: 'This is the real JobSeek Studio Practice Lab. Enter your experience or load the sample, compare it with a vacancy, then practise the interview.', contoh: 'What you type stays in your browser. Nothing is sent or stored.' },
    apick: { judul: 'Take an apick test, then try to cheat', isi: 'This is the screen a candidate sees. Switch to another tab for a moment, or paste text into the last question, then see the notes the hiring team receives.', contoh: 'This is a sample test. Your answers and the notes stay on this page.' },
    luluscpns: { judul: 'Take a mini CAT simulation', isi: 'This is the LulusCPNS exam room. The app is in Indonesian, like the exam itself. Here you get six questions, while a full package has 110 questions in 100 minutes.', contoh: 'We wrote these sample questions. They are not from a LulusCPNS package.' },
  },
};
export const teks = (l: Locale): Teks => (l === 'en' ? en : id);
