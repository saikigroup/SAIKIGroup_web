import type { Locale } from '@/lib/i18n';

/** Teks khusus beranda. Judul dan ringkasan produk diambil dari content/rincian.ts. */
const id = {
  judul: 'Satu grup untuk kebutuhan bisnis dan karier kamu.',
  isi: 'SAIKI membangun software, merancang brand, dan mendampingi karier. Kami juga punya empat produk digital sendiri yang bisa langsung kamu pakai.',
  tentang: {
    judul: 'Saiki artinya sekarang.',
    isi: 'Kata ini dari bahasa Jawa. SAIKI mengerjakan dua hal: proyek untuk klien, dan produk milik kami sendiri.',
    data: [['Layanan untuk klien', 'Technology, Imagery, Consultancy'], ['Produk sendiri', 'CargoGrid, JobSeek Studio, apick, LulusCPNS'], ['Yang biasa kami bantu', 'Bisnis yang sedang tumbuh dan orang yang sedang menata karier']],
    tombol: 'Tentang SAIKI',
  },
  cargogrid: [['CRM dan permintaan harga', 'Permintaan dari email dan WhatsApp masuk ke satu kotak.'], ['Harga dan tarif vendor', 'Margin terlihat sebelum penawaran dikirim.'], ['Pengiriman dan armada', 'Penawaran yang disetujui langsung jadi job order.'], ['Gudang', 'Barang masuk, stok, dan biaya simpan tercatat di satu tempat.'], ['Tagihan dan akuntansi', 'Bukti terima lengkap, pekerjaan siap ditagih.']],
  jobseek: { soal: 'Contoh latihan: “Apa yang pernah kamu perbaiki di tempat kerja?”', jawab: ['Jadi sebenarnya gini,', 'saya kelola Instagram toko.', 'Terus ya kurang lebih gitu,', 'saya susun ulang jadwalnya,', 'jadi tayang 3 kali seminggu.'], potong: 'Buang basa-basinya', balik: 'Kembalikan jawaban awal' },
  apick: { tanya: 'Soal\nterbuka', tutup: 'Soal\nditutup', potong: 'Coba pindah jendela', balik: 'Kembali ke soal' },
  cpns: { soal: 'Contoh soal TIU. Lanjutkan deretnya, pilih satu.', contoh: 'Soal contoh, bukan dari bank soal LulusCPNS.' },
  layanan: { judul: 'Butuh dikerjakan khusus? Ada tiga layanan.', semua: 'Bandingkan ketiga layanan', hubungi: 'Belum yakin yang mana? Tanya kami' },
  proyek: { judul: 'Proyek yang sudah kami kerjakan.', isi: 'Nama klien kami rahasiakan. Masalah dan cara kami menyelesaikannya bisa kamu baca.', tutup: 'Klien dirahasiakan' },
  insights: { judul: 'Tulisan soal karier, brand, dan teknologi.', isi: 'Panduan dan pengalaman dari pekerjaan tim SAIKI.' },
  kontak: { judul: 'Ceritakan yang kamu butuhkan.', isi: 'Kirim lewat formulir atau WhatsApp. Kami balas dalam 1 sampai 2 hari kerja, dan obrolan pertama gratis.' },
};
const en: typeof id = {
  judul: 'One group for your business and your career.',
  isi: 'SAIKI builds software, designs brands and supports people through career moves. We also run four digital products of our own that you can use today.',
  tentang: {
    judul: 'Saiki means now.',
    isi: 'The word is Javanese. SAIKI does two things: projects for clients, and products of our own.',
    data: [['Services for clients', 'Technology, Imagery, Consultancy'], ['Our own products', 'CargoGrid, JobSeek Studio, apick, LulusCPNS'], ['Who we usually help', 'Growing businesses and people planning a career move']],
    tombol: 'About SAIKI',
  },
  cargogrid: [['CRM and rate requests', 'Requests from email and WhatsApp land in one inbox.'], ['Pricing and vendor rates', 'See the margin before the quote goes out.'], ['Dispatch and fleet', 'An approved quote becomes a job order.'], ['Warehouse', 'Inbound goods, stock and storage fees in one place.'], ['Billing and accounting', 'Proof of delivery complete, job ready to bill.']],
  jobseek: { soal: 'Sample practice: “What have you improved at work?”', jawab: ['So basically, well,', 'I ran the shop’s Instagram.', 'And, you know, sort of,', 'I rebuilt the schedule,', 'so we post 3 times a week.'], potong: 'Remove the filler', balik: 'Bring back the first answer' },
  apick: { tanya: 'Question\nopen', tutup: 'Question\nclosed', potong: 'Try switching windows', balik: 'Back to the question' },
  cpns: { soal: 'A sample reasoning question. Continue the series, pick one.', contoh: 'A sample question, not from the LulusCPNS bank.' },
  layanan: { judul: 'Need something made for you? We offer three services.', semua: 'Compare the three services', hubungi: 'Not sure which one? Ask us' },
  proyek: { judul: 'Projects we have completed.', isi: 'We keep client names private. The problem and how we solved it are yours to read.', tutup: 'Client confidential' },
  insights: { judul: 'Writing on careers, brands and technology.', isi: 'Guides and lessons from the work of the SAIKI team.' },
  kontak: { judul: 'Tell us what you need.', isi: 'Use the form or WhatsApp. We reply within 1 to 2 working days, and the first conversation is free.' },
};
export const teksBeranda = (l: Locale) => (l === 'en' ? en : id);
