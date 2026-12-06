export type ESertifikatJenjang = 'SD' | 'SMP' | 'SMA' | 'SMK' | 'DIKSUS';

export type ESertifikatJenisEvent =
  | 'OSN'
  | 'FLS2N'
  | 'FLS3N'
  | 'O2SN'
  | 'OPSI'
  | 'LKS'
  | 'FIKSI'
  | 'LDI'
  | 'GSI';

export type ESertifikatSebagai =
  | 'Peserta'
  | 'Pemenang'
  | 'Medali Emas'
  | 'Medali Perak'
  | 'Medali Perunggu'
  | 'Finalis'
  | 'Pelatih/Pembimbing/Pendamping'
  | 'Ketua Kontingen'
  | 'Juri/Wasit';

export interface ESertifikatRecord {
  id: string;
  noDokumen: string;
  jenjang: ESertifikatJenjang;
  jenisEvent: ESertifikatJenisEvent;
  sebagai: ESertifikatSebagai;
  namaDokumen: string;
  namaLengkap: string;
  instansi: string;
  bidang?: string;
  nisn: string;
  email: string;
  tanggalTerbit: string;
  source: 'puspresnas' | 'cbt-osn';
}

export interface ESertifikatPublicRecord {
  id: string;
  noDokumen: string;
  jenjang: ESertifikatJenjang;
  jenisEvent: ESertifikatJenisEvent;
  sebagai: ESertifikatSebagai;
  namaDokumen: string;
  namaLengkap: string;
  instansi: string;
  bidang?: string;
  maskedNisn: string;
  maskedEmail: string;
  tanggalTerbit: string;
  source: 'puspresnas' | 'cbt-osn';
}

export const JENJANG_OPTIONS: ESertifikatJenjang[] = ['SD', 'SMP', 'SMA', 'SMK', 'DIKSUS'];

export const JENIS_EVENT_OPTIONS: ESertifikatJenisEvent[] = [
  'OSN',
  'FLS2N',
  'FLS3N',
  'O2SN',
  'OPSI',
  'LKS',
  'FIKSI',
  'LDI',
  'GSI',
];

export const SEBAGAI_OPTIONS: ESertifikatSebagai[] = [
  'Peserta',
  'Pemenang',
  'Medali Emas',
  'Medali Perak',
  'Medali Perunggu',
  'Finalis',
  'Pelatih/Pembimbing/Pendamping',
  'Ketua Kontingen',
  'Juri/Wasit',
];

export const INITIAL_ESERTIFIKAT_RECORDS: ESertifikatRecord[] = [
  {
    id: 'cert-osn-01',
    noDokumen: '2415/J7/OSN/2026',
    jenjang: 'SMA',
    jenisEvent: 'OSN',
    sebagai: 'Peserta',
    namaDokumen: 'OSN TINGKAT KABUPATEN/KOTA SMA 2026',
    namaLengkap: 'AHMAD FAUZI RAMADHAN',
    instansi: 'SMAN 8 JAKARTA',
    bidang: 'Informatika',
    nisn: '0084512325',
    email: 'ahmad.fauzi@siswa.kemdikdasmen.id',
    tanggalTerbit: '18 Mei 2026',
    source: 'cbt-osn',
  },
  {
    id: 'cert-osn-02',
    noDokumen: '2415/J7/OSN/2026',
    jenjang: 'SMA',
    jenisEvent: 'OSN',
    sebagai: 'Pemenang',
    namaDokumen: 'OSN TINGKAT PROVINSI SMA 2026',
    namaLengkap: 'NABILA KHAIRUNNISA',
    instansi: 'SMAN 1 YOGYAKARTA',
    bidang: 'Matematika',
    nisn: '0087123490',
    email: 'nabila.khairunnisa@gmail.com',
    tanggalTerbit: '26 Jun 2026',
    source: 'cbt-osn',
  },
  {
    id: 'cert-osn-03',
    noDokumen: '2415/J7/OSN/2026',
    jenjang: 'SMP',
    jenisEvent: 'OSN',
    sebagai: 'Medali Emas',
    namaDokumen: 'OSN TINGKAT NASIONAL SMP 2026',
    namaLengkap: 'RAFAEL PRATAMA PUTRA',
    instansi: 'SMPN 1 SURABAYA',
    bidang: 'IPA',
    nisn: '0103948568',
    email: 'rafael.pratama@gmail.com',
    tanggalTerbit: '14 Agu 2026',
    source: 'cbt-osn',
  },
  {
    id: 'cert-osn-04',
    noDokumen: '2415/J7/OSN/2026',
    jenjang: 'SD',
    jenisEvent: 'OSN',
    sebagai: 'Finalis',
    namaDokumen: 'OSN TINGKAT NASIONAL SD 2026',
    namaLengkap: 'CLARISSA AZKA PUTRI',
    instansi: 'SDN MENTENG 01 JAKARTA',
    bidang: 'Matematika',
    nisn: '0135678940',
    email: 'clarissa.azka@gmail.com',
    tanggalTerbit: '14 Agu 2026',
    source: 'cbt-osn',
  },
  {
    id: 'cert-fls2n-01',
    noDokumen: '2661/J3/PD/2020',
    jenjang: 'SMP',
    jenisEvent: 'FLS2N',
    sebagai: 'Peserta',
    namaDokumen: 'FLS2N SMP TINGKAT PROVINSI 2020',
    namaLengkap: 'MAYURABIASFISKA',
    instansi: 'SMPN 2 MEDAN',
    bidang: 'Desain Poster',
    nisn: '0052319425',
    email: 'rina.fiska25@gmail.com',
    tanggalTerbit: '12 Okt 2020',
    source: 'puspresnas',
  },
  {
    id: 'cert-fls2n-02',
    noDokumen: '2661/J3/PD/2020',
    jenjang: 'SMP',
    jenisEvent: 'FLS2N',
    sebagai: 'Peserta',
    namaDokumen: 'FLS2N SMP TINGKAT PROVINSI 2020',
    namaLengkap: 'MUHAMMAD FACHREZI ALBAR',
    instansi: 'SMPN 1 BANDA ACEH',
    bidang: 'Gitar Duet',
    nisn: '0056182390',
    email: 'rizki.albar90@gmail.com',
    tanggalTerbit: '12 Okt 2020',
    source: 'puspresnas',
  },
  {
    id: 'cert-fls2n-03',
    noDokumen: '2661/J3/PD/2020',
    jenjang: 'SMP',
    jenisEvent: 'FLS2N',
    sebagai: 'Pemenang',
    namaDokumen: 'FLS2N SMP TINGKAT PROVINSI 2020',
    namaLengkap: 'M. FAUZAN SYALITA',
    instansi: 'SMPN 4 PADANG',
    bidang: 'Musik Tradisi',
    nisn: '0054829168',
    email: 'mahardika.syalita@gmail.com',
    tanggalTerbit: '12 Okt 2020',
    source: 'puspresnas',
  },
  {
    id: 'cert-o2sn-01',
    noDokumen: '2244/J7/OL.03/2026',
    jenjang: 'SMA',
    jenisEvent: 'O2SN',
    sebagai: 'Medali Perak',
    namaDokumen: 'O2SN DIKMEN TINGKAT NASIONAL 2026',
    namaLengkap: 'BIMA SAKTI NUGROHO',
    instansi: 'SMAN 3 BANDUNG',
    bidang: 'Atletik',
    nisn: '0089102344',
    email: 'bima.sakti@gmail.com',
    tanggalTerbit: '19 Nov 2026',
    source: 'puspresnas',
  },
  {
    id: 'cert-opsi-01',
    noDokumen: '1988/J7/RI.01/2026',
    jenjang: 'SMA',
    jenisEvent: 'OPSI',
    sebagai: 'Finalis',
    namaDokumen: 'OPSI TINGKAT NASIONAL SMA 2026',
    namaLengkap: 'DEWI RATIH KUSUMA',
    instansi: 'SMAN 5 SEMARANG',
    bidang: 'Ilmu Pengetahuan Alam dan Lingkungan',
    nisn: '0081122337',
    email: 'dewi.ratih@gmail.com',
    tanggalTerbit: '16 Sep 2026',
    source: 'puspresnas',
  },
  {
    id: 'cert-lks-01',
    noDokumen: '2190/J7/VK.02/2026',
    jenjang: 'SMK',
    jenisEvent: 'LKS',
    sebagai: 'Medali Emas',
    namaDokumen: 'LKS SMK TINGKAT NASIONAL 2026',
    namaLengkap: 'BAGAS ADITYA PRATAMA',
    instansi: 'SMKN 2 SURAKARTA',
    bidang: 'IT Software Solutions for Business',
    nisn: '0079944112',
    email: 'bagas.aditya@smkn2solo.sch.id',
    tanggalTerbit: '04 Okt 2026',
    source: 'puspresnas',
  },
  {
    id: 'cert-fiksi-01',
    noDokumen: '2398/J7/SK.02/2026',
    jenjang: 'SMA',
    jenisEvent: 'FIKSI',
    sebagai: 'Pemenang',
    namaDokumen: 'FIKSI TINGKAT NASIONAL 2026',
    namaLengkap: 'ZAHRA AULIA PUTRI',
    instansi: 'SMA LABSCHOOL KEBAYORAN',
    bidang: 'Boga dan Kuliner',
    nisn: '0083344556',
    email: 'zahra.aulia@gmail.com',
    tanggalTerbit: '12 Nov 2026',
    source: 'puspresnas',
  },
  {
    id: 'cert-diksus-01',
    noDokumen: '2095/J7/OL.04/2026',
    jenjang: 'DIKSUS',
    jenisEvent: 'O2SN',
    sebagai: 'Medali Perunggu',
    namaDokumen: 'O2SN PENDIDIKAN KHUSUS NASIONAL 2026',
    namaLengkap: 'TEGAR WAHYU HIDAYAT',
    instansi: 'SLBN 1 BANTUL',
    bidang: 'Bulutangkis',
    nisn: '0094455661',
    email: 'tegar.wahyu@slbn1bantul.sch.id',
    tanggalTerbit: '26 Sep 2026',
    source: 'puspresnas',
  },
  {
    id: 'cert-gsi-01',
    noDokumen: '2415/J7/LP.01/2026',
    jenjang: 'SMP',
    jenisEvent: 'GSI',
    sebagai: 'Peserta',
    namaDokumen: 'GALA SISWA INDONESIA SMP 2026',
    namaLengkap: 'FARHAN ALDIANSYAH',
    instansi: 'SMPN 1 MAKASSAR',
    bidang: 'Sepak Bola',
    nisn: '0102233449',
    email: 'farhan.aldiansyah@gmail.com',
    tanggalTerbit: '28 Nov 2026',
    source: 'puspresnas',
  },
  {
    id: 'cert-osn-05',
    noDokumen: '2415/J7/OSN/2026',
    jenjang: 'SMA',
    jenisEvent: 'OSN',
    sebagai: 'Medali Perak',
    namaDokumen: 'OSN TINGKAT NASIONAL SMA 2026',
    namaLengkap: 'KEVIN SANJAYA WIJAYA',
    instansi: 'SMAK PENABUR GADING SERPONG',
    bidang: 'Fisika',
    nisn: '0086677880',
    email: 'kevin.wijaya@penabur.sch.id',
    tanggalTerbit: '02 Sep 2026',
    source: 'cbt-osn',
  },
];

export const SAMPLE_CBT_OSN_CSV = `nama_lengkap,nisn,email,sekolah,jenjang,bidang,sebagai,nama_dokumen,no_dokumen
"SITI NURHALIZA PUTRI",0089123401,siti.nurhaliza@sman1bdg.sch.id,"SMAN 1 BANDUNG",SMA,Kimia,Peserta,"OSN TINGKAT KABUPATEN/KOTA SMA 2026",2415/J7/OSN/2026
"DIMAS PRASETYO UTOMO",0089123402,dimas.prasetyo@sman3mlg.sch.id,"SMAN 3 MALANG",SMA,Biologi,Pemenang,"OSN TINGKAT PROVINSI SMA 2026",2418/J7/OSN/2026
"KIRANA LARASATI",0104455123,kirana.larasati@smpn5yk.sch.id,"SMPN 5 YOGYAKARTA",SMP,Matematika,Finalis,"OSN TINGKAT NASIONAL SMP 2026",2420/J7/OSN/2026`;
