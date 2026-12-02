import { useState } from 'react'
import { AlertCircle, Send, Check, Clock, CheckCircle2 } from 'lucide-react'
import type { KaryawanData } from '../data/mockKinerja'

interface KaryawanBelumMelaporProps {
  karyawanList: KaryawanData[]
}

export default function KaryawanBelumMelapor({
  karyawanList,
}: KaryawanBelumMelaporProps) {
  const belumMelapor = karyawanList.filter((k) => k.belumMelaporHariIni)
  const [remindedIds, setRemindedIds] = useState<{ [id: string]: boolean }>({})

  const handleKirimPengingat = (id: string) => {
    setRemindedIds((prev) => ({ ...prev, [id]: true }))
  }

  const handleKirimSemua = () => {
    const updated: { [id: string]: boolean } = {}
    belumMelapor.forEach((k) => {
      updated[k.id] = true
    })
    setRemindedIds(updated)
  }

  const semuaSudahDiingatkan =
    belumMelapor.length > 0 && belumMelapor.every((k) => remindedIds[k.id])

  return (
    <div className="flex h-full flex-col justify-between rounded-[8px] border border-slate-200/90 bg-white p-5">
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-amber-200 bg-amber-50 text-[#F59E0B]">
              <AlertCircle size={16} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  Belum Melapor
                </h3>
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                  {belumMelapor.length}
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Rekapitulasi harian hari ini
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          {belumMelapor.map((karyawan) => {
            const isSent = remindedIds[karyawan.id]

            return (
              <div
                key={karyawan.id}
                className="flex items-center justify-between gap-3 rounded-[8px] border border-slate-200/70 bg-[#F8FAFC] p-3 transition hover:border-slate-300"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#0B2545] text-[11px] font-semibold text-white">
                    {karyawan.fotoInisial}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-900">
                      {karyawan.nama}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      {karyawan.divisi}
                    </p>
                    <div className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400">
                      <Clock size={10} />
                      <span>
                        Aktif: {karyawan.jamAktifTerakhir || '09:00 WIB'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  {isSent ? (
                    <span className="inline-flex items-center gap-1 rounded-[6px] border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-[#10B981]">
                      <Check size={12} />
                      <span>Terkirim</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleKirimPengingat(karyawan.id)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-[6px] border border-[#0F9D9A] bg-white px-2.5 py-1 text-[11px] font-medium text-[#0F9D9A] transition hover:bg-[#0F9D9A] hover:text-white active:scale-95"
                    >
                      <Send size={12} />
                      <span>Ingatkan</span>
                    </button>
                  )}
                </div>
              </div>
            )
          })}

          {belumMelapor.length === 0 && (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <CheckCircle2 size={28} className="mb-2 text-[#10B981]" />
              <p className="text-xs font-semibold text-slate-700">
                Semua staf sudah melapor
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Tidak ada laporan harian yang tertunda.
              </p>
            </div>
          )}
        </div>
      </div>

      {belumMelapor.length > 0 && (
        <div className="mt-4 border-t border-slate-100 pt-3">
          <button
            type="button"
            disabled={semuaSudahDiingatkan}
            onClick={handleKirimSemua}
            className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-[6px] border border-slate-200 bg-[#F8FAFC] py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-default disabled:opacity-60"
          >
            {semuaSudahDiingatkan ? (
              <>
                <Check size={14} className="text-[#10B981]" />
                <span>Semua Pengingat Terkirim</span>
              </>
            ) : (
              <>
                <Send size={13} />
                <span>Kirim Pengingat ke Semua ({belumMelapor.length})</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  )
}
