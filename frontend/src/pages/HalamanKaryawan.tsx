import { useState, useMemo } from 'react'
import {
  Users,
  Search,
  Filter,
  Plus,
  Mail,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  X,
  Briefcase,
} from 'lucide-react'
import type { KaryawanData, DivisiType } from '../data/mockKinerja'
import { DIVISI_OPTIONS, hitungKategori } from '../data/mockKinerja'

interface HalamanKaryawanProps {
  karyawanList: KaryawanData[]
  onSelectKaryawan: (karyawan: KaryawanData) => void
  onTambahKaryawan: (baru: KaryawanData) => void
}

export default function HalamanKaryawan({
  karyawanList,
  onSelectKaryawan,
  onTambahKaryawan,
}: HalamanKaryawanProps) {
  const [search, setSearch] = useState('')
  const [selectedDivisi, setSelectedDivisi] = useState<DivisiType>('Semua Divisi')
  const [filterLaporan, setFilterLaporan] = useState<'Semua' | 'Sudah' | 'Belum'>('Semua')
  const [showModalTambah, setShowModalTambah] = useState(false)

  // Form tambah karyawan
  const [formNama, setFormNama] = useState('')
  const [formNip, setFormNip] = useState('')
  const [formDivisi, setFormDivisi] = useState<'Teknologi & Informasi' | 'Pemasaran & Bisnis' | 'Operasional & SDM'>('Teknologi & Informasi')
  const [formJabatan, setFormJabatan] = useState('')
  const [formEmail, setFormEmail] = useState('')

  // Filtered employees
  const filtered = useMemo(() => {
    return karyawanList.filter((k) => {
      const matchSearch =
        k.nama.toLowerCase().includes(search.toLowerCase()) ||
        k.nip.includes(search) ||
        k.jabatan.toLowerCase().includes(search.toLowerCase())

      const matchDivisi =
        selectedDivisi === 'Semua Divisi' || k.divisi === selectedDivisi

      const matchLaporan =
        filterLaporan === 'Semua' ||
        (filterLaporan === 'Belum' && k.belumMelaporHariIni) ||
        (filterLaporan === 'Sudah' && !k.belumMelaporHariIni)

      return matchSearch && matchDivisi && matchLaporan
    })
  }, [karyawanList, search, selectedDivisi, filterLaporan])

  const handleSimpanKaryawan = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formNama.trim() || !formNip.trim()) return

    const inisial = formNama
      .split(' ')
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()

    const baru: KaryawanData = {
      id: `KRY-${String(karyawanList.length + 1).padStart(3, '0')}`,
      nip: formNip,
      nama: formNama,
      divisi: formDivisi,
      jabatan: formJabatan || 'Staff Operasional',
      email: formEmail || `${formNama.toLowerCase().replace(/\s+/g, '.')}@perusahaan.co.id`,
      fotoInisial: inisial || 'ST',
      belumMelaporHariIni: false,
      riwayatTugas: [],
      sparkline: [80, 82, 85, 84, 88, 86, 90],
      kinerja: {
        harian: {
          '2026-12-01': { target: 4, realisasi: 4, selesai: 4, proses: 0, terlambat: 0, targetLalu: 4, realisasiLalu: 4 },
        },
        bulanan: {
          '2026-11': { target: 80, realisasi: 72, selesai: 70, proses: 8, terlambat: 2, targetLalu: 78, realisasiLalu: 70 },
        },
        tahunan: {
          '2026': { target: 900, realisasi: 800, selesai: 760, proses: 80, terlambat: 60, targetLalu: 880, realisasiLalu: 770 },
        },
      },
    }

    onTambahKaryawan(baru)
    setShowModalTambah(false)
    setFormNama('')
    setFormNip('')
    setFormJabatan('')
    setFormEmail('')
  }

  // Summary counts
  const totalStaf = karyawanList.length
  const totalSudahMelapor = karyawanList.filter((k) => !k.belumMelaporHariIni).length
  const totalBelumMelapor = karyawanList.filter((k) => k.belumMelaporHariIni).length

  return (
    <div className="space-y-6">
      {/* Header and Add Button */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Direktori & Manajemen Karyawan
          </h2>
          <p className="text-xs text-slate-500">
            Kelola profil kepegawaian, pantau status pelaporan, dan rekam jejak kerja staf
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModalTambah(true)}
          className="inline-flex items-center gap-2 rounded-[8px] bg-[#0F9D9A] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0c827f] active:scale-95"
        >
          <Plus size={16} />
          <span>Tambah Karyawan Baru</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-[8px] border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Total Karyawan</span>
            <Users size={16} className="text-slate-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">{totalStaf}</span>
            <span className="text-xs text-slate-500">orang tercatat</span>
          </div>
        </div>

        <div className="rounded-[8px] border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Sudah Melapor Hari Ini</span>
            <CheckCircle2 size={16} className="text-[#10B981]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#10B981]">{totalSudahMelapor}</span>
            <span className="text-xs text-slate-500">orang ({Math.round((totalSudahMelapor / totalStaf) * 100)}%)</span>
          </div>
        </div>

        <div className="rounded-[8px] border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">Belum Melapor Hari Ini</span>
            <AlertTriangle size={16} className="text-[#F59E0B]" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#F59E0B]">{totalBelumMelapor}</span>
            <span className="text-xs text-slate-500">perlu diingatkan</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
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
              placeholder="Cari nama, NIP, atau jabatan..."
              className="w-full rounded-[6px] border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-800 outline-none focus:border-[#0F9D9A] focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            {/* Divisi */}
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

            {/* Status Pelaporan */}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500">Status Laporan:</span>
              <select
                aria-label="Filter Status Laporan"
                value={filterLaporan}
                onChange={(e) => setFilterLaporan(e.target.value as 'Semua' | 'Sudah' | 'Belum')}
                className="rounded-[6px] border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 outline-none focus:border-[#0F9D9A]"
              >
                <option value="Semua">Semua Status</option>
                <option value="Sudah">Sudah Melapor</option>
                <option value="Belum">Belum Melapor</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Employee List Table */}
      <div className="overflow-hidden rounded-[8px] border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 font-semibold text-slate-600">
                <th className="py-3 px-4">Karyawan</th>
                <th className="py-3 px-4">Divisi & Jabatan</th>
                <th className="py-3 px-4">Kontak Dinas</th>
                <th className="py-3 px-4 text-center">Status Hari Ini</th>
                <th className="py-3 px-4 text-center">Capaian Rata-Rata</th>
                <th className="py-3 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((k) => {
                // Calculate monthly performance average for badge
                const monthlyData = k.kinerja.bulanan['2026-11'] || { target: 80, realisasi: 72 }
                const capaian = monthlyData.target > 0 ? (monthlyData.realisasi / monthlyData.target) * 100 : 0
                const kategori = hitungKategori(capaian)

                return (
                  <tr
                    key={k.id}
                    onClick={() => onSelectKaryawan(k)}
                    className="cursor-pointer transition hover:bg-slate-50/90 group"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-[#0B2545] text-xs font-semibold text-white">
                          {k.fotoInisial}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 group-hover:text-[#0F9D9A] transition-colors">
                            {k.nama}
                          </p>
                          <p className="text-[11px] text-slate-400">NIP: {k.nip}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-medium text-slate-800">{k.divisi}</p>
                      <p className="text-[11px] text-slate-500">{k.jabatan}</p>
                    </td>

                    <td className="py-3.5 px-4 text-slate-600">
                      <div className="flex items-center gap-1.5">
                        <Mail size={13} className="text-slate-400" />
                        <span>{k.email}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      {k.belumMelaporHariIni ? (
                        <span className="inline-flex items-center gap-1 rounded-[6px] border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-[#F59E0B]">
                          <AlertTriangle size={12} />
                          <span>Belum Melapor</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-[6px] border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-[#10B981]">
                          <CheckCircle2 size={12} />
                          <span>Sudah Melapor</span>
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <div className="inline-flex flex-col items-center">
                        <span className="font-semibold text-slate-900 tabular-nums">
                          {capaian.toFixed(1)}%
                        </span>
                        <span className={`mt-0.5 rounded-[4px] px-2 py-0.2 text-[10px] font-medium ${kategori.badgeClass}`}>
                          {kategori.label}
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          onSelectKaryawan(k)
                        }}
                        className="inline-flex items-center gap-1 rounded-[6px] border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 shadow-xs transition hover:border-[#0F9D9A] hover:text-[#0F9D9A]"
                      >
                        <span>Lihat Profil</span>
                        <ChevronRight size={14} />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 bg-slate-50/50 px-4 py-3 text-xs text-slate-500">
          Menampilkan {filtered.length} dari {karyawanList.length} karyawan terdaftar
        </div>
      </div>

      {/* Modal Tambah Karyawan */}
      {showModalTambah && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowModalTambah(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-md rounded-[8px] border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Briefcase size={18} className="text-[#0F9D9A]" />
                <h3 className="text-sm font-bold text-slate-900">
                  Tambah Data Karyawan
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModalTambah(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSimpanKaryawan} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formNama}
                  onChange={(e) => setFormNama(e.target.value)}
                  placeholder="Contoh: Muhammad Ilham"
                  className="w-full rounded-[6px] border border-slate-200 px-3 py-2 outline-none focus:border-[#0F9D9A]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  NIP Pegawai <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formNip}
                  onChange={(e) => setFormNip(e.target.value)}
                  placeholder="Contoh: 199508122020011011"
                  className="w-full rounded-[6px] border border-slate-200 px-3 py-2 outline-none focus:border-[#0F9D9A]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Divisi Kerja
                </label>
                <select
                  value={formDivisi}
                  onChange={(e) =>
                    setFormDivisi(e.target.value as KaryawanData['divisi'])
                  }
                  className="w-full rounded-[6px] border border-slate-200 bg-white px-3 py-2 outline-none focus:border-[#0F9D9A]"
                >
                  <option value="Teknologi & Informasi">Teknologi & Informasi</option>
                  <option value="Pemasaran & Bisnis">Pemasaran & Bisnis</option>
                  <option value="Operasional & SDM">Operasional & SDM</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Jabatan / Posisi
                </label>
                <input
                  type="text"
                  value={formJabatan}
                  onChange={(e) => setFormJabatan(e.target.value)}
                  placeholder="Contoh: System Analyst"
                  className="w-full rounded-[6px] border border-slate-200 px-3 py-2 outline-none focus:border-[#0F9D9A]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Email Dinas
                </label>
                <input
                  type="email"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="nama@perusahaan.co.id"
                  className="w-full rounded-[6px] border border-slate-200 px-3 py-2 outline-none focus:border-[#0F9D9A]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModalTambah(false)}
                  className="rounded-[6px] border border-slate-200 px-4 py-2 font-medium text-slate-600 hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-[6px] bg-[#0F9D9A] px-4 py-2 font-semibold text-white hover:bg-[#0c827f]"
                >
                  Simpan Karyawan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
