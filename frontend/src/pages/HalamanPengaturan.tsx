import { useState } from 'react'
import {
  Sliders,
  Clock,
  User,
  Check,
  Save,
  RotateCcw,
} from 'lucide-react'
import type { PengaturanSistem } from '../data/mockKinerja'
import { DEFAULT_PENGATURAN } from '../data/mockKinerja'

interface HalamanPengaturanProps {
  pengaturan: PengaturanSistem
  onSavePengaturan: (baru: PengaturanSistem) => void
}

export default function HalamanPengaturan({
  pengaturan,
  onSavePengaturan,
}: HalamanPengaturanProps) {
  const [formData, setFormData] = useState<PengaturanSistem>(pengaturan)
  const [savedSuccess, setSavedSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSavePengaturan(formData)
    setSavedSuccess(true)
    setTimeout(() => {
      setSavedSuccess(false)
    }, 3000)
  }

  const handleReset = () => {
    setFormData(DEFAULT_PENGATURAN)
    onSavePengaturan(DEFAULT_PENGATURAN)
    setSavedSuccess(true)
    setTimeout(() => {
      setSavedSuccess(false)
    }, 3000)
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Pengaturan Sistem & Evaluasi Kinerja
          </h2>
          <p className="text-xs text-slate-500">
            Konfigurasi ambang batas penilaian kinerja, jadwal cut-off pelaporan, dan profil penanggung jawab
          </p>
        </div>

        {savedSuccess && (
          <div className="inline-flex items-center gap-1.5 rounded-[6px] border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#10B981]">
            <Check size={14} />
            <span>Pengaturan berhasil disimpan!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 1. Kategori Kinerja */}
        <div className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Sliders size={18} className="text-[#0F9D9A]" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                1. Standar Ambang Batas Kategori Kinerja
              </h3>
              <p className="text-[11px] text-slate-400">
                Tentukan persentase capaian minimum untuk masing-masing predikat evaluasi
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Sangat Baik (Minimum %)
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="80"
                  max="100"
                  value={formData.ambangSangatBaik}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      ambangSangatBaik: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-[6px] border border-slate-200 px-3 py-2 outline-none focus:border-[#0F9D9A] font-semibold text-slate-800"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">%</span>
              </div>
              <p className="mt-1 text-[10px] text-emerald-600">Predikat Sangat Baik (Badge Hijau)</p>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Baik (Minimum %)
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="65"
                  max="89"
                  value={formData.ambangBaik}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      ambangBaik: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-[6px] border border-slate-200 px-3 py-2 outline-none focus:border-[#0F9D9A] font-semibold text-slate-800"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">%</span>
              </div>
              <p className="mt-1 text-[10px] text-teal-600">Predikat Baik (Badge Teal)</p>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Cukup (Minimum %)
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="50"
                  max="74"
                  value={formData.ambangCukup}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      ambangCukup: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-[6px] border border-slate-200 px-3 py-2 outline-none focus:border-[#0F9D9A] font-semibold text-slate-800"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">%</span>
              </div>
              <p className="mt-1 text-[10px] text-amber-600">Kurang dari nilai ini otomatis predikat Kurang</p>
            </div>
          </div>
        </div>

        {/* 2. Jadwal & Pelaporan Harian */}
        <div className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Clock size={18} className="text-[#0B2545]" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                2. Waktu Pelaporan Harian & Pengingat Otomatis
              </h3>
              <p className="text-[11px] text-slate-400">
                Atur jadwal batas pengumpulan laporan kinerja staf setiap hari kerja
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Batas Akhir Pelaporan (Cut-off Time)
              </label>
              <input
                type="time"
                value={formData.jamBatasLaporan}
                onChange={(e) =>
                  setFormData({ ...formData, jamBatasLaporan: e.target.value })
                }
                className="w-full rounded-[6px] border border-slate-200 px-3 py-2 outline-none focus:border-[#0F9D9A] font-medium"
              />
              <p className="mt-1 text-[10px] text-slate-400">
                Staf yang belum submit setelah jam ini masuk status &quot;Belum Melapor&quot;.
              </p>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Satuan Ukuran Target Kerja
              </label>
              <input
                type="text"
                value={formData.satuanTarget}
                onChange={(e) =>
                  setFormData({ ...formData, satuanTarget: e.target.value })
                }
                className="w-full rounded-[6px] border border-slate-200 px-3 py-2 outline-none focus:border-[#0F9D9A] font-medium"
              />
              <p className="mt-1 text-[10px] text-slate-400">
                Bawaan sistem: &quot;tugas&quot; (sesuai spesifikasi).
              </p>
            </div>

            <div className="sm:col-span-2 pt-2">
              <label className="flex items-center gap-2.5 cursor-pointer text-xs select-none">
                <input
                  type="checkbox"
                  checked={formData.pengingatOtomatis}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      pengingatOtomatis: e.target.checked,
                    })
                  }
                  className="h-4 w-4 rounded border-slate-300 text-[#0F9D9A] focus:ring-[#0F9D9A]"
                />
                <span className="font-semibold text-slate-800">
                  Aktifkan Notifikasi Pengingat Otomatis pada pukul 16:00 WIB
                </span>
              </label>
              <p className="ml-6 text-[11px] text-slate-500">
                Sistem akan secara otomatis membunyikan notifikasi dan menandai staf yang belum submit laporan.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Profil Akun Atasan */}
        <div className="rounded-[8px] border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <User size={18} className="text-[#0F9D9A]" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                3. Identitas Penanggung Jawab (Atasan)
              </h3>
              <p className="text-[11px] text-slate-400">
                Data penandatangan laporan rekapitulasi dan pengesahan evaluasi
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Nama Lengkap & Gelar
              </label>
              <input
                type="text"
                value={formData.atasanNama}
                onChange={(e) =>
                  setFormData({ ...formData, atasanNama: e.target.value })
                }
                className="w-full rounded-[6px] border border-slate-200 px-3 py-2 outline-none focus:border-[#0F9D9A] font-semibold text-slate-900"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                NIP Pegawai
              </label>
              <input
                type="text"
                value={formData.atasanNip}
                onChange={(e) =>
                  setFormData({ ...formData, atasanNip: e.target.value })
                }
                className="w-full rounded-[6px] border border-slate-200 px-3 py-2 outline-none focus:border-[#0F9D9A]"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Jabatan Struktural
              </label>
              <input
                type="text"
                value={formData.atasanJabatan}
                onChange={(e) =>
                  setFormData({ ...formData, atasanJabatan: e.target.value })
                }
                className="w-full rounded-[6px] border border-slate-200 px-3 py-2 outline-none focus:border-[#0F9D9A]"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Email Dinas Resmi
              </label>
              <input
                type="email"
                value={formData.atasanEmail}
                onChange={(e) =>
                  setFormData({ ...formData, atasanEmail: e.target.value })
                }
                className="w-full rounded-[6px] border border-slate-200 px-3 py-2 outline-none focus:border-[#0F9D9A]"
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 active:scale-95"
          >
            <RotateCcw size={14} />
            <span>Kembalikan Bawaan</span>
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#0F9D9A] px-5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0c827f] active:scale-95"
          >
            <Save size={15} />
            <span>Simpan Perubahan Pengaturan</span>
          </button>
        </div>
      </form>
    </div>
  )
}
