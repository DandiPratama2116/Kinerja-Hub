import { useState, useMemo } from 'react'
import {
  Download,
  Printer,
  Calendar,
  Filter,
} from 'lucide-react'
import type { KaryawanData, DivisiType } from '../data/mockKinerja'
import { DIVISI_OPTIONS, hitungKategori } from '../data/mockKinerja'

interface HalamanRekapProps {
  karyawanList: KaryawanData[]
}

type PeriodeRekapType =
  | 'Tahun 2026 (Berjalan)'
  | 'Tahun 2025'
  | 'Tahun 2024'
  | 'Bulan November 2026'
  | 'Bulan Oktober 2026'

export default function HalamanRekap({ karyawanList }: HalamanRekapProps) {
  const [periode, setPeriode] = useState<PeriodeRekapType>('Tahun 2026 (Berjalan)')
  const [selectedDivisi, setSelectedDivisi] = useState<DivisiType>('Semua Divisi')

  // Calculate aggregated data based on selected period
  const rekapRows = useMemo(() => {
    return karyawanList
      .filter((k) => selectedDivisi === 'Semua Divisi' || k.divisi === selectedDivisi)
      .map((k) => {
        let target: number
        let realisasi: number

        if (periode === 'Tahun 2026 (Berjalan)') {
          const item = k.kinerja.tahunan['2026'] || { target: 900, realisasi: 800 }
          target = item.target
          realisasi = item.realisasi
        } else if (periode === 'Tahun 2025') {
          const item = k.kinerja.tahunan['2025'] || { target: 870, realisasi: 760 }
          target = item.target
          realisasi = item.realisasi
        } else if (periode === 'Tahun 2024') {
          const item = k.kinerja.tahunan['2024'] || { target: 840, realisasi: 720 }
          target = item.target
          realisasi = item.realisasi
        } else if (periode === 'Bulan November 2026') {
          const item = k.kinerja.bulanan['2026-11'] || { target: 80, realisasi: 72 }
          target = item.target
          realisasi = item.realisasi
        } else {
          const item = k.kinerja.bulanan['2026-10'] || { target: 78, realisasi: 69 }
          target = item.target
          realisasi = item.realisasi
        }

        const capaian = target > 0 ? (realisasi / target) * 100 : 0
        const selisih = realisasi - target
        const kategori = hitungKategori(capaian)

        return {
          id: k.id,
          nama: k.nama,
          nip: k.nip,
          jabatan: k.jabatan,
          divisi: k.divisi,
          target,
          realisasi,
          selisih,
          capaian,
          kategoriLabel: kategori.label,
          badgeClass: kategori.badgeClass,
        }
      })
      .sort((a, b) => b.capaian - a.capaian) // Sort by highest achievement
  }, [karyawanList, selectedDivisi, periode])

  // Division performance breakdown
  const divisiSummary = useMemo(() => {
    const map: { [divisi: string]: { target: number; realisasi: number; count: number } } = {
      'Teknologi & Informasi': { target: 0, realisasi: 0, count: 0 },
      'Pemasaran & Bisnis': { target: 0, realisasi: 0, count: 0 },
      'Operasional & SDM': { target: 0, realisasi: 0, count: 0 },
    }

    rekapRows.forEach((r) => {
      if (map[r.divisi]) {
        map[r.divisi].target += r.target
        map[r.divisi].realisasi += r.realisasi
        map[r.divisi].count += 1
      }
    })

    return Object.entries(map).map(([nama, data]) => {
      const capaian = data.target > 0 ? (data.realisasi / data.target) * 100 : 0
      return {
        nama,
        count: data.count,
        target: data.target,
        realisasi: data.realisasi,
        capaian,
        kategori: hitungKategori(capaian),
      }
    })
  }, [rekapRows])

  // Export to CSV
  const handleExportCSV = () => {
    const headers = [
      'Peringkat',
      'Nama Karyawan',
      'NIP',
      'Divisi',
      'Jabatan',
      'Target Tugas',
      'Realisasi Tugas',
      'Selisih',
      'Capaian (%)',
      'Kategori Kinerja',
    ]

    const csvContent = [
      headers.join(','),
      ...rekapRows.map((row, idx) =>
        [
          idx + 1,
          `"${row.nama}"`,
          `"${row.nip}"`,
          `"${row.divisi}"`,
          `"${row.jabatan}"`,
          row.target,
          row.realisasi,
          row.selisih,
          `"${row.capaian.toFixed(1)}%"`,
          `"${row.kategoriLabel}"`,
        ].join(','),
      ),
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `Rekap_Kinerja_${periode.replace(/\s+/g, '_')}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="space-y-6">
      {/* Header and Export Buttons */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Rekapitulasi Kinerja Komprehensif
          </h2>
          <p className="text-xs text-slate-500">
            Kompilasi capaian hasil kerja antar divisi dan individu untuk keperluan evaluasi manajemen
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 rounded-[8px] border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-[#0F9D9A] hover:text-[#0F9D9A] active:scale-95"
          >
            <Download size={15} />
            <span>Unduh Excel (.CSV)</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#0B2545] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-900 active:scale-95"
          >
            <Printer size={15} />
            <span>Cetak Rekap</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="rounded-[8px] border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs">
            <Calendar size={16} className="text-slate-400" />
            <span className="font-semibold text-slate-700">Periode Rekap:</span>
            <select
              aria-label="Pilih Periode Rekap"
              value={periode}
              onChange={(e) => setPeriode(e.target.value as PeriodeRekapType)}
              className="rounded-[6px] border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-700 outline-none focus:border-[#0F9D9A]"
            >
              <option value="Tahun 2026 (Berjalan)">Tahun 2026 (Berjalan)</option>
              <option value="Tahun 2025">Tahun 2025</option>
              <option value="Tahun 2024">Tahun 2024</option>
              <option value="Bulan November 2026">Bulan November 2026</option>
              <option value="Bulan Oktober 2026">Bulan Oktober 2026</option>
            </select>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <Filter size={16} className="text-slate-400" />
            <span className="font-semibold text-slate-700">Filter Divisi:</span>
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

      {/* Komparasi Antar Divisi Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {divisiSummary.map((div) => (
          <div
            key={div.nama}
            className="rounded-[8px] border border-slate-200 bg-white p-4 shadow-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span className="text-xs font-bold text-slate-900">{div.nama}</span>
              <span className={`rounded-[4px] px-2 py-0.5 text-[10px] font-semibold ${div.kategori.badgeClass}`}>
                {div.kategori.label}
              </span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <div>
                <span className="text-2xl font-bold text-slate-900">
                  {div.capaian > 0 ? `${div.capaian.toFixed(1)}%` : '-'}
                </span>
                <p className="text-[11px] text-slate-400">Rata-rata capaian</p>
              </div>
              <div className="text-right text-xs">
                <span className="font-semibold text-slate-800">{div.realisasi}</span>
                <span className="text-slate-400"> / {div.target} tugas</span>
                <p className="text-[10px] text-slate-400">{div.count} staf dinilai</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Master Rekap Table */}
      <div className="overflow-hidden rounded-[8px] border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-100 p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Tabel Master Rekapitulasi Individu ({periode})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 font-semibold text-slate-600">
                <th className="py-3 px-3 text-center w-12">No</th>
                <th className="py-3 px-4">Nama Staf & NIP</th>
                <th className="py-3 px-4">Divisi & Posisi</th>
                <th className="py-3 px-4 text-right">Target</th>
                <th className="py-3 px-4 text-right">Realisasi</th>
                <th className="py-3 px-4 text-right">Selisih</th>
                <th className="py-3 px-4 text-right">Persentase</th>
                <th className="py-3 px-4 text-center">Predikat Kinerja</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {rekapRows.map((row, idx) => (
                <tr key={row.id} className="transition hover:bg-slate-50">
                  <td className="py-3 px-3 text-center font-bold text-slate-500">
                    {idx === 0 ? (
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-100 text-amber-700 text-[10px]">
                        1
                      </span>
                    ) : (
                      idx + 1
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-slate-900">{row.nama}</p>
                    <p className="text-[11px] text-slate-400">NIP: {row.nip}</p>
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-medium text-slate-800">{row.divisi}</p>
                    <p className="text-[11px] text-slate-400">{row.jabatan}</p>
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums text-slate-600 font-medium">
                    {row.target} tugas
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums text-slate-900 font-semibold">
                    {row.realisasi} tugas
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums">
                    {row.selisih >= 0 ? (
                      <span className="text-[#10B981] font-medium">+{row.selisih}</span>
                    ) : (
                      <span className="text-[#EF4444] font-medium">{row.selisih}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right tabular-nums font-bold text-slate-900">
                    {row.capaian.toFixed(1)}%
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-block rounded-[6px] px-2.5 py-0.5 text-[11px] font-medium ${row.badgeClass}`}
                    >
                      {row.kategoriLabel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Print Sign-off Footer */}
        <div className="border-t border-slate-200 bg-slate-50/50 p-6 flex flex-col justify-between sm:flex-row gap-6 text-xs text-slate-600">
          <div>
            <p className="font-semibold text-slate-800">Catatan Rekapitulasi:</p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Data ditarik otomatis dari sistem pelaporan harian staff KinerjaHub per {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}.
            </p>
          </div>
          <div className="text-right min-w-[200px]">
            <p className="text-[11px] text-slate-400">Mengetahui & Menyetujui,</p>
            <p className="font-bold text-slate-900 mt-8">Bambang Hartono, S.T., M.M.</p>
            <p className="text-[11px] text-slate-500">Kepala Divisi Operasional</p>
          </div>
        </div>
      </div>
    </div>
  )
}
