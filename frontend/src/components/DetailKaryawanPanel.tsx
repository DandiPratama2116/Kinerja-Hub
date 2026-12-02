import { useState } from 'react'
import {
  X,
  Mail,
  Briefcase,
  TrendingUp,
  TrendingDown,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import {
  hitungKategori,
} from '../data/mockKinerja'
import type {
  KaryawanData,
  PeriodeFilterState,
} from '../data/mockKinerja'

type TooltipValue = number | string | readonly (number | string)[] | undefined

interface DetailKaryawanPanelProps {
  karyawan: KaryawanData | null
  currentFilter: PeriodeFilterState
  onClose: () => void
}

type TabGrafik = 'Harian' | 'Bulanan' | 'Tahunan'

export default function DetailKaryawanPanel({
  karyawan,
  currentFilter,
  onClose,
}: DetailKaryawanPanelProps) {
  const [tabGrafik, setTabGrafik] = useState<TabGrafik>('Bulanan')

  if (!karyawan) return null

  // Calculate current metric according to current active filter
  let targetSaatIni: number
  let realisasiSaatIni: number
  let targetLalu: number
  let realisasiLalu: number

  if (currentFilter.mode === 'Harian') {
    const dataHarian =
      karyawan.kinerja.harian[currentFilter.tanggalKey] ||
      karyawan.kinerja.harian['2026-12-01']
    targetSaatIni = dataHarian.target
    realisasiSaatIni = dataHarian.realisasi
    targetLalu = dataHarian.targetLalu
    realisasiLalu = dataHarian.realisasiLalu
  } else if (currentFilter.mode === 'Tahunan') {
    const dataTahunan =
      karyawan.kinerja.tahunan[currentFilter.tahunKey] ||
      karyawan.kinerja.tahunan['2026']
    targetSaatIni = dataTahunan.target
    realisasiSaatIni = dataTahunan.realisasi
    targetLalu = dataTahunan.targetLalu
    realisasiLalu = dataTahunan.realisasiLalu
  } else {
    // Bulanan or Rentang Tanggal defaults to selected month
    const dataBulanan =
      karyawan.kinerja.bulanan[currentFilter.bulanKey] ||
      karyawan.kinerja.bulanan['2026-11']
    targetSaatIni = dataBulanan.target
    realisasiSaatIni = dataBulanan.realisasi
    targetLalu = dataBulanan.targetLalu
    realisasiLalu = dataBulanan.realisasiLalu
  }

  const capaianSaatIni =
    targetSaatIni > 0 ? (realisasiSaatIni / targetSaatIni) * 100 : 0
  const capaianLalu = targetLalu > 0 ? (realisasiLalu / targetLalu) * 100 : 0
  const deltaCapaian = capaianSaatIni - capaianLalu
  const kategori = hitungKategori(capaianSaatIni)

  // Chart data per tab
  const dataGrafikHarian = [
    { name: '28 Nov', target: 4, realisasi: 3 },
    { name: '29 Nov', target: 3, realisasi: 3 },
    { name: '30 Nov', target: 4, realisasi: 4 },
    { name: '01 Des', target: targetSaatIni || 4, realisasi: realisasiSaatIni || 4 },
  ]

  const dataGrafikBulanan = [
    { name: 'Sep 2026', target: 78, realisasi: 72 },
    { name: 'Okt 2026', target: 80, realisasi: 76 },
    { name: 'Nov 2026', target: targetSaatIni || 82, realisasi: realisasiSaatIni || 79 },
  ]

  const dataGrafikTahunan = [
    { name: '2024', target: 860, realisasi: 780 },
    { name: '2025', target: 890, realisasi: 830 },
    { name: '2026', target: 930, realisasi: 885 },
  ]

  const currentChartData =
    tabGrafik === 'Harian'
      ? dataGrafikHarian
      : tabGrafik === 'Tahunan'
        ? dataGrafikTahunan
        : dataGrafikBulanan

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Container */}
      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col bg-white shadow-2xl overflow-y-auto">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Detail Kinerja Karyawan
            </h2>
            <p className="text-xs text-slate-500">
              Evaluasi mendalam riwayat dan pencapaian target
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            title="Tutup Panel"
            aria-label="Tutup Panel"
            className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X size={16} />
          </button>
        </div>

        {/* Profile Card */}
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[8px] bg-[#0B2545] text-lg font-bold text-white shadow-xs">
              {karyawan.fotoInisial}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="truncate text-lg font-bold text-slate-900">
                  {karyawan.nama}
                </h3>
                <span
                  className={`rounded-[6px] px-2.5 py-1 text-xs font-semibold ${kategori.badgeClass}`}
                >
                  {kategori.label}
                </span>
              </div>
              <p className="text-xs font-medium text-slate-600 mt-0.5">
                {karyawan.jabatan}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Briefcase size={13} className="text-slate-400" />
                  {karyawan.divisi}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Mail size={13} className="text-slate-400" />
                  {karyawan.email}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Metric Cards in Drawer */}
        <div className="grid grid-cols-2 gap-4 p-6 border-b border-slate-100">
          <div className="rounded-[8px] border border-slate-200 bg-white p-4">
            <span className="text-[11px] font-medium text-slate-500">
              Capaian Periode Ini
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                {capaianSaatIni > 0 ? `${capaianSaatIni.toFixed(1)}%` : '-'}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-1 text-[11px]">
              {deltaCapaian >= 0 ? (
                <span className="inline-flex items-center gap-0.5 font-semibold text-[#10B981]">
                  <TrendingUp size={12} />
                  +{deltaCapaian.toFixed(1)}%
                </span>
              ) : (
                <span className="inline-flex items-center gap-0.5 font-semibold text-[#EF4444]">
                  <TrendingDown size={12} />
                  {deltaCapaian.toFixed(1)}%
                </span>
              )}
              <span className="text-slate-400">vs periode lalu</span>
            </div>
          </div>

          <div className="rounded-[8px] border border-slate-200 bg-white p-4">
            <span className="text-[11px] font-medium text-slate-500">
              Realisasi vs Target
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                {realisasiSaatIni}
              </span>
              <span className="text-xs text-slate-400">/ {targetSaatIni} tugas</span>
            </div>
            <p className="mt-1 text-[11px] text-slate-400">
              Beban tugas periode {currentFilter.mode}
            </p>
          </div>
        </div>

        {/* Tab Switcher for Chart */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-900">
              Grafik Perkembangan Kinerja
            </span>
            <div className="flex items-center gap-1 rounded-[6px] bg-slate-100 p-0.5 border border-slate-200">
              {(['Harian', 'Bulanan', 'Tahunan'] as TabGrafik[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTabGrafik(tab)}
                  className={`rounded-[4px] px-2.5 py-1 text-[11px] font-medium transition ${
                    tabGrafik === tab
                      ? 'bg-white text-[#0B2545] shadow-xs font-semibold'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={currentChartData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#E2E8F0' }}
                />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    fontFamily: 'Poppins',
                    fontSize: '11px',
                    borderRadius: '6px',
                    borderColor: '#E2E8F0',
                  }}
                  formatter={(val: TooltipValue) => [`${val ?? 0} tugas`, '']}
                />
                <Bar dataKey="target" name="Target" fill="#94A3B8" radius={[4, 4, 0, 0]} maxBarSize={24} />
                <Bar dataKey="realisasi" name="Realisasi" fill="#0F9D9A" radius={[4, 4, 0, 0]} maxBarSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex items-center justify-center gap-4 text-[11px] text-slate-500">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-xs bg-[#94A3B8]" />
              <span>Target</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-xs bg-[#0F9D9A]" />
              <span>Realisasi</span>
            </div>
          </div>
        </div>

        {/* Riwayat Pekerjaan Terbaru */}
        <div className="p-6">
          <h4 className="text-xs font-semibold text-slate-900 mb-3">
            Riwayat Pekerjaan Terbaru
          </h4>
          <div className="space-y-3">
            {karyawan.riwayatTugas.map((tugas) => (
              <div
                key={tugas.id}
                className="rounded-[8px] border border-slate-200 bg-white p-3.5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-900 leading-snug">
                    {tugas.judul}
                  </p>
                  <span
                    className={`shrink-0 rounded-[4px] px-2 py-0.5 text-[10px] font-semibold ${
                      tugas.status === 'Selesai'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : tugas.status === 'Dalam Proses'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}
                  >
                    {tugas.status}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500">
                  {tugas.keterangan}
                </p>
                <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 text-[10px] text-slate-400">
                  <span>Tanggal: {tugas.tanggal}</span>
                  <span>Bobot: {tugas.bobot} tugas</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="mt-auto border-t border-slate-200 p-4 bg-slate-50/80 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-[6px] border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100 active:scale-95"
          >
            Tutup Panel
          </button>
        </div>
      </aside>
    </div>
  )
}
