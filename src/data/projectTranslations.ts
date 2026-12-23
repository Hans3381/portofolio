import type { Locale } from "@/context/LanguageContext";
import type { Project, ProjectChapter, ProjectGalleryFrame } from "@/types/portfolio";

interface LocalizedChapterOverride {
  readonly heading: string;
  readonly body: string;
  readonly lead?: string;
  readonly paragraphs?: readonly string[];
  readonly listHeading?: string;
  readonly bullets?: readonly { readonly label: string; readonly text: string }[];
  readonly note?: string;
}

interface LocalizedProjectOverride {
  readonly subtitle: string;
  readonly role: string;
  readonly meta?: string;
  readonly summary: string;
  readonly chapters: readonly LocalizedChapterOverride[];
  readonly gallery: readonly string[];
}

const INDONESIAN_PROJECT_COPY: Readonly<Record<string, LocalizedProjectOverride>> = {
  foremag: {
    subtitle:
      "Majalah otomotif digital mode gelap yang memadukan tipografi editorial, gerak spasial, dan penyajian spesifikasi kendaraan.",
    role: "Pengembangan Web Full Stack & Infrastruktur Self-Hosted",
    meta: "Proyek Pribadi · 2026 · Tayang di foremag.itsraihan.my.id",
    summary:
      "Fore.Mag mengubah database spesifikasi otomotif yang terasa kaku seperti spreadsheet menjadi majalah digital gelap kontras tinggi dengan tata letak editorial Swiss dan infrastruktur Debian self-hosted.",
    chapters: [
      {
        heading: "Konsep & Visi Editorial",
        lead: "Spesifikasi Mobil, Dirancang Ulang Sebagai Majalah Interaktif",
        body: "Sebagian besar database spesifikasi otomotif terasa seperti spreadsheet. Fore.Mag membalik format tersebut menjadi majalah digital kontras tinggi agar foto kendaraan, performa mesin, dan kecepatan puncak terasa seperti edisi kolektor modern.",
        paragraphs: [
          "Sebagian besar database spesifikasi otomotif terasa seperti spreadsheet. Fore.Mag membalik format tersebut menjadi majalah digital kontras tinggi agar foto kendaraan, performa mesin, dan angka top-speed terasa seperti halaman edisi kolektor modern.",
          "Dibangun untuk penggemar otomotif yang menghargai kerapian tata letak, proyek ini memadukan gaya mode gelap minimalis dan struktur editorial Swiss dengan palet warna Stone yang tenang serta wordmark geometris bergaya checkerboard—membiarkan mesin dan angka tetap menjadi fokus utama.",
        ],
      },
      {
        heading: "Kualitas Visual & Stack Teknis",
        lead: "Mikro-Interaksi Taktil Bertemu Infrastruktur Self-Hosted",
        body: "Lebih dari sekadar membaca statis, Fore.Mag mengeksplorasi bagaimana animasi ringan dan nuansa 3D membuat penjelajahan web editorial terasa responsif.",
        paragraphs: [
          "Lebih dari sekadar bacaan statis, Fore.Mag mengeksplorasi bagaimana gerak ringan dan aksen 3D membuat pengalaman membaca majalah web terasa terarah dan responsif:",
        ],
        bullets: [
          {
            label: "Interaksi khas",
            text: 'Menghadirkan blur Gaussian sinematik saat halaman dimuat, transisi hover "text scramble" kinetik, serta aksen navigasi spasial 3D tanpa keramaian visual.',
          },
          {
            label: "Fondasi frontend",
            text: "Dirancang sebagai prototipe majalah web yang ringan dan berorientasi performa dengan teknologi modern (termasuk eksperimen Next.js dan Three.js) serta tipografi kelas editorial.",
          },
          {
            label: "Deployment self-hosted",
            text: "Dikemas dalam kontainer dan dijalankan di server rumah headless Debian Trixie pada domain foremag.itsraihan.my.id menggunakan Docker, Nginx, OpenMediaVault, dan Cloudflare Tunnel untuk akses publik yang andal dari perangkat keras bare-metal.",
          },
        ],
      },
      {
        heading: "Hasil & Pembelajaran",
        lead: "Dari Eksperimen Estetika Menuju Domain Produksi Aktif",
        body: "Fore.Mag berperan sebagai ruang eksplorasi arah desain UI/UX sekaligus pengelolaan infrastruktur self-hosting menyeluruh.",
        paragraphs: [
          "Fore.Mag menjadi ruang eksperimen sekaligus untuk arahan visual UI/UX dan pengelolaan server self-hosted dari hulu ke hilir:",
        ],
        bullets: [
          {
            label: "Disiplin desain",
            text: "Menyeimbangkan sentuhan visual ekspresif—seperti reveal blur dan efek hover scramble—dengan jarak baca yang nyaman untuk spesifikasi teknis dan fotografi.",
          },
          {
            label: "Kepemilikan infrastruktur",
            text: "Memindahkan proyek kreatif pribadi dari localhost menuju subdomain produksi ber-HTTPS yang dikelola di Linux self-hosted di balik Cloudflare Tunnel.",
          },
        ],
        note: "Jelajahi langsung: Kunjungi foremag.itsraihan.my.id untuk melihat edisi terbarunya.",
      },
    ],
    gallery: [
      "Tata letak majalah otomotif mode gelap minimalis dengan grid editorial Swiss.",
      "Efek blur sinematik, hover scramble teks, dan aksen gerak spasial 3D.",
      "Stack server rumah headless Debian Trixie dengan Docker, Nginx, dan Cloudflare Tunnel.",
    ],
  },
  niskala: {
    subtitle: "Petualangan survival horror bernuansa budaya yang terinspirasi dari kisah Ramayana.",
    role: "Pemodelan 3D, Pengembangan Lingkungan & Implementasi Blueprint",
    meta: "Pengembangan Gim · Unreal Engine 5",
    summary:
      "Niskala adalah gim petualangan survival horror 3D pemain tunggal yang terinspirasi dari wiracarita Ramayana dan warisan budaya Jawa. Pemain menjelajahi alam supranatural melalui tantangan lingkungan, teka-teki budaya, dan pertemuan berbahaya.",
    chapters: [
      {
        heading: "Ringkasan",
        body: "Niskala mengangkat warisan budaya Indonesia melalui gim survival horror yang terinspirasi dari Ramayana. Pemain berperan sebagai Sinta Maheswari, menavigasi alam supranatural yang dipenuhi lingkungan misterius, bangunan kuno, dan berbagai rintangan menegangkan.",
      },
      {
        heading: "Gameplay & Sorotan",
        body: "Gim ini memadukan eksplorasi, teka-teki lingkungan, dan mekanik bertahan hidup dalam empat bab. Tantangan permainan mengintegrasikan unsur budaya Jawa, termasuk teka-teki berbasis Aksara Jawa dan Wayang, menghubungkan konsep budaya dengan pengalaman interaktif.",
      },
      {
        heading: "Kontribusi Saya",
        body: "Berkontribusi dalam pemodelan 3D dan pengembangan lingkungan beserta aset strukturalnya. Mengimplementasikan mekanik teka-teki interaktif menggunakan Unreal Engine Blueprints, mengembangkan trigger kematian, suara, dan sinematik, mengatur pencahayaan dan audio, serta melakukan optimasi performa.",
      },
    ],
    gallery: [
      "Lingkungan 3D dan lokasi atmosferik yang dikembangkan untuk Niskala.",
      "Teka-teki lingkungan interaktif yang diimplementasikan dengan Unreal Engine Blueprints.",
      "Pengaturan pencahayaan dan audio untuk memperkuat atmosfer horor permainan.",
    ],
  },
  "poly-and-olly": {
    subtitle:
      "Gim matematika kooperatif 3D dua pemain yang mengubah pembelajaran geometri SD menjadi kerja sama langsung.",
    role: "Desain UI/UX, Interaksi Gameplay, Pemodelan 3D & VFX",
    meta: "Tugas Akhir · Dalam Pengembangan (Sep 2026 – Jan 2027) · Dikembangkan bersama Adli Hakimarzuq Sabekti",
    summary:
      "Proyek Tugas Akhir di Politeknik Negeri Semarang: gim petualangan kooperatif 3D dua pemain berbasis Unity 6 (URP) yang membantu siswa SD memvisualisasikan, mendiskusikan, dan menerapkan konsep geometri 2D dan 3D bersama.",
    chapters: [
      {
        heading: "Ringkasan & Latar Belakang Masalah",
        lead: "Membuat Geometri Mudah Dipahami Lewat Bermain dan Kerja Sama",
        body: "Siswa sekolah dasar sering kali kesulitan melampaui sekadar menghafal rumus menuju pemahaman bentuk yang nyata. Poly & Olly: The Missing Pages mengubah konsep bangun datar dan bangun ruang menjadi penalaran spasial kolaboratif.",
        paragraphs: [
          "Siswa sekolah dasar sering kesulitan melampaui sekadar menghafal rumus menuju pemahaman bentuk yang nyata. Hasil TKA SD/MI 2026 menyoroti kesenjangan tersebut: nilai rata-rata Matematika berada di angka 43,41, jauh di bawah Bahasa Indonesia sebesar 60,14. Studi kelas menunjukkan kendala serupa—siswa kesulitan memahami sifat bangun datar, keliling, luas, dan visualisasi, sementara 56,5% siswa kelas V mengaku kesulitan memahami dan menyelesaikan soal bangun ruang 3D.",
          "Poly & Olly: The Missing Pages adalah proyek Tugas Akhir kami di Politeknik Negeri Semarang—gim petualangan kooperatif dua pemain yang dirancang untuk membantu siswa SD memvisualisasikan, mendiskusikan, dan menerapkan konsep geometri 2D dan 3D bersama. Alih-alih melatih hitung dasar (tambah, kurang, kali, bagi), gim ini mengasumsikan siswa sudah memahami operasi dasar dan berfokus pada pemahaman konsep, penalaran spasial, serta pemecahan masalah.",
        ],
        listHeading: "Mengapa pendekatan ini berlandaskan riset:",
        bullets: [
          {
            label: "Jangkauan digital & penurunan stres",
            text: "Dalam survei KPAI yang dikutip Budiawan et al. (2024), sekitar 55% anak dan remaja usia 10–18 tahun (13.840 dari 25.164 responden) bermain gim daring. Secara terpisah, Alsswey & Malak (2024) melaporkan penurunan skor gejala stres sebesar ~36,2% (dari 19,01 menjadi 12,13) ketika pembelajaran memakai gamifikasi dibanding kelompok kontrol di 17,92.",
          },
          {
            label: "Dampak pembelajaran berbasis gim",
            text: "Meta-analisis terhadap 18 studi yang mencakup 1.595 siswa SD (Behnamnia et al., 2024) melaporkan effect size STEM keseluruhan sebesar 0,834, serta 0,571 pada enam studi khusus matematika.",
          },
          {
            label: "Kekuatan pembelajaran kooperatif",
            text: "Talkhan et al. (2025) menganalisis 30 studi dan menemukan effect size gabungan Hedges' g = 0,71 untuk pembelajaran matematika kooperatif—meningkat hingga g = 0,79 pada jenjang sekolah dasar.",
          },
          {
            label: "Dirancang untuk membantu guru",
            text: "Merujuk pada Russo et al. (2021) dan Sun et al. (2023), gim ini sengaja dirancang sebagai pendamping kelas untuk mendukung scaffolding guru, bukan menggantikan peran guru.",
          },
        ],
      },
      {
        heading: "Desain, Arahan Seni & Proses",
        lead: "Dibangun Secara Terstruktur—Bukan Sekadar Hiburan",
        body: "Kami membangun gim ini di Unity 6 (URP) dengan estetika low-poly papercraft terinspirasi Tearaway mengikuti 6 tahap Game Development Life Cycle (GDLC).",
        paragraphs: [
          "Kami membangun gim ini di Unity 6 (URP) dengan estetika low-poly papercraft yang terinspirasi dari Tearaway—memberikan wujud taktil layaknya buku cerita bagi bangun geometris abstrak agar siswa kelas 6 tertarik bereksplorasi, bukan sekadar menatap diagram datar di buku teks.",
          "Agar aspek pedagogi sejalan dengan kenyamanan bermain, pengembangan mengikuti 6 tahap Game Development Life Cycle (GDLC) (Ramadan & Widyani, 2013):",
        ],
        bullets: [
          {
            label: "Inisiasi",
            text: "Mengidentifikasi kesenjangan pembelajaran geometri, menentukan target siswa, dan menetapkan konsep kooperatif dua pemain seputar bangun datar (2D) dan bangun ruang (3D).",
          },
          {
            label: "Pra-produksi",
            text: "Menyusun Game Design Document (GDD), aturan permainan, progresi level, tata letak UI/UX, mekanisme soal, serta prototipe yang dapat dimainkan untuk menguji interaksi dua pemain sejak dini.",
          },
          {
            label: "Produksi",
            text: "Membangun mekanik inti, sistem kolaborasi dua pemain, tantangan geometri, aset visual, serta lingkungan interaktif di dalam Unity 6.",
          },
          {
            label: "Pengujian (Alpha)",
            text: "Memverifikasi menu, sinkronisasi co-op, sistem skor, kondisi menang/kalah, dan akurasi matematis—kembali ke tahap Pra-produksi dan Produksi setiap kali ditemukan kendala.",
          },
          {
            label: "Beta & Rilis",
            text: "Pengujian pengguna bersama siswa SD dan kuesioner pasca-bermain akan memvalidasi kegunaan, keterlibatan, dan dukungan pemahaman konsep sebelum merilis build final serta panduan pengguna.",
          },
        ],
      },
      {
        heading: "Cara Bermain & Ruang Lingkup Evaluasi",
        lead: "Dua Pemain. Petunjuk Bersama. Satu Solusi.",
        body: "Setiap level meminta pemain mengamati sifat geometris, membagi tugas, membandingkan petunjuk, dan menyepakati strategi sebelum bertindak.",
        paragraphs: [
          "Setiap level meminta pemain mengamati sifat-sifat geometri, membagi tugas, membandingkan petunjuk, dan menyepakati strategi sebelum bertindak—mengubah penalaran matematika menjadi percakapan aktif alih-alih lembar soal individu.",
        ],
        listHeading: "Alur inti permainan:",
        bullets: [
          {
            label: "Mulai & Pengarahan",
            text: "Siswa masuk melalui menu utama (Bermain, Panduan, Materi Belajar, Pengaturan) lalu membaca tujuan dan aturan tantangan dengan jelas.",
          },
          {
            label: "Eksplorasi & Pemecahan",
            text: "Pemain memeriksa objek 2D/3D interaktif dan petunjuk untuk mengidentifikasi sifat, ukuran sisi, keliling, luas, luas permukaan, maupun volume.",
          },
          {
            label: "Kolaborasi & Validasi",
            text: "Kedua pemain berdiskusi menentukan strategi dan mengeksekusi aksi bersama. Sistem memberikan umpan balik positif jika benar atau arahan korektif agar tim dapat berefleksi dan mencoba lagi.",
          },
          {
            label: "Progres & Rangkuman",
            text: "Tantangan yang terselesaikan mencatat progres menuju tahap berikutnya yang lebih menantang, diakhiri pencapaian tim dan ringkasan konsep matematika yang diterapkan.",
          },
        ],
        note: "Status Terkini & Fokus Evaluasi: Saat ini masih dalam tahap pengembangan menjelang jadwal uji coba beta di sekolah pada Januari 2027. Evaluasi berfokus pada fungsionalitas, kemudahan penggunaan, pengalaman pengguna, serta sejauh mana gim membantu pemahaman konsep geometri 2D dan 3D—ditempatkan secara eksplisit sebagai evaluasi media belajar jangka pendek, bukan klaim peningkatan akademik jangka panjang.",
      },
    ],
    gallery: [
      "Lingkungan 3D taktil bergaya papercraft yang dibangun di Unity 6 (URP).",
      "Tantangan kooperatif dua pemain seputar bangun datar dan bangun ruang.",
      "Antarmuka pendamping belajar, petunjuk bersama, dan iterasi uji Alpha/Beta.",
    ],
  },
  "crowdfunding-cerdas": {
    subtitle:
      "Film animasi pendek 3D yang mengubah literasi donasi digital dan data kedermawanan menjadi cerita yang menarik.",
    role: "Pemodelan 3D, Rigging, Animasi Karakter & Motion Graphics",
    meta: "OLIVIA X 2025 (Digital Creative) · Durasi 3:53",
    summary:
      "Animasi edukasi 3D berdurasi 3 menit 53 detik yang diproduksi di Blender untuk kategori Digital Creative di OLIVIA X 2025, memadukan kisah karakter Rey & Zara dengan infografis animasi World Giving Index 2023 tentang donasi digital yang aman.",
    chapters: [
      {
        heading: "Konsep & Misi",
        lead: "Mengajarkan Donasi Daring yang Aman Lewat Cerita 3D",
        body: "Crowdfunding Cerdas: Ketika Teknologi Bertemu Kemanusiaan adalah animasi edukasi 3D berdurasi 3 menit 53 detik yang dibuat untuk kategori Digital Creative di OLIVIA X 2025.",
        paragraphs: [
          "Penggalangan dana daring memudahkan siapa saja untuk berbuat baik—namun juga menuntut literasi digital yang lebih tajam agar donatur tahu cara memverifikasi kampanye dan berdonasi dengan aman. Crowdfunding Cerdas: Ketika Teknologi Bertemu Kemanusiaan adalah animasi edukasi 3D berdurasi 3 menit 53 detik untuk kategori Digital Creative pada ajang OLIVIA X 2025.",
          "Ditujukan bagi remaja dan dewasa muda, film ini menguraikan kebiasaan donasi digital yang bertanggung jawab lewat cerita yang dekat dengan keseharian, bukan aturan kaku atau slide panjang.",
        ],
      },
      {
        heading: "Alur Produksi & Storytelling Visual",
        lead: "Animasi Karakter Bertemu Visualisasi Data di Blender",
        body: "Seluruh proyek diproduksi di dalam Blender, memadukan adegan karakter dengan segmen infografis animasi.",
        paragraphs: [
          "Seluruh proyek dikerjakan di dalam Blender dengan menggabungkan adegan berbasis karakter dan segmen infografis bergerak:",
        ],
        bullets: [
          {
            label: "Pemodelan 3D & rigging",
            text: "Membangun aset poligonal orisinal dan karakter ber-rig—Rey dan Zara—sebagai penggerak cerita yang memandu penonton melewati skenario donasi daring sehari-hari.",
          },
          {
            label: "Motion graphics & infografis",
            text: "Menerjemahkan data kedermawanan dunia nyata, termasuk temuan dari World Giving Index 2023, menjadi rangkaian visual 3D/2D animatif agar tren statistik terbaca jelas di layar.",
          },
          {
            label: "Ritme penyampaian yang menjaga fokus",
            text: "Menyusun durasi 3:53 agar mengalir mulus dari dialog karakter, kesadaran risiko penipuan, hingga langkah praktis berdonasi secara aman.",
          },
        ],
      },
      {
        heading: "Poin Penting & Perkembangan Keahlian",
        lead: "Mengubah Etika Digital yang Kompleks Menjadi Media Tontonan",
        body: "Pembuatan Crowdfunding Cerdas memperkuat eksekusi teknis 3D sekaligus desain komunikasi visual.",
        paragraphs: [
          "Pembuatan Crowdfunding Cerdas mengasah eksekusi teknis 3D sekaligus kemampuan komunikasi visual:",
        ],
        bullets: [
          {
            label: "Pemahaman pipeline penuh",
            text: "Menghubungkan pemodelan poligonal, rigging kerangka karakter, animasi adegan, dan pengaturan tempo infografis dalam satu film pendek utuh.",
          },
          {
            label: "Storytelling berbasis data",
            text: "Melatih penyederhanaan statistik indeks amal nyata menjadi visual ramah audiens tanpa terasa melelahkan.",
          },
          {
            label: "Media berbasis tujuan",
            text: "Menempatkan animasi 3D bukan sekadar pamer visual, melainkan edukasi publik praktis seputar penggunaan teknologi yang aman.",
          },
        ],
      },
    ],
    gallery: [
      "Karakter 3D poligonal orisinal Rey dan Zara yang di-rig dan dianimasikan di Blender.",
      "Infografis animasi 3D/2D World Giving Index 2023 yang menyatu ke dalam alur cerita.",
      "Narasi edukasi berdurasi 3:53 untuk kategori Digital Creative OLIVIA X 2025.",
    ],
  },
  "arena-karya": {
    subtitle:
      "Platform berbasis web untuk menyederhanakan penyelenggaraan dan pengelolaan kompetisi kreatif bagi empat peran pengguna.",
    role: "Pengembang Backend",
    meta: "Aplikasi Web · Mar – Jun 2026 · Selesai",
    summary:
      "Arena Karya menyederhanakan kompetisi dan acara kreatif dengan alur kerja dan dasbor khusus untuk Administrator, Panitia, Juri, dan Peserta—mulai dari pengaturan acara, pendaftaran, verifikasi email, pembayaran, hingga penilaian karya.",
    chapters: [
      {
        heading: "Ringkasan",
        body: "Arena Karya adalah platform berbasis web yang dirancang untuk menyederhanakan penyelenggaraan dan pengelolaan kompetisi serta acara kreatif.",
        paragraphs: [
          "Arena Karya adalah platform berbasis web yang dirancang untuk menyederhanakan penyelenggaraan dan pengelolaan kompetisi serta acara kreatif. Platform ini menyediakan alur kerja dan dasbor khusus bagi empat peran pengguna—Administrator, Panitia, Juri, dan Peserta—mencakup pengaturan acara, pendaftaran, verifikasi email, pembayaran biaya masuk, hingga penilaian karya.",
        ],
      },
      {
        heading: "Kontribusi Saya",
        body: "Berfokus pada pengembangan backend, desain skema basis data, autentikasi, serta integrasi layanan pihak ketiga.",
        bullets: [
          {
            label: "Backend & alur multi-peran",
            text: "Mengembangkan backend dengan Supabase (PostgreSQL) dan route/service server-side Next.js untuk mendukung alur data lintas Administrator, Panitia, Juri, dan Peserta.",
          },
          {
            label: "Basis data & logika kompetisi",
            text: "Berkolaborasi dalam perancangan skema basis data, autentikasi, dan logika inti pengelolaan kompetisi (linimasa acara, pendaftaran peserta, dan alur kualifikasi).",
          },
          {
            label: "Integrasi pihak ketiga",
            text: "Membantu mengintegrasikan Brevo untuk verifikasi email dan Midtrans (Sandbox) untuk pembayaran biaya pendaftaran kompetisi.",
          },
          {
            label: "Kolaborasi tim",
            text: "Berkolaborasi dengan tim frontend dan UI/UX melalui Git dan GitHub menggunakan feature branch.",
          },
        ],
      },
      {
        heading: "Detail Proyek",
        body: "Dikembangkan pada Maret–Juni 2026 sebagai aplikasi web tim menggunakan Next.js, React, TypeScript, Tailwind CSS, Supabase (PostgreSQL), Brevo, dan Midtrans (Sandbox).",
        note: "Kode sumber tersedia di GitHub: github.com/zerocode129/arena-karya.",
      },
    ],
    gallery: [
      "Dasbor pengelolaan kompetisi dan alur kerja terstruktur untuk empat peran pengguna.",
      "Pendaftaran acara, verifikasi email, pembayaran biaya masuk, dan penilaian karya.",
    ],
  },
  dentalink: {
    subtitle:
      "Aplikasi mobile yang mempermudah pemesanan jadwal klinik gigi dan layanan telekonsultasi.",
    role: "Pengembang Mobile",
    meta: "Aplikasi Mobile · Okt 2025 – Mei 2026 · Selesai",
    summary:
      "Dentalink mempermudah pemesanan klinik gigi dan layanan telekonsultasi sehingga pasien dapat mengatur janji temu dan berkonsultasi dengan tenaga medis gigi yang didukung basis data SQL relasional.",
    chapters: [
      {
        heading: "Ringkasan",
        body: "Dentalink adalah aplikasi mobile untuk menyederhanakan pemesanan klinik gigi dan layanan telekonsultasi.",
        paragraphs: [
          "Dentalink adalah aplikasi mobile yang dibangun untuk mempermudah pemesanan jadwal klinik gigi dan layanan telekonsultasi. Platform ini membantu pasien membuat janji temu dan berkonsultasi dengan dokter gigi secara lebih praktis, didukung data pasien dan klinik yang terstruktur dalam basis data SQL relasional.",
        ],
      },
      {
        heading: "Kontribusi Saya",
        body: "Berkolaborasi membangun alur UI mobile, pengelolaan data SQL, serta kolaborasi tim.",
        bullets: [
          {
            label: "Layar Flutter & alur pengguna",
            text: "Berkolaborasi membangun tampilan aplikasi mobile dan alur pemesanan serta telekonsultasi di Flutter.",
          },
          {
            label: "Basis data SQL relasional",
            text: "Mengelola jadwal klinik, data pasien, dan catatan janji temu menggunakan basis data SQL relasional.",
          },
          {
            label: "Kolaborasi tim",
            text: "Berkolaborasi dengan anggota tim melalui Git dan GitHub.",
          },
        ],
      },
      {
        heading: "Detail Proyek",
        body: "Dikembangkan pada Oktober 2025–Mei 2026 sebagai aplikasi mobile lintas platform menggunakan Flutter, Dart, dan basis data SQL relasional.",
        note: "Kode sumber tersedia di GitHub: github.com/Bhosya/dentalink.",
      },
    ],
    gallery: [
      "Tampilan layar mobile dan alur pemesanan janji temu klinik gigi.",
      "Antarmuka telekonsultasi pasien yang didukung catatan klinik dan janji temu terstruktur.",
    ],
  },
};

export function getLocalizedProject(project: Project, locale: Locale): Project {
  if (locale === "en") {
    return project;
  }

  const override = INDONESIAN_PROJECT_COPY[project.slug];
  if (!override) {
    return project;
  }

  const localizedChapters = project.chapters.map((chapter, idx): ProjectChapter => {
    const chOverride = override.chapters[idx];
    if (!chOverride) {
      return chapter;
    }
    return {
      ...chapter,
      heading: chOverride.heading,
      body: chOverride.body,
      lead: chOverride.lead ?? chapter.lead,
      paragraphs: chOverride.paragraphs ?? chapter.paragraphs,
      listHeading: chOverride.listHeading ?? chapter.listHeading,
      bullets: chOverride.bullets ?? chapter.bullets,
      note: chOverride.note ?? chapter.note,
    };
  });

  const firstChapter = localizedChapters[0] ?? project.chapters[0];
  const restChapters = localizedChapters.slice(1);

  const localizedGallery = project.gallery.map((frame, idx): ProjectGalleryFrame => ({
    ...frame,
    caption: override.gallery[idx] ?? frame.caption,
  }));

  const firstFrame = localizedGallery[0] ?? project.gallery[0];
  const restFrames = localizedGallery.slice(1);

  return {
    ...project,
    subtitle: override.subtitle,
    role: override.role,
    meta: override.meta ?? project.meta,
    summary: override.summary,
    chapters: [firstChapter, ...restChapters],
    gallery: [firstFrame, ...restFrames],
  };
}
