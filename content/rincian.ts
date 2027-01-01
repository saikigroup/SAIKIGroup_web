import type { Locale } from '@/lib/i18n';
import type { NamaSimbol } from '@/components/potong/simbol';

/** Isi halaman detail produk dan layanan. Satu susunan untuk keduanya. */
export type Butir = { judul: string; isi: string };
export type IsiRincian = {
  judul: string;
  ringkas: string;
  pembuka: string;
  fitur: { judul: string; butir: Butir[] };
  alur: { judul: string; langkah: Butir[] };
  untuk: { judul: string; daftar: string[] };
  tanya: Butir[];
  meta: { title: string; description: string };
};
export type Rincian = {
  kunci: string;
  nama: string;
  jenis: 'produk' | 'layanan';
  pose: NamaSimbol;
  situs?: string;
  isi: Record<Locale, IsiRincian>;
};

export const PRODUK: Rincian[] = [
  {
    kunci: 'cargogrid', nama: 'CargoGrid', jenis: 'produk', pose: 'truk', situs: 'https://www.cargogrid.net/',
    isi: {
      id: {
        judul: 'Satu sistem logistik, dari permintaan harga sampai tagihan.',
        ringkas: 'CargoGrid menyatukan kerja sales, operasional, gudang, dan keuangan untuk freight forwarder, 3PL, dan perusahaan trucking.',
        pembuka: 'Di banyak perusahaan logistik, satu pengiriman dicatat berkali-kali: di WhatsApp sales, di Excel operasional, lalu di aplikasi akuntansi. CargoGrid menyimpannya sekali. Data dari permintaan harga ikut terbawa sampai tagihan terbit, jadi tim berikutnya tinggal meneruskan.',
        fitur: {
          judul: 'Bagian yang sudah siap pakai',
          butir: [
            { judul: 'CRM dan permintaan harga', isi: 'Permintaan dari email dan WhatsApp masuk ke satu kotak. Sales melihat siapa yang belum dibalas dan peluang mana yang masih berjalan.' },
            { judul: 'Harga dan tarif vendor', isi: 'Tarif beli dan jual tersimpan di satu buku tarif. Margin sudah terlihat sebelum penawaran dikirim.' },
            { judul: 'Pengiriman dan armada', isi: 'Penawaran yang disetujui langsung berubah jadi job order. Dari sana tim membuat manifest, membagi rute, lalu menugaskan sopir dan kendaraan.' },
            { judul: 'Gudang', isi: 'Barang masuk, letak rak, pengambilan, stok opname, dan biaya simpan tercatat di satu tempat, untuk satu gudang atau beberapa.' },
            { judul: 'Tagihan dan akuntansi', isi: 'Bukti terima barang yang lengkap menandai pekerjaan siap ditagih. Umur piutang, tagihan vendor, dan laba rugi dibaca dari data yang sama.' },
            { judul: 'Portal pelanggan', isi: 'Pelanggan memesan, melacak kiriman, mengecek stok, dan mengunduh dokumen sendiri, di portal yang memakai logo perusahaan kamu.' },
          ],
        },
        alur: {
          judul: 'Cara mulainya',
          langkah: [
            { judul: 'Petakan alur kerja', isi: 'Kami lihat cara tim kamu bekerja sekarang, termasuk file Excel yang masih dipakai.' },
            { judul: 'Pilih modul', isi: 'Mulai dari bagian yang paling sering macet. Modul lain bisa menyusul.' },
            { judul: 'Pindahkan data', isi: 'Pelanggan, vendor, dan tarif dimasukkan, lalu dicoba bersama tim kamu.' },
            { judul: 'Jalankan', isi: 'Tim memakai CargoGrid untuk pekerjaan asli, dengan pendampingan dari kami.' },
          ],
        },
        untuk: { judul: 'Cocok untuk', daftar: ['Freight forwarder yang penawarannya sering telat', 'Operator gudang dan 3PL', 'Perusahaan trucking FTL dan LTL', 'Tim logistik internal di pabrik atau distributor'] },
        tanya: [
          { judul: 'Harus ambil semua modul?', isi: 'Tidak. CargoGrid dijual per paket, mulai dari portal pelacakan sampai ERP lengkap.' },
          { judul: 'Alurnya bisa disesuaikan?', isi: 'Bisa. Tahap kerja, format dokumen, penomoran, dan hak akses diatur mengikuti prosedur perusahaan kamu.' },
          { judul: 'Bisa lihat dulu?', isi: 'Bisa. Situs CargoGrid punya simulasi dan kalkulator yang terbuka untuk dicoba. Kamu juga bisa minta demo dari kami.' },
        ],
        meta: { title: 'CargoGrid: sistem operasional logistik | SAIKI', description: 'CargoGrid menghubungkan permintaan harga, tarif, armada, gudang, bukti terima, dan tagihan untuk freight forwarder, 3PL, dan perusahaan trucking di Indonesia.' },
      },
      en: {
        judul: 'One logistics system, from rate request to invoice.',
        ringkas: 'CargoGrid connects sales, operations, warehouse and finance for freight forwarders, 3PLs and trucking companies.',
        pembuka: 'In many logistics companies a single shipment gets typed in again and again: in a sales chat, in an operations spreadsheet, then in the accounting app. CargoGrid stores it once. Details from the rate request travel all the way to the invoice, so the next team simply carries on.',
        fitur: {
          judul: 'Parts that are ready to use',
          butir: [
            { judul: 'CRM and rate requests', isi: 'Requests from email and WhatsApp land in one inbox. Sales can see who is still waiting and which deals are open.' },
            { judul: 'Pricing and vendor rates', isi: 'Buying and selling rates live in one rate book. You see the margin before the quote goes out.' },
            { judul: 'Dispatch and fleet', isi: 'An approved quote becomes a job order. From there the team builds the manifest, splits the route and assigns drivers and vehicles.' },
            { judul: 'Warehouse', isi: 'Inbound goods, bin locations, picking, stock counts and storage fees are kept in one place, for one warehouse or several.' },
            { judul: 'Billing and accounting', isi: 'A complete proof of delivery marks the job as ready to bill. Receivables, vendor bills and profit are read from the same data.' },
            { judul: 'Customer portal', isi: 'Customers book, track shipments, check stock and download documents themselves, in a portal that carries your logo.' },
          ],
        },
        alur: {
          judul: 'How to get started',
          langkah: [
            { judul: 'Map the workflow', isi: 'We look at how your team works today, spreadsheets included.' },
            { judul: 'Pick the modules', isi: 'Start with the part that gets stuck most often. Others can follow.' },
            { judul: 'Move the data', isi: 'Customers, vendors and rates are loaded, then tested with your team.' },
            { judul: 'Go live', isi: 'Your team runs real jobs on CargoGrid while we stay close.' },
          ],
        },
        untuk: { judul: 'A good fit for', daftar: ['Freight forwarders whose quotes go out late', 'Warehouse operators and 3PLs', 'FTL and LTL trucking companies', 'In-house logistics teams at factories or distributors'] },
        tanya: [
          { judul: 'Do we need every module?', isi: 'No. CargoGrid is sold in plans, from a tracking portal up to the full ERP.' },
          { judul: 'Can the workflow be adjusted?', isi: 'Yes. Stages, document formats, numbering and access rights follow your own procedures.' },
          { judul: 'Can we see it first?', isi: 'Yes. The CargoGrid site has simulations and calculators anyone can try, and you can ask us for a demo.' },
        ],
        meta: { title: 'CargoGrid: logistics operations software | SAIKI', description: 'CargoGrid connects rate requests, pricing, fleet, warehouse, proof of delivery and billing for freight forwarders, 3PLs and trucking companies in Indonesia.' },
      },
    },
  },
  {
    kunci: 'jobseek-studio', nama: 'JobSeek Studio', jenis: 'produk', pose: 'suara',
    isi: {
      id: {
        judul: 'Latihan interview pakai pengalaman kamu sendiri.',
        ringkas: 'JobSeek Studio adalah aplikasi Windows untuk menyiapkan CV, membaca lowongan, dan berlatih menjawab pertanyaan interview.',
        pembuka: 'Panggilan interview sudah datang, tapi bahannya tercecer: CV di satu file, lowongan di tautan, pengalaman di kepala. JobSeek Studio mengumpulkan ketiganya, lalu menyusun pertanyaan yang mungkin muncul dan menemani kamu berlatih menjawab.',
        fitur: {
          judul: 'Yang bisa kamu kerjakan di dalamnya',
          butir: [
            { judul: 'Bedah CV', isi: 'Temukan kemampuan dan pencapaian yang paling perlu ditonjolkan untuk posisi yang kamu incar.' },
            { judul: 'Baca lowongan', isi: 'Tempel deskripsi lowongan. Kebutuhannya diuraikan dan dihubungkan dengan pengalaman kamu.' },
            { judul: 'Simpan pengalaman', isi: 'Proyek, sertifikat, dan cerita kerja tersimpan rapi, jadi interview berikutnya tidak mulai dari nol.' },
            { judul: 'Siapkan pertanyaan', isi: 'Kemungkinan pertanyaan dari HR, calon atasan, dan direktur, sesuai tahap seleksi.' },
            { judul: 'Latihan tanya jawab', isi: 'Simulasi dengan AI, diulang sebanyak yang kamu perlu. Bentuknya tanya jawab, tanpa panggilan video.' },
            { judul: 'Rapikan jawaban', isi: 'Jawaban yang terlalu umum dibuat lebih runtut, dengan fakta dan gaya bicara kamu tetap dipakai.' },
          ],
        },
        alur: {
          judul: 'Dari lowongan sampai siap dipanggil',
          langkah: [
            { judul: 'Masukkan CV', isi: 'Profil karier kamu tersusun dari sini.' },
            { judul: 'Tempel lowongan', isi: 'Kamu tahu bagian mana yang sudah cocok dan mana yang perlu disiapkan.' },
            { judul: 'Jawab pertanyaan', isi: 'Mulai dari jawaban kasar dulu.' },
            { judul: 'Ulangi dan rapikan', isi: 'Perbaiki sampai enak diucapkan, baru datang ke interview.' },
          ],
        },
        untuk: { judul: 'Cocok untuk', daftar: ['Lulusan baru yang baru pertama kali interview', 'Kamu yang mau pindah bidang', 'Profesional yang sudah lama tidak melamar kerja'] },
        tanya: [
          { judul: 'Jawabannya dibuatkan AI?', isi: 'AI membantu menyusun. Bahannya tetap pengalaman kamu, supaya kamu bisa menjelaskannya saat ditanya lebih jauh.' },
          { judul: 'Jalan di perangkat apa?', isi: 'JobSeek Studio adalah aplikasi desktop untuk Windows. Contoh alurnya bisa dicoba di browser.' },
          { judul: 'Ada bahasa Inggris?', isi: 'Ada. Latihan bisa dalam bahasa Indonesia atau Inggris.' },
        ],
        meta: { title: 'JobSeek Studio: latihan interview dari CV kamu | SAIKI', description: 'Aplikasi Windows untuk membedah CV, membaca lowongan, menyiapkan pertanyaan interview, dan berlatih menjawab memakai pengalaman kamu sendiri.' },
      },
      en: {
        judul: 'Practise interviews with your own experience.',
        ringkas: 'JobSeek Studio is a Windows app for preparing your CV, reading vacancies and rehearsing interview answers.',
        pembuka: 'The interview is booked, but the material is scattered: your CV in one file, the vacancy behind a link, your experience in your head. JobSeek Studio brings them together, suggests the questions you may face and keeps you company while you practise.',
        fitur: {
          judul: 'What you can do in it',
          butir: [
            { judul: 'Read your CV closely', isi: 'Find the skills and achievements worth putting first for the role you want.' },
            { judul: 'Break down a vacancy', isi: 'Paste the job description. Its requirements are laid out and linked to your experience.' },
            { judul: 'Keep your experience', isi: 'Projects, certificates and work stories are stored in order, so the next interview does not start from zero.' },
            { judul: 'Prepare questions', isi: 'Likely questions from HR, the hiring manager and the director, for each stage.' },
            { judul: 'Rehearse', isi: 'Practise with AI as many times as you need. It is a written and spoken Q&A, with no video call.' },
            { judul: 'Tidy your answers', isi: 'Vague answers become clearer while your facts and your own voice stay in.' },
          ],
        },
        alur: {
          judul: 'From vacancy to interview day',
          langkah: [
            { judul: 'Add your CV', isi: 'Your career profile is built from it.' },
            { judul: 'Paste the vacancy', isi: 'See what already fits and what needs work.' },
            { judul: 'Answer the questions', isi: 'A rough answer is a fine place to start.' },
            { judul: 'Repeat and refine', isi: 'Improve it until it is easy to say out loud.' },
          ],
        },
        untuk: { judul: 'A good fit for', daftar: ['New graduates facing a first interview', 'People moving into a new field', 'Professionals who have not applied for a job in years'] },
        tanya: [
          { judul: 'Does AI write the answers?', isi: 'AI helps you structure them. The material is still your experience, so you can explain it when the follow-up question comes.' },
          { judul: 'What does it run on?', isi: 'JobSeek Studio is a desktop app for Windows. A sample of the flow runs in your browser.' },
          { judul: 'Is there an English mode?', isi: 'Yes. You can practise in English or Indonesian.' },
        ],
        meta: { title: 'JobSeek Studio: interview practice from your CV | SAIKI', description: 'A Windows app to study your CV, break down a vacancy, prepare interview questions and rehearse answers based on your own experience.' },
      },
    },
  },
  {
    kunci: 'apick', nama: 'apick', jenis: 'produk', pose: 'diafragma', situs: 'https://www.apick.id/id',
    isi: {
      id: {
        judul: 'Tes rekrutmen online yang susah dicontek pakai AI.',
        ringkas: 'apick menyaring pelamar lewat tes di browser. Soal tertutup saat pelamar pindah jendela, dan percobaannya tercatat di samping skor.',
        pembuka: 'Sekarang pelamar bisa menyalin soal, menempelkannya ke asisten AI, lalu menyalin jawabannya. apick membuat cara itu sulit dari langkah pertama. Kalau masih dicoba, percobaannya tercatat bersama jamnya dan tim kamu bisa membacanya.',
        fitur: {
          judul: 'Isinya',
          butir: [
            { judul: 'Pengaman tes', isi: 'Salin dan tempel dimatikan, dan soal tertutup saat pelamar pindah jendela. Ada tiga tingkat, dari yang tanpa kamera sampai yang mewajibkan satu monitor.' },
            { judul: 'Lowongan dari nama posisi', isi: 'Ketik nama posisinya. Syarat, tes, dan pertanyaan interview terisi, lalu kamu sesuaikan. Lebih dari 100 jabatan sudah tersedia.' },
            { judul: 'Skor yang sudah urut', isi: 'Hasil tes dinilai dan diurutkan, lengkap dengan alasannya. Keputusan memanggil tetap di tangan tim kamu.' },
            { judul: 'Ragam tes', isi: 'Penalaran, kepribadian, keahlian posisi, simulasi kerja, bahasa Inggris, kepemimpinan, dan lainnya.' },
            { judul: 'Satu tempat per kandidat', isi: 'Hasil tes, catatan interview, dan penawaran tersimpan di kandidat yang sama.' },
          ],
        },
        alur: {
          judul: 'Cara pakainya',
          langkah: [
            { judul: 'Buat ruang kerja', isi: 'Pasang logo perusahaan kamu.' },
            { judul: 'Ketik posisinya', isi: 'Baca isi yang muncul, sesuaikan, lalu tayangkan.' },
            { judul: 'Bagikan tautan', isi: 'Pelamar mengerjakan tes dari browser.' },
            { judul: 'Baca hasilnya', isi: 'Skor dan catatan sesi muncul di daftar yang sama.' },
          ],
        },
        untuk: { judul: 'Cocok untuk', daftar: ['HR yang menerima ratusan lamaran', 'Headhunter dan penyedia tenaga kerja', 'Pemilik usaha yang merekrut tanpa tim HR'] },
        tanya: [
          { judul: 'Bisa dicoba gratis?', isi: 'Bisa. Paket Free tersedia tanpa kartu kredit. Rincian paket ada di situs apick.' },
          { judul: 'Pelamar harus pasang aplikasi?', isi: 'Tidak. Tes dikerjakan dari browser, dan tingkat Basic bisa lewat ponsel tanpa kamera.' },
          { judul: 'Apakah apick memutuskan siapa yang lolos?', isi: 'Tidak. apick memberi skor dan alasannya. Tim kamu yang memilih.' },
        ],
        meta: { title: 'apick: tes rekrutmen online anti curang | SAIKI', description: 'apick menyaring pelamar lewat tes online dengan pengaman salin tempel, catatan sesi, skor yang terurut, dan isi siap pakai untuk lebih dari 100 jabatan.' },
      },
      en: {
        judul: 'Online hiring tests that are hard to cheat with AI.',
        ringkas: 'apick screens applicants with browser tests. Questions close when an applicant switches windows, and the attempt is logged beside the score.',
        pembuka: 'Applicants can now copy a question, paste it into an AI assistant and copy the answer back. apick makes that difficult from the first step. If someone still tries, the attempt is logged with its time and your team can read it.',
        fitur: {
          judul: 'What is inside',
          butir: [
            { judul: 'Test protection', isi: 'Copy and paste are off, and questions close when the applicant switches windows. There are three levels, from no camera to a single required monitor.' },
            { judul: 'Vacancies from a job title', isi: 'Type the role. Requirements, tests and interview questions fill in for you to adjust. More than 100 roles are ready.' },
            { judul: 'Scores already sorted', isi: 'Results are scored and ranked, each with its reasons. Who to call is still your decision.' },
            { judul: 'A range of tests', isi: 'Reasoning, personality, role skills, work simulation, English, leadership and more.' },
            { judul: 'One place per candidate', isi: 'Test results, interview notes and the offer stay with the same candidate.' },
          ],
        },
        alur: {
          judul: 'How it works',
          langkah: [
            { judul: 'Create a workspace', isi: 'Add your company logo.' },
            { judul: 'Type the role', isi: 'Read what appears, adjust it and publish.' },
            { judul: 'Share the link', isi: 'Applicants take the test in a browser.' },
            { judul: 'Read the results', isi: 'Scores and session notes appear in one list.' },
          ],
        },
        untuk: { judul: 'A good fit for', daftar: ['HR teams with hundreds of applications', 'Headhunters and staffing firms', 'Owners who hire without an HR team'] },
        tanya: [
          { judul: 'Can I try it for free?', isi: 'Yes. The Free plan needs no credit card. Plan details are on the apick site.' },
          { judul: 'Do applicants install anything?', isi: 'No. Tests run in the browser, and the Basic level works on a phone without a camera.' },
          { judul: 'Does apick decide who passes?', isi: 'No. It gives a score and the reasons. Your team chooses.' },
        ],
        meta: { title: 'apick: online hiring tests that resist cheating | SAIKI', description: 'apick screens applicants with protected online tests, session notes, ranked scores and ready-made content for more than 100 roles.' },
      },
    },
  },
  {
    kunci: 'luluscpns', nama: 'LulusCPNS', jenis: 'produk', pose: 'pensil', situs: 'https://luluscpns.saiki.id',
    isi: {
      id: {
        judul: 'Belajar dan latihan SKD CPNS di satu tempat.',
        ringkas: 'LulusCPNS berisi kelas dari dasar dan tryout CPNS 2026, dengan skor terpisah untuk TWK, TIU, dan TKP.',
        pembuka: 'Skor total saja belum cukup untuk tahu apa yang harus dipelajari. LulusCPNS memecah hasil kamu menjadi TWK, TIU, dan TKP, menunjukkan selisihnya dari nilai ambang, lalu mengarahkan kamu ke pelajaran yang masih lemah.',
        fitur: {
          judul: 'Yang kamu dapat',
          butir: [
            { judul: 'Kelas dari nol', isi: '78 pelajaran TWK, TIU, TKP, dan SKB. Tiap materi bisa dipelajari lewat praktik, visual, bacaan, atau audio.' },
            { judul: 'Tryout bertingkat', isi: '25 paket dalam lima level, dari Dasar sampai Tersulit.' },
            { judul: 'Simulasi CAT', isi: '110 soal dalam 100 menit, dengan susunan yang sama seperti SKD.' },
            { judul: 'Rapor per subtes', isi: 'Skor TWK, TIU, dan TKP beserta selisihnya dari nilai ambang.' },
            { judul: 'Cari formasi', isi: 'Telusuri formasi CPNS 2026 menurut instansi, jabatan, dan pendidikan.' },
            { judul: 'Tanya Canti', isi: 'Tempat bertanya soal pendaftaran, berkas, dan cara belajar.' },
          ],
        },
        alur: {
          judul: 'Urutan belajarnya',
          langkah: [
            { judul: 'Coba satu tryout', isi: 'Ada paket gratis yang bisa dikerjakan tanpa akun.' },
            { judul: 'Baca rapornya', isi: 'Lihat subtes mana yang masih di bawah nilai ambang.' },
            { judul: 'Ambil pelajarannya', isi: 'Belajar dari bagian yang paling menahan skor.' },
            { judul: 'Naik level', isi: 'Ulangi dengan paket yang lebih sulit.' },
          ],
        },
        untuk: { judul: 'Cocok untuk', daftar: ['Pejuang CPNS yang baru pertama kali daftar', 'Kamu yang pernah gugur di nilai ambang', 'Yang belajar sambil kerja dan waktunya terbatas'] },
        tanya: [
          { judul: 'Ada yang gratis?', isi: 'Ada. Satu paket tryout terbuka tanpa akun, dan akun gratis membuka sebagian kelas.' },
          { judul: 'Apakah ini situs resmi BKN?', isi: 'Tidak. LulusCPNS adalah tempat latihan mandiri milik SAIKI. Pendaftaran tetap lewat situs resmi pemerintah.' },
          { judul: 'Sertifikatnya bisa dipakai melamar?', isi: 'Sertifikat tryout hanya catatan latihan kamu, dan bukan dokumen resmi.' },
        ],
        meta: { title: 'LulusCPNS: kelas dan tryout SKD CPNS 2026 | SAIKI', description: 'Belajar TWK, TIU, dan TKP dari dasar, kerjakan simulasi CAT 110 soal, lalu baca skor per subtes dan selisihnya dari nilai ambang.' },
      },
      en: {
        judul: 'Study and practise for the civil service test in one place.',
        ringkas: 'LulusCPNS has lessons and mock exams for Indonesia’s 2026 civil service selection, with a separate score for each part.',
        pembuka: 'A total score does not tell you what to study next. LulusCPNS splits your result into the three parts of the basic competency test, shows how far each one is from the passing grade and points you to the lessons you still need. The product itself is in Indonesian, like the exam.',
        fitur: {
          judul: 'What you get',
          butir: [
            { judul: 'Lessons from zero', isi: '78 lessons across civics, general intelligence, personal traits and field tests. Learn by practice, visuals, reading or audio.' },
            { judul: 'Graded mock exams', isi: '25 sets in five levels, from basic to hardest.' },
            { judul: 'Computer-based simulation', isi: '110 questions in 100 minutes, arranged like the real basic test.' },
            { judul: 'A report for each part', isi: 'Separate scores and the gap to every passing grade.' },
            { judul: 'Search openings', isi: 'Browse 2026 openings by institution, role and education.' },
            { judul: 'Ask Canti', isi: 'A helper for questions about registration, documents and study plans.' },
          ],
        },
        alur: {
          judul: 'A way to study',
          langkah: [
            { judul: 'Take one mock exam', isi: 'A free set is open without an account.' },
            { judul: 'Read your report', isi: 'See which part is still under the passing grade.' },
            { judul: 'Take the lessons', isi: 'Start with the part that holds your score back.' },
            { judul: 'Move up a level', isi: 'Repeat with a harder set.' },
          ],
        },
        untuk: { judul: 'A good fit for', daftar: ['First-time civil service applicants', 'People who missed a passing grade before', 'Anyone studying around a full-time job'] },
        tanya: [
          { judul: 'Is any of it free?', isi: 'Yes. One mock exam is open without an account, and a free account unlocks part of the lessons.' },
          { judul: 'Is this an official government site?', isi: 'No. LulusCPNS is an independent practice platform by SAIKI. Registration still happens on the official government site.' },
          { judul: 'Is the certificate official?', isi: 'The mock exam certificate is a record of your practice and has no official standing.' },
        ],
        meta: { title: 'LulusCPNS: civil service exam practice | SAIKI', description: 'Lessons, a 110-question exam simulation and a score report for each part of Indonesia’s 2026 civil service basic test.' },
      },
    },
  },
];

export const LAYANAN: Rincian[] = [
  {
    kunci: 'technology', nama: 'SAIKI Technology', jenis: 'layanan', pose: 'kode',
    isi: {
      id: {
        judul: 'Aplikasi dan sistem yang mengikuti cara kerja tim kamu.',
        ringkas: 'Aplikasi khusus, software siap pakai bermerek kamu, dan integrasi antarsistem.',
        pembuka: 'Biasanya masalahnya sudah kelihatan sebelum kami datang: angka yang beda di dua file, persetujuan yang nyangkut di chat, laporan yang baru jadi setelah rapat selesai. Kami mulai dari situ, lalu membangun bagian yang paling menghemat waktu lebih dulu.',
        fitur: {
          judul: 'Yang kami kerjakan',
          butir: [
            { judul: 'Aplikasi khusus', isi: 'Aplikasi web atau internal yang dibuat mengikuti prosedur kamu, lengkap dengan hak akses dan riwayat perubahannya.' },
            { judul: 'Software bermerek kamu', isi: 'Kami punya sistem yang sudah jalan. Tinggal disesuaikan dengan nama, tampilan, dan kebutuhan kamu.' },
            { judul: 'Digitalisasi proses', isi: 'Formulir, persetujuan, dan laporan yang tadinya manual dipindahkan ke satu alur.' },
            { judul: 'Perbaikan sistem lama', isi: 'Menambah fitur atau menyambungkan sistem yang sudah kamu pakai, tanpa membuang semuanya.' },
          ],
        },
        alur: {
          judul: 'Cara kerjanya',
          langkah: [
            { judul: 'Cari titik macet', isi: 'Kami bicara dengan orang yang mengerjakan prosesnya sehari-hari.' },
            { judul: 'Sepakati lingkupnya', isi: 'Kamu dapat daftar fitur, urutan pengerjaan, dan biayanya secara tertulis.' },
            { judul: 'Bangun bertahap', isi: 'Hasil tiap tahap bisa dicoba tim kamu sebelum lanjut.' },
            { judul: 'Serah terima', isi: 'Pelatihan, dokumentasi, dan pendampingan setelah sistem dipakai.' },
          ],
        },
        untuk: { judul: 'Biasanya dibutuhkan saat', daftar: ['Operasional masih bergantung pada spreadsheet dan chat', 'Startup butuh versi pertama untuk diuji ke pengguna', 'Dua sistem atau lebih belum saling tersambung'] },
        tanya: [
          { judul: 'Kode sumbernya milik siapa?', isi: 'Itu disepakati di awal dan ditulis di kontrak, sebelum pengerjaan dimulai.' },
          { judul: 'Bisa mulai kecil?', isi: 'Bisa. Banyak proyek lebih aman dimulai dari satu proses, lalu dikembangkan setelah terbukti dipakai.' },
          { judul: 'Produk SAIKI juga dibuat tim ini?', isi: 'Ya. CargoGrid, JobSeek Studio, apick, dan LulusCPNS dibangun di dalam SAIKI.' },
        ],
        meta: { title: 'SAIKI Technology: aplikasi dan sistem bisnis', description: 'Pembuatan aplikasi khusus, software white-label, digitalisasi proses, dan integrasi sistem untuk bisnis di Indonesia.' },
      },
      en: {
        judul: 'Apps and systems that follow the way your team works.',
        ringkas: 'Custom applications, ready-made software under your brand, and integrations.',
        pembuka: 'The problem is usually visible before we arrive: two files with different numbers, an approval stuck in a chat, a report that is ready after the meeting. We start there and build the part that saves the most time first.',
        fitur: {
          judul: 'What we do',
          butir: [
            { judul: 'Custom applications', isi: 'Web or internal apps built around your procedures, with access rights and a history of changes.' },
            { judul: 'Software under your brand', isi: 'We have systems that already run. We adapt the name, the look and the features to you.' },
            { judul: 'Process digitisation', isi: 'Forms, approvals and reports that were manual move into one flow.' },
            { judul: 'Work on existing systems', isi: 'New features or connections for the system you already use, without throwing it away.' },
          ],
        },
        alur: {
          judul: 'How we work',
          langkah: [
            { judul: 'Find the bottleneck', isi: 'We talk to the people who do the work every day.' },
            { judul: 'Agree on the scope', isi: 'You get the feature list, the order of work and the cost in writing.' },
            { judul: 'Build in stages', isi: 'Your team tries each stage before we go on.' },
            { judul: 'Hand over', isi: 'Training, documentation and support once the system is in use.' },
          ],
        },
        untuk: { judul: 'Usually needed when', daftar: ['Operations still depend on spreadsheets and chat', 'A startup needs a first version to test with users', 'Two or more systems do not talk to each other'] },
        tanya: [
          { judul: 'Who owns the source code?', isi: 'We agree on that up front and put it in the contract before work begins.' },
          { judul: 'Can we start small?', isi: 'Yes. Many projects are safer when they begin with one process and grow once people use it.' },
          { judul: 'Does this team build the SAIKI products?', isi: 'Yes. CargoGrid, JobSeek Studio, apick and LulusCPNS are all built inside SAIKI.' },
        ],
        meta: { title: 'SAIKI Technology: applications and business systems', description: 'Custom applications, white-label software, process digitisation and system integration for businesses in Indonesia.' },
      },
    },
  },
  {
    kunci: 'imagery', nama: 'SAIKI Imagery', jenis: 'layanan', pose: 'mekar',
    isi: {
      id: {
        judul: 'Identitas visual dan konten supaya brand kamu mudah dikenali.',
        ringkas: 'Identitas visual, strategi komunikasi, konten, dan kampanye.',
        pembuka: 'Logo yang bagus tetap sulit diingat kalau warnanya berubah di tiap postingan dan nada bicaranya ikut siapa yang sedang memegang akun. Kami menyusun aturannya, membuat bahannya, lalu memastikan tim kamu bisa memakainya sendiri.',
        fitur: {
          judul: 'Yang kami kerjakan',
          butir: [
            { judul: 'Identitas visual', isi: 'Logo, warna, huruf, dan cara memakainya, disusun jadi panduan yang bisa diikuti siapa pun di tim kamu.' },
            { judul: 'Strategi komunikasi', isi: 'Siapa yang diajak bicara, apa pesannya, dan di mana pesan itu paling mungkin dilihat.' },
            { judul: 'Konten', isi: 'Foto, desain, video, dan tulisan dengan satu gaya yang konsisten.' },
            { judul: 'Kampanye', isi: 'Dari ide sampai tayang, dengan ukuran keberhasilan yang disepakati sebelum mulai.' },
          ],
        },
        alur: {
          judul: 'Cara kerjanya',
          langkah: [
            { judul: 'Kenali dulu', isi: 'Kami bicara dengan kamu dan, kalau bisa, dengan pelanggan kamu.' },
            { judul: 'Pilih satu arah', isi: 'Kamu melihat beberapa arah beserta alasannya, lalu memilih satu untuk dikembangkan.' },
            { judul: 'Buat sistemnya', isi: 'Arah itu diuji di tempat yang benar-benar kamu pakai: kemasan, media sosial, sampai presentasi.' },
            { judul: 'Serahkan bahannya', isi: 'File siap pakai dan panduan, plus sesi singkat untuk tim kamu.' },
          ],
        },
        untuk: { judul: 'Biasanya dibutuhkan saat', daftar: ['Bisnis baru belum punya identitas', 'Brand lama terasa ketinggalan dari kualitas produknya', 'Konten sudah rutin tapi tampilannya tidak konsisten'] },
        tanya: [
          { judul: 'Bisa logo saja?', isi: 'Bisa dibicarakan. Kami tetap menyarankan warna, huruf, dan aturan dasarnya sekalian, supaya logonya dipakai dengan benar.' },
          { judul: 'Kalau sudah punya brand?', isi: 'Kami bisa merapikan yang ada dan melengkapi yang kurang, tanpa mulai dari awal.' },
          { judul: 'Hak pakai desainnya bagaimana?', isi: 'Haknya ditulis di perjanjian kerja, termasuk font atau foto berlisensi yang dipakai.' },
        ],
        meta: { title: 'SAIKI Imagery: identitas brand dan kampanye', description: 'Identitas visual, strategi komunikasi, konten, dan kampanye untuk bisnis baru maupun brand yang ingin diperbarui.' },
      },
      en: {
        judul: 'Visual identity and content that make your brand easy to recognise.',
        ringkas: 'Visual identity, communication strategy, content and campaigns.',
        pembuka: 'A good logo is still hard to remember when the colours change with every post and the tone depends on who holds the account. We write the rules, make the materials and check that your team can use them without us.',
        fitur: {
          judul: 'What we do',
          butir: [
            { judul: 'Visual identity', isi: 'Logo, colour, type and how to use them, gathered in a guide anyone on your team can follow.' },
            { judul: 'Communication strategy', isi: 'Who you are talking to, what to say and where they are most likely to see it.' },
            { judul: 'Content', isi: 'Photography, design, video and writing in one consistent style.' },
            { judul: 'Campaigns', isi: 'From idea to launch, with measures of success agreed before we begin.' },
          ],
        },
        alur: {
          judul: 'How we work',
          langkah: [
            { judul: 'Get to know you', isi: 'We talk to you and, when possible, to your customers.' },
            { judul: 'Choose one direction', isi: 'You see several directions with the reasoning behind them and pick one to develop.' },
            { judul: 'Build the system', isi: 'We test it where you really use it: packaging, social media, presentations.' },
            { judul: 'Hand over', isi: 'Ready files and a guide, plus a short session for your team.' },
          ],
        },
        untuk: { judul: 'Usually needed when', daftar: ['A new business has no identity yet', 'An older brand no longer matches the quality of the product', 'Content goes out regularly but never looks consistent'] },
        tanya: [
          { judul: 'Can we order only a logo?', isi: 'We can talk about it. We still suggest colours, type and basic rules along with it, so the logo is used well.' },
          { judul: 'What if we already have a brand?', isi: 'We can tidy what exists and add what is missing without starting over.' },
          { judul: 'Who holds the rights to the design?', isi: 'Rights are written in the agreement, including any licensed fonts or photos.' },
        ],
        meta: { title: 'SAIKI Imagery: brand identity and campaigns', description: 'Visual identity, communication strategy, content and campaigns for new businesses and brands that need a refresh.' },
      },
    },
  },
  {
    kunci: 'consultancy', nama: 'SAIKI Consultancy', jenis: 'layanan', pose: 'tangga',
    isi: {
      id: {
        judul: 'Pendampingan untuk menentukan arah karier dan mulai melamar.',
        ringkas: 'Pendampingan arah karier, persiapan melamar, dan personal brand.',
        pembuka: 'Bingung soal karier sering terasa seperti satu masalah besar. Setelah diurai, isinya beberapa pertanyaan yang bisa dijawab satu per satu: apa yang kamu kuasai, apa yang kamu cari, dan siapa yang membutuhkannya. Tiap sesi ditutup dengan langkah yang bisa kamu kerjakan minggu itu.',
        fitur: {
          judul: 'Yang kami bantu',
          butir: [
            { judul: 'Arah karier', isi: 'Memetakan kekuatan, minat, dan peluang, lalu memilih arah yang masuk akal untuk beberapa tahun ke depan.' },
            { judul: 'Persiapan melamar', isi: 'CV, LinkedIn, dan simulasi interview yang disesuaikan dengan posisi yang kamu tuju.' },
            { judul: 'Personal brand', isi: 'Cara kamu memperkenalkan diri dan pekerjaan kamu, supaya gampang dikenali orang yang tepat.' },
            { judul: 'Naik posisi', isi: 'Strategi untuk mengambil peran lebih besar di tempat kamu bekerja sekarang.' },
          ],
        },
        alur: {
          judul: 'Cara kerjanya',
          langkah: [
            { judul: 'Cerita dulu', isi: 'Obrolan pertama gratis. Kita lihat apakah kami orang yang tepat untuk membantu.' },
            { judul: 'Petakan', isi: 'Pengalaman dan pilihan kamu ditulis, jadi semuanya bisa dibandingkan.' },
            { judul: 'Kerjakan', isi: 'Kamu pulang dari tiap sesi dengan tugas yang jelas.' },
            { judul: 'Tinjau lagi', isi: 'Kita lihat hasilnya, lalu sesuaikan langkah berikutnya.' },
          ],
        },
        untuk: { judul: 'Biasanya dibutuhkan saat', daftar: ['Kamu lama di posisi yang sama dan ingin berubah', 'Kamu baru lulus dan belum tahu mulai dari mana', 'Kamu ingin pindah bidang', 'Kamu bersiap naik ke posisi manajerial'] },
        tanya: [
          { judul: 'Apakah kalian menjamin dapat kerja?', isi: 'Tidak. Keputusan ada di perusahaan. Kami membantu kamu datang dengan persiapan dan pilihan yang lebih jelas.' },
          { judul: 'Sesinya online?', isi: 'Bisa online, jadi kamu bisa ikut dari mana saja.' },
          { judul: 'Cerita saya aman?', isi: 'Ya. Cerita klien kami simpan, dan identitasnya tidak kami sebut di situs ini.' },
        ],
        meta: { title: 'SAIKI Consultancy: konsultasi arah karier', description: 'Pendampingan arah karier, CV, LinkedIn, interview, dan personal brand untuk lulusan baru sampai manajer. Obrolan pertama gratis.' },
      },
      en: {
        judul: 'Guidance for choosing a career direction and applying for jobs.',
        ringkas: 'Support with career direction, applications and your personal brand.',
        pembuka: 'A career question often feels like one big knot. Once untangled, it is a handful of smaller questions you can answer one at a time: what you are good at, what you want and who needs it. Every session ends with something you can do that same week.',
        fitur: {
          judul: 'Where we help',
          butir: [
            { judul: 'Career direction', isi: 'We map your strengths, interests and options, then choose a sensible direction for the next few years.' },
            { judul: 'Applications', isi: 'CV, LinkedIn and interview practice shaped around the role you want.' },
            { judul: 'Personal brand', isi: 'How you introduce yourself and your work, so the right people can recognise it.' },
            { judul: 'Moving up', isi: 'A plan for taking on a bigger role where you already work.' },
          ],
        },
        alur: {
          judul: 'How we work',
          langkah: [
            { judul: 'Tell us first', isi: 'The first conversation is free. We see whether we are the right people to help.' },
            { judul: 'Map it', isi: 'Your experience and options go on paper, so they can be compared.' },
            { judul: 'Do the work', isi: 'You leave each session with a clear task.' },
            { judul: 'Look again', isi: 'We review the result and adjust the next step.' },
          ],
        },
        untuk: { judul: 'Usually needed when', daftar: ['You have been in one role for years and want a change', 'You just graduated and do not know where to start', 'You want to move into another field', 'You are getting ready for a management role'] },
        tanya: [
          { judul: 'Do you guarantee a job?', isi: 'No. That decision belongs to the employer. We help you arrive better prepared and with clearer options.' },
          { judul: 'Are sessions online?', isi: 'They can be, so you can join from anywhere.' },
          { judul: 'Is my story safe?', isi: 'Yes. We keep client stories private and do not name anyone on this site.' },
        ],
        meta: { title: 'SAIKI Consultancy: career direction', description: 'Support with career direction, CVs, LinkedIn, interviews and personal brand, from new graduates to managers. The first conversation is free.' },
      },
    },
  },
];

export const SEMUA_RINCIAN = [...PRODUK, ...LAYANAN];
export const rincian = (jenis: Rincian['jenis'], kunci: string) => (jenis === 'produk' ? PRODUK : LAYANAN).find((r) => r.kunci === kunci);
