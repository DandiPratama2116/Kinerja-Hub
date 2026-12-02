import { useState, useMemo } from 'react'
import {
  FileText,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  MessageSquare,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import type { LaporanHarianItem, DivisiType } from '../data/mockKinerja'
import { DIVISI_OPTIONS } from '../data/mockKinerja'

interface HalamanLaporanHarianProps {
  laporanList: LaporanHarianItem[]
  onUpdateStatusLaporan: (
    id: string,
    status: 'Disetujui' | 'Perlu Revisi',
    catatan?: string,
  ) => void
}

export default function HalamanLaporanHarian({
  laporanList,
  onUpdateStatusLaporan,
}: HalamanLaporanHarianProps) {
  const [search, setSearch] = useState('')
  const [selectedDivisi, setSelectedDivisi] = useState<DivisiType>('Semua Divisi')
  const [statusFilter, setStatusFilter] = useState<'Semua' | 'Menunggu Tinjauan' | 'Disetujui' | 'Perlu Revisi'>('Semua')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [catatanRevisiId, setCatatanRevisiId] = useState<string | null>(null)
  const [catatanText, setCatatanText] = useState('')

  // Filtered reports
  const filtered = useMemo(() => {
    return laporanList.filter((item) => {
      const matchSearch =
        item.nama.toLowerCase().includes(search.toLowerCase()) ||
        item.nip.includes(search) ||
        item.ringkasan.toLowerCase().includes(search.toLowerCase())

      const matchDivisi =
        selectedDivisi === 'Semua Divisi' || item.divisi === selectedDivisi

      const matchStatus =
        statusFilter === 'Semua' || item.status === statusFilter

      return matchSearch && matchDivisi && matchStatus
    })
  }, [laporanList, search, selectedDivisi, statusFilter])

  // Summary counts
  const countMenunggu = laporanList.filter((l) => l.status === 'Menunggu Tinjauan').length
  const countDisetujui = laporanList.filter((l) => l.status === 'Disetujui').length
  const countRevisi = laporanList.filter((l) => l.status === 'Perlu Revisi').length

  const handleSetujui = (id: string) => {
    onUpdateStatusLaporan(id, 'Disetujui', 'Laporan telah diverifikasi dan disetujui atasan.')
  }

  const handleKirimRevisi = (id: string) => {
    if (!catatanText.trim()) return
    onUpdateStatusLaporan(id, 'Perlu Revisi', catatanText)
    setCatatanRevisiId(null)
    setCatatanText('')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Verifikasi & Reviu Laporan Harian
          </h2>
          <p className="text-xs text-slate-500">
            Tinjau hasil pekerjaan harian yang dilaporkan staf dan berikan persetujuan atau catatan evaluasi
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="rounded-[8px] border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-xs font-medium text-slate-500">Total Laporan Masuk</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">{laporanList.length}</span>
            <span className="text-xs text-slate-500">laporan staf</span>
          </div>
        </div>

        <div className="rounded-[8px] border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-xs font-medium text-slate-500">Menunggu Tinjauan</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#F59E0B]">{countMenunggu}</span>
            <span className="text-xs text-slate-500">butuh aksi</span>
          </div>
        </div>

        <div className="rounded-[8px] border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-xs font-medium text-slate-500">Telah Disetujui</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#10B981]">{countDisetujui}</span>
            <span className="text-xs text-slate-500">terverifikasi</span>
          </div>
        </div>

        <div className="rounded-[8px] border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-xs font-medium text-slate-500">Perlu Revisi Staf</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#EF4444]">{countRevisi}</span>
            <span className="text-xs text-slate-500">catatan perbaikan</span>
          </div>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="rounded-[8px] border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-72">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari staf atau judul laporan..."
              className="w-full rounded-[6px] border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-800 outline-none focus:border-[#0F9D9A] focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            {/* Filter Status */}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500 font-medium">Status:</span>
              <select
                aria-label="Filter Status Laporan"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(
                    e.target.value as
                      | 'Semua'
                      | 'Menunggu Tinjauan'
                      | 'Disetujui'
                      | 'Perlu Revisi',
                  )
                }
                className="rounded-[6px] border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 outline-none focus:border-[#0F9D9A]"
              >
                <option value="Semua">Semua Status</option>
                <option value="Menunggu Tinjauan">Menunggu Tinjauan</option>
                <option value="Disetujui">Disetujui</option>
                <option value="Perlu Revisi">Perlu Revisi</option>
              </select>
            </div>

            {/* Filter Divisi */}
            <div className="flex items-center gap-1.5">
              <Filter size={15} className="text-slate-400" />
              <select
                aria-label="Filter Divisi"
                value={selectedDivisi}
                onChange={(e) => setSelectedDivisi(e.target.value as DivisiType)}
                className="rounded-[6px] border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 outline-none focus:border-[#0F9D9A]"
              >
                {DIVISI_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="space-y-3.5">
        {filtered.map((laporan) => {
          const isExpanded = expandedId === laporan.id
          const isRevisiOpen = catatanRevisiId === laporan.id
          const capaian = laporan.target > 0 ? (laporan.realisasi / laporan.target) * 100 : 0

          return (
            <div
              key={laporan.id}
              className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                {/* Employee info */}
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-[#0B2545] text-xs font-bold text-white">
                    {laporan.fotoInisial}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900">{laporan.nama}</h3>
                      <span className="text-[11px] text-slate-400">• {laporan.divisi}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {laporan.jabatan} • NIP: {laporan.nip}
                    </p>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-400">
                      <Clock size={12} />
                      <span>Dikirim: {laporan.tanggal}, {laporan.jamSubmit}</span>
                    </div>
                  </div>
                </div>

                {/* Status Badge & Actions */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-[6px] px-2.5 py-1 text-xs font-semibold border ${
                      laporan.status === 'Disetujui'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : laporan.status === 'Menunggu Tinjauan'
                          ? 'bg-amber-50 text-amber-700 border-amber-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}
                  >
                    {laporan.status}
                  </span>

                  {laporan.status === 'Menunggu Tinjauan' && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleSetujui(laporan.id)}
                        className="inline-flex items-center gap-1 rounded-[6px] bg-[#10B981] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#059669] active:scale-95"
                      >
                        <Check size={14} />
                        <span>Setujui</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCatatanRevisiId(isRevisiOpen ? null : laporan.id)
                          setCatatanText('')
                        }}
                        className="inline-flex items-center gap-1 rounded-[6px] border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-95"
                      >
                        <MessageSquare size={14} />
                        <span>Catatan Revisi</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Summary text */}
              <div className="mt-4 rounded-[6px] bg-slate-50 p-3 text-xs text-slate-700 border border-slate-100">
                <span className="font-semibold text-slate-900">Ringkasan Pekerjaan: </span>
                {laporan.ringkasan}
              </div>

              {/* Catatan Atasan if available */}
              {laporan.catatanAtasan && (
                <div className="mt-2.5 flex items-start gap-2 rounded-[6px] bg-blue-50/70 p-2.5 text-xs text-blue-900 border border-blue-100">
                  <CheckCircle2 size={15} className="text-[#0F9D9A] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Catatan Verifikasi Atasan: </span>
                    <span>{laporan.catatanAtasan}</span>
                  </div>
                </div>
              )}

              {/* Form Input Catatan Revisi */}
              {isRevisiOpen && (
                <div className="mt-3 rounded-[6px] border border-amber-200 bg-amber-50/60 p-3.5 text-xs">
                  <label className="block font-semibold text-amber-900 mb-1">
                    Instruksi / Catatan Revisi untuk {laporan.nama}:
                  </label>
                  <textarea
                    rows={2}
                    value={catatanText}
                    onChange={(e) => setCatatanText(e.target.value)}
                    placeholder="Tuliskan bagian laporan atau tugas yang perlu dilengkapi staf..."
                    className="w-full rounded-[6px] border border-slate-200 bg-white p-2.5 outline-none focus:border-[#0F9D9A]"
                  />
                  <div className="mt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setCatatanRevisiId(null)}
                      className="rounded-[6px] border border-slate-200 bg-white px-3 py-1 font-medium text-slate-600 hover:bg-slate-50"
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      onClick={() => handleKirimRevisi(laporan.id)}
                      className="rounded-[6px] bg-[#EF4444] px-3 py-1 font-semibold text-white hover:bg-red-700"
                    >
                      Kirim Instruksi Revisi
                    </button>
                  </div>
                </div>
              )}

              {/* Toggle Detail Tugas */}
              <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                <div className="flex items-center gap-3">
                  <span>
                    Beban Kerja:{' '}
                    <strong className="text-slate-800">
                      {laporan.realisasi} dari {laporan.target} tugas selesai ({capaian.toFixed(0)}%)
                    </strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : laporan.id)}
                  className="inline-flex items-center gap-1 font-medium text-[#0F9D9A] hover:underline"
                >
                  <span>{isExpanded ? 'Tutup Rincian Tugas' : 'Lihat Rincian Tugas'}</span>
                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
              </div>

              {/* Expanded Task Breakdown */}
              {isExpanded && (
                <div className="mt-3 divide-y divide-slate-100 rounded-[6px] border border-slate-200 bg-slate-50/50 p-3 text-xs">
                  {laporan.daftarTugas.map((tugas, idx) => (
                    <div key={idx} className="py-2 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-800">
                          {idx + 1}. {tugas.judul}
                        </span>
                        <span
                          className={`rounded-[4px] px-2 py-0.5 text-[10px] font-semibold ${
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
                      <p className="mt-1 text-slate-500 text-[11px]">{tugas.hasil}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}

        {filtered.length === 0 && (
          <div className="rounded-[8px] border border-slate-200 bg-white p-12 text-center text-xs text-slate-400">
            <FileText size={32} className="mx-auto mb-2 text-slate-300" />
            <p className="font-semibold text-slate-700">Tidak ada laporan yang sesuai kriteria.</p>
            <p>Silakan sesuaikan filter status atau kata kunci pencarian.</p>
          </div>
        )}
      </div>
    </div>
  )
}
