import { useState, useRef, useEffect } from 'react'
import { Search, Bell, Check, Clock, AlertTriangle, LogOut, X } from 'lucide-react'

interface TopbarProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  activeMenuTitle?: string
  activeMenuSubtitle?: string
  atasanNama?: string
  atasanJabatan?: string
  onKlikNotifikasiLaporan?: () => void
  onLogout?: () => void
}

interface NotificationItem {
  id: string
  judul: string
  waktu: string
  tipe: 'info' | 'peringatan' | 'sukses'
  dibaca: boolean
  targetMenu?: 'laporan' | 'karyawan'
}

export default function Topbar({
  searchQuery,
  onSearchChange,
  activeMenuTitle = 'Rekap Kinerja Karyawan',
  activeMenuSubtitle = 'Pantau perkembangan hasil kerja staf harian, bulanan, dan tahunan',
  atasanNama = 'Bambang Hartono, S.T., M.M.',
  atasanJabatan = 'Kepala Divisi Operasional',
  onKlikNotifikasiLaporan,
  onLogout,
}: TopbarProps) {
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'N-1',
      judul: '3 laporan harian staf menunggu tinjauan dan persetujuan Anda hari ini.',
      waktu: '10 menit yang lalu',
      tipe: 'peringatan',
      dibaca: false,
      targetMenu: 'laporan',
    },
    {
      id: 'N-2',
      judul: 'Farhan Akbar & Dimas Nugraha belum mengirimkan laporan harian.',
      waktu: '25 menit yang lalu',
      tipe: 'peringatan',
      dibaca: false,
      targetMenu: 'karyawan',
    },
    {
      id: 'N-3',
      judul: 'Rekapitulasi target Q4 Divisi Teknologi & Informasi mencapai 95.2%.',
      waktu: '1 jam yang lalu',
      tipe: 'sukses',
      dibaca: false,
    },
  ])

  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const unreadCount = notifications.filter((n) => !n.dibaca).length

  const tandaiSemuaDibaca = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, dibaca: true })))
  }

  const inisialAtasan = atasanNama
    .split(' ')
    .filter((w) => !w.includes('.'))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase() || 'BH'

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/90 bg-white/95 px-6 backdrop-blur-xs">
      {/* Dynamic Title & Subtitle */}
      <div>
        <h1 className="text-[15px] font-semibold text-slate-900 leading-tight">
          {activeMenuTitle}
        </h1>
        <p className="text-[11px] text-slate-500 mt-0.5">
          {activeMenuSubtitle}
        </p>
      </div>

      {/* Right Actions: Search, Notification, Profile */}
      <div className="flex items-center gap-3.5">
        {/* Search Input */}
        <div className="relative w-64 lg:w-72">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search size={15} />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari nama karyawan atau NIP..."
            className="h-9 w-full rounded-[8px] border border-slate-200 bg-[#F8FAFC] pl-9 pr-8 text-xs text-slate-800 transition placeholder:text-slate-400 focus:border-[#0F9D9A] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Hapus pencarian"
              className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-400 hover:text-slate-600"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Notifications Popover */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setShowNotifications(!showNotifications)}
            title="Daftar Notifikasi"
            aria-label="Daftar Notifikasi"
            className="relative flex h-9 w-9 items-center justify-center rounded-[8px] border border-slate-200 text-slate-600 transition hover:bg-slate-50"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#EF4444] text-[9px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-[8px] border border-slate-200 bg-white p-3 shadow-lg z-50">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-semibold text-slate-800">
                  Notifikasi ({unreadCount} baru)
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={tandaiSemuaDibaca}
                    className="text-[11px] font-medium text-[#0F9D9A] hover:underline"
                  >
                    Tandai dibaca
                  </button>
                )}
              </div>

              <div className="mt-2 divide-y divide-slate-100 max-h-64 overflow-y-auto">
                {notifications.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (item.targetMenu === 'laporan' && onKlikNotifikasiLaporan) {
                        onKlikNotifikasiLaporan()
                        setShowNotifications(false)
                      }
                    }}
                    className={`py-2 text-xs cursor-pointer ${!item.dibaca ? 'bg-slate-50/80 -mx-1 px-1 rounded' : ''} hover:bg-slate-100/70`}
                  >
                    <div className="flex items-start gap-2">
                      {item.tipe === 'peringatan' ? (
                        <AlertTriangle
                          size={14}
                          className="mt-0.5 shrink-0 text-[#EF4444]"
                        />
                      ) : item.tipe === 'sukses' ? (
                        <Check
                          size={14}
                          className="mt-0.5 shrink-0 text-[#10B981]"
                        />
                      ) : (
                        <Clock
                          size={14}
                          className="mt-0.5 shrink-0 text-[#0F9D9A]"
                        />
                      )}
                      <div>
                        <p className="leading-snug text-slate-700">{item.judul}</p>
                        <span className="text-[10px] text-slate-400">
                          {item.waktu}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="h-7 w-px bg-slate-200" />

        {/* Atasan Profile */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#0B2545] text-xs font-semibold text-white">
            {inisialAtasan}
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold leading-tight text-slate-800">
              {atasanNama}
            </p>
            <p className="text-[11px] text-slate-500">
              {atasanJabatan}
            </p>
          </div>
          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              title="Keluar Akun"
              className="ml-1 flex h-8 w-8 items-center justify-center rounded-[6px] border border-slate-200 text-slate-400 transition hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600"
            >
              <LogOut size={16} />
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
