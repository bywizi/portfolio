import { Project, ExperienceItem, SkillCategory, Testimonial } from '../types/index.ts';

export const PERSONAL_INFO = {
  name: "Mochamad Wildani Azizi",
  shortName: "Wildan",
  title: "Pengembang Web Full-Stack, Project Manager & Lulusan D4 Teknik Informatika",
  tagline: "Membangun aplikasi web full-stack, manajemen proyek perangkat lunak (Agile/Scrum), dan analisis sistem dengan standar kualitas tinggi.",
  email: "mochwildaniazizi@gmail.com",
  phone: "0851-8464-2863",
  location: "Lawang, Malang, Jawa Timur",
  linkedin: "https://linkedin.com/in/mochwildaniazizi",
  cvPdfUrl: "/assets/aistudio/CV_ATS-MOCHAMAD_WILDANI_AZIZI-Indonesia_b42901d1.pdf",
  availability: "Terbuka untuk Kerja Full-Time, Proyek Web, Project Management & UI/UX",
  ipk: "3.50 / 4.00",
  campus: "Politeknik Negeri Malang (D4 Teknik Informatika)",
  toeicScore: "760 (Upper-Intermediate)",
  summary: "Lulusan D4 Teknik Informatika dengan pengalaman membangun aplikasi web full-stack, manajemen proyek perangkat lunak (Agile/Scrum), dan analisis sistem. Mahir menggunakan React.js, Next.js, Tailwind CSS, Laravel, serta REST API. Berpengalaman melakukan business process gap analysis, didukung sertifikasi IC3 dan skor TOEIC 760.",
  socials: [
    { name: "LinkedIn", url: "https://linkedin.com/in/mochwildaniazizi", handle: "in/mochwildaniazizi" },
    { name: "Email", url: "mailto:mochwildaniazizi@gmail.com", handle: "mochwildaniazizi@gmail.com" },
    { name: "WhatsApp", url: "https://wa.me/6285184642863", handle: "+62 851-8464-2863" }
  ]
};

export const PERSONAL_INFO_EN = {
  ...PERSONAL_INFO,
  title: "Full-Stack Web Developer, Project Manager & Informatics Engineering Graduate",
  tagline: "Building full-stack web applications, software project management (Agile/Scrum), and system analysis with high quality standards.",
  availability: "Open for Full-Time Roles, Web Projects, Project Management & UI/UX",
  campus: "State Polytechnic of Malang (B.A.Sc. in Informatics Engineering)",
  summary: "Informatics Engineering (D4) graduate with experience building full-stack web applications, software project management (Agile/Scrum), and system analysis. Proficient in React.js, Next.js, Tailwind CSS, Laravel, and REST APIs. Experienced in business process gap analysis, backed by IC3 certification and a TOEIC score of 760.",
};

export const getPersonalInfo = (lang: 'id' | 'en') =>
  lang === 'en' ? PERSONAL_INFO_EN : PERSONAL_INFO;

export const PROJECTS: Project[] = [
  // --- WEB & PWA PROJECTS ---
  {
    id: "twins-delight",
    title: "Twins Delight Management System",
    tagline: "Aplikasi pelacakan pesanan dan manajemen produksi berbasis web untuk toko roti TwinsBollen.",
    discipline: "web",
    category: "web-app",
    categoryLabel: "Web Full-Stack",
    featured: true,
    year: "Agustus 2026",
    client: "Toko Roti TwinsBollen",
    role: "Full-Stack Developer",
    summary: "Membangun aplikasi pelacakan pesanan dan manajemen produksi berbasis web menggunakan React dan Tailwind CSS untuk mengoptimalkan operasional dan alur kerja toko roti TwinsBollen secara real-time.",
    metrics: ["Pelacakan pesanan real-time", "Otomasi antrean produksi", "Antarmuka responsif ramah kasir"],
    technologies: ["React.js", "Tailwind CSS", "JavaScript (ES6+)", "REST API"],
    thumbnailGradient: "from-[#FF6B4A] via-[#FF3366] to-[#C21345]",
    accentColor: "#B8133E",
    highlights: [
      "Mengembangkan dashboard pesanan terintegrasi dengan filter status produksi otomatis",
      "Merancang UI modern, cepat, dan mudah dipahami oleh staf dapur dan kasir toko",
      "Struktur kode modular berbasis komponen React dengan styling Tailwind CSS"
    ],
    challenge: "Pengelolaan pesanan manual sebelumnya rawan salah catat jadwal pengiriman dan kapasitas produksi harian.",
    solution: "Mendigitalkan seluruh alur pesanan dari input hingga packing selesai dengan status visual yang jelas."
  },
  {
    id: "kenanga-care",
    title: "KenangaCare (Sistem Kesehatan Ibu & Anak PWA)",
    tagline: "Progressive Web Application (PWA) untuk digitalisasi pelacakan kesehatan ibu dan anak Posyandu.",
    discipline: "web",
    category: "web-app",
    categoryLabel: "PWA & Full-Stack",
    featured: true,
    year: "Maret – Juli 2026",
    client: "Kader Posyandu Kenanga",
    role: "Full-Stack Developer",
    summary: "Mengembangkan Progressive Web Application (PWA) menggunakan React dan Tailwind CSS untuk mendigitalisasi pelacakan kesehatan ibu dan anak bagi kader Posyandu, dilengkapi fungsionalitas offline.",
    metrics: ["100% Dukungan Offline PWA", "Digitalisasi data balita & ibu hamil", "Sinkronisasi otomatis saat online"],
    technologies: ["React.js", "Tailwind CSS", "PWA (Service Workers)", "REST API", "Database Modeling"],
    thumbnailGradient: "from-[#6BE0FF] via-[#1CB0F6] to-[#0890E0]",
    accentColor: "#1CB0F6",
    highlights: [
      "Merancang struktur basis data end-to-end dan endpoint API yang aman",
      "Antarmuka sisi klien yang responsif dan dapat diakses tanpa koneksi internet (offline)",
      "Pencatatan kurva tumbuh kembang anak dan jadwal imunisasi terintegrasi"
    ],
    challenge: "Kader Posyandu seringkali mencatat di lokasi dengan konektivitas internet yang tidak stabil.",
    solution: "Mengintegrasikan arsitektur PWA dengan Service Workers dan IndexedDB caching agar aplikasi tetap lancar digunakan kapan saja."
  },
  {
    id: "hris-cmlabs",
    title: "Human Resources Information System (HRIS)",
    tagline: "Aplikasi HRIS web dengan Agile Scrum, presensi Face Recognition, dan Payment Gateway Xendit.",
    discipline: "web",
    category: "web-app",
    categoryLabel: "Project Management & Web",
    featured: true,
    year: "Maret – Juni 2025",
    client: "Proyek Kolaborasi CMLABS",
    role: "Project Manager",
    summary: "Memimpin pengembangan aplikasi HRIS berbasis web dengan metode Agile, memastikan keselarasan persyaratan teknis dan jadwal sprint. Fitur inti mencakup data karyawan, face recognition attendance, dan Xendit payment.",
    metrics: ["100% Sprint Deliverables tepat waktu", "Integrasi Payment Gateway Xendit", "Face Recognition Presensi"],
    technologies: ["Agile/Scrum", "Sprint Planning", "React.js", "Xendit Gateway", "Face Recognition AI"],
    thumbnailGradient: "from-[#FFF176] via-[#FFC800] to-[#FFA000]",
    accentColor: "#FFC800",
    highlights: [
      "Mengoordinasikan tim lintas fungsi: desainer UI/UX, pengembang front-end & back-end, dan QA engineer",
      "Mengintegrasikan payment gateway berbasis langganan menggunakan Xendit",
      "Pelacakan kehadiran dengan pengenalan wajah (face recognition) dan manajemen lembur"
    ],
    challenge: "Menjaga jadwal rilis fitur kompleks (presensi biometrik & billing) dalam sprint Agile yang ketat.",
    solution: "Menerapkan stand-up harian, mitigasi hambatan teknis secara proaktif, dan kontrol kualitas QA terstruktur."
  },
  {
    id: "expriview-app",
    title: "Expriview (Aplikasi Pengenalan Wajah)",
    tagline: "Aplikasi seluler Flutter dengan model Machine Learning pengenalan wajah & analisis emosi wawancara.",
    discipline: "web",
    category: "mobile-ui",
    categoryLabel: "Mobile & Machine Learning",
    featured: false,
    year: "September – Desember 2024",
    client: "Proyek Rekayasa Perangkat Lunak",
    role: "Mobile Developer",
    summary: "Menggunakan Flutter untuk membangun aplikasi seluler yang menggabungkan model machine learning untuk pengenalan wajah dan analisis respons emosional selama wawancara kandidat.",
    metrics: ["Analisis ekspresi emosi real-time", "Pengenalan identitas wajah kandidat", "UI Mobile ramah interviewer"],
    technologies: ["Flutter", "Dart", "Machine Learning", "Computer Vision", "REST API"],
    thumbnailGradient: "from-[#FF5577] via-[#D81B60] to-[#AD1457]",
    accentColor: "#D81B60",
    highlights: [
      "Integrasi model Computer Vision untuk deteksi ekspresi mikro saat wawancara",
      "Penyajian metrik emosi (tenang, gugup, fokus) dalam dashboard analitik yang intuitif",
      "Performa mulus di perangkat Android dengan pemrosesan frame efisien"
    ],
    challenge: "Mengoptimalkan latency deteksi wajah di perangkat seluler tanpa menguras daya baterai.",
    solution: "Menggunakan model ML ringan (tflite) dengan inferensi frame teroptimasi."
  },
  {
    id: "rw-system",
    title: "RW Information System",
    tagline: "Platform administrasi komunitas responsif dengan Laravel untuk data warga & keuangan.",
    discipline: "web",
    category: "web-app",
    categoryLabel: "Web Laravel",
    featured: false,
    year: "Januari – Mei 2024",
    client: "Administrasi Lingkungan RW",
    role: "Front-End Engineer",
    summary: "Mengembangkan platform administrasi komunitas yang responsif menggunakan kerangka kerja Laravel untuk merampingkan data kependudukan warga lokal, surat pengantar, dan manajemen transparansi keuangan.",
    metrics: ["Manajemen data warga terpusat", "Transparansi kas & iuran warga", "Responsive UI di ponsel warga"],
    technologies: ["Laravel", "PHP", "Bootstrap/Tailwind", "MySQL", "Blade Templates"],
    thumbnailGradient: "from-[#79E71F] via-[#58CC02] to-[#43A047]",
    accentColor: "#58CC02",
    highlights: [
      "Perancangan antarmuka formulir pengajuan surat pengantar warga secara digital",
      "Penyajian rekapitulasi iuran dan kas lingkungan secara transparan",
      "Navigasi yang mudah dipahami bagi perangkat pengurus RT/RW dari berbagai usia"
    ],
    challenge: "Kebutuhan sistem yang mudah digunakan oleh pengurus lingkungan non-teknis.",
    solution: "Membangun layout yang simpel, kontras tinggi, dengan alur kerja formulir satu arah."
  },
  {
    id: "it-ethics",
    title: "IT-Ethics Campus Platform",
    tagline: "Platform web informatif terstruktur untuk pedoman dan kebijakan penggunaan IT kampus.",
    discipline: "web",
    category: "web-app",
    categoryLabel: "Web Front-End",
    featured: false,
    year: "Agustus – Desember 2023",
    client: "Lingkungan Kampus",
    role: "Front-End Engineer",
    summary: "Membangun platform web informatif yang terstruktur menggunakan HTML5 dan CSS3 semantik untuk menyampaikan pedoman dan kebijakan penggunaan IT, etika siber, dan hak cipta di lingkungan kampus.",
    metrics: ["100% Valid Semantik HTML5", "Kecepatan muat halaman instan", "Struktur materi edukasi jelas"],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design"],
    thumbnailGradient: "from-[#E1A4FF] via-[#CE82FF] to-[#AB47BC]",
    accentColor: "#CE82FF",
    highlights: [
      "Struktur dokumen ramah pembaca dengan tipografi yang nyaman",
      "Desain adaptif untuk layar desktop maupun smartphone mahasiswa",
      "Penerapan prinsip etika digital dan keamanan akun civitas akademika"
    ],
    challenge: "Menyajikan teks pedoman kebijakan yang panjang agar menarik dibaca oleh mahasiswa.",
    solution: "Mengelompokkan bab panduan ke dalam kartu-kartu materi modular dengan navigasi ringkas."
  },

  // --- UI/UX & GRAPHIC DESIGN (ORGANISASI & PROYEK) ---
  {
    id: "theatrisic-design",
    title: "Identitas Visual & Promosi UKM Seni Theatrisic",
    tagline: "Perancangan aset promosi, publikasi media sosial institusional, dan materi pameran teater.",
    discipline: "design",
    category: "brand-identity",
    categoryLabel: "Desain Grafis & UI/UX",
    featured: true,
    year: "Februari 2024 – Februari 2025",
    client: "UKM Seni Theatrisic Polinema",
    role: "Coordinator of Public Relations (Humas)",
    summary: "Sebagai Koordinator Humas, merancang aset promosi menggunakan Adobe Photoshop dan Illustrator untuk pameran institusional dan produksi pementasan teater, serta mengarahkan penerbitan konten digital media sosial.",
    metrics: ["Kenaikan jangkauan media sosial UKM", "Publikasi poster pementasan teater", "Identitas visual pameran institusional"],
    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Figma", "Social Media Strategy", "Visual Identity"],
    thumbnailGradient: "from-[#FF7A50] via-[#FF3366] to-[#C21345]",
    accentColor: "#B8133E",
    designDeliverables: [
      "Poster Resmi Pementasan Teater & Pameran",
      "Feed & Story Instagram Institusional",
      "Brosur & Tiket Acara Pertunjukan",
      "Aset Dokumentasi & Media Kit Humas"
    ],
    highlights: [
      "Menganalisis metrik keterlibatan konten untuk mengoptimalkan jangkauan audiens kampus",
      "Menerapkan komposisi visual tematis sesuai naskah lakon seni pertunjukan",
      "Koordinasi visual menyeluruh dari pra-acara hingga pameran selesai"
    ],
    challenge: "Menarik minat mahasiswa umum untuk menghadiri pementasan seni teater melalui media sosial.",
    solution: "Mendesain feed visual berantai yang menceritakan sinopsis lakon secara dramatis dan interaktif."
  },
  {
    id: "kenanga-ui-prototype",
    title: "Prototipe UI/UX KenangaCare & TwinsBollen",
    tagline: "Perancangan wireframe, design tokens, dan prototipe interaktif di Figma untuk kader & UMKM.",
    discipline: "design",
    category: "mobile-ui",
    categoryLabel: "UI/UX Prototyping",
    featured: false,
    year: "2026",
    client: "Proyek KenangaCare & TwinsBollen",
    role: "UI/UX Designer",
    summary: "Merancang antarmuka pengguna yang intuitif dengan prinsip usability tinggi di Figma. Mencakup alur pendaftaran balita posyandu dan manajemen pesanan roti UMKM.",
    metrics: ["Wireframe low hingga high-fidelity", "Prototipe interaktif siap uji pengguna", "Design tokens warna & tipografi"],
    technologies: ["Figma", "Wireframing", "Interactive Prototyping", "Design Tokens"],
    thumbnailGradient: "from-[#60D5FF] via-[#1CB0F6] to-[#0288D1]",
    accentColor: "#1CB0F6",
    designDeliverables: [
      "User Flow & Information Architecture",
      "Figma High-Fidelity UI Prototype",
      "Design System Components & Icons",
      "Design Hand-off Spesifikasi ke Pengembang"
    ],
    highlights: [
      "Pengujian prototipe langsung dengan pengguna non-teknis",
      "Penyesuaian ukuran tombol dan kontras warna untuk kenyamanan penglihatan di luar ruangan",
      "Pemisahan alur kerja menjadi langkah-langkah ringkas (step-by-step)"
    ],
    challenge: "Memastikan form posyandu yang banyak data dapat diisi tanpa membuat pengguna merasa lelah.",
    solution: "Merancang formulir bertahap (multi-step wizard) dengan feedback visual yang jelas."
  },

  // --- FOTOGRAFI & DOKUMENTASI VISUAL ---
  {
    id: "theatrisic-photo",
    title: "Dokumentasi Fotografi Panggung Teater Theatrisic",
    tagline: "Fotografi panggung seni pertunjukan dengan pencahayaan dinamis dan ekspresi emosional aktor.",
    discipline: "photography",
    category: "photo-editorial",
    categoryLabel: "Fotografi Panggung & Seni",
    featured: true,
    year: "2024 – 2025",
    client: "Produksi Teater UKM Seni Theatrisic",
    role: "Photographer & Public Relations",
    summary: "Mendokumentasikan pementasan teater langsung dengan tantangan pencahayaan panggung berlatar gelap (low-light). Menangkap momen klimaks cerita, gestur teatrikal, dan ekspresi emosional mendalam para pemeran.",
    metrics: ["Dokumentasi arsip pementasan teater", "Foto promosi publikasi pers", "Foto pameran visual kampus"],
    technologies: ["Low-Light Stage Photography", "Adobe Lightroom", "Manual Exposure", "Composition"],
    thumbnailGradient: "from-[#FF9E80] via-[#FF5722] to-[#E91E63]",
    accentColor: "#B8133E",
    photoMeta: {
      camera: "Mirrorless Camera",
      lens: "Fast Prime & Zoom Lens",
      settings: "f/1.8 - f/2.8 • 1/200s • ISO 1600 - 3200",
      location: "Gedung Teater & Panggung Kampus Polinema",
      palette: ["#B8133E", "#FFC800", "#FF6B4A", "#4A121E", "#FAF8F5"]
    },
    highlights: [
      "Menguasai teknik pemotretan cepat di bawah sorot lampu panggung dinamis tanpa blur",
      "Color grading dramatis yang menonjolkan atmosfer narasi pementasan",
      "Kurasi foto untuk arsip digital dan poster pertunjukan"
    ],
    challenge: "Perubahan lampu panggung teater yang mendadak dari terang ke gelap dan pergerakan cepat aktor.",
    solution: "Pengaturan manual shutter speed tinggi dan bukaan lensa lebar dengan pemilihan momen puncak emosi."
  },
  {
    id: "malang-heritage-photo",
    title: "Dokumentasi Arsitektur & Budaya Malang",
    tagline: "Fotografi lanskap perkotaan, bangunan cagar budaya, dan ritme kehidupan Jawa Timur.",
    discipline: "photography",
    category: "photo-street",
    categoryLabel: "Fotografi Lanskap & Budaya",
    featured: false,
    year: "2024 – 2026",
    client: "Koleksi Visual Pribadi",
    role: "Photographer",
    summary: "Eksplorasi visual lanskap kota Malang, sudut-sudut Lawang berarsitektur kolonial, dan pesona alam Jawa Timur dengan sudut pandang geometri minimalis.",
    metrics: ["Koleksi foto arsitektur bersejarah", "Eksplorasi garis dan bayangan alami", "Katalog visual Jawa Timur"],
    technologies: ["Street & Landscape Photography", "Lightroom Classic", "Composition & Framing"],
    thumbnailGradient: "from-[#FFE082] via-[#FF9800] to-[#E64A19]",
    accentColor: "#E64A19",
    photoMeta: {
      camera: "Digital Camera",
      lens: "Wide & Standard Focal Length",
      settings: "f/5.6 - f/8 • 1/250s • ISO 100 - 400",
      location: "Malang & Lawang, Jawa Timur",
      palette: ["#3D1E16", "#800020", "#C89D7C", "#708090", "#F5F5F0"]
    },
    highlights: [
      "Pemanfaatan cahaya alami golden hour dan bayangan kontras tinggi",
      "Menonjolkan detail tekstur kayu, bata tua, dan pilar bangunan bersejarah",
      "Sudut pandang arsitektural yang simetris dan rapi"
    ],
    challenge: "Menghadirkan nuansa klasik yang autentik tanpa distorsi perspektif berlebihan.",
    solution: "Menggunakan framing garis vertikal sejajar dan kalibrasi warna natural."
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-intern",
    period: "Juli 2025 – Oktober 2025",
    role: "Intern – Animal Health & Nutrition",
    company: "PT DSM Nutritional Products Manufacturing Indonesia (DSM-Firmenich)",
    location: "Pasuruan, Jawa Timur",
    type: "Magang Industri",
    description: "Melaksanakan program magang di fasilitas manufaktur DSM-Firmenich Pasuruan pada unit bisnis Animal Health & Nutrition.",
    achievements: [
      "Berkontribusi aktif dalam mendukung aktivitas Customer Care & Service (CCS), pencatatan Quality Control (QC), serta alur operasional manufaktur.",
      "Membantu pengelolaan dokumentasi produksi dan pemantauan kepatuhan standar kualitas pabrik.",
      "Menerapkan ketelitian tinggi dan manajemen proses data operasional di lingkungan industri global."
    ],
    skills: ["Quality Control (QC)", "Customer Care & Service", "Dokumentasi Manufaktur", "Standar Kualitas Pabrik"]
  },
  {
    id: "exp-org-1",
    period: "Februari 2024 – Februari 2025",
    role: "Coordinator of Public Relations (Humas)",
    company: "UKM Seni Theatrisic – Politeknik Negeri Malang",
    location: "Malang, Jawa Timur",
    type: "Pengalaman Organisasi",
    description: "Memimpin divisi Hubungan Masyarakat untuk publikasi institusional, strategi media sosial, dan materi promosi pementasan seni teater.",
    achievements: [
      "Mengarahkan penerbitan konten digital dan mengelola strategi media sosial institusional, serta menganalisis metrik keterlibatan untuk mengoptimalkan jangkauan audiens.",
      "Merancang aset promosi menggunakan Adobe Photoshop dan Illustrator untuk pameran institusional dan produksi teater.",
      "Mendokumentasikan kegiatan pementasan dan menjalin relasi publik dengan komunitas seni kampus lain."
    ],
    skills: ["Public Relations", "Adobe Photoshop", "Adobe Illustrator", "Social Media Strategy", "Dokumentasi Fotografi"]
  },
  {
    id: "exp-org-2",
    period: "Juli 2020 – Juni 2021",
    role: "Chairman of Commission 1 (Religious Affairs)",
    company: "MPK (Majelis Perwakilan Kelas) – MAN 1 Kab. Malang",
    location: "Kabupaten Malang",
    type: "Kepemimpinan Siswa",
    description: "Memimpin komisi yang membidangi koordinasi program keagamaan, pembinaan karakter, dan aspirasi siswa.",
    achievements: [
      "Memimpin dan mengoordinasikan acara keagamaan, kegiatan pembentukan karakter siswa, dan program spiritual untuk badan siswa.",
      "Mengelola komunikasi antar kelas dan mengawasi rencana kerja OSIS dalam domain urusan agama."
    ],
    skills: ["Kepemimpinan", "Koordinasi Tim", "Komunikasi Publik", "Manajemen Acara"]
  },
  {
    id: "exp-org-3",
    period: "Juli 2020 – Juni 2021",
    role: "Treasurer (Bendahara)",
    company: "Pramuka Patiunus Putricampa – MAN 1 Kab. Malang",
    location: "Kabupaten Malang",
    type: "Manajemen Keuangan",
    description: "Bertanggung jawab atas tata kelola keuangan organisasi, pelacakan anggaran kegiatan, dan pelaporan pertanggungjawaban dana.",
    achievements: [
      "Mengelola catatan keuangan, melacak dana operasional, dan memantau pengeluaran kegiatan untuk program pramuka.",
      "Menyiapkan laporan keuangan yang terstruktur dan mempresentasikan alokasi anggaran kepada pimpinan organisasi."
    ],
    skills: ["Manajemen Anggaran", "Akuntabilitas Keuangan", "Pelaporan Terstruktur"]
  }
];

export const EDUCATION_LIST = [
  {
    institution: "Politeknik Negeri Malang",
    degree: "D4 Teknik Informatika",
    period: "Agustus 2022 – Sekarang",
    status: "Mahasiswa Aktif",
    gpa: "IPK Kumulatif: 3.50 / 4.00",
    courses: [
      "Pengembangan Web",
      "Sistem Basis Data",
      "Rekayasa Perangkat Lunak",
      "Pemrograman Seluler",
      "Algoritma & Struktur Data"
    ]
  },
  {
    institution: "MAN 1 Kab. Malang",
    degree: "Ilmu Pengetahuan Alam (IPA)",
    period: "Juli 2019 – Juni 2022",
    status: "Lulus",
    gpa: "Nilai Rata-rata Akhir: 86.53 / 100",
    courses: [
      "Matematika & Sains Alam",
      "Kepemimpinan & Organisasi Siswa"
    ]
  }
];

export const CERTIFICATIONS_LIST = [
  {
    title: "Skor TOEIC: 760",
    level: "Upper-Intermediate",
    description: "Kemampuan literasi dan komunikasi bahasa Inggris tingkat menengah atas.",
    badgeColor: "bg-[#800020]"
  },
  {
    title: "IC3 Digital Literacy Level 1",
    level: "Sertifikasi Kompetensi Digital",
    description: "Standar kompetensi literasi komputasi digital dan komputasi dasar.",
    badgeColor: "bg-[#1CB0F6]"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Pengembangan Web (Web Development)",
    description: "Membangun sistem web full-stack, PWA, dan antarmuka responsif yang tangguh.",
    iconName: "Code",
    skills: [
      { name: "React.js & Next.js", level: 92, category: "Web Frontend", isPrimary: true },
      { name: "Tailwind CSS & CSS3", level: 95, category: "Styling", isPrimary: true },
      { name: "JavaScript (ES6+) & HTML5", level: 90, category: "Core Web", isPrimary: true },
      { name: "Laravel & PHP", level: 86, category: "Web Backend", isPrimary: true },
      { name: "Progressive Web Apps (PWA)", level: 88, category: "Web App" },
      { name: "REST APIs & Git", level: 90, category: "Tools & API", isPrimary: true }
    ]
  },
  {
    title: "Manajemen Proyek & Desain UI/UX",
    description: "Metodologi Agile/Scrum, koordinasi sprint, perancangan prototipe dan aset grafis.",
    iconName: "Palette",
    skills: [
      { name: "Agile & Scrum Methodology", level: 90, category: "Project Management", isPrimary: true },
      { name: "Sprint Coordination & Requirements", level: 88, category: "Project Management" },
      { name: "Figma (UI/UX Prototyping)", level: 92, category: "Design Tools", isPrimary: true },
      { name: "Adobe Photoshop", level: 90, category: "Graphic Design", isPrimary: true },
      { name: "Adobe Illustrator", level: 85, category: "Vector Design" }
    ]
  },
  {
    title: "Analisis Data & Bahasa",
    description: "Pemrosesan data dasar, visualisasi data, dan kemahiran komunikasi multibahasa.",
    iconName: "BarChart",
    skills: [
      { name: "SQL & Data Processing", level: 84, category: "Database" },
      { name: "Python (Tingkat Dasar)", level: 78, category: "Data Analysis" },
      { name: "Data Visualization", level: 82, category: "Analytics" },
      { name: "Bahasa Inggris (TOEIC 760)", level: 88, category: "Language", isPrimary: true },
      { name: "Bahasa Indonesia (Native)", level: 100, category: "Language" }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    quote: "Wildan menunjukkan kepemimpinan Agile yang luar biasa sebagai Project Manager HRIS. Koordinasi antara tim UI/UX, frontend, dan backend berjalan tepat waktu dengan kualitas kode yang sangat solid.",
    author: "Tim Kolaborasi",
    position: "Product Lead",
    company: "Proyek CMLABS",
    avatarInitials: "CM"
  },
  {
    id: "test-2",
    quote: "Aplikasi Twins Delight yang dibangun Wildan sangat membantu operasional toko roti kami. Desainnya bersih, mudah dipakai oleh tim dapur, dan pencatatan pesanan jadi jauh lebih rapi.",
    author: "Pemilik Toko",
    position: "Operational Lead",
    company: "TwinsBollen",
    avatarInitials: "TB"
  },
  {
    id: "test-3",
    quote: "Sebagai Koordinator Humas di Theatrisic, Wildan sangat kreatif dalam merancang materi promosi pementasan teater dan mendokumentasikan setiap momen pertunjukan dengan mata visual yang tajam.",
    author: "Pengurus UKM",
    position: "Ketua Umum",
    company: "UKM Seni Theatrisic Polinema",
    avatarInitials: "TH"
  }
];
