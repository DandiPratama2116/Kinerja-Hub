import {
  Users,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Percent,
  FileCheck2,
  ArrowRight,
} from 'lucide-react'

interface StatCardsProps {
  totalKaryawan: number
  totalTugasSelesai: number
  rataRataCapaian: number
  laporanMenunggu: number
  persenSelesaiDelta: number
  persenCapaianDelta: number
  onTinjauLaporan?: () => void
}

export default function StatCards({
  totalKaryawan,
  totalTugasSelesai,
  rataRataCapaian,
  laporanMenunggu,
  persenSelesaiDelta,
  persenCapaianDelta,
  onTinjauLaporan,
}: StatCardsProps) {
  const capaianTeks =
    rataRataCapaian > 0 ? `${rataRataCapaian.toFixed(1)}%` : '-'

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {/* 1. Total Karyawan */}
      <div className="flex flex-col justify-between rounded-[8px] border border-slate-200/90 bg-white p-5">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Total Karyawan
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-slate-200 bg-[#F8FAFC] text-[#0B2545]">
              <Users size={16} />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-[26px] font-bold leading-none tracking-tight tabular-nums text-slate-900">
              {totalKaryawan}
            </span>
            <span className="text-xs text-slate-500">orang aktif</span>
          </div>
        </div>
        <div className="mt-4 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
          Sesuai filter divisi terpilih
        </div>
      </div>

      {/* 2. Tugas Selesai */}
      <div className="flex flex-col justify-between rounded-[8px] border border-slate-200/90 bg-white p-5">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Tugas Selesai
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-slate-200 bg-[#F8FAFC] text-[#0F9D9A]">
              <CheckCircle2 size={16} />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-[26px] font-bold leading-none tracking-tight tabular-nums text-slate-900">
              {totalTugasSelesai}
            </span>
            <span className="text-xs text-slate-500">tugas</span>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-2.5">
          {persenSelesaiDelta >= 0 ? (
            <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold tabular-nums text-[#10B981]">
              <TrendingUp size={13} />
              +{persenSelesaiDelta.toFixed(1)}%
            </span>
          ) : (
            <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold tabular-nums text-[#EF4444]">
              <TrendingDown size={13} />
              {persenSelesaiDelta.toFixed(1)}%
            </span>
          )}
          <span className="text-[11px] text-slate-500">
            vs periode sebelumnya
          </span>
        </div>
      </div>

      {/* 3. Rata-rata Capaian */}
      <div className="flex flex-col justify-between rounded-[8px] border border-slate-200/90 bg-white p-5">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Rata-rata Capaian
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-slate-200 bg-[#F8FAFC] text-[#0B2545]">
              <Percent size={16} />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-[26px] font-bold leading-none tracking-tight tabular-nums text-slate-900">
              {capaianTeks}
            </span>
            <span className="text-xs text-slate-500">dari target</span>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-2.5">
          {persenCapaianDelta >= 0 ? (
            <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold tabular-nums text-[#10B981]">
              <TrendingUp size={13} />
              +{persenCapaianDelta.toFixed(1)}%
            </span>
          ) : (
            <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold tabular-nums text-[#EF4444]">
              <TrendingDown size={13} />
              {persenCapaianDelta.toFixed(1)}%
            </span>
          )}
          <span className="text-[11px] text-slate-500">
            vs periode sebelumnya
          </span>
        </div>
      </div>

      {/* 4. Laporan Menunggu Tinjauan */}
      <div className="flex flex-col justify-between rounded-[8px] border border-slate-200/90 bg-white p-5">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Menunggu Tinjauan
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-slate-200 bg-[#F8FAFC] text-[#F59E0B]">
              <FileCheck2 size={16} />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-[26px] font-bold leading-none tracking-tight tabular-nums text-slate-900">
              {laporanMenunggu}
            </span>
            <span className="text-xs text-slate-500">laporan</span>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px]">
          <span className="text-slate-500">Perlu verifikasi hari ini</span>
          {onTinjauLaporan && (
            <button
              type="button"
              onClick={onTinjauLaporan}
              className="inline-flex items-center gap-1 font-semibold text-[#0F9D9A] hover:underline cursor-pointer"
            >
              <span>Tinjau</span>
              <ArrowRight size={12} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
