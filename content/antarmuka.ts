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
  coba: {
    cargogrid: { judul: 'Ikuti satu kiriman', isi: 'Geser tahapnya. Data yang sudah ada tidak perlu diketik lagi.', tahap: ['Permintaan', 'Penawaran', 'Job order', 'Pengiriman', 'Bukti terima', 'Tagihan'], baris: [['Rute', 'Jakarta ke Surabaya'], ['Harga jual', 'Rp8.400.000'], ['Nomor job', 'JO-0147'], ['Armada', 'CDD Long, sopir ditugaskan'], ['Diterima', 'Foto dan tanda tangan lengkap'], ['Status', 'Siap ditagih']], geser: 'Tahap kiriman', contoh: 'Contoh data, bukan kiriman asli.' },
    jobseek: { judul: 'Rapikan satu jawaban', isi: 'Pertanyaannya: ceritakan saat kamu menyelesaikan masalah di tempat kerja.', kasar: 'Jawaban kasar', rapi: 'Setelah dirapikan', teksKasar: 'Saya orangnya bisa menyelesaikan masalah. Waktu itu laporan sering telat, terus saya bantu, akhirnya jadi lebih baik.', bagian: [['Situasi', 'Laporan mingguan tim saya sering telat karena datanya dikumpulkan dari lima orang.'], ['Tugas', 'Saya diminta memastikan laporan siap sebelum rapat Senin.'], ['Tindakan', 'Saya membuat satu formulir bersama dan mengingatkan tim tiap Jumat siang.'], ['Hasil', 'Sejak itu laporan sudah siap sebelum rapat dimulai.']], contoh: 'Contoh jawaban untuk menunjukkan susunannya.' },
    apick: { judul: 'Coba curangi soal ini', isi: 'Blok teks soalnya lalu salin, atau pindah ke jendela lain.', soal: 'Mesin A menyelesaikan satu pesanan dalam 6 jam, mesin B dalam 12 jam. Kalau keduanya bekerja bersama, berapa jam pesanan itu selesai?', catatan: 'Catatan sesi', kosong: 'Belum ada percobaan.', salin: 'Mencoba menyalin soal', tempel: 'Mencoba menempel jawaban', pindah: 'Pindah jendela', tutup: 'Soal ditutup saat jendela lain aktif. Klik untuk kembali.', jawab: 'Jawaban kamu', contoh: 'Simulasi kecil. Catatannya hanya ada di halaman ini.' },
    luluscpns: { judul: 'Jawab satu soal TIU', isi: 'Lanjutkan deretnya: 3, 5, 9, 17, 33, ...', pilihan: ['49', '57', '65', '66', '68'], benar: 2, tepat: 'Tepat.', belum: 'Belum tepat.', bahas: 'Selisihnya 2, 4, 8, 16, lalu 32. Jadi 33 + 32 = 65.', ulang: 'Coba lagi', contoh: 'Soal contoh, bukan dari bank soal LulusCPNS.' },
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
  coba: {
    cargogrid: { judul: 'Follow one shipment', isi: 'Move through the stages. Nothing already entered gets typed again.', tahap: ['Request', 'Quote', 'Job order', 'Dispatch', 'Delivery proof', 'Invoice'], baris: [['Route', 'Jakarta to Surabaya'], ['Selling price', 'Rp8,400,000'], ['Job number', 'JO-0147'], ['Vehicle', 'Long box truck, driver assigned'], ['Received', 'Photo and signature complete'], ['Status', 'Ready to bill']], geser: 'Shipment stage', contoh: 'Sample data, not a real shipment.' },
    jobseek: { judul: 'Tidy one answer', isi: 'The question: tell me about a time you solved a problem at work.', kasar: 'Rough answer', rapi: 'After tidying', teksKasar: 'I am a good problem solver. Our reports were often late, so I helped out, and in the end it got better.', bagian: [['Situation', 'My team’s weekly report was often late because five people supplied the data.'], ['Task', 'I was asked to have it ready before the Monday meeting.'], ['Action', 'I made one shared form and reminded the team every Friday at noon.'], ['Result', 'Since then the report has been ready before the meeting starts.']], contoh: 'A sample answer that shows the structure.' },
    apick: { judul: 'Try to cheat on this one', isi: 'Select the question and copy it, or switch to another window.', soal: 'Machine A finishes an order in 6 hours and machine B in 12 hours. If both work together, how many hours does the order take?', catatan: 'Session notes', kosong: 'No attempts yet.', salin: 'Tried to copy the question', tempel: 'Tried to paste an answer', pindah: 'Left the window', tutup: 'The question closes while another window is active. Click to return.', jawab: 'Your answer', contoh: 'A small simulation. The notes stay on this page.' },
    luluscpns: { judul: 'Answer one reasoning question', isi: 'Continue the series: 3, 5, 9, 17, 33, ...', pilihan: ['49', '57', '65', '66', '68'], benar: 2, tepat: 'Correct.', belum: 'Not quite.', bahas: 'The gaps are 2, 4, 8, 16, then 32. So 33 + 32 = 65.', ulang: 'Try again', contoh: 'A sample question, not taken from the LulusCPNS question bank.' },
  },
};
export const teks = (l: Locale): Teks => (l === 'en' ? en : id);
