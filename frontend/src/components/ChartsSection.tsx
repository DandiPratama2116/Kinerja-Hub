import type { ReactNode } from 'react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { TrendingUp, BarChart2, PieChart as PieIcon } from 'lucide-react'

type TooltipValue = number | string | readonly (number | string)[] | undefined

interface TrendItem {
  name: string
  target: number
  realisasi: number
}

interface BarItem {
  nama: string
  target: number
  realisasi: number
}

interface DonutItem {
  name: string
  value: number
  color: string
  persen: number
}

interface ChartsSectionProps {
  trendData: TrendItem[]
  barData: BarItem[]
  donutData: DonutItem[]
  rightSlot?: ReactNode
}

const DONUT_COLORS = ['#10B981', '#F59E0B', '#EF4444']

export default function ChartsSection({
  trendData,
  barData,
  donutData,
  rightSlot,
}: ChartsSectionProps) {
  const totalTugasSemua = donutData.reduce((acc, curr) => acc + curr.value, 0)

  return (
    <div className="space-y-5">
      {/* Row 1: Line Chart (2/3) & Donut Chart (1/3) */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {/* 1. Grafik Garis / Area: Tren Kinerja Tim */}
        <div className="flex flex-col rounded-[8px] border border-slate-200/90 bg-white p-5 xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-slate-200 bg-[#F8FAFC] text-[#0F9D9A]">
                <TrendingUp size={16} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Tren Kinerja Tim
                </h3>
                <p className="text-[11px] text-slate-500">
                  Perbandingan target tugas vs realisasi pencapaian
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F9D9A]" />
                <span className="font-medium text-slate-600">Realisasi</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0B2545]" />
                <span className="font-medium text-slate-600">Target</span>
              </div>
            </div>
          </div>

          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={trendData}
                margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="colorRealisasi"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#0F9D9A" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#0F9D9A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#F1F5F9"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#E2E8F0' }}
                  dy={6}
                />
                <YAxis
                  width={42}
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    fontFamily: 'Poppins',
                    fontSize: '12px',
                    borderRadius: '8px',
                    borderColor: '#E2E8F0',
                    boxShadow: '0 4px 12px rgba(15,23,42,0.06)',
                  }}
                  formatter={(val: TooltipValue) => [`${val ?? 0} tugas`, '']}
                />
                <Area
                  type="monotone"
                  dataKey="realisasi"
                  name="Realisasi"
                  stroke="#0F9D9A"
                  strokeWidth={2.2}
                  fillOpacity={1}
                  fill="url(#colorRealisasi)"
                />
                <Area
                  type="monotone"
                  dataKey="target"
                  name="Target"
                  stroke="#0B2545"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  fill="none"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. Grafik Donut: Status Tugas Tim */}
        <div className="flex flex-col justify-between rounded-[8px] border border-slate-200/90 bg-white p-5">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-slate-200 bg-[#F8FAFC] text-[#0B2545]">
              <PieIcon size={16} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Status Tugas Tim
              </h3>
              <p className="text-[11px] text-slate-500">
                Komposisi penyelesaian beban kerja
              </p>
            </div>
          </div>

          <div className="relative my-2 flex h-44 items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={74}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {donutData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={DONUT_COLORS[index % DONUT_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    fontFamily: 'Poppins',
                    fontSize: '12px',
                    borderRadius: '8px',
                    borderColor: '#E2E8F0',
                  }}
                  formatter={(val: TooltipValue) => [
                    `${val ?? 0} tugas`,
                    'Jumlah',
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Donut Center Summary */}
            <div className="pointer-events-none absolute text-center">
              <span className="block text-xl font-bold leading-tight tabular-nums text-slate-900">
                {totalTugasSemua}
              </span>
              <span className="block text-[10px] text-slate-400">
                Total Tugas
              </span>
            </div>
          </div>

          {/* Donut Legend */}
          <div className="space-y-2 border-t border-slate-100 pt-3">
            {donutData.map((item, idx) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: DONUT_COLORS[idx] }}
                  />
                  <span className="font-medium text-slate-600">
                    {item.name}
                  </span>
                </div>
                <div className="text-right tabular-nums">
                  <span className="font-semibold text-slate-900">
                    {item.value}
                  </span>
                  <span className="ml-1.5 text-[11px] text-slate-400">
                    ({item.persen.toFixed(1)}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Bar Chart (2/3) & Optional Right Slot e.g. Belum Melapor (1/3) */}
      <div
        className={`grid grid-cols-1 gap-5 ${
          rightSlot ? 'xl:grid-cols-3' : ''
        }`}
      >
        <div
          className={`flex flex-col rounded-[8px] border border-slate-200/90 bg-white p-5 ${
            rightSlot ? 'xl:col-span-2' : ''
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-[6px] border border-slate-200 bg-[#F8FAFC] text-[#0F9D9A]">
                <BarChart2 size={16} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Target vs Realisasi Tiap Karyawan
                </h3>
                <p className="text-[11px] text-slate-500">
                  Perbandingan pencapaian target antar individu
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#CBD5E1]" />
                <span className="font-medium text-slate-600">Target</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#0F9D9A]" />
                <span className="font-medium text-slate-600">Realisasi</span>
              </div>
            </div>
          </div>

          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={barData}
                margin={{ top: 10, right: 12, left: 0, bottom: 4 }}
                barGap={4}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#F1F5F9"
                  vertical={false}
                />
                <XAxis
                  dataKey="nama"
                  stroke="#64748B"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#E2E8F0' }}
                  interval={0}
                  dy={6}
                />
                <YAxis
                  width={42}
                  stroke="#94A3B8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#F8FAFC' }}
                  contentStyle={{
                    fontFamily: 'Poppins',
                    fontSize: '12px',
                    borderRadius: '8px',
                    borderColor: '#E2E8F0',
                    boxShadow: '0 4px 12px rgba(15,23,42,0.06)',
                  }}
                  formatter={(val: TooltipValue) => [`${val ?? 0} tugas`, '']}
                />
                <Bar
                  dataKey="target"
                  name="Target"
                  fill="#CBD5E1"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={22}
                />
                <Bar
                  dataKey="realisasi"
                  name="Realisasi"
                  fill="#0F9D9A"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={22}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {rightSlot && <div className="xl:col-span-1">{rightSlot}</div>}
      </div>
    </div>
  )
}
