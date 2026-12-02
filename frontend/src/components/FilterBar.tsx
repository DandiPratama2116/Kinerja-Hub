import { Calendar, Filter, RotateCcw } from 'lucide-react'
import { DIVISI_OPTIONS } from '../data/mockKinerja'
import type { DivisiType, PeriodeFilterState } from '../data/mockKinerja'

interface FilterBarProps {
  filter: PeriodeFilterState
  onChangeFilter: (newFilter: PeriodeFilterState) => void
  onReset: () => void
}

const MODES: PeriodeFilterState['mode'][] = [
  'Harian',
  'Bulanan',
  'Tahunan',
  'Rentang Tanggal',
]

export default function FilterBar({
  filter,
  onChangeFilter,
  onReset,
}: FilterBarProps) {
  const setMode = (mode: PeriodeFilterState['mode']) => {
    onChangeFilter({ ...filter, mode })
  }

  const setDivisi = (divisi: DivisiType) => {
    onChangeFilter({ ...filter, divisi })
  }

  return (
    <div className="rounded-[8px] border border-slate-200/90 bg-white px-4 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Left: Periode Mode Tabs */}
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Periode
          </span>
          <div className="flex h-9 items-center gap-1 rounded-[8px] border border-slate-200/80 bg-[#F8FAFC] p-1">
            {MODES.map((mode) => {
              const isActive = filter.mode === mode
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setMode(mode)}
                  className={`h-7 rounded-[6px] px-3 text-xs transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0B2545] text-white font-semibold'
                      : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-200/50'
                  }`}
                >
                  {mode}
                </button>
              )
            })}
          </div>
        </div>

        {/* Right: Dynamic Sub-Selector & Divisi Selector */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Sub-selector based on selected mode */}
          {filter.mode === 'Harian' && (
            <div className="relative flex items-center">
              <Calendar
                size={15}
                className="pointer-events-none absolute left-3 text-slate-400"
              />
              <select
                aria-label="Pilih Tanggal"
                value={filter.tanggalKey}
                onChange={(e) =>
                  onChangeFilter({ ...filter, tanggalKey: e.target.value })
                }
                className="h-9 rounded-[8px] border border-slate-200 bg-white pl-8 pr-3 text-xs font-medium text-slate-700 outline-none focus:border-[#0F9D9A]"
              >
                <option value="2026-12-01">01 Des 2026 (Hari Ini)</option>
                <option value="2026-11-30">30 Nov 2026 (Kemarin)</option>
                <option value="2026-11-29">29 Nov 2026</option>
                <option value="2026-11-28">28 Nov 2026</option>
              </select>
            </div>
          )}

          {filter.mode === 'Bulanan' && (
            <div className="relative flex items-center">
              <Calendar
                size={15}
                className="pointer-events-none absolute left-3 text-slate-400"
              />
              <select
                aria-label="Pilih Bulan"
                value={filter.bulanKey}
                onChange={(e) =>
                  onChangeFilter({ ...filter, bulanKey: e.target.value })
                }
                className="h-9 rounded-[8px] border border-slate-200 bg-white pl-8 pr-3 text-xs font-medium text-slate-700 outline-none focus:border-[#0F9D9A]"
              >
                <option value="2026-11">November 2026</option>
                <option value="2026-10">Oktober 2026</option>
                <option value="2026-09">September 2026</option>
              </select>
            </div>
          )}

          {filter.mode === 'Tahunan' && (
            <div className="relative flex items-center">
              <Calendar
                size={15}
                className="pointer-events-none absolute left-3 text-slate-400"
              />
              <select
                aria-label="Pilih Tahun"
                value={filter.tahunKey}
                onChange={(e) =>
                  onChangeFilter({ ...filter, tahunKey: e.target.value })
                }
                className="h-9 rounded-[8px] border border-slate-200 bg-white pl-8 pr-3 text-xs font-medium text-slate-700 outline-none focus:border-[#0F9D9A]"
              >
                <option value="2026">Tahun 2026 (Berjalan)</option>
                <option value="2025">Tahun 2025</option>
                <option value="2024">Tahun 2024</option>
              </select>
            </div>
          )}

          {filter.mode === 'Rentang Tanggal' && (
            <div className="flex items-center gap-2">
              <input
                type="date"
                aria-label="Tanggal Mulai"
                value={filter.rentangMulai}
                onChange={(e) =>
                  onChangeFilter({ ...filter, rentangMulai: e.target.value })
                }
                className="h-9 rounded-[8px] border border-slate-200 bg-white px-2.5 text-xs text-slate-700 outline-none focus:border-[#0F9D9A]"
              />
              <span className="text-xs text-slate-400">s/d</span>
              <input
                type="date"
                aria-label="Tanggal Selesai"
                value={filter.rentangSelesai}
                onChange={(e) =>
                  onChangeFilter({ ...filter, rentangSelesai: e.target.value })
                }
                className="h-9 rounded-[8px] border border-slate-200 bg-white px-2.5 text-xs text-slate-700 outline-none focus:border-[#0F9D9A]"
              />
            </div>
          )}

          {/* Divisi Dropdown */}
          <div className="relative flex items-center">
            <Filter
              size={15}
              className="pointer-events-none absolute left-3 text-slate-400"
            />
            <select
              aria-label="Filter Divisi"
              value={filter.divisi}
              onChange={(e) => setDivisi(e.target.value as DivisiType)}
              className="h-9 rounded-[8px] border border-slate-200 bg-white pl-8 pr-3 text-xs font-medium text-slate-700 outline-none focus:border-[#0F9D9A]"
            >
              {DIVISI_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Reset Filter Button */}
          <button
            type="button"
            onClick={onReset}
            title="Reset Filter"
            className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-slate-200 bg-[#F8FAFC] px-3 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 active:scale-95 cursor-pointer"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  )
}
