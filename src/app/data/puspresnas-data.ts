export interface NavSubItem {
  id: string;
  label: string;
  description: string;
  details: string[];
}

export interface NavItem {
  id: string;
  label: string;
  actionType: 'dropdown' | 'scroll' | 'modal';
  targetSection?: string;
  subItems?: NavSubItem[];
}

export interface HeroSlide {
  id: string;
  quote: string;
  subtitle?: string;
  badgeText?: string;
  taglineLines: { prefix: string; emphasis: string }[];
}

export interface JenjangItem {
  id: 'sd' | 'smp' | 'sma' | 'smk' | 'diksus';
  label: string;
  fullName: string;
  bgColor: string;
  ringColor: string;
  description: string;
  competitions: { code: string; name: string; category: string }[];
}

export interface MtnProgram {
  id: string;
  title: string;
  subtitle: string;
  iconType: 'book' | 'certificate' | 'search' | 'network' | 'school' | 'talent';
  summary: string;
  highlights: string[];
}

export interface KategoriAjang {
  id: 'riset' | 'seni' | 'olahraga';
  title: string;
  description: string;
  events: string[];
}

export interface BeritaItem {
  id: string;
  category: string;
  title: string;
  date: string;
  views: number;
  excerpt: string;
  body: string[];
  imageUrl: string;
  featured?: boolean;
  jenjang?: string;
}

export interface PengumumanItem {
  id: string;
  date: string;
  views: number;
  title: string;
  jenjang: 'SD' | 'SMP' | 'SMA' | 'SMK' | 'DIKSUS';
  summary: string;
  documentNo: string;
}

export interface TestimonialQuote {
  id: string;
  quote: string;
  author: string;
  achievement: string;
}

export interface PosterItem {
  id: string;
  title: string;
  author: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface VideoItem {
  id: string;
  title: string;
  youtubeUrl: string;
  youtubeId: string;
  category: string;
  duration: string;
  thumbnailVariant: 'webinar' | 'osnk-paparan' | 'osnk-pengawasan';
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'profil',
    label: 'Profil',
    actionType: 'dropdown',
    subItems: [
      {
        id: 'visi-misi',
        label: 'Visi Misi',
        description: 'Visi dan Misi Pusat Prestasi Nasional dalam mewujudkan talenta emas Indonesia.',
        details: [
          'Menyiapkan sumber daya manusia Indonesia yang unggul, berkarakter, dan berdaya saing global melalui manajemen talenta nasional.',
          'Mengidentifikasi, membina, mengembangkan, dan mengapresiasi talenta peserta didik dari jenjang SD, SMP, SMA, SMK, hingga Pendidikan Khusus.',
          'Mewujudkan ekosistem prestasi yang adil, transparan, inklusif, dan berkelanjutan.'
        ]
      },
      {
        id: 'struktur-organisasi',
        label: 'Struktur Organisasi',
        description: 'Susunan organisasi Pusat Prestasi Nasional di bawah Sekretariat Jenderal Kemendikdasmen.',
        details: [
          'Kepala Pusat Prestasi Nasional membawahi Subbagian Tata Usaha serta Kelompok Jabatan Fungsional dan Tim Kerja Ajang Talenta.',
          'Tim Kerja Manajemen Talenta Nasional & Sistem Informasi Manajemen Talenta (SIMT).',
          'Tim Kerja Ajang Talenta Pendidikan Dasar, Pendidikan Menengah, Vokasi, dan Pendidikan Khusus.'
        ]
      }
    ]
  },
  {
    id: 'berita',
    label: 'Berita',
    actionType: 'scroll',
    targetSection: 'berita-prestasi'
  },
  {
    id: 'program',
    label: 'Program',
    actionType: 'dropdown',
    subItems: [
      {
        id: 'tentang-mtn',
        label: 'Tentang MTN',
        description: 'Manajemen Talenta Nasional (MTN) bidang Riset dan Inovasi, Seni Budaya, dan Olahraga.',
        details: [
          'Program strategis nasional sesuai Perpres No. 108 Tahun 2024 tentang Desain Besar Manajemen Talenta Nasional.',
          'Menghubungkan identifikasi bakat sekolah hingga pembinaan prestasi tingkat internasional.'
        ]
      },
      {
        id: 'e-sertifikat',
        label: 'E-Sertifikat',
        description: 'Layanan penerbitan dan verifikasi sertifikat digital resmi peserta ajang talenta.',
        details: [
          'Verifikasi keaslian sertifikat prestasi menggunakan QR Code terintegrasi SIMT.',
          'Berlaku untuk jalur prestasi SNBP, PPDB/SPMB, dan beasiswa talenta.'
        ]
      },
      {
        id: 'kurasi-talenta',
        label: 'Kurasi Talenta',
        description: 'Penilaian dan penjaminan mutu ajang lomba dan talenta di luar Puspresnas.',
        details: [
          'Menjamin kredibilitas penyelenggara kompetisi nasional maupun internasional.',
          'Hasil kurasi tercatat otomatis pada Sistem Informasi Manajemen Talenta (SIMT).'
        ]
      },
      {
        id: 'simt',
        label: 'SIMT',
        description: 'Sistem Informasi Manajemen Talenta terpadu untuk seluruh pelajar berprestasi Indonesia.',
        details: [
          'Basis data tunggal rekam jejak prestasi murid dan satuan pendidikan.',
          'Terintegrasi dengan Dapodik dan layanan kurasi prestasi nasional.'
        ]
      },
      {
        id: 'bos-kinerja-prestasi',
        label: 'BOS Kinerja Prestasi',
        description: 'Dukungan pendanaan bagi satuan pendidikan yang memiliki peserta didik berprestasi.',
        details: [
          'Diperuntukkan bagi sekolah penggerak prestasi untuk pembinaan berkelanjutan.',
          'Mendorong pemerataan kualitas pembinaan talenta di seluruh provinsi.'
        ]
      },
      {
        id: 'bina-talenta-indonesia',
        label: 'Bina Talenta Indonesia',
        description: 'Program pembinaan intensif talenta muda menuju kompetisi regional dan dunia.',
        details: [
          'Pembinaan pemenang nasional pada cabang Sains, Riset, Seni Budaya, dan Olahraga.',
          'Didampingi mentor akademisi, praktisi industri, dan pelatih nasional.'
        ]
      }
    ]
  },
  {
    id: 'unduhan',
    label: 'Unduhan',
    actionType: 'dropdown',
    subItems: [
      {
        id: 'video',
        label: 'Video',
        description: 'Kumpulan video Siniar Prestasi, paparan teknis, dan dokumentasi ajang talenta.',
        details: ['Siniar Prestasi Episode 1 - 13', 'Paparan Teknis Uji Coba OSN-K 2026', 'Webinar Bina Talenta Indonesia 2026']
      },
      {
        id: 'poster',
        label: 'Poster',
        description: 'Koleksi poster edukasi dan infografis prestasi karya #sobatprestasi.',
        details: ['Poster Hari Kemerdekaan RI', 'Poster Tahun Baru Islam 1 Muharram', 'Infografis Panduan Ajang Talenta 2026']
      },
      {
        id: 'bank-soal-osn',
        label: 'Bank Soal OSN',
        description: 'Arsip soal dan pembahasan Olimpiade Sains Nasional jenjang SD, SMP, dan SMA.',
        details: ['Matematika, IPA, IPS (SD/SMP)', 'Matematika, Fisika, Kimia, Biologi, Informatika, Astronomi, Ekonomi, Kebumian, Geografi (SMA)']
      },
      {
        id: 'cerpen-fls3n',
        label: 'Cerpen FLS3N',
        description: 'Antologi cerita pendek terbaik karya finalis Festival Lomba Seni dan Sastra Siswa Nasional.',
        details: ['Kumpulan Karya Terbaik FLS3N Tingkat Nasional', 'Panduan Penulisan Cerpen dan Cipta Puisi']
      }
    ]
  },
  {
    id: 'akuntabilitas',
    label: 'Akuntabilitas',
    actionType: 'dropdown',
    subItems: [
      {
        id: 'buku-capaian',
        label: 'Buku Capaian Puspresnas',
        description: 'Laporan tahunan capaian prestasi pelajar Indonesia di kancah nasional dan internasional.',
        details: ['Rekapitulasi Medali Olimpiade Internasional 2025-2026', 'Statistik Partisipasi 38 Provinsi']
      },
      {
        id: 'rencana-strategis',
        label: 'Rencana Strategis',
        description: 'Dokumen arah kebijakan dan sasaran strategis Pusat Prestasi Nasional.',
        details: ['Renstra Pusat Prestasi Nasional 2025-2029', 'Indikator Kinerja Utama Manajemen Talenta']
      },
      {
        id: 'lakin',
        label: 'LAKIN',
        description: 'Laporan Kinerja Instansi Pemerintah Pusat Prestasi Nasional.',
        details: ['Evaluasi Akuntabilitas Kinerja Tahun Berjalan', 'Realisasi Program Pembinaan Talenta']
      },
      {
        id: 'perjanjian-kinerja',
        label: 'Perjanjian Kinerja',
        description: 'Komitmen target kinerja tahunan pimpinan Pusat Prestasi Nasional.',
        details: ['Dokumen Perjanjian Kinerja Kepala Pusat Prestasi Nasional']
      },
      {
        id: 'maklumat-layanan',
        label: 'Maklumat Layanan',
        description: 'Pernyataan komitmen pelayanan publik prima, transparan, dan bebas pungutan.',
        details: ['Pelayanan Standar Operasional Prosedur Kurasi, E-Sertifikat, dan Informasi Ajang Talenta']
      },
      {
        id: 'hasil-survei',
        label: 'Hasil Survei',
        description: 'Indeks Kepuasan Masyarakat terhadap layanan Pusat Prestasi Nasional.',
        details: ['Survei Kepuasan Layanan Ajang Talenta & SIMT Tahun 2026']
      }
    ]
  },
  {
    id: 'kontak-kami',
    label: 'Kontak Kami',
    actionType: 'scroll',
    targetSection: 'kontak-footer'
  }
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    quote: '"Selamat Datang di Beranda Mimpi, Petualangan, Talenta, dan Masa Depan"',
    taglineLines: [
      { prefix: 'My ', emphasis: 'Dreams' },
      { prefix: 'My ', emphasis: 'Adventure' },
      { prefix: 'My ', emphasis: 'Talent' },
      { prefix: 'My ', emphasis: 'Future' }
    ]
  },
  {
    id: 'slide-2',
    badgeText: 'Pusat Prestasi Nasional Melejitkan Talenta Emas Indonesia',
    quote: '"Prestasi Dunia Talenta Indonesia 2026"',
    subtitle: 'Apresiasi bagi murid peraih medali kompetisi sains, riset, seni, dan olahraga tingkat internasional.',
    taglineLines: [
      { prefix: 'My ', emphasis: 'Dreams' },
      { prefix: 'My ', emphasis: 'Adventure' },
      { prefix: 'My ', emphasis: 'Talent' },
      { prefix: 'My ', emphasis: 'Future' }
    ]
  },
  {
    id: 'slide-3',
    badgeText: 'Pusat Prestasi Nasional Melejitkan Talenta Emas Indonesia',
    quote: '"Pelaksanaan Lomba Debat Indonesia (LDI) Tingkat Nasional 2026"',
    subtitle: 'Mengasah nalar kritis, argumentasi ilmiah, dan kepemimpinan generasi muda Indonesia.',
    taglineLines: [
      { prefix: 'My ', emphasis: 'Dreams' },
      { prefix: 'My ', emphasis: 'Adventure' },
      { prefix: 'My ', emphasis: 'Talent' },
      { prefix: 'My ', emphasis: 'Future' }
    ]
  },
  {
    id: 'slide-4',
    badgeText: 'Pusat Prestasi Nasional Melejitkan Talenta Emas Indonesia',
    quote: '"Pelaksanaan Olimpiade Sains Nasional (OSN) Tingkat Nasional Jenjang Pendidikan Dasar 2026"',
    subtitle: 'Melahirkan ilmuwan cilik masa depan dari seluruh penjuru Nusantara.',
    taglineLines: [
      { prefix: 'My ', emphasis: 'Dreams' },
      { prefix: 'My ', emphasis: 'Adventure' },
      { prefix: 'My ', emphasis: 'Talent' },
      { prefix: 'My ', emphasis: 'Future' }
    ]
  },
  {
    id: 'slide-5',
    badgeText: 'Pusat Prestasi Nasional Melejitkan Talenta Emas Indonesia',
    quote: '"Dirgahayu Republik Indonesia ke-81"',
    subtitle: 'Terus melaju dengan karya dan prestasi untuk Indonesia Maju.',
    taglineLines: [
      { prefix: 'My ', emphasis: 'Dreams' },
      { prefix: 'My ', emphasis: 'Adventure' },
      { prefix: 'My ', emphasis: 'Talent' },
      { prefix: 'My ', emphasis: 'Future' }
    ]
  }
];

export const FEATURED_VIDEO = {
  title: 'Talenta Muda Bicara: Prestasi, Inspirasi, dan Masa Depan Indonesia -#SiniarPrestasi Episode 13',
  youtubeUrl: 'https://www.youtube.com/watch?v=o8PqBSzRVr4',
  youtubeId: 'o8PqBSzRVr4',
  imageUrl: '/src/assets/images/video_siniar_prestasi_1796463294532.jpg',
  description: 'Episode terbaru Siniar Prestasi menghadirkan perbincangan inspiratif bersama murid berprestasi nasional dan internasional mengenai perjalanan pembinaan talenta, tantangan riset, serta peran generasi muda bagi masa depan Indonesia.'
};

export const JENJANG_LIST: JenjangItem[] = [
  {
    id: 'sd',
    label: 'SD',
    fullName: 'Sekolah Dasar (SD/MI/Sederajat)',
    bgColor: '#c81e2b',
    ringColor: '#f8d7da',
    description: 'Ajang pengembangan minat, bakat, dan karakter sejak dini bagi peserta didik jenjang Sekolah Dasar.',
    competitions: [
      { code: 'OSN-SD', name: 'Olimpiade Sains Nasional (Matematika, IPA, IPS)', category: 'Riset dan Inovasi' },
      { code: 'O2SN-SD', name: 'Olimpiade Olahraga Siswa Nasional', category: 'Olahraga' },
      { code: 'FLS3N-SD', name: 'Festival Lomba Seni dan Sastra Siswa Nasional', category: 'Seni Budaya' }
    ]
  },
  {
    id: 'smp',
    label: 'SMP',
    fullName: 'Sekolah Menengah Pertama (SMP/MTs/Sederajat)',
    bgColor: '#0f5298',
    ringColor: '#cfe2ff',
    description: 'Ajang prestasi dan pembinaan talenta unggul bagi peserta didik jenjang Sekolah Menengah Pertama.',
    competitions: [
      { code: 'OSN-SMP', name: 'Olimpiade Sains Nasional (Matematika, IPA, IPS)', category: 'Riset dan Inovasi' },
      { code: 'GSI-SMP', name: 'Gala Siswa Indonesia Sepak Bola SMP', category: 'Olahraga' },
      { code: 'OPSI-SMP', name: 'Olimpiade Penelitian Siswa Indonesia', category: 'Riset dan Inovasi' },
      { code: 'O2SN-SMP', name: 'Olimpiade Olahraga Siswa Nasional', category: 'Olahraga' },
      { code: 'FLS3N-SMP', name: 'Festival Lomba Seni dan Sastra Siswa Nasional', category: 'Seni Budaya' }
    ]
  },
  {
    id: 'sma',
    label: 'SMA',
    fullName: 'Sekolah Menengah Atas (SMA/MA/Sederajat)',
    bgColor: '#808285',
    ringColor: '#e2e3e5',
    description: 'Kompetisi prestisius jenjang menengah atas menuju pembinaan olimpiade dunia dan perguruan tinggi unggulan.',
    competitions: [
      { code: 'OSN-SMA', name: 'Olimpiade Sains Nasional (9 Bidang Sains)', category: 'Riset dan Inovasi' },
      { code: 'OPSI-SMA', name: 'Olimpiade Penelitian Siswa Indonesia', category: 'Riset dan Inovasi' },
      { code: 'FIKSI', name: 'Festival Inovasi dan Kewirausahaan Siswa Indonesia', category: 'Riset dan Inovasi' },
      { code: 'LDI', name: 'Lomba Debat Indonesia (NSDC & LDBI)', category: 'Riset dan Inovasi' },
      { code: 'FLS3N-SMA', name: 'Festival Lomba Seni dan Sastra Siswa Nasional', category: 'Seni Budaya' },
      { code: 'O2SN-SMA', name: 'Olimpiade Olahraga Siswa Nasional', category: 'Olahraga' }
    ]
  },
  {
    id: 'smk',
    label: 'SMK',
    fullName: 'Sekolah Menengah Kejuruan (SMK)',
    bgColor: '#7b848c',
    ringColor: '#dde2e6',
    description: 'Ajang kompetensi vokasi, kewirausahaan, seni, dan olahraga berstandar industri bagi murid SMK.',
    competitions: [
      { code: 'LKS-SMK', name: 'Lomba Kompetensi Siswa SMK Tingkat Nasional', category: 'Riset dan Inovasi' },
      { code: 'FIKSI-SMK', name: 'Festival Inovasi dan Kewirausahaan Siswa Indonesia', category: 'Riset dan Inovasi' },
      { code: 'FLS3N-SMK', name: 'Festival Lomba Seni dan Sastra Siswa Nasional', category: 'Seni Budaya' },
      { code: 'O2SN-SMK', name: 'Olimpiade Olahraga Siswa Nasional', category: 'Olahraga' }
    ]
  },
  {
    id: 'diksus',
    label: 'DIKSUS',
    fullName: 'Pendidikan Khusus (SDLB / SMPLB / SMALB)',
    bgColor: '#9e6036',
    ringColor: '#f2e0d4',
    description: 'Ruang ekspresi, kemandirian, dan prestasi inklusif bagi peserta didik berkebutuhan khusus di seluruh Indonesia.',
    competitions: [
      { code: 'LKSN-PDBK', name: 'Lomba Keterampilan Siswa Nasional Peserta Didik Berkebutuhan Khusus', category: 'Riset dan Inovasi' },
      { code: 'FLS3N-DIKSUS', name: 'Festival Lomba Seni dan Sastra Siswa Nasional Diksus', category: 'Seni Budaya' },
      { code: 'O2SN-DIKSUS', name: 'Olimpiade Olahraga Siswa Nasional Diksus', category: 'Olahraga' }
    ]
  }
];

export const MTN_PROGRAMS: MtnProgram[] = [
  {
    id: 'tentang-mtn',
    title: 'Tentang MTN',
    subtitle: 'Tentang Manajemen Talenta Nasional',
    iconType: 'book',
    summary: 'Manajemen Talenta Nasional (MTN) merupakan rangkaian upaya terstruktur dan berkelanjutan dalam menghasilkan talenta unggul di bidang Riset & Inovasi, Seni Budaya, dan Olahraga.',
    highlights: [
      'Identifikasi dan pemetaan talenta sejak pendidikan dasar',
      'Pembinaan berjenjang dari tingkat kabupaten/kota hingga internasional',
      'Kolaborasi lintas kementerian, perguruan tinggi, dan mitra industri'
    ]
  },
  {
    id: 'e-sertifikat',
    title: 'E-Sertifikat',
    subtitle: 'E-Sertifikat',
    iconType: 'certificate',
    summary: 'Portal pengunduhan dan validasi sertifikat elektronik resmi bagi peserta, pembina, juri, dan pemenang ajang talenta Puspresnas.',
    highlights: [
      'Dilengkapi tanda tangan elektronik dan kode QR terverifikasi',
      'Diakui untuk seleksi jalur prestasi akademik dan beasiswa',
      'Akses riwayat sertifikat berdasarkan NISN atau NPSN'
    ]
  },
  {
    id: 'kurasi-talenta',
    title: 'Kurasi Talenta',
    subtitle: 'Kurasi Talenta',
    iconType: 'search',
    summary: 'Sistem penjaminan mutu dan pengakuan ajang kompetisi independen agar prestasi murid dari berbagai penyelenggara memperoleh pengakuan resmi negara.',
    highlights: [
      'Pengajuan kurasi oleh lembaga penyelenggara lomba nasional/internasional',
      'Penilaian kredibilitas tata kelola, dewan juri, dan transparansi hasil',
      'Integrasi otomatis ke Sistem Informasi Manajemen Talenta (SIMT)'
    ]
  },
  {
    id: 'simt',
    title: 'SIMT',
    subtitle: 'Sistem Informasi Manajemen Talenta',
    iconType: 'network',
    summary: 'Pangkalan data terpadu pencatatan rekam jejak prestasi peserta didik dan satuan pendidikan di seluruh Indonesia.',
    highlights: [
      'Data talenta nasional terhubung langsung dengan Dapodik',
      'Pemeringkatan prestasi satuan pendidikan dan daerah',
      'Dasar penyaluran Beasiswa Talenta Indonesia dan BOS Kinerja Prestasi'
    ]
  },
  {
    id: 'bos-kinerja-prestasi',
    title: 'BOS Kinerja Prestasi',
    subtitle: 'BOS Kinerja Prestasi',
    iconType: 'school',
    summary: 'Bantuan Operasional Satuan Pendidikan Kinerja Prestasi bagi sekolah yang berhasil mencetak talenta berprestasi tingkat nasional maupun internasional.',
    highlights: [
      'Mendukung sarana pembinaan ekstrakurikuler dan laboratorium talenta sekolah',
      'Penetapan penerima berbasis data SIMT yang objektif',
      'Mendorong ekosistem pembinaan talenta di seluruh wilayah Indonesia'
    ]
  },
  {
    id: 'bina-talenta-indonesia',
    title: 'Bina Talenta Indonesia',
    subtitle: 'Bina Talenta Indonesia',
    iconType: 'talent',
    summary: 'Program pelatihan, pengayaan, dan pendampingan intensif bagi murid bertalenta unggul serta guru pendamping untuk meraih prestasi global.',
    highlights: [
      'Pelatihan daring dan luring bersama pakar nasional',
      'Fokus penguatan sains, teknologi, kepedulian sosial, seni, dan karakter',
      'Persiapan kontingen Indonesia pada olimpiade internasional'
    ]
  }
];

export const KATEGORI_AJANG: KategoriAjang[] = [
  {
    id: 'riset',
    title: 'Riset dan Inovasi',
    description: 'Melahirkan ilmuwan, peneliti muda, debater, dan wirausahawan inovatif Indonesia.',
    events: ['Olimpiade Sains Nasional (OSN)', 'Olimpiade Penelitian Siswa Indonesia (OPSI)', 'FIKSI', 'Lomba Kompetensi Siswa (LKS)', 'Lomba Debat Indonesia (LDI)']
  },
  {
    id: 'seni',
    title: 'Seni Budaya',
    description: 'Mengembangkan ekspresi artistik, pelestarian budaya Nusantara, dan sastra pelajar.',
    events: ['Festival Lomba Seni dan Sastra Siswa Nasional (FLS3N)', 'Cipta Lagu & Musik Tradisi', 'Tari Kreasi & Pantomim', 'Desain Poster & Kriya']
  },
  {
    id: 'olahraga',
    title: 'Olahraga',
    description: 'Membina sportivitas, kebugaran, serta atlet muda potensial berdaya saing internasional.',
    events: ['Olimpiade Olahraga Siswa Nasional (O2SN)', 'Gala Siswa Indonesia (GSI)', 'Kejuaraan Atletik & Pencak Silat Pelajar']
  }
];

export const BERITA_LIST: BeritaItem[] = [
  {
    id: 'gsi-2026-karakter',
    category: 'Umum',
    title: 'Gala Siswa Indonesia 2026 Kembangkan Talenta Sepak Bola dan Karakter 151 Murid',
    date: '28 Nov 2026',
    views: 108,
    featured: true,
    jenjang: 'SMP',
    imageUrl: '/src/assets/images/berita_gsi_medals_1796463295518.jpg',
    excerpt: 'Gala Siswa Indonesia 2026 Kembangkan Talenta Sepak Bola dan Karakter 151 Murid Pembinaan ini tidak hanya berfokus pada peningkatan keterampilan sepak bola, tetapi juga penguatan mental, karakter, sportivitas, dan wawasan pengembangan karier atlet. Kegiatan yang berlangsung sejak 18 November 2026 ter [...]',
    body: [
      'Jakarta — Kementerian Pendidikan Dasar dan Menengah melalui Pusat Prestasi Nasional (Puspresnas) terus memperkuat pembinaan talenta olahraga pelajar melalui penyelenggaraan Gala Siswa Indonesia (GSI) jenjang SMP Tahun 2026.',
      'Pembinaan ini tidak hanya berfokus pada peningkatan keterampilan sepak bola secara teknis dan taktis, tetapi juga penguatan mental, karakter, sportivitas, kerja sama tim, dan wawasan pengembangan karier atlet muda.',
      'Sebanyak 151 murid pilihan dari berbagai provinsi mengikuti rangkaian pemusatan latihan terpadu yang berlangsung sejak 18 November 2026 dengan pendampingan pelatih berlisensi nasional.'
    ]
  },
  {
    id: 'gsi-2026-pembinaan',
    category: 'Umum',
    title: 'GSI 2026 Hadirkan Pembinaan Terarah bagi Talenta Sepak Bola Murid',
    date: '24 Nov 2026',
    views: 214,
    jenjang: 'SMP',
    imageUrl: '/src/assets/images/berita_gsi_medals_1796463295518.jpg',
    excerpt: 'Program pelatihan terstruktur membekali pemain muda SMP dengan kurikulum sport science dan karakter kebangsaan.',
    body: [
      'Program Gala Siswa Indonesia 2026 menghadirkan pendekatan sport science, nutrisi atlet remaja, serta evaluasi performa pertandingan secara berkala.',
      'Para peserta terpilih mendapatkan pengalaman berlatih bersama tim kepelatihan profesional guna mempersiapkan bibit unggul sepak bola nasional.'
    ]
  },
  {
    id: 'o2sn-2026-ditutup',
    category: 'Umum',
    title: 'O2SN 2026 Ditutup, Kemendikdasmen Apresiasi 1.258 Murid Bertalenta Tingkat Nasional',
    date: '19 Nov 2026',
    views: 492,
    jenjang: 'SMA',
    imageUrl: '/src/assets/images/berita_o2sn_students_1796463296665.jpg',
    excerpt: 'Sebanyak 1.258 atlet pelajar terbaik dari 38 provinsi menunjukkan semangat sportivitas tinggi pada babak final nasional O2SN 2026.',
    body: [
      'Olimpiade Olahraga Siswa Nasional (O2SN) 2026 resmi ditutup dengan penuh semangat persaudaraan dan apresiasi terhadap 1.258 murid bertalenta dari seluruh Indonesia.',
      'Seluruh peraih medali tercatat dalam Sistem Informasi Manajemen Talenta (SIMT) sebagai bagian dari peta jalan pembinaan atlet muda nasional.'
    ]
  },
  {
    id: 'young-inventors-2026',
    category: 'Umum',
    title: 'Talenta Riset Muda Indonesia Ukir Prestasi di Young Inventors Challenge 2026',
    date: '14 Nov 2026',
    views: 685,
    jenjang: 'SMA',
    imageUrl: '/src/assets/images/berita_riset_inovasi_1796463296482.jpg',
    excerpt: 'Delegasi pelajar riset Indonesia berhasil memukau dewan juri internasional dengan inovasi teknologi ramah lingkungan berbasis energi surya.',
    body: [
      'Tim peneliti muda Indonesia binaan Pusat Prestasi Nasional berhasil meraih penghargaan bergengsi pada ajang Young Inventors Challenge 2026.',
      'Karya prototipe pertanian cerdas tenaga surya yang mereka kembangkan menjadi bukti daya saing riset pelajar Indonesia di kancah global.'
    ]
  },
  {
    id: 'ami-awards-2026',
    category: 'Umum',
    title: 'Lagu Rukun Sama Teman Raih 2 Penghargaan di AMI Awards 2026',
    date: '10 Nov 2026',
    views: 376,
    jenjang: 'SMA',
    imageUrl: '/src/assets/images/video_siniar_prestasi_1796463294532.jpg',
    excerpt: 'Karya kolaborasi talenta seni pelajar bersama Kemendikdasmen membawa pulang dua piala Anugerah Musik Indonesia kategori Lagu Anak & Pendidikan.',
    body: [
      'Lagu edukatif "Rukun Sama Teman" yang melibatkan talenta vokal dan pencipta lagu muda binaan Puspresnas sukses memenangkan dua kategori sekaligus pada ajang AMI Awards 2026.',
      'Penghargaan ini memperkuat semangat literasi seni dan pesan persahabatan antarpelajar di seluruh Indonesia.'
    ]
  },
  {
    id: 'beasiswa-talenta-2026',
    category: 'Umum',
    title: '169 Talenta Muda Berprestasi Terima Beasiswa Talenta Indonesia, Kemendikdasmen Dorong Prestasi Jadi Kontribusi Nyata',
    date: '05 Nov 2026',
    views: 842,
    jenjang: 'SMA',
    imageUrl: '/src/assets/images/berita_o2sn_students_1796463296665.jpg',
    excerpt: 'Sebanyak 169 peraih medali ajang nasional dan internasional menerima Beasiswa Talenta Indonesia untuk studi lanjut di perguruan tinggi terbaik.',
    body: [
      'Kemendikdasmen menyalurkan Beasiswa Talenta Indonesia kepada 169 murid berprestasi agar mereka dapat melanjutkan pendidikan tinggi di dalam maupun luar negeri.',
      'Program ini memastikan keberlanjutan pembinaan talenta emas Indonesia hingga menjadi kontributor nyata bagi pembangunan bangsa.'
    ]
  }
];

export const KABAR_PRESTASI_LIST: PengumumanItem[] = [
  {
    id: 'tc-gsi-2026',
    date: '13 Nov 2026',
    views: 1051,
    jenjang: 'SMP',
    documentNo: '2415/J7/LP.01.00/2026',
    title: 'Surat Pemanggilan Kontingen Training Center GSI 2026',
    summary: 'Pemanggilan resmi peserta didik, pelatih, dan ofisial terpilih untuk mengikuti Training Center Gala Siswa Indonesia Tingkat Nasional Tahun 2026.'
  },
  {
    id: 'sk-fiksi-2026',
    date: '12 Nov 2026',
    views: 443,
    jenjang: 'SMA',
    documentNo: '2398/J7/SK.02.01/2026',
    title: 'Surat Keputusan Pemenang FIKSI Tingkat Nasional 2026',
    summary: 'Penetapan peraih medali emas, perak, perunggu, dan penghargaan khusus Festival Inovasi dan Kewirausahaan Siswa Indonesia (FIKSI) Tingkat Nasional Tahun 2026.'
  },
  {
    id: 'revisi-tc-gsi-2026',
    date: '02 Nov 2026',
    views: 2004,
    jenjang: 'SMP',
    documentNo: '2310/J7/LP.01.00/2026',
    title: 'Revisi Pengumuman Peserta dan Pelatih Training Centre GSI 20 ....',
    summary: 'Pembaruan daftar kontingen peserta dan pelatih pendamping Training Centre Gala Siswa Indonesia (GSI) SMP Tahun 2026 sesuai verifikasi data SIMT.'
  },
  {
    id: 'pemanggilan-o2sn-dikmen-2026',
    date: '25 Oct 2026',
    views: 2473,
    jenjang: 'SMA',
    documentNo: '2244/J7/OL.03.00/2026',
    title: 'Surat Pemanggilan Peserta O2SN DIKMEN Tahun 2026',
    summary: 'Surat pemanggilan resmi atlet pelajar jenjang SMA dan SMK peserta babak final Olimpiade Olahraga Siswa Nasional Pendidikan Menengah Tahun 2026.'
  },
  {
    id: 'perubahan-jadwal-gsi-2026',
    date: '09 Oct 2026',
    views: 1240,
    jenjang: 'SMP',
    documentNo: '2187/J7/LP.01.00/2026',
    title: 'Pengumuman Perubahan Jadwal GSI 2026',
    summary: 'Pemberitahuan penyesuaian jadwal pelaksanaan putaran nasional Gala Siswa Indonesia Tahun 2026 untuk dinas pendidikan provinsi dan kabupaten/kota.'
  },
  {
    id: 'pemanggilan-o2sn-diksus-2026',
    date: '26 Sep 2026',
    views: 1152,
    jenjang: 'DIKSUS',
    documentNo: '2095/J7/OL.04.00/2026',
    title: 'Surat Pemanggilan Kontingen O2SN Diksus 2026',
    summary: 'Pemanggilan kontingen peserta didik berkebutuhan khusus dari seluruh provinsi untuk mengikuti O2SN Pendidikan Khusus Tingkat Nasional Tahun 2026.'
  },
  {
    id: 'finalis-opsi-2026',
    date: '16 Sep 2026',
    views: 3212,
    jenjang: 'SMA',
    documentNo: '1988/J7/RI.01.00/2026',
    title: 'Surat Undangan Finalis OPSI Tahun 2026',
    summary: 'Daftar undangan resmi peneliti muda finalis Olimpiade Penelitian Siswa Indonesia (OPSI) bidang IPA, IPS, dan Teknik/Rekayasa Tahun 2026.'
  },
  {
    id: 'finalis-fls3n-dikmen-2026',
    date: '15 Sep 2026',
    views: 3578,
    jenjang: 'SMA',
    documentNo: '1970/J7/SB.02.00/2026',
    title: 'Pemberitahuan Finalis FLS3N Dikmen Tingkat Nasional Tahun 20 ....',
    summary: 'Pengumuman peserta lolos ke babak final nasional Festival Lomba Seni dan Sastra Siswa Nasional (FLS3N) Pendidikan Menengah Tahun 2026.'
  }
];

export const TESTIMONIAL_QUOTES: TestimonialQuote[] = [
  {
    id: 'quote-mawaddah',
    quote: '"Dengan keterbatasan saya bisa juara, teman-teman lainnya juga pasti bisa juara"',
    author: 'Mawaddah Warahmah',
    achievement: 'Peraih Medali Perak The 14th Salon Culinaire 2025'
  },
  {
    id: 'quote-novin',
    quote: '"Dari kecil saya sudah memilih bidang astronomi. Dalam meraih prestasi, passion kita terhadap satu bidang itu sangat penting."',
    author: 'Novin Raushan',
    achievement: 'Peraih Medali Emas IOAA 2025'
  }
];

export const POSTER_LIST: PosterItem[] = [
  {
    id: 'hari-kemerdekaan-ri',
    title: 'HARI KEMERDEKAAN RI',
    author: 'MinPres SMA',
    category: 'Prestatips',
    imageUrl: '/src/assets/images/poster_kemerdekaan_ri_1796463296749.jpg',
    description: 'Visualisasi semangat kemerdekaan dan prestasi generasi muda Indonesia oleh kontributor #sobatprestasi.'
  },
  {
    id: 'tahun-baru-islam',
    title: 'Selamat Tahun Baru Islam 1 Muharram 1443 H',
    author: 'MinPres SMA',
    category: 'Prestashare',
    imageUrl: '/src/assets/images/poster_tahun_baru_islam_1796463296849.jpg',
    description: 'Poster ucapan dan refleksi semangat baru meraih prestasi terbaik di tahun baru Islam.'
  }
];

export const SINEMA_LIST: VideoItem[] = [
  {
    id: 'webinar-bina-talenta-2026',
    title: 'Webinar Bina Talenta Indonesia 2026 Berkarya dengan Sains, Teknologi dan Kepedulian untuk Masa Depan',
    youtubeUrl: 'https://youtu.be/5j3cmWf5tkY?si=j8v_1GY4nLivTBea',
    youtubeId: '5j3cmWf5tkY',
    category: 'Bina Talenta',
    duration: '1:42:18',
    thumbnailVariant: 'webinar',
    description: 'Rekaman webinar nasional Bina Talenta Indonesia 2026 membahas kolaborasi sains, teknologi, dan kepedulian sosial.'
  },
  {
    id: 'paparan-teknis-osnk-2026',
    title: 'Paparan Teknis Uji Coba OSN-K 2026',
    youtubeUrl: 'https://www.youtube.com/watch?v=H0xWXg0JAtw',
    youtubeId: 'H0xWXg0JAtw',
    category: 'OSN-K',
    duration: '54:10',
    thumbnailVariant: 'osnk-paparan',
    description: 'Sosialisasi teknis pelaksanaan uji coba sistem Olimpiade Sains Nasional tingkat Kabupaten/Kota (OSN-K) Tahun 2026.'
  },
  {
    id: 'pengawasan-osnk-2026',
    title: 'Pengawasan OSN-K 2026',
    youtubeUrl: 'https://youtu.be/vCSZFvbH6Bw?si=ggUoSJNhQRfBl32r',
    youtubeId: 'vCSZFvbH6Bw',
    category: 'OSN-K',
    duration: '38:45',
    thumbnailVariant: 'osnk-pengawasan',
    description: 'Panduan lengkap tata tertib dan sistem pengawasan daring untuk menjamin integritas pelaksanaan OSN-K 2026.'
  }
];

export const SOCIAL_LINKS = [
  { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/puspresnas/' },
  { id: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/channel/UC-NYR136dYUJLsSiWRfLNKA' },
  { id: 'x', name: 'X', url: 'https://twitter.com/puspresnas' },
  { id: 'tiktok', name: 'TikTok', url: 'https://www.tiktok.com/@puspresnas' },
  { id: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/p/Pusat-Prestasi-Nasional-100089235442730' }
];
