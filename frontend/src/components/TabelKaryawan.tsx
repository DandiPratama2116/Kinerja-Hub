import { useState } from 'react'
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronRight,
  UserCheck,
} from 'lucide-react'
import type { KaryawanData } from '../data/mockKinerja'

export interface KaryawanTableRow {
  id: string
  karyawan: KaryawanData
  nama: string
  nip: string
  jabatan: string
  divisi: string
  target: number
  realisasi: number
  capaian: number
  kategoriLabel: string
  badgeClass: string
  sparkline: number[]
}

interface TabelKaryawanProps {
  data: KaryawanTableRow[]
  onSelectKaryawan: (karyawan: KaryawanData) => void
}

type SortField = 'nama' | 'divisi' | 'target' | 'realisasi' | 'capaian'
type SortOrder = 'asc' | 'desc'

function MiniSparkline({ points }: { points: number[] }) {
  if (!points || points.length === 0) return <span>-</span>
  const min = Math.min(...points)
  const max = Math.max(...points)
  const range = max - min || 1
  const width = 80
  const height = 24
  const padding = 2

  const coordinates = points.map((val, idx) => {
    const x = padding + (idx / (points.length - 1)) * (width - 2 * padding)
    const y =
      height - padding - ((val - min) / range) * (height - 2 * padding)
    return `${x},${y}`
  })

  const pathD = `M ${coordinates.join(' L ')}`

  return (
    <svg width={width} height={height} className="overflow-visible inline-block">
      <path
        d={pathD}
        fill="none"
        stroke="#0F9D9A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Last point dot */}
      {coordinates.length > 0 && (
        <circle
          cx={coordinates[coordinates.length - 1].split(',')[0]}
          cy={coordinates[coordinates.length - 1].split(',')[1]}
          r="2.5"
          fill="#0B2545"
        />
      )}
    </svg>
  )
}

export default function TabelKaryawan({
  data,
  onSelectKaryawan,
}: TabelKaryawanProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [kategoriFilter, setKategoriFilter] = useState<string>('Semua')
  const [sortField, setSortField] = useState<SortField>('capaian')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')

  // Filter
  const filtered = data.filter((row) => {
    const matchSearch =
      row.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.nip.includes(searchTerm) ||
      row.divisi.toLowerCase().includes(searchTerm.toLowerCase())

    const matchKategori =
      kategoriFilter === 'Semua' || row.kategoriLabel === kategoriFilter

    return matchSearch && matchKategori
  })

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    let comparison: number
    if (sortField === 'nama') {
      comparison = a.nama.localeCompare(b.nama)
    } else if (sortField === 'divisi') {
      comparison = a.divisi.localeCompare(b.divisi)
    } else {
      comparison = a[sortField] - b[sortField]
    }
    return sortOrder === 'asc' ? comparison : -comparison
  })

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortOrder('desc')
    }
  }

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown size={13} className="text-slate-300" />
    }
    return sortOrder === 'asc' ? (
      <ArrowUp size={13} className="text-[#0F9D9A]" />
    ) : (
      <ArrowDown size={13} className="text-[#0F9D9A]" />
    )
  }

  return (
    <div className="overflow-hidden rounded-[8px] border border-slate-200/90 bg-white">
      {/* Header filter & controls */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Daftar Kinerja Individu Karyawan
          </h3>
          <p className="mt-0.5 text-[11px] text-slate-500">
            Klik pada baris atau nama karyawan untuk melihat panel detail grafik dan riwayat
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Table Search */}
          <div className="relative">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari dalam tabel..."
              className="h-9 w-48 rounded-[6px] border border-slate-200 bg-[#F8FAFC] pl-8 pr-3 text-xs text-slate-800 outline-none transition focus:border-[#0F9D9A] focus:bg-white sm:w-56"
            />
          </div>

          {/* Kategori Filter */}
          <select
            aria-label="Filter Kategori Kinerja"
            value={kategoriFilter}
            onChange={(e) => setKategoriFilter(e.target.value)}
            className="h-9 rounded-[6px] border border-slate-200 bg-[#F8FAFC] px-3 text-xs font-medium text-slate-700 outline-none focus:border-[#0F9D9A] focus:bg-white"
          >
            <option value="Semua">Semua Kategori</option>
            <option value="Sangat Baik">Sangat Baik (≥90%)</option>
            <option value="Baik">Baik (75 - &lt;90%)</option>
            <option value="Cukup">Cukup (60 - &lt;75%)</option>
            <option value="Kurang">Kurang (&lt;60%)</option>
          </select>
        </div>
      </div>

      {/* Table Data */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 font-semibold text-slate-600">
              <th
                onClick={() => handleSort('nama')}
                className="cursor-pointer py-3.5 px-4 transition hover:bg-slate-100"
              >
                <div className="flex items-center gap-1.5">
                  <span>Nama Karyawan</span>
                  {renderSortIcon('nama')}
                </div>
              </th>
              <th
                onClick={() => handleSort('divisi')}
                className="cursor-pointer py-3.5 px-4 transition hover:bg-slate-100"
              >
                <div className="flex items-center gap-1.5">
                  <span>Divisi</span>
                  {renderSortIcon('divisi')}
                </div>
              </th>
              <th
                onClick={() => handleSort('target')}
                className="cursor-pointer py-3.5 px-4 text-right transition hover:bg-slate-100"
              >
                <div className="flex items-center justify-end gap-1.5">
                  <span>Target</span>
                  {renderSortIcon('target')}
                </div>
              </th>
              <th
                onClick={() => handleSort('realisasi')}
                className="cursor-pointer py-3.5 px-4 text-right transition hover:bg-slate-100"
              >
                <div className="flex items-center justify-end gap-1.5">
                  <span>Realisasi</span>
                  {renderSortIcon('realisasi')}
                </div>
              </th>
              <th
                onClick={() => handleSort('capaian')}
                className="cursor-pointer py-3.5 px-4 text-right transition hover:bg-slate-100"
              >
                <div className="flex items-center justify-end gap-1.5">
                  <span>Capaian</span>
                  {renderSortIcon('capaian')}
                </div>
              </th>
              <th className="py-3.5 px-4 text-center">Tren</th>
              <th className="py-3.5 px-4 text-center">Kategori</th>
              <th className="py-3.5 px-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {sorted.map((row) => {
              const capaianFormatted =
                row.target > 0 ? `${row.capaian.toFixed(1)}%` : '-'
              const progressWidth = Math.min(row.capaian, 100)

              return (
                <tr
                  key={row.id}
                  onClick={() => onSelectKaryawan(row.karyawan)}
                  className="cursor-pointer transition hover:bg-slate-50/90 group"
                >
                  {/* Nama & NIP */}
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-slate-100 text-xs font-semibold text-[#0B2545] border border-slate-200">
                        {row.karyawan.fotoInisial}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 group-hover:text-[#0F9D9A] transition-colors">
                          {row.nama}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          NIP: {row.nip} • {row.jabatan}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Divisi */}
                  <td className="py-3 px-4 text-slate-600">{row.divisi}</td>

                  {/* Target (tugas) */}
                  <td className="py-3 px-4 text-right font-medium tabular-nums text-slate-600">
                    {row.target > 0 ? `${row.target} tugas` : '-'}
                  </td>

                  {/* Realisasi (tugas) */}
                  <td className="py-3 px-4 text-right font-medium tabular-nums text-slate-900">
                    {row.realisasi > 0 ? `${row.realisasi} tugas` : '-'}
                  </td>

                  {/* Capaian (%) */}
                  <td className="py-3 px-4 text-right font-semibold tabular-nums text-slate-900">
                    <div className="flex flex-col items-end gap-1">
                      <span>{capaianFormatted}</span>
                      {row.target > 0 && (
                        <div className="h-1.5 w-16 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              row.capaian >= 90
                                ? 'bg-[#10B981]'
                                : row.capaian >= 75
                                  ? 'bg-[#0F9D9A]'
                                  : row.capaian >= 60
                                    ? 'bg-[#F59E0B]'
                                    : 'bg-[#EF4444]'
                            }`}
                            style={{ width: `${progressWidth}%` }}
                          />
                        </div>
                      )}
                    </div>
                  </td>

                  {/* Tren Mini Sparkline */}
                  <td className="py-3 px-4 text-center">
                    <MiniSparkline points={row.sparkline} />
                  </td>

                  {/* Kategori Badge */}
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-block rounded-[6px] px-2.5 py-1 text-[11px] font-medium ${row.badgeClass}`}
                    >
                      {row.kategoriLabel}
                    </span>
                  </td>

                  {/* Aksi */}
                  <td className="py-3 px-4 text-center">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onSelectKaryawan(row.karyawan)
                      }}
                      className="inline-flex items-center gap-1 rounded-[6px] border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 shadow-xs transition hover:border-[#0F9D9A] hover:text-[#0F9D9A] active:scale-95"
                    >
                      <span>Detail</span>
                      <ChevronRight size={14} />
                    </button>
                  </td>
                </tr>
              )
            })}

            {sorted.length === 0 && (
              <tr>
                <td colSpan={8} className="py-12 text-center text-slate-400">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <UserCheck size={28} className="text-slate-300" />
                    <p className="text-sm font-medium">Tidak ada data karyawan yang cocok.</p>
                    <p className="text-xs">Coba sesuaikan kata kunci pencarian atau filter kategori.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer info counter */}
      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/50 px-5 py-3 text-xs text-slate-500">
        <span>
          Menampilkan {sorted.length} dari {data.length} karyawan
        </span>
        <span className="text-[11px] text-slate-400">
          Standar perhitungan: Capaian = Total Realisasi / Total Target x 100
        </span>
      </div>
    </div>
  )
}
