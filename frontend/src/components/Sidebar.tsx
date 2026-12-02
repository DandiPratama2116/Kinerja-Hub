import {
  LayoutDashboard,
  Users,
  FileText,
  PieChart,
  Settings,
  ChevronLeft,
  ChevronRight,
  Briefcase,
  LogOut,
} from 'lucide-react'

export type MenuItemId =
  | 'dashboard'
  | 'karyawan'
  | 'laporan'
  | 'rekap'
  | 'pengaturan'

interface SidebarProps {
  isExpanded: boolean
  onToggle: () => void
  activeMenu: MenuItemId
  onSelectMenu: (menu: MenuItemId) => void
  unreadLaporanCount?: number
  totalKaryawanCount?: number
  onLogout?: () => void
}

interface MenuItemConfig {
  id: MenuItemId
  label: string
  icon: typeof LayoutDashboard
  badge?: string
  badgeAlert?: boolean
}

export default function Sidebar({
  isExpanded,
  onToggle,
  activeMenu,
  onSelectMenu,
  unreadLaporanCount = 3,
  totalKaryawanCount = 10,
  onLogout,
}: SidebarProps) {
  const mainMenu: MenuItemConfig[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      id: 'karyawan',
      label: 'Karyawan',
      icon: Users,
      badge: String(totalKaryawanCount),
    },
    {
      id: 'laporan',
      label: 'Laporan Harian',
      icon: FileText,
      badge: unreadLaporanCount > 0 ? String(unreadLaporanCount) : undefined,
      badgeAlert: unreadLaporanCount > 0,
    },
    {
      id: 'rekap',
      label: 'Rekap Kinerja',
      icon: PieChart,
    },
  ]

  const systemMenu: MenuItemConfig[] = [
    {
      id: 'pengaturan',
      label: 'Pengaturan',
      icon: Settings,
    },
  ]

  const renderMenuItem = (item: MenuItemConfig) => {
    const Icon = item.icon
    const isActive = activeMenu === item.id

    return (
      <div key={item.id} className="group relative">
        <button
          type="button"
          onClick={() => onSelectMenu(item.id)}
          aria-current={isActive ? 'page' : undefined}
          className={`flex h-10 w-full cursor-pointer items-center gap-3 rounded-[8px] text-[13px] transition-colors ${
            isExpanded ? 'px-3' : 'justify-center px-0'
          } ${
            isActive
              ? 'bg-[#0F9D9A] font-semibold text-white'
              : 'font-medium text-slate-300 hover:bg-white/[0.08] hover:text-white'
          }`}
        >
          <span className="relative flex shrink-0 items-center justify-center">
            <Icon size={20} strokeWidth={1.85} />
            {!isExpanded && item.badgeAlert && (
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#F59E0B] ring-2 ring-[#0B2545]" />
            )}
          </span>

          {isExpanded && (
            <span className="truncate text-left">{item.label}</span>
          )}

          {isExpanded && item.badge && (
            <span
              className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums ${
                item.badgeAlert
                  ? 'bg-[#F59E0B] text-slate-950'
                  : isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-white/10 text-slate-300'
              }`}
            >
              {item.badge}
            </span>
          )}
        </button>

        {!isExpanded && (
          <div className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-[6px] border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
            <span>{item.label}</span>
            {item.badge && (
              <span className="ml-1.5 rounded bg-white/15 px-1.5 py-0.5 text-[10px]">
                {item.badge}
              </span>
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-30 flex flex-col border-r border-slate-800/40 bg-[#0B2545] text-slate-300 transition-all duration-300 ease-in-out ${
        isExpanded ? 'w-[260px]' : 'w-[76px]'
      }`}
    >
      {/* Floating Edge Toggle Button */}
      <button
        type="button"
        onClick={onToggle}
        title={isExpanded ? 'Tutup Sidebar' : 'Buka Sidebar'}
        aria-label={isExpanded ? 'Tutup Sidebar' : 'Buka Sidebar'}
        className="absolute -right-3 top-5 z-40 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-xs transition hover:border-[#0F9D9A] hover:text-[#0F9D9A]"
      >
        {isExpanded ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      {/* Brand Header */}
      <div
        className={`flex h-16 shrink-0 items-center border-b border-white/10 ${
          isExpanded ? 'px-4' : 'justify-center px-0'
        }`}
      >
        <button
          type="button"
          onClick={() => onSelectMenu('dashboard')}
          className="flex cursor-pointer items-center gap-3 overflow-hidden text-left focus:outline-none"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#0F9D9A] text-white">
            <Briefcase size={20} strokeWidth={1.85} />
          </div>
          {isExpanded && (
            <div className="min-w-0">
              <span className="block truncate text-[15px] font-bold tracking-tight text-white">
                Kinerja<span className="text-[#2DD4BF]">Hub</span>
              </span>
              <span className="block truncate text-[11px] text-slate-400">
                Rekap Kinerja Karyawan
              </span>
            </div>
          )}
        </button>
      </div>

      {/* Navigation Sections */}
      <div className="flex flex-1 flex-col justify-between px-3 py-5">
        <div className="space-y-5">
          {/* Primary Menu */}
          <div>
            {isExpanded && (
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400/90">
                Menu Utama
              </p>
            )}
            <nav aria-label="Menu Utama" className="space-y-1">
              {mainMenu.map(renderMenuItem)}
            </nav>
          </div>

          <div className="border-t border-white/10" />

          {/* System Menu */}
          <div>
            {isExpanded && (
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400/90">
                Sistem
              </p>
            )}
            <nav aria-label="Pengaturan Sistem" className="space-y-1">
              {systemMenu.map(renderMenuItem)}
            </nav>
          </div>
        </div>
      </div>

      {/* Clean Footer Actions */}
      <div className="shrink-0 border-t border-white/10 p-3">
        {onLogout && (
          <div className="group relative">
            <button
              type="button"
              onClick={onLogout}
              aria-label="Keluar Sistem"
              className={`flex h-10 w-full cursor-pointer items-center gap-3 rounded-[8px] text-[13px] font-medium text-slate-300 transition-colors hover:bg-rose-500/15 hover:text-rose-200 ${
                isExpanded ? 'px-3' : 'justify-center px-0'
              }`}
            >
              <LogOut size={20} strokeWidth={1.85} className="shrink-0" />
              {isExpanded && <span>Keluar Sistem</span>}
            </button>

            {!isExpanded && (
              <div className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 -translate-y-1/2 whitespace-nowrap rounded-[6px] border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
                Keluar Sistem
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  )
}
