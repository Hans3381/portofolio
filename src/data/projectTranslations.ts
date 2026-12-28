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
  readonly year?: string;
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
    ],
  },
  niskala: {
    year: "Mar – Jul 2026",
    subtitle:
      "Niskala: The Chosen Bloodline adalah gim 3D survival-horror action-adventure di Unreal Engine 5 yang mengangkat budaya Jawa dan epos Ramayana, mengubah literasi Aksara Jawa serta kisah Wayang menjadi teka-teki lingkungan yang atmosferik dalam empat chapter.",
    role: "3D, Lingkungan & Blueprints",
    meta: "Pengembangan Gim · KMIPN VIII 2026 · Tim Triad",
    summary:
      "Niskala: The Chosen Bloodline adalah gim 3D survival-horror action-adventure di Unreal Engine 5 yang mengangkat budaya Jawa dan epos Ramayana, mengubah literasi Aksara Jawa serta kisah Wayang menjadi teka-teki lingkungan yang atmosferik dalam empat chapter.",
    chapters: [
      {
        heading: "Ringkasan",
        body: "Niskala: The Chosen Bloodline adalah gim 3D survival-horror action-adventure di Unreal Engine 5 yang mengangkat budaya Jawa dan epos Ramayana, mengubah literasi Aksara Jawa serta kisah Wayang menjadi teka-teki lingkungan yang atmosferik dalam empat chapter.",
      },
      {
        heading: "Kontribusi Saya",
        body: "Berkontribusi pada sistem puzzle Blueprints, trigger sinematik, pemodelan lingkungan 3D, pencahayaan, audio, dan optimasi performa.",
        bullets: [
          {
            label: "Sistem Puzzle Blueprint",
            text: "Membangun teka-teki lingkungan interaktif bertema Aksara Jawa dan Wayang menggunakan Blueprints di Unreal Engine 5.",
          },
          {
            label: "Trigger Event & Sinematik",
            text: "Mengimplementasikan trigger kematian, audio, dan sinematik untuk mengatur ketegangan serta alur progres pemain.",
          },
          {
            label: "Aset 3D & Lingkungan",
            text: "Membuat model aset 3D dan menyusun lingkungan atmosferik bertema budaya Jawa bergaya dark fantasy.",
          },
          {
            label: "Pencahayaan, Audio & Optimasi",
            text: "Mengatur pencahayaan atmosferik, integrasi audio, serta optimasi performa dasar di sepanjang chapter yang dapat dimainkan.",
          },
        ],
      },
      {
        heading: "Detail Proyek",
        body: "Diselesaikan pada Maret hingga Juli 2026 bersama Tim Triad sebagai proyek gim single-player yang dikembangkan untuk ajang kompetisi mahasiswa nasional KMIPN VIII 2026.",
        note: "Build gim yang dapat dimainkan dan dokumentasi gameplay tersedia melalui tautan unduhan proyek.",
      },
    ],
    gallery: [
      "Teka-teki lingkungan Aksara Jawa interaktif yang dibangun dengan Blueprints Unreal Engine 5.",
      "Suasana pencahayaan dan eksplorasi level bersama Sinta Maheswari di alam mimpi.",
    ],
  },
  "poly-and-olly": {
    year: "Okt 2026 – Sekarang",
    subtitle:
      "Poly & Olly: The Missing Pages adalah gim 3D local co-op puzzle-platformer berbasis Unity 6 untuk membantu siswa SD belajar geometri dalam lima chapter, mengubah materi bangun datar dan bangun ruang menjadi teka-teki kolaboratif yang seru.",
    role: "Gameplay, VFX/Audio & Optimasi",
    meta: "Proyek Tugas Akhir · Dalam Pengembangan Aktif",
    summary:
      "Poly & Olly: The Missing Pages adalah gim 3D local co-op puzzle-platformer berbasis Unity 6 untuk membantu siswa SD belajar geometri dalam lima chapter, mengubah materi bangun datar dan bangun ruang menjadi teka-teki kolaboratif yang seru.",
    chapters: [
      {
        heading: "Ringkasan",
        body: "Poly & Olly: The Missing Pages adalah gim 3D local co-op puzzle-platformer berbasis Unity 6 untuk membantu siswa SD belajar geometri dalam lima chapter, mengubah materi bangun datar dan bangun ruang menjadi teka-teki kolaboratif yang seru.",
      },
      {
        heading: "Kontribusi Saya",
        body: "Berfokus pada UI/UX dan gameplay co-op, aset puzzle 3D papercraft, sistem audio & VFX, serta optimasi performa runtime.",
        bullets: [
          {
            label: "UI/UX & Gameplay",
            text: "Merancang dan mengimplementasikan menu, alur teka-teki interaktif, serta umpan balik visual untuk permainan local co-op dua pemain.",
          },
          {
            label: "Aset Puzzle 3D",
            text: "Membuat aset teka-teki 3D bergaya papercraft di Blender yang selaras dengan tema geometri permainan.",
          },
          {
            label: "Sistem Audio & VFX",
            text: "Mengintegrasikan VFX dan audio berbasis object pooling, pustaka ScriptableObject, AudioMixer, suara spasial 3D, serta variasi pitch.",
          },
          {
            label: "Optimasi Performa",
            text: "Meningkatkan stabilitas runtime melalui shadow culling, ParticleDistanceCuller, fisika NonAlloc, caching di Awake(), dan Animator.StringToHash.",
          },
        ],
      },
      {
        heading: "Detail Proyek",
        body: "Dikembangkan sejak Oktober 2026 hingga sekarang sebagai proyek gim kolaboratif tugas akhir berbasis Unity 6 (URP), saat ini masih dalam tahap pengembangan aktif menggunakan Git, GitHub, dan Git LFS.",
        note: "Demo gim dan akses repositori tersedia sesuai permintaan selama tahap pengembangan aktif.",
      },
    ],
    gallery: [
      "Kamera co-op split-screen dinamis, UI puzzle interaktif, dan efek VFX papercraft saat bermain.",
      "Tata letak scene dan alur aset di Unity 6 (URP) yang dioptimalkan untuk permainan co-op.",
    ],
  },
  "crowdfunding-cerdas": {
    year: "2026",
    subtitle:
      "Crowdfunding Cerdas adalah animasi edukasi 3D yang dibuat di Blender untuk mengenalkan konsep crowdfunding serta literasi digital dan sosial, sekaligus menampilkan produksi aset 3D, penataan lingkungan, dan pencahayaan visual.",
    role: "3D Artist",
    meta: "Animasi Edukasi 3D · Blender",
    summary:
      "Crowdfunding Cerdas adalah animasi edukasi 3D yang dibuat di Blender untuk mengenalkan konsep crowdfunding serta literasi digital dan sosial, sekaligus menampilkan produksi aset 3D, penataan lingkungan, dan pencahayaan visual.",
    chapters: [
      {
        heading: "Ringkasan",
        body: "Crowdfunding Cerdas adalah animasi edukasi 3D yang dibuat di Blender untuk mengenalkan konsep crowdfunding serta literasi digital dan sosial, sekaligus menampilkan produksi aset 3D, penataan lingkungan, dan pencahayaan visual.",
      },
      {
        heading: "Kontribusi Saya",
        body: "Menangani pemodelan kota 3D, properti pendukung, animasi karakter & adegan, serta penataan pencahayaan di Blender.",
        bullets: [
          {
            label: "Pemodelan Kota & Lingkungan",
            text: "Membangun latar kota dan lingkungan 3D di Blender untuk mendukung alur cerita secara visual.",
          },
          {
            label: "Pembuatan Properti 3D",
            text: "Memodelkan berbagai properti pendukung dan detail lingkungan dengan geometri rapi untuk komposisi adegan yang konsisten.",
          },
          {
            label: "Animasi Karakter & Adegan",
            text: "Menganimasikan karakter serta elemen latar adegan agar penyampaian pesan edukasi terasa hidup dan mudah diikuti.",
          },
          {
            label: "Pengaturan Pencahayaan Adegan",
            text: "Menata pencahayaan dan framing di setiap adegan untuk menjaga suasana visual, kedalaman, dan keterbacaan objek.",
          },
        ],
      },
      {
        heading: "Detail Proyek",
        body: "Diselesaikan pada tahun 2026 sebagai proyek media edukasi 3D kolaboratif yang berfokus pada pembuatan aset Blender, penyusunan adegan, dan alur kerja animasi.",
        note: "Video animasi 3D lengkap dapat ditonton melalui tautan video eksternal.",
      },
    ],
    gallery: [
      "Tampilan lingkungan 3D, properti, dan ruang kerja animasi karakter di dalam Blender.",
      "Adegan akhir dengan penataan cahaya yang menonjolkan komposisi visual dan alur cerita.",
    ],
  },
  "arena-karya": {
    year: "Mar – Jun 2026",
    subtitle:
      "Arena Karya adalah platform web manajemen kompetisi dan acara kreatif berbasis Next.js dan Supabase, menyediakan alur kerja khusus bagi administrator, penyelenggara, juri, dan peserta mulai dari pendaftaran hingga penilaian.",
    role: "Backend Developer",
    meta: "Aplikasi Web · Mar – Jun 2026 · Selesai",
    summary:
      "Arena Karya adalah platform web manajemen kompetisi dan acara kreatif berbasis Next.js dan Supabase, menyediakan alur kerja khusus bagi administrator, penyelenggara, juri, dan peserta mulai dari pendaftaran hingga penilaian.",
    chapters: [
      {
        heading: "Ringkasan",
        body: "Arena Karya adalah platform web manajemen kompetisi dan acara kreatif berbasis Next.js dan Supabase, menyediakan alur kerja khusus bagi administrator, penyelenggara, juri, dan peserta mulai dari pendaftaran hingga penilaian.",
      },
      {
        heading: "Kontribusi Saya",
        body: "Berfokus pada arsitektur backend, logika alur kompetisi, integrasi email dan pembayaran, serta kolaborasi tim melalui GitHub.",
        bullets: [
          {
            label: "Arsitektur Backend & Basis Data",
            text: "Mengembangkan logika server-side dan skema PostgreSQL di Supabase untuk mendukung empat peran pengguna berbeda.",
          },
          {
            label: "Logika Alur Kompetisi",
            text: "Membangun alur backend untuk pembuatan acara, lini masa kompetisi, pendaftaran peserta, dan manajemen kualifikasi.",
          },
          {
            label: "Integrasi Email & Pembayaran",
            text: "Mengintegrasikan Brevo untuk verifikasi email akun serta Midtrans Sandbox untuk pembayaran biaya pendaftaran kompetisi.",
          },
          {
            label: "Kolaborasi Tim via Git",
            text: "Berkolaborasi bersama tim frontend dan UI/UX melalui branch GitHub agar integrasi rute backend tetap sinkron.",
          },
        ],
      },
      {
        heading: "Detail Proyek",
        body: "Diselesaikan pada Maret hingga Juni 2026 sebagai platform web berbasis proyek kolaboratif yang melibatkan tim Frontend, Backend, dan UI/UX.",
        note: "Kode sumber tersedia secara publik di GitHub melalui github.com/zerocode129/arena-karya.",
      },
    ],
    gallery: [
      "Dasbor penyelenggara dan peserta yang didukung alur data multi-peran di Supabase.",
      "Alur lengkap pendaftaran peserta, pemantauan lini masa, dan pembayaran melalui Midtrans.",
    ],
  },
  dentalink: {
    year: "Okt 2025 – Mei 2026",
    subtitle:
      "Dentalink adalah aplikasi seluler berbasis Flutter untuk memudahkan pemesanan jadwal klinik gigi dan telekonsultasi, membantu pasien terhubung dengan tenaga medis gigi melalui pengelolaan data SQL relasional yang terstruktur.",
    role: "Pengembang Aplikasi Seluler",
    meta: "Aplikasi Seluler · Okt 2025 – Mei 2026 · Selesai",
    summary:
      "Dentalink adalah aplikasi seluler berbasis Flutter untuk memudahkan pemesanan jadwal klinik gigi dan telekonsultasi, membantu pasien terhubung dengan tenaga medis gigi melalui pengelolaan data SQL relasional yang terstruktur.",
    chapters: [
      {
        heading: "Ringkasan",
        body: "Dentalink adalah aplikasi seluler berbasis Flutter untuk memudahkan pemesanan jadwal klinik gigi dan telekonsultasi, membantu pasien terhubung dengan tenaga medis gigi melalui pengelolaan data SQL relasional yang terstruktur.",
      },
      {
        heading: "Kontribusi Saya",
        body: "Berkolaborasi dalam antarmuka Flutter, alur pemesanan jadwal, pengelolaan data SQL relasional, serta pengembangan kolaboratif tim.",
        bullets: [
          {
            label: "Implementasi UI Seluler",
            text: "Berkolaborasi membangun antarmuka Flutter yang responsif untuk pencarian klinik, pemesanan jadwal, dan alur telekonsultasi.",
          },
          {
            label: "Alur Pemesanan Jadwal",
            text: "Mengimplementasikan alur penjadwalan pasien untuk mempermudah pemilihan slot waktu klinik serta pemantauan janji temu.",
          },
          {
            label: "Pengelolaan Data SQL",
            text: "Mengelola basis data SQL relasional untuk menyimpan jadwal klinik, profil pasien, serta riwayat pemesanan.",
          },
          {
            label: "Pengembangan Aplikasi Kolaboratif",
            text: "Mengoordinasikan pembaruan fitur dan debugging bersama rekan tim menggunakan alur kerja Git dan GitHub.",
          },
        ],
      },
      {
        heading: "Detail Proyek",
        body: "Diselesaikan pada Oktober 2025 hingga Mei 2026 sebagai proyek aplikasi seluler akademik kolaboratif yang dibangun menggunakan Flutter dan SQL.",
        note: "Repositori proyek tersimpan di GitHub melalui github.com/Bhosya/dentalink.",
      },
    ],
    gallery: [
      "Antarmuka penjadwalan janji temu pasien dan telekonsultasi yang dibangun dengan Flutter.",
      "Riwayat pemesanan dan data pasien terstruktur yang didukung basis data SQL relasional.",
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
    year: override.year ?? project.year,
    subtitle: override.subtitle,
    role: override.role,
    meta: override.meta ?? project.meta,
    summary: override.summary,
    chapters: [firstChapter, ...restChapters],
    gallery: [firstFrame, ...restFrames],
  };
}