import { useState, useMemo } from 'react'
import Sidebar from './components/Sidebar'
import type { MenuItemId } from './components/Sidebar'
import Topbar from './components/Topbar'
import FilterBar from './components/FilterBar'
import StatCards from './components/StatCards'
import ChartsSection from './components/ChartsSection'
import TabelKaryawan from './components/TabelKaryawan'
import type { KaryawanTableRow } from './components/TabelKaryawan'
import KaryawanBelumMelapor from './components/KaryawanBelumMelapor'
import DetailKaryawanPanel from './components/DetailKaryawanPanel'
import HalamanLogin from './pages/HalamanLogin'
import HalamanKaryawan from './pages/HalamanKaryawan'
import HalamanLaporanHarian from './pages/HalamanLaporanHarian'
import HalamanRekap from './pages/HalamanRekap'
import HalamanPengaturan from './pages/HalamanPengaturan'
import {
  KARYAWAN_LIST,
  INITIAL_LAPORAN_HARIAN,
  DEFAULT_PENGATURAN,
  hitungKategori,
} from './data/mockKinerja'
import type {
  KaryawanData,
  PeriodeFilterState,
  LaporanHarianItem,
  PengaturanSistem,
} from './data/mockKinerja'

export default function App() {
  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return Boolean(
      localStorage.getItem('kinerja_user') ||
        sessionStorage.getItem('kinerja_user'),
    )
  })

  // Navigation active menu
  const [activeMenu, setActiveMenu] = useState<MenuItemId>('dashboard')

  // Sidebar state with persistence
  const [isSidebarExpanded, setIsSidebarExpanded] = useState<boolean>(() => {
    const saved = localStorage.getItem('sidebar_terbuka')
    return saved !== null ? saved === 'true' : true
  })

  const toggleSidebar = () => {
    setIsSidebarExpanded((prev) => {
      const next = !prev
      localStorage.setItem('sidebar_terbuka', String(next))
      return next
    })
  }

  // Master mutable datasets
  const [karyawanList, setKaryawanList] = useState<KaryawanData[]>(KARYAWAN_LIST)
  const [laporanList, setLaporanList] = useState<LaporanHarianItem[]>(INITIAL_LAPORAN_HARIAN)
  const [pengaturan, setPengaturan] = useState<PengaturanSistem>(DEFAULT_PENGATURAN)

  // Global search from topbar
  const [topbarSearchQuery, setTopbarSearchQuery] = useState('')

  // Selected employee for detail drawer
  const [selectedKaryawan, setSelectedKaryawan] = useState<KaryawanData | null>(null)

  // Primary filter state (for dashboard)
  const [filter, setFilter] = useState<PeriodeFilterState>({
    mode: 'Bulanan',
    tanggalKey: '2026-12-01',
    bulanKey: '2026-11',
    tahunKey: '2026',
    rentangMulai: '2026-11-01',
    rentangSelesai: '2026-12-01',
    divisi: 'Semua Divisi',
  })

  const handleResetFilter = () => {
    setFilter({
      mode: 'Bulanan',
      tanggalKey: '2026-12-01',
      bulanKey: '2026-11',
      tahunKey: '2026',
      rentangMulai: '2026-11-01',
      rentangSelesai: '2026-12-01',
      divisi: 'Semua Divisi',
    })
    setTopbarSearchQuery('')
  }

  // Handlers for data updates
  const handleTambahKaryawan = (baru: KaryawanData) => {
    setKaryawanList((prev) => [baru, ...prev])
  }

  const handleUpdateStatusLaporan = (
    id: string,
    status: 'Disetujui' | 'Perlu Revisi',
    catatan?: string,
  ) => {
    setLaporanList((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, status, catatanAtasan: catatan || l.catatanAtasan } : l,
      ),
    )
  }

  const handleSavePengaturan = (baru: PengaturanSistem) => {
    setPengaturan(baru)
  }

  const handleLogout = () => {
    localStorage.removeItem('kinerja_user')
    sessionStorage.removeItem('kinerja_user')
    setIsLoggedIn(false)
  }

  // Filtered employees by division & global search
  const filteredKaryawan = useMemo(() => {
    return karyawanList.filter((k) => {
      const matchDivisi =
        filter.divisi === 'Semua Divisi' || k.divisi === filter.divisi

      const matchSearch =
        topbarSearchQuery.trim() === '' ||
        k.nama.toLowerCase().includes(topbarSearchQuery.toLowerCase()) ||
        k.nip.includes(topbarSearchQuery)

      return matchDivisi && matchSearch
    })
  }, [karyawanList, filter.divisi, topbarSearchQuery])

  // Process data for Table and Summaries according to active period filter
  const tableRows: KaryawanTableRow[] = useMemo(() => {
    return filteredKaryawan.map((k) => {
      let target: number
      let realisasi: number

      if (filter.mode === 'Harian') {
        const item =
          k.kinerja.harian[filter.tanggalKey] || k.kinerja.harian['2026-12-01']
        target = item.target
        realisasi = item.realisasi
      } else if (filter.mode === 'Tahunan') {
        const item =
          k.kinerja.tahunan[filter.tahunKey] || k.kinerja.tahunan['2026']
        target = item.target
        realisasi = item.realisasi
      } else {
        // Bulanan & Rentang Tanggal
        const item =
          k.kinerja.bulanan[filter.bulanKey] || k.kinerja.bulanan['2026-11']
        target = item.target
        realisasi = item.realisasi
      }

      const capaian = target > 0 ? (realisasi / target) * 100 : 0
      const kategori = hitungKategori(capaian)

      return {
        id: k.id,
        karyawan: k,
        nama: k.nama,
        nip: k.nip,
        jabatan: k.jabatan,
        divisi: k.divisi,
        target,
        realisasi,
        capaian,
        kategoriLabel: kategori.label,
        badgeClass: kategori.badgeClass,
        sparkline: k.sparkline,
      }
    })
  }, [filteredKaryawan, filter.mode, filter.tanggalKey, filter.bulanKey, filter.tahunKey])

  // Computed summary metrics
  const summaryMetrics = useMemo(() => {
    let sumTarget = 0
    let sumRealisasi = 0
    let sumSelesai = 0
    let sumProses = 0
    let sumTerlambat = 0
    let sumTargetLalu = 0
    let sumRealisasiLalu = 0
    let sumSelesaiLalu = 0

    filteredKaryawan.forEach((k) => {
      let dataAktif
      if (filter.mode === 'Harian') {
        dataAktif =
          k.kinerja.harian[filter.tanggalKey] || k.kinerja.harian['2026-12-01']
      } else if (filter.mode === 'Tahunan') {
        dataAktif =
          k.kinerja.tahunan[filter.tahunKey] || k.kinerja.tahunan['2026']
      } else {
        dataAktif =
          k.kinerja.bulanan[filter.bulanKey] || k.kinerja.bulanan['2026-11']
      }

      sumTarget += dataAktif.target
      sumRealisasi += dataAktif.realisasi
      sumSelesai += dataAktif.selesai
      sumProses += dataAktif.proses
      sumTerlambat += dataAktif.terlambat

      sumTargetLalu += dataAktif.targetLalu
      sumRealisasiLalu += dataAktif.realisasiLalu
      sumSelesaiLalu += Math.round(dataAktif.realisasiLalu * 0.95)
    })

    const rataRataCapaian =
      sumTarget > 0 ? (sumRealisasi / sumTarget) * 100 : 0

    const rataRataCapaianLalu =
      sumTargetLalu > 0 ? (sumRealisasiLalu / sumTargetLalu) * 100 : 0

    const persenCapaianDelta = rataRataCapaian - rataRataCapaianLalu

    const persenSelesaiDelta =
      sumSelesaiLalu > 0
        ? ((sumSelesai - sumSelesaiLalu) / sumSelesaiLalu) * 100
        : 0

    // Count of reports waiting review
    const laporanMenunggu = laporanList.filter((l) => l.status === 'Menunggu Tinjauan').length

    return {
      totalKaryawan: filteredKaryawan.length,
      totalTugasSelesai: sumSelesai,
      totalTarget: sumTarget,
      totalRealisasi: sumRealisasi,
      rataRataCapaian,
      laporanMenunggu,
      persenSelesaiDelta,
      persenCapaianDelta,
      sumSelesai,
      sumProses,
      sumTerlambat,
    }
  }, [filteredKaryawan, filter.mode, filter.tanggalKey, filter.bulanKey, filter.tahunKey, laporanList])

  // Chart data: Trend (Team Trend)
  const trendData = useMemo(() => {
    const kCount = filteredKaryawan.length || 1

    if (filter.mode === 'Harian') {
      return [
        { name: '28 Nov', target: kCount * 4, realisasi: Math.round(kCount * 3.4) },
        { name: '29 Nov', target: kCount * 3, realisasi: Math.round(kCount * 2.9) },
        { name: '30 Nov', target: kCount * 4, realisasi: Math.round(kCount * 3.7) },
        { name: '01 Des', target: summaryMetrics.totalTarget, realisasi: summaryMetrics.totalRealisasi },
      ]
    } else if (filter.mode === 'Tahunan') {
      return [
        { name: '2024', target: kCount * 850, realisasi: Math.round(kCount * 760) },
        { name: '2025', target: kCount * 880, realisasi: Math.round(kCount * 810) },
        { name: '2026', target: summaryMetrics.totalTarget, realisasi: summaryMetrics.totalRealisasi },
      ]
    } else {
      // Bulanan
      return [
        { name: 'Sep 2026', target: kCount * 78, realisasi: Math.round(kCount * 71) },
        { name: 'Okt 2026', target: kCount * 80, realisasi: Math.round(kCount * 74) },
        { name: 'Nov 2026', target: summaryMetrics.totalTarget, realisasi: summaryMetrics.totalRealisasi },
      ]
    }
  }, [filteredKaryawan.length, filter.mode, summaryMetrics.totalTarget, summaryMetrics.totalRealisasi])

  // Chart data: Target vs Realisasi per Karyawan (Bar Chart)
  const barData = useMemo(() => {
    return tableRows.map((r) => ({
      nama: r.nama.split(' ')[0],
      target: r.target,
      realisasi: r.realisasi,
    }))
  }, [tableRows])

  // Chart data: Donut Chart
  const donutData = useMemo(() => {
    const { sumSelesai, sumProses, sumTerlambat } = summaryMetrics
    const total = sumSelesai + sumProses + sumTerlambat || 1

    return [
      {
        name: 'Selesai',
        value: sumSelesai,
        color: '#10B981',
        persen: (sumSelesai / total) * 100,
      },
      {
        name: 'Dalam Proses',
        value: sumProses,
        color: '#F59E0B',
        persen: (sumProses / total) * 100,
      },
      {
        name: 'Terlambat',
        value: sumTerlambat,
        color: '#EF4444',
        persen: (sumTerlambat / total) * 100,
      },
    ]
  }, [summaryMetrics])

  // Topbar Title and Subtitle dynamically determined
  const topbarInfo = useMemo(() => {
    switch (activeMenu) {
      case 'karyawan':
        return {
          title: 'Direktori & Manajemen Karyawan',
          subtitle: 'Kelola data staf kepegawaian dan pantau status pelaporan harian',
        }
      case 'laporan':
        return {
          title: 'Verifikasi & Reviu Laporan Harian',
          subtitle: 'Persetujuan laporan kinerja dan evaluasi hasil kerja staf',
        }
      case 'rekap':
        return {
          title: 'Rekapitulasi Kinerja Komprehensif',
          subtitle: 'Kompilasi capaian kinerja divisi, ekspor dokumen, dan rekapitulasi nilai',
        }
      case 'pengaturan':
        return {
          title: 'Pengaturan Sistem & Evaluasi Kinerja',
          subtitle: 'Konfigurasi ambang batas penilaian kinerja dan identitas atasan',
        }
      default:
        return {
          title: 'Rekap Kinerja Karyawan',
          subtitle: 'Pantau perkembangan hasil kerja staf harian, bulanan, dan tahunan',
        }
    }
  }, [activeMenu])

  const unreadLaporanCount = laporanList.filter((l) => l.status === 'Menunggu Tinjauan').length

  if (!isLoggedIn) {
    return <HalamanLogin onLoginSuccess={() => setIsLoggedIn(true)} />
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-800 antialiased">
      {/* 1. Sidebar Navigasi dengan 5 Menu Aktif */}
      <Sidebar
        isExpanded={isSidebarExpanded}
        onToggle={toggleSidebar}
        activeMenu={activeMenu}
        onSelectMenu={setActiveMenu}
        unreadLaporanCount={unreadLaporanCount}
        totalKaryawanCount={karyawanList.length}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div
        className={`flex min-h-screen flex-col transition-all duration-300 ease-in-out ${
          isSidebarExpanded ? 'ml-[260px]' : 'ml-[76px]'
        }`}
      >
        {/* 2. Topbar */}
        <Topbar
          searchQuery={topbarSearchQuery}
          onSearchChange={setTopbarSearchQuery}
          activeMenuTitle={topbarInfo.title}
          activeMenuSubtitle={topbarInfo.subtitle}
          atasanNama={pengaturan.atasanNama}
          atasanJabatan={pengaturan.atasanJabatan}
          onKlikNotifikasiLaporan={() => setActiveMenu('laporan')}
          onLogout={handleLogout}
        />

        {/* Dashboard Body with Dynamic Views */}
        <main className="mx-auto w-full max-w-[1920px] flex-1 space-y-5 p-6">
          {activeMenu === 'dashboard' && (
            <>
              {/* Filter Bar */}
              <FilterBar
                filter={filter}
                onChangeFilter={setFilter}
                onReset={handleResetFilter}
              />

              {/* Empat Kartu Ringkasan (Stat Cards) */}
              <StatCards
                totalKaryawan={summaryMetrics.totalKaryawan}
                totalTugasSelesai={summaryMetrics.totalTugasSelesai}
                rataRataCapaian={summaryMetrics.rataRataCapaian}
                laporanMenunggu={summaryMetrics.laporanMenunggu}
                persenSelesaiDelta={summaryMetrics.persenSelesaiDelta}
                persenCapaianDelta={summaryMetrics.persenCapaianDelta}
                onTinjauLaporan={() => setActiveMenu('laporan')}
              />

              {/* Tiga Grafik Kinerja + Daftar Belum Melapor */}
              <ChartsSection
                trendData={trendData}
                barData={barData}
                donutData={donutData}
                rightSlot={
                  <KaryawanBelumMelapor karyawanList={filteredKaryawan} />
                }
              />

              {/* Tabel Kinerja Karyawan (Full Width) */}
              <TabelKaryawan
                data={tableRows}
                onSelectKaryawan={setSelectedKaryawan}
              />
            </>
          )}

          {activeMenu === 'karyawan' && (
            <HalamanKaryawan
              karyawanList={karyawanList}
              onSelectKaryawan={setSelectedKaryawan}
              onTambahKaryawan={handleTambahKaryawan}
            />
          )}

          {activeMenu === 'laporan' && (
            <HalamanLaporanHarian
              laporanList={laporanList}
              onUpdateStatusLaporan={handleUpdateStatusLaporan}
            />
          )}

          {activeMenu === 'rekap' && (
            <HalamanRekap karyawanList={karyawanList} />
          )}

          {activeMenu === 'pengaturan' && (
            <HalamanPengaturan
              pengaturan={pengaturan}
              onSavePengaturan={handleSavePengaturan}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white py-4 px-6 text-center text-xs text-slate-500">
          KinerjaHub &copy; 2026 Rekap Kinerja Karyawan &bull; Seluruh hak cipta dilindungi undang-undang.
        </footer>
      </div>

      {/* Panel Detail Karyawan (Slide-over drawer) */}
      <DetailKaryawanPanel
        karyawan={selectedKaryawan}
        currentFilter={filter}
        onClose={() => setSelectedKaryawan(null)}
      />
    </div>
  )
}
