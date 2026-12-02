export interface TugasRiwayat {
  id: string
  judul: string
  tanggal: string
  status: 'Selesai' | 'Dalam Proses' | 'Terlambat'
  bobot: number // dalam satuan tugas
  keterangan: string
}

export interface KaryawanData {
  id: string
  nip: string
  nama: string
  divisi: 'Teknologi & Informasi' | 'Pemasaran & Bisnis' | 'Operasional & SDM'
  jabatan: string
  email: string
  fotoInisial: string
  belumMelaporHariIni: boolean
  jamAktifTerakhir?: string

  // Riwayat tugas detail
  riwayatTugas: TugasRiwayat[]

  // Tren 7 periode terakhir untuk mini sparkline
  sparkline: number[]

  // Data kinerja per mode periode
  kinerja: {
    harian: {
      [tanggal: string]: {
        target: number
        realisasi: number
        selesai: number
        proses: number
        terlambat: number
        targetLalu: number
        realisasiLalu: number
      }
    }
    bulanan: {
      [bulanKey: string]: { // format: 'YYYY-MM'
        target: number
        realisasi: number
        selesai: number
        proses: number
        terlambat: number
        targetLalu: number
        realisasiLalu: number
      }
    }
    tahunan: {
      [tahun: string]: {
        target: number
        realisasi: number
        selesai: number
        proses: number
        terlambat: number
        targetLalu: number
        realisasiLalu: number
      }
    }
  }
}

export const DIVISI_OPTIONS = [
  'Semua Divisi',
  'Teknologi & Informasi',
  'Pemasaran & Bisnis',
  'Operasional & SDM',
] as const

export type DivisiType = (typeof DIVISI_OPTIONS)[number]

export const KARYAWAN_LIST: KaryawanData[] = [
  {
    id: 'KRY-001',
    nip: '198904122015011001',
    nama: 'Andi Pratama',
    divisi: 'Teknologi & Informasi',
    jabatan: 'Senior Backend Engineer',
    email: 'andi.pratama@perusahaan.co.id',
    fotoInisial: 'AP',
    belumMelaporHariIni: false,
    sparkline: [88, 90, 92, 85, 94, 96, 95],
    riwayatTugas: [
      {
        id: 'T-001',
        judul: 'Optimasi query database rekap laporan kinerja',
        tanggal: '01 Des 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Reduksi latency API dari 450ms menjadi 80ms.',
      },
      {
        id: 'T-002',
        judul: 'Implementasi middleware audit logging',
        tanggal: '30 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Selesai dan teruji di lingkungan staging.',
      },
      {
        id: 'T-003',
        judul: 'Refactoring microservice autentikasi JWT',
        tanggal: '29 Nov 2026',
        status: 'Selesai',
        bobot: 3,
        keterangan: 'Peningkatan keamanan sesi multi-perangkat.',
      },
      {
        id: 'T-004',
        judul: 'Sinkronisasi cron job kalkulasi bulanan',
        tanggal: '28 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Verifikasi hasil perhitungan 10 divisi.',
      },
      {
        id: 'T-005',
        judul: 'Review pull request arsitektur database baru',
        tanggal: '27 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: '2 catatan arsitektural telah disesuaikan tim.',
      },
    ],
    kinerja: {
      harian: {
        '2026-12-01': { target: 4, realisasi: 4, selesai: 4, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-30': { target: 4, realisasi: 4, selesai: 3, proses: 1, terlambat: 0, targetLalu: 4, realisasiLalu: 4 },
        '2026-11-29': { target: 3, realisasi: 3, selesai: 3, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-28': { target: 4, realisasi: 3, selesai: 3, proses: 1, terlambat: 0, targetLalu: 3, realisasiLalu: 3 },
      },
      bulanan: {
        '2026-11': { target: 84, realisasi: 80, selesai: 76, proses: 6, terlambat: 2, targetLalu: 80, realisasiLalu: 74 },
        '2026-10': { target: 80, realisasi: 74, selesai: 70, proses: 7, terlambat: 3, targetLalu: 82, realisasiLalu: 76 },
        '2026-09': { target: 82, realisasi: 76, selesai: 73, proses: 5, terlambat: 4, targetLalu: 80, realisasiLalu: 75 },
      },
      tahunan: {
        '2026': { target: 940, realisasi: 890, selesai: 860, proses: 50, terlambat: 30, targetLalu: 920, realisasiLalu: 840 },
        '2025': { target: 920, realisasi: 840, selesai: 810, proses: 65, terlambat: 45, targetLalu: 900, realisasiLalu: 800 },
        '2024': { target: 900, realisasi: 800, selesai: 770, proses: 70, terlambat: 60, targetLalu: 860, realisasiLalu: 740 },
      },
    },
  },
  {
    id: 'KRY-002',
    nip: '199208152017031002',
    nama: 'Rian Hidayat',
    divisi: 'Teknologi & Informasi',
    jabatan: 'Frontend Specialist',
    email: 'rian.hidayat@perusahaan.co.id',
    fotoInisial: 'RH',
    belumMelaporHariIni: false,
    sparkline: [82, 85, 87, 88, 90, 89, 92],
    riwayatTugas: [
      {
        id: 'T-006',
        judul: 'Penyelarasan palet warna navigasi sidebar sesuai panduan',
        tanggal: '01 Des 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Tuntas sesuai spesifikasi UI/UX kontras tinggi.',
      },
      {
        id: 'T-007',
        judul: 'Integrasi komponen grafik Recharts responsif',
        tanggal: '30 Nov 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Grafik adaptif pada resolusi 1366px sampai 1920px.',
      },
      {
        id: 'T-008',
        judul: 'Penyempurnaan animasi toggle sidebar 300ms',
        tanggal: '29 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Transisi halus tanpa layout shift.',
      },
      {
        id: 'T-009',
        judul: 'Validasi form filter rentang tanggal',
        tanggal: '28 Nov 2026',
        status: 'Dalam Proses',
        bobot: 2,
        keterangan: 'Sedang penyesuaian batasan tanggal maksimum.',
      },
      {
        id: 'T-010',
        judul: 'Optimasi bundel CSS Tailwind v4',
        tanggal: '27 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Ukuran bundle berkurang 18%.',
      },
    ],
    kinerja: {
      harian: {
        '2026-12-01': { target: 4, realisasi: 4, selesai: 3, proses: 1, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-30': { target: 4, realisasi: 3, selesai: 3, proses: 1, terlambat: 0, targetLalu: 3, realisasiLalu: 3 },
        '2026-11-29': { target: 3, realisasi: 3, selesai: 3, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-28': { target: 4, realisasi: 3, selesai: 2, proses: 2, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
      },
      bulanan: {
        '2026-11': { target: 80, realisasi: 72, selesai: 68, proses: 8, terlambat: 4, targetLalu: 78, realisasiLalu: 69 },
        '2026-10': { target: 78, realisasi: 69, selesai: 65, proses: 8, terlambat: 5, targetLalu: 76, realisasiLalu: 66 },
        '2026-09': { target: 76, realisasi: 66, selesai: 62, proses: 9, terlambat: 5, targetLalu: 75, realisasiLalu: 65 },
      },
      tahunan: {
        '2026': { target: 910, realisasi: 810, selesai: 770, proses: 85, terlambat: 55, targetLalu: 880, realisasiLalu: 760 },
        '2025': { target: 880, realisasi: 760, selesai: 720, proses: 95, terlambat: 65, targetLalu: 850, realisasiLalu: 710 },
        '2024': { target: 850, realisasi: 710, selesai: 670, proses: 105, terlambat: 75, targetLalu: 820, realisasiLalu: 660 },
      },
    },
  },
  {
    id: 'KRY-003',
    nip: '199403212018022003',
    nama: 'Siti Nurhaliza',
    divisi: 'Teknologi & Informasi',
    jabatan: 'QA & System Tester',
    email: 'siti.nurhaliza@perusahaan.co.id',
    fotoInisial: 'SN',
    belumMelaporHariIni: false,
    sparkline: [92, 94, 91, 95, 96, 97, 96],
    riwayatTugas: [
      {
        id: 'T-011',
        judul: 'Penyusunan test script end-to-end filter divisi',
        tanggal: '01 Des 2026',
        status: 'Selesai',
        bobot: 3,
        keterangan: 'Semua skenario lolos verifikasi.',
      },
      {
        id: 'T-012',
        judul: 'Pengujian kompatibilitas font Poppins lintas peramban',
        tanggal: '30 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Rendering konsisten di Chrome, Edge, Safari.',
      },
      {
        id: 'T-013',
        judul: 'Penetration testing endpoint data kinerja',
        tanggal: '29 Nov 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Tidak ditemukan celah keamanan kritis.',
      },
      {
        id: 'T-014',
        judul: 'Regression test modul rekapitulasi tahunan',
        tanggal: '28 Nov 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: '3 isu minor berhasil diidentifikasi dan ditambal.',
      },
      {
        id: 'T-015',
        judul: 'Dokumentasi hasil audit performa UI desktop',
        tanggal: '27 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Skor Lighthouse desktop stabil di angka 98.',
      },
    ],
    kinerja: {
      harian: {
        '2026-12-01': { target: 4, realisasi: 4, selesai: 4, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 4 },
        '2026-11-30': { target: 4, realisasi: 4, selesai: 4, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 4 },
        '2026-11-29': { target: 4, realisasi: 4, selesai: 3, proses: 1, terlambat: 0, targetLalu: 3, realisasiLalu: 3 },
        '2026-11-28': { target: 3, realisasi: 3, selesai: 3, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 4 },
      },
      bulanan: {
        '2026-11': { target: 82, realisasi: 79, selesai: 78, proses: 3, terlambat: 1, targetLalu: 80, realisasiLalu: 76 },
        '2026-10': { target: 80, realisasi: 76, selesai: 74, proses: 4, terlambat: 2, targetLalu: 78, realisasiLalu: 73 },
        '2026-09': { target: 78, realisasi: 73, selesai: 71, proses: 5, terlambat: 2, targetLalu: 77, realisasiLalu: 71 },
      },
      tahunan: {
        '2026': { target: 920, realisasi: 885, selesai: 865, proses: 35, terlambat: 20, targetLalu: 890, realisasiLalu: 830 },
        '2025': { target: 890, realisasi: 830, selesai: 805, proses: 50, terlambat: 35, targetLalu: 860, realisasiLalu: 790 },
        '2024': { target: 860, realisasi: 790, selesai: 765, proses: 55, terlambat: 40, targetLalu: 830, realisasiLalu: 750 },
      },
    },
  },
  {
    id: 'KRY-004',
    nip: '198711092014011004',
    nama: 'Budi Santoso',
    divisi: 'Teknologi & Informasi',
    jabatan: 'DevOps & Infrastructure',
    email: 'budi.santoso@perusahaan.co.id',
    fotoInisial: 'BS',
    belumMelaporHariIni: false,
    sparkline: [75, 78, 80, 82, 85, 84, 88],
    riwayatTugas: [
      {
        id: 'T-016',
        judul: 'Penyusunan jadwal backup otomatis mingguan',
        tanggal: '01 Des 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Backup snapshot cloud terkonfigurasi pada pukul 02:00 WIB.',
      },
      {
        id: 'T-017',
        judul: 'Upgrade cluster server Kubernetes staging',
        tanggal: '30 Nov 2026',
        status: 'Selesai',
        bobot: 3,
        keterangan: 'Cluster berjalan normal tanpa interupsi layanan.',
      },
      {
        id: 'T-018',
        judul: 'Pemantauan konsumsi memori container API',
        tanggal: '29 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Stabil pada rata-rata 42% kapasitas.',
      },
      {
        id: 'T-019',
        judul: 'Konfigurasi sertifikat SSL domain baru',
        tanggal: '28 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Auto-renewal Let’s Encrypt aktif.',
      },
      {
        id: 'T-020',
        judul: 'Review alokasi penyimpanan log audit',
        tanggal: '27 Nov 2026',
        status: 'Dalam Proses',
        bobot: 2,
        keterangan: 'Pembersihan log lama lebih dari 90 hari.',
      },
    ],
    kinerja: {
      harian: {
        '2026-12-01': { target: 4, realisasi: 3, selesai: 3, proses: 1, terlambat: 0, targetLalu: 4, realisasiLalu: 4 },
        '2026-11-30': { target: 4, realisasi: 4, selesai: 3, proses: 1, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-29': { target: 3, realisasi: 3, selesai: 2, proses: 1, terlambat: 0, targetLalu: 3, realisasiLalu: 2 },
        '2026-11-28': { target: 4, realisasi: 3, selesai: 3, proses: 1, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
      },
      bulanan: {
        '2026-11': { target: 80, realisasi: 70, selesai: 66, proses: 9, terlambat: 5, targetLalu: 78, realisasiLalu: 66 },
        '2026-10': { target: 78, realisasi: 66, selesai: 62, proses: 10, terlambat: 6, targetLalu: 76, realisasiLalu: 63 },
        '2026-09': { target: 76, realisasi: 63, selesai: 58, proses: 11, terlambat: 7, targetLalu: 75, realisasiLalu: 62 },
      },
      tahunan: {
        '2026': { target: 900, realisasi: 780, selesai: 735, proses: 105, terlambat: 60, targetLalu: 870, realisasiLalu: 730 },
        '2025': { target: 870, realisasi: 730, selesai: 685, proses: 115, terlambat: 70, targetLalu: 840, realisasiLalu: 680 },
        '2024': { target: 840, realisasi: 680, selesai: 630, proses: 130, terlambat: 80, targetLalu: 810, realisasiLalu: 640 },
      },
    },
  },
  {
    id: 'KRY-005',
    nip: '199105182016022005',
    nama: 'Dewi Lestari',
    divisi: 'Pemasaran & Bisnis',
    jabatan: 'Digital Marketing Lead',
    email: 'dewi.lestari@perusahaan.co.id',
    fotoInisial: 'DL',
    belumMelaporHariIni: false,
    sparkline: [90, 92, 94, 91, 95, 96, 98],
    riwayatTugas: [
      {
        id: 'T-021',
        judul: 'Evaluasi konversi kampanye Q4 kanal B2B',
        tanggal: '01 Des 2026',
        status: 'Selesai',
        bobot: 3,
        keterangan: 'Pertumbuhan prospek terverifikasi meningkat 24%.',
      },
      {
        id: 'T-022',
        judul: 'Finalisasi anggaran promosi penutup tahun',
        tanggal: '30 Nov 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Persetujuan anggaran oleh jajaran direksi tercapai.',
      },
      {
        id: 'T-023',
        judul: 'Sinkronisasi metrik ads dengan tim sales',
        tanggal: '29 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Penyamaan kriteria qualified leads.',
      },
      {
        id: 'T-024',
        judul: 'Audit konten webinar manajemen talenta',
        tanggal: '28 Nov 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Materi presentasi dan demo aplikasi siap rilis.',
      },
      {
        id: 'T-025',
        judul: 'Laporan return on ad spend (ROAS) bulanan',
        tanggal: '27 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'ROAS rata-rata mencapai 4.2x.',
      },
    ],
    kinerja: {
      harian: {
        '2026-12-01': { target: 4, realisasi: 4, selesai: 4, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 4 },
        '2026-11-30': { target: 4, realisasi: 4, selesai: 4, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-29': { target: 3, realisasi: 3, selesai: 3, proses: 0, terlambat: 0, targetLalu: 3, realisasiLalu: 3 },
        '2026-11-28': { target: 4, realisasi: 4, selesai: 3, proses: 1, terlambat: 0, targetLalu: 4, realisasiLalu: 4 },
      },
      bulanan: {
        '2026-11': { target: 82, realisasi: 80, selesai: 77, proses: 4, terlambat: 1, targetLalu: 80, realisasiLalu: 76 },
        '2026-10': { target: 80, realisasi: 76, selesai: 73, proses: 5, terlambat: 2, targetLalu: 78, realisasiLalu: 73 },
        '2026-09': { target: 78, realisasi: 73, selesai: 70, proses: 5, terlambat: 3, targetLalu: 76, realisasiLalu: 70 },
      },
      tahunan: {
        '2026': { target: 930, realisasi: 895, selesai: 865, proses: 45, terlambat: 20, targetLalu: 900, realisasiLalu: 840 },
        '2025': { target: 900, realisasi: 840, selesai: 810, proses: 60, terlambat: 30, targetLalu: 870, realisasiLalu: 800 },
        '2024': { target: 870, realisasi: 800, selesai: 770, proses: 65, terlambat: 35, targetLalu: 840, realisasiLalu: 750 },
      },
    },
  },
  {
    id: 'KRY-006',
    nip: '199307242017011006',
    nama: 'Farhan Akbar',
    divisi: 'Pemasaran & Bisnis',
    jabatan: 'Account Executive',
    email: 'farhan.akbar@perusahaan.co.id',
    fotoInisial: 'FA',
    belumMelaporHariIni: true,
    jamAktifTerakhir: '10:45 WIB',
    sparkline: [70, 72, 75, 71, 74, 76, 73],
    riwayatTugas: [
      {
        id: 'T-026',
        judul: 'Follow up negosiasi kontrak dengan PT Mitra Prima',
        tanggal: '01 Des 2026',
        status: 'Dalam Proses',
        bobot: 2,
        keterangan: 'Menunggu konfirmasi revisi pasal termin pembayaran.',
      },
      {
        id: 'T-027',
        judul: 'Penyusunan proposal penawaran enterprise',
        tanggal: '30 Nov 2026',
        status: 'Terlambat',
        bobot: 2,
        keterangan: 'Tertunda karena penyesuaian SLA tim teknis.',
      },
      {
        id: 'T-028',
        judul: 'Presentasi produk ke klien sektor perbankan',
        tanggal: '29 Nov 2026',
        status: 'Selesai',
        bobot: 3,
        keterangan: 'Klien meminta penawaran resmi paket tahunan.',
      },
      {
        id: 'T-029',
        judul: 'Input pembaruan data pipeline CRM bulanan',
        tanggal: '28 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: '14 prospek baru tercatat dalam pipeline.',
      },
      {
        id: 'T-030',
        judul: 'Kordinasi pendaftaran tender vendor pemerintah',
        tanggal: '27 Nov 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Dokumen kelayakan administrasi terunggah lengkap.',
      },
    ],
    kinerja: {
      harian: {
        '2026-12-01': { target: 4, realisasi: 2, selesai: 1, proses: 2, terlambat: 1, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-30': { target: 4, realisasi: 3, selesai: 2, proses: 1, terlambat: 1, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-29': { target: 4, realisasi: 3, selesai: 3, proses: 0, terlambat: 1, targetLalu: 3, realisasiLalu: 2 },
        '2026-11-28': { target: 3, realisasi: 2, selesai: 2, proses: 1, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
      },
      bulanan: {
        '2026-11': { target: 78, realisasi: 58, selesai: 52, proses: 14, terlambat: 12, targetLalu: 76, realisasiLalu: 56 },
        '2026-10': { target: 76, realisasi: 56, selesai: 50, proses: 15, terlambat: 11, targetLalu: 75, realisasiLalu: 54 },
        '2026-09': { target: 75, realisasi: 54, selesai: 48, proses: 16, terlambat: 11, targetLalu: 74, realisasiLalu: 52 },
      },
      tahunan: {
        '2026': { target: 880, realisasi: 645, selesai: 590, proses: 160, terlambat: 130, targetLalu: 850, realisasiLalu: 610 },
        '2025': { target: 850, realisasi: 610, selesai: 560, proses: 170, terlambat: 120, targetLalu: 820, realisasiLalu: 570 },
        '2024': { target: 820, realisasi: 570, selesai: 520, proses: 180, terlambat: 120, targetLalu: 790, realisasiLalu: 530 },
      },
    },
  },
  {
    id: 'KRY-007',
    nip: '199509302019032007',
    nama: 'Maya Putri',
    divisi: 'Pemasaran & Bisnis',
    jabatan: 'Content & Brand Strategist',
    email: 'maya.putri@perusahaan.co.id',
    fotoInisial: 'MP',
    belumMelaporHariIni: false,
    sparkline: [85, 87, 88, 86, 89, 91, 90],
    riwayatTugas: [
      {
        id: 'T-031',
        judul: 'Penerbitan studi kasus klien sektor logistik',
        tanggal: '01 Des 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Artikel terbit di kanal publikasi resmi perusahaan.',
      },
      {
        id: 'T-032',
        judul: 'Produksi video panduan ringkas fitur absensi',
        tanggal: '30 Nov 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Video durasi 90 detik siap tayang di kanal edukasi.',
      },
      {
        id: 'T-033',
        judul: 'Redaksi buletin mingguan klien eksternal',
        tanggal: '29 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Open rate buletin tercatat 41.5%.',
      },
      {
        id: 'T-034',
        judul: 'Penyusunan copy sosial media kampanye akhir tahun',
        tanggal: '28 Nov 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Batch konten 12 unggahan siap tayang.',
      },
      {
        id: 'T-035',
        judul: 'Monitoring sentimen merek di media digital',
        tanggal: '27 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Sentimen positif berada di angka 92%.',
      },
    ],
    kinerja: {
      harian: {
        '2026-12-01': { target: 4, realisasi: 4, selesai: 3, proses: 1, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-30': { target: 4, realisasi: 3, selesai: 3, proses: 1, terlambat: 0, targetLalu: 3, realisasiLalu: 3 },
        '2026-11-29': { target: 3, realisasi: 3, selesai: 3, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-28': { target: 4, realisasi: 4, selesai: 3, proses: 1, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
      },
      bulanan: {
        '2026-11': { target: 80, realisasi: 72, selesai: 69, proses: 8, terlambat: 3, targetLalu: 78, realisasiLalu: 69 },
        '2026-10': { target: 78, realisasi: 69, selesai: 66, proses: 8, terlambat: 4, targetLalu: 76, realisasiLalu: 67 },
        '2026-09': { target: 76, realisasi: 67, selesai: 64, proses: 8, terlambat: 4, targetLalu: 75, realisasiLalu: 65 },
      },
      tahunan: {
        '2026': { target: 900, realisasi: 805, selesai: 765, proses: 90, terlambat: 45, targetLalu: 870, realisasiLalu: 760 },
        '2025': { target: 870, realisasi: 760, selesai: 720, proses: 100, terlambat: 50, targetLalu: 840, realisasiLalu: 715 },
        '2024': { target: 840, realisasi: 715, selesai: 680, proses: 105, terlambat: 55, targetLalu: 810, realisasiLalu: 670 },
      },
    },
  },
  {
    id: 'KRY-008',
    nip: '198812032014021008',
    nama: 'Hendra Wijaya',
    divisi: 'Operasional & SDM',
    jabatan: 'HR Generalist',
    email: 'hendra.wijaya@perusahaan.co.id',
    fotoInisial: 'HW',
    belumMelaporHariIni: false,
    sparkline: [88, 89, 91, 90, 93, 92, 94],
    riwayatTugas: [
      {
        id: 'T-036',
        judul: 'Rekapitulasi cuti dan absensi staf periode November',
        tanggal: '01 Des 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Data lengkap dan terverifikasi untuk payroll.',
      },
      {
        id: 'T-037',
        judul: 'Pelaksanaan sesi onboarding 4 karyawan baru',
        tanggal: '30 Nov 2026',
        status: 'Selesai',
        bobot: 3,
        keterangan: 'Pengenalan budaya kerja dan regulasi perusahaan.',
      },
      {
        id: 'T-038',
        judul: 'Review formulir evaluasi masa percobaan 3 bulan',
        tanggal: '29 Nov 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Semua rekomendasi atasan divisi telah dirangkum.',
      },
      {
        id: 'T-039',
        judul: 'Koordinasi perpanjangan asuransi kesehatan staf',
        tanggal: '28 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Polis pembaruan aktif per 1 Desember 2026.',
      },
      {
        id: 'T-040',
        judul: 'Penyusunan modul pelatihan kepemimpinan manajerial',
        tanggal: '27 Nov 2026',
        status: 'Dalam Proses',
        bobot: 2,
        keterangan: 'Finalisasi silabus bersama konsultan luar.',
      },
    ],
    kinerja: {
      harian: {
        '2026-12-01': { target: 4, realisasi: 4, selesai: 4, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-30': { target: 4, realisasi: 4, selesai: 3, proses: 1, terlambat: 0, targetLalu: 3, realisasiLalu: 3 },
        '2026-11-29': { target: 3, realisasi: 3, selesai: 3, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-28': { target: 4, realisasi: 3, selesai: 3, proses: 1, terlambat: 0, targetLalu: 4, realisasiLalu: 4 },
      },
      bulanan: {
        '2026-11': { target: 82, realisasi: 77, selesai: 74, proses: 5, terlambat: 3, targetLalu: 80, realisasiLalu: 73 },
        '2026-10': { target: 80, realisasi: 73, selesai: 70, proses: 6, terlambat: 4, targetLalu: 78, realisasiLalu: 71 },
        '2026-09': { target: 78, realisasi: 71, selesai: 68, proses: 7, terlambat: 3, targetLalu: 76, realisasiLalu: 68 },
      },
      tahunan: {
        '2026': { target: 920, realisasi: 850, selesai: 820, proses: 65, terlambat: 35, targetLalu: 890, realisasiLalu: 810 },
        '2025': { target: 890, realisasi: 810, selesai: 775, proses: 75, terlambat: 40, targetLalu: 860, realisasiLalu: 760 },
        '2024': { target: 860, realisasi: 760, selesai: 725, proses: 85, terlambat: 50, targetLalu: 830, realisasiLalu: 720 },
      },
    },
  },
  {
    id: 'KRY-009',
    nip: '199304192018012009',
    nama: 'Annisa Rahma',
    divisi: 'Operasional & SDM',
    jabatan: 'Finance & Payroll Staff',
    email: 'annisa.rahma@perusahaan.co.id',
    fotoInisial: 'AR',
    belumMelaporHariIni: false,
    sparkline: [91, 93, 90, 95, 96, 94, 97],
    riwayatTugas: [
      {
        id: 'T-041',
        judul: 'Pencocokan slip gaji dan potongan PPh 21 masa',
        tanggal: '01 Des 2026',
        status: 'Selesai',
        bobot: 3,
        keterangan: 'Perhitungan tervalidasi nihil selisih saldo.',
      },
      {
        id: 'T-042',
        judul: 'Rekonsiliasi rekening koran operasional 3 bank',
        tanggal: '30 Nov 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Arsip mutasi kas dan bank tersimpan rapi.',
      },
      {
        id: 'T-043',
        judul: 'Pemrosesan reimbursement klaim medis karyawan',
        tanggal: '29 Nov 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: '18 klaim telah terbayarkan via transfer bank.',
      },
      {
        id: 'T-044',
        judul: 'Penyusunan rekap pengeluaran kas kecil mingguan',
        tanggal: '28 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Saldo fisik cocok dengan buku kasir.',
      },
      {
        id: 'T-045',
        judul: 'Koordinasi bukti potong pajak dengan konsultan',
        tanggal: '27 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Bupot siap didistribusikan ke staf.',
      },
    ],
    kinerja: {
      harian: {
        '2026-12-01': { target: 4, realisasi: 4, selesai: 4, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 4 },
        '2026-11-30': { target: 4, realisasi: 4, selesai: 4, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 4 },
        '2026-11-29': { target: 3, realisasi: 3, selesai: 3, proses: 0, terlambat: 0, targetLalu: 3, realisasiLalu: 3 },
        '2026-11-28': { target: 4, realisasi: 4, selesai: 4, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 3 },
      },
      bulanan: {
        '2026-11': { target: 82, realisasi: 79, selesai: 78, proses: 3, terlambat: 1, targetLalu: 80, realisasiLalu: 76 },
        '2026-10': { target: 80, realisasi: 76, selesai: 74, proses: 4, terlambat: 2, targetLalu: 78, realisasiLalu: 74 },
        '2026-09': { target: 78, realisasi: 74, selesai: 72, proses: 4, terlambat: 2, targetLalu: 76, realisasiLalu: 71 },
      },
      tahunan: {
        '2026': { target: 930, realisasi: 890, selesai: 865, proses: 45, terlambat: 20, targetLalu: 900, realisasiLalu: 845 },
        '2025': { target: 900, realisasi: 845, selesai: 820, proses: 55, terlambat: 25, targetLalu: 870, realisasiLalu: 805 },
        '2024': { target: 870, realisasi: 805, selesai: 780, proses: 60, terlambat: 30, targetLalu: 840, realisasiLalu: 760 },
      },
    },
  },
  {
    id: 'KRY-010',
    nip: '199002142015021010',
    nama: 'Dimas Nugraha',
    divisi: 'Operasional & SDM',
    jabatan: 'General Affair Officer',
    email: 'dimas.nugraha@perusahaan.co.id',
    fotoInisial: 'DN',
    belumMelaporHariIni: true,
    jamAktifTerakhir: '11:15 WIB',
    sparkline: [68, 70, 72, 69, 74, 71, 75],
    riwayatTugas: [
      {
        id: 'T-046',
        judul: 'Inspeksi berkala utilitas genset dan pendingin ruangan',
        tanggal: '01 Des 2026',
        status: 'Dalam Proses',
        bobot: 2,
        keterangan: 'Perbaikan kompresor lantai 3 menunggu suku cadang.',
      },
      {
        id: 'T-047',
        judul: 'Inventarisasi perlengkapan alat tulis kantor (ATK)',
        tanggal: '30 Nov 2026',
        status: 'Terlambat',
        bobot: 2,
        keterangan: 'Pencatatan tertunda karena kendala distribusi vendor.',
      },
      {
        id: 'T-048',
        judul: 'Pengawasan pekerjaan pemeliharaan berkala lift',
        tanggal: '29 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Sertifikasi kelaikan fungsi telah diterbitkan teknisi.',
      },
      {
        id: 'T-049',
        judul: 'Perpanjangan izin domisili kantor cabang',
        tanggal: '28 Nov 2026',
        status: 'Selesai',
        bobot: 2,
        keterangan: 'Tanda terima berkas PTSP sudah terverifikasi.',
      },
      {
        id: 'T-050',
        judul: 'Penyusunan jadwal piket pengamanan akhir tahun',
        tanggal: '27 Nov 2026',
        status: 'Selesai',
        bobot: 1,
        keterangan: 'Rotasi shift 3 regu pengamanan telah difinalisasi.',
      },
    ],
    kinerja: {
      harian: {
        '2026-12-01': { target: 4, realisasi: 2, selesai: 1, proses: 2, terlambat: 1, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-30': { target: 4, realisasi: 3, selesai: 2, proses: 1, terlambat: 1, targetLalu: 4, realisasiLalu: 3 },
        '2026-11-29': { target: 3, realisasi: 2, selesai: 2, proses: 1, terlambat: 0, targetLalu: 3, realisasiLalu: 2 },
        '2026-11-28': { target: 4, realisasi: 3, selesai: 2, proses: 1, terlambat: 1, targetLalu: 4, realisasiLalu: 3 },
      },
      bulanan: {
        '2026-11': { target: 76, realisasi: 55, selesai: 49, proses: 15, terlambat: 12, targetLalu: 75, realisasiLalu: 53 },
        '2026-10': { target: 75, realisasi: 53, selesai: 48, proses: 16, terlambat: 11, targetLalu: 74, realisasiLalu: 51 },
        '2026-09': { target: 74, realisasi: 51, selesai: 46, proses: 16, terlambat: 12, targetLalu: 72, realisasiLalu: 50 },
      },
      tahunan: {
        '2026': { target: 870, realisasi: 620, selesai: 565, proses: 165, terlambat: 140, targetLalu: 840, realisasiLalu: 590 },
        '2025': { target: 840, realisasi: 590, selesai: 540, proses: 175, terlambat: 125, targetLalu: 810, realisasiLalu: 550 },
        '2024': { target: 810, realisasi: 550, selesai: 500, proses: 185, terlambat: 125, targetLalu: 780, realisasiLalu: 515 },
      },
    },
  },
]

export function hitungKategori(capaian: number): {
  label: 'Sangat Baik' | 'Baik' | 'Cukup' | 'Kurang' | '-'
  badgeClass: string
} {
  if (isNaN(capaian) || capaian === 0) {
    return {
      label: '-',
      badgeClass: 'bg-slate-100 text-slate-600 border border-slate-200',
    }
  }
  if (capaian >= 90) {
    return {
      label: 'Sangat Baik',
      badgeClass: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    }
  }
  if (capaian >= 75) {
    return {
      label: 'Baik',
      badgeClass: 'bg-teal-50 text-teal-700 border border-teal-200',
    }
  }
  if (capaian >= 60) {
    return {
      label: 'Cukup',
      badgeClass: 'bg-amber-50 text-amber-700 border border-amber-200',
    }
  }
  return {
    label: 'Kurang',
    badgeClass: 'bg-rose-50 text-rose-700 border border-rose-200',
  }
}

export interface PeriodeFilterState {
  mode: 'Harian' | 'Bulanan' | 'Tahunan' | 'Rentang Tanggal'
  tanggalKey: string // misal: '2026-12-01'
  bulanKey: string // misal: '2026-11'
  tahunKey: string // misal: '2026'
  rentangMulai: string
  rentangSelesai: string
  divisi: DivisiType
}

export interface LaporanHarianItem {
  id: string
  karyawanId: string
  nama: string
  nip: string
  divisi: 'Teknologi & Informasi' | 'Pemasaran & Bisnis' | 'Operasional & SDM'
  jabatan: string
  fotoInisial: string
  tanggal: string
  jamSubmit: string
  ringkasan: string
  target: number
  realisasi: number
  status: 'Menunggu Tinjauan' | 'Disetujui' | 'Perlu Revisi'
  catatanAtasan?: string
  daftarTugas: {
    judul: string
    bobot: number
    status: 'Selesai' | 'Dalam Proses' | 'Terlambat'
    hasil: string
  }[]
}

export const INITIAL_LAPORAN_HARIAN: LaporanHarianItem[] = [
  {
    id: 'LAP-001',
    karyawanId: 'KRY-003',
    nama: 'Siti Nurhaliza',
    nip: '199403212018022003',
    divisi: 'Teknologi & Informasi',
    jabatan: 'QA & System Tester',
    fotoInisial: 'SN',
    tanggal: '01 Des 2026',
    jamSubmit: '16:30 WIB',
    ringkasan: 'Menuntaskan pengujian skenario filter divisi dan audit performa UI.',
    target: 4,
    realisasi: 4,
    status: 'Menunggu Tinjauan',
    daftarTugas: [
      {
        judul: 'Penyusunan test script end-to-end filter divisi',
        bobot: 3,
        status: 'Selesai',
        hasil: 'Semua skenario lolos verifikasi tanpa temuan bug.',
      },
      {
        judul: 'Pengujian kompatibilitas font Poppins lintas peramban',
        bobot: 1,
        status: 'Selesai',
        hasil: 'Rendering normal di Chrome, Edge, Safari.',
      },
    ],
  },
  {
    id: 'LAP-002',
    karyawanId: 'KRY-001',
    nama: 'Andi Pratama',
    nip: '198904122015011001',
    divisi: 'Teknologi & Informasi',
    jabatan: 'Senior Backend Engineer',
    fotoInisial: 'AP',
    tanggal: '01 Des 2026',
    jamSubmit: '16:45 WIB',
    ringkasan: 'Optimasi query database rekap kinerja dan sinkronisasi API.',
    target: 4,
    realisasi: 4,
    status: 'Menunggu Tinjauan',
    daftarTugas: [
      {
        judul: 'Optimasi query database rekap laporan kinerja',
        bobot: 2,
        status: 'Selesai',
        hasil: 'Response time terpangkas 82%.',
      },
      {
        judul: 'Implementasi middleware audit logging',
        bobot: 2,
        status: 'Selesai',
        hasil: 'Pencatatan aktivitas user berhasil tercatat di database audit.',
      },
    ],
  },
  {
    id: 'LAP-003',
    karyawanId: 'KRY-005',
    nama: 'Dewi Lestari',
    nip: '199105182016022005',
    divisi: 'Pemasaran & Bisnis',
    jabatan: 'Digital Marketing Lead',
    fotoInisial: 'DL',
    tanggal: '01 Des 2026',
    jamSubmit: '16:50 WIB',
    ringkasan: 'Evaluasi konversi kampanye Q4 dan finalisasi anggaran promosi penutup tahun.',
    target: 4,
    realisasi: 4,
    status: 'Menunggu Tinjauan',
    daftarTugas: [
      {
        judul: 'Evaluasi konversi kampanye Q4 kanal B2B',
        bobot: 2,
        status: 'Selesai',
        hasil: 'Pertumbuhan prospek terverifikasi naik 24%.',
      },
      {
        judul: 'Finalisasi anggaran promosi penutup tahun',
        bobot: 2,
        status: 'Selesai',
        hasil: 'Draft persetujuan siap diajukan ke direksi.',
      },
    ],
  },
  {
    id: 'LAP-004',
    karyawanId: 'KRY-002',
    nama: 'Rian Hidayat',
    nip: '199208152017031002',
    divisi: 'Teknologi & Informasi',
    jabatan: 'Frontend Specialist',
    fotoInisial: 'RH',
    tanggal: '01 Des 2026',
    jamSubmit: '16:15 WIB',
    ringkasan: 'Penyelarasan palet warna navigasi dan integrasi komponen grafik Recharts.',
    target: 4,
    realisasi: 4,
    status: 'Disetujui',
    catatanAtasan: 'Pekerjaan rapi dan sesuai acuan desain.',
    daftarTugas: [
      {
        judul: 'Penyelarasan palet warna navigasi sidebar',
        bobot: 2,
        status: 'Selesai',
        hasil: 'Warna Navy #0B2545 dan Teal #0F9D9A terpasang rapi.',
      },
      {
        judul: 'Integrasi komponen grafik Recharts responsif',
        bobot: 2,
        status: 'Selesai',
        hasil: 'Komponen chart beradaptasi sempurna pada desktop.',
      },
    ],
  },
  {
    id: 'LAP-005',
    karyawanId: 'KRY-004',
    nama: 'Budi Santoso',
    nip: '198711092014011004',
    divisi: 'Teknologi & Informasi',
    jabatan: 'DevOps & Infrastructure',
    fotoInisial: 'BS',
    tanggal: '01 Des 2026',
    jamSubmit: '15:50 WIB',
    ringkasan: 'Penyusunan jadwal backup otomatis mingguan dan monitoring server.',
    target: 4,
    realisasi: 3,
    status: 'Disetujui',
    catatanAtasan: 'Target tercapai baik.',
    daftarTugas: [
      {
        judul: 'Penyusunan jadwal backup otomatis mingguan',
        bobot: 2,
        status: 'Selesai',
        hasil: 'Backup otomatis berjalan pukul 02:00 WIB.',
      },
      {
        judul: 'Review alokasi penyimpanan log audit',
        bobot: 2,
        status: 'Dalam Proses',
        hasil: 'Proses pembersihan log lama berlanjut esok hari.',
      },
    ],
  },
  {
    id: 'LAP-006',
    karyawanId: 'KRY-007',
    nama: 'Maya Putri',
    nip: '199509302019032007',
    divisi: 'Pemasaran & Bisnis',
    jabatan: 'Content & Brand Strategist',
    fotoInisial: 'MP',
    tanggal: '01 Des 2026',
    jamSubmit: '16:00 WIB',
    ringkasan: 'Penerbitan studi kasus klien dan produksi materi visual pendukung.',
    target: 4,
    realisasi: 4,
    status: 'Disetujui',
    catatanAtasan: 'Bagus, lanjutkan strategi konten B2B.',
    daftarTugas: [
      {
        judul: 'Penerbitan studi kasus klien sektor logistik',
        bobot: 2,
        status: 'Selesai',
        hasil: 'Artikel live di kanal portal resmi.',
      },
      {
        judul: 'Produksi video panduan ringkas fitur absensi',
        bobot: 2,
        status: 'Selesai',
        hasil: 'Materi video diserahkan ke tim media sosial.',
      },
    ],
  },
  {
    id: 'LAP-007',
    karyawanId: 'KRY-008',
    nama: 'Hendra Wijaya',
    nip: '198812032014021008',
    divisi: 'Operasional & SDM',
    jabatan: 'HR Generalist',
    fotoInisial: 'HW',
    tanggal: '01 Des 2026',
    jamSubmit: '16:10 WIB',
    ringkasan: 'Rekapitulasi cuti dan absensi staf periode November 2026.',
    target: 4,
    realisasi: 4,
    status: 'Disetujui',
    catatanAtasan: 'Data payroll telah terverifikasi lengkap.',
    daftarTugas: [
      {
        judul: 'Rekapitulasi cuti dan absensi staf periode November',
        bobot: 2,
        status: 'Selesai',
        hasil: 'Sinkronisasi data absensi selesai.',
      },
      {
        judul: 'Pelaksanaan sesi onboarding 4 karyawan baru',
        bobot: 2,
        status: 'Selesai',
        hasil: 'Sesi induksi selesai dilaksanakan.',
      },
    ],
  },
  {
    id: 'LAP-008',
    karyawanId: 'KRY-009',
    nama: 'Annisa Rahma',
    nip: '199304192018012009',
    divisi: 'Operasional & SDM',
    jabatan: 'Finance & Payroll Staff',
    fotoInisial: 'AR',
    tanggal: '01 Des 2026',
    jamSubmit: '15:40 WIB',
    ringkasan: 'Pencocokan slip gaji dan potongan PPh 21 masa November.',
    target: 4,
    realisasi: 4,
    status: 'Disetujui',
    catatanAtasan: 'Sudah disetujui untuk proses transfer bank.',
    daftarTugas: [
      {
        judul: 'Pencocokan slip gaji dan potongan PPh 21 masa',
        bobot: 3,
        status: 'Selesai',
        hasil: 'Nihil selisih pembukuan.',
      },
      {
        judul: 'Penyusunan rekap pengeluaran kas kecil mingguan',
        bobot: 1,
        status: 'Selesai',
        hasil: 'Buku kasir berimbang.',
      },
    ],
  },
]

export interface PengaturanSistem {
  ambangSangatBaik: number
  ambangBaik: number
  ambangCukup: number
  jamBatasLaporan: string
  pengingatOtomatis: boolean
  satuanTarget: string
  atasanNama: string
  atasanNip: string
  atasanJabatan: string
  atasanEmail: string
  atasanDivisi: string
}

export const DEFAULT_PENGATURAN: PengaturanSistem = {
  ambangSangatBaik: 90,
  ambangBaik: 75,
  ambangCukup: 60,
  jamBatasLaporan: '17:00',
  pengingatOtomatis: true,
  satuanTarget: 'tugas',
  atasanNama: 'Bambang Hartono, S.T., M.M.',
  atasanNip: '197805142003121001',
  atasanJabatan: 'Kepala Divisi Operasional',
  atasanEmail: 'bambang.hartono@perusahaan.co.id',
  atasanDivisi: 'Operasional & SDM',
}
