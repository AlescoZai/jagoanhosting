import { useState } from 'react'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useDashboardDetail, useDashboardSummary } from '../hooks/useDashboard'

const MONTHS = [
  { value: '1', label: 'Januari', short: 'Jan' },
  { value: '2', label: 'Februari', short: 'Feb' },
  { value: '3', label: 'Maret', short: 'Mar' },
  { value: '4', label: 'April', short: 'Apr' },
  { value: '5', label: 'Mei', short: 'Mei' },
  { value: '6', label: 'Juni', short: 'Jun' },
  { value: '7', label: 'Juli', short: 'Jul' },
  { value: '8', label: 'Agustus', short: 'Agu' },
  { value: '9', label: 'September', short: 'Sep' },
  { value: '10', label: 'Oktober', short: 'Okt' },
  { value: '11', label: 'November', short: 'Nov' },
  { value: '12', label: 'Desember', short: 'Des' },
]

const currentYear = new Date().getFullYear()
const YEARS = Array.from({ length: 5 }, (_, i) => String(currentYear - 2 + i))
const TYPE_LABEL = { security: 'Keamanan', cleaning: 'Kebersihan' }

const formatCurrency = (amount) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)

const chartConfig = {
  income: { label: 'Pemasukan', color: 'var(--foreground)' },
  expense: { label: 'Pengeluaran', color: 'var(--muted-foreground)' },
}

export default function DashboardPage() {
  const [year, setYear] = useState(String(currentYear))
  const [month, setMonth] = useState(String(new Date().getMonth() + 1))
  const [incomeTypeFilter, setIncomeTypeFilter] = useState('all')
  const [showAllIncome, setShowAllIncome] = useState(false)
  const [showAllExpense, setShowAllExpense] = useState(false)

  const LIMIT = 10

  const { data: summary, isLoading: summaryLoading } = useDashboardSummary(year)
  const { data: detail, isLoading: detailLoading } = useDashboardDetail(month, year)

  const filteredIncomeItems = (detail?.income?.items ?? []).filter(
    (item) => incomeTypeFilter === 'all' || item.type === incomeTypeFilter
  )
  const visibleIncomeItems = showAllIncome ? filteredIncomeItems : filteredIncomeItems.slice(0, LIMIT)
  const visibleExpenseItems = showAllExpense
    ? (detail?.expense?.items ?? [])
    : (detail?.expense?.items ?? []).slice(0, LIMIT)

  const chartData = summary?.months?.map((m) => ({
    month: MONTHS[m.month - 1].short,
    income: m.income,
    expense: m.expense,
  })) ?? []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Select value={year} onValueChange={(v) => setYear(v)}>
          <SelectTrigger className="w-28">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {YEARS.map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Pemasukan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {summaryLoading ? '—' : formatCurrency(summary?.total_income ?? 0)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Pengeluaran
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {summaryLoading ? '—' : formatCurrency(summary?.total_expense ?? 0)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Saldo</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {summaryLoading ? '—' : formatCurrency(summary?.total_balance ?? 0)}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">Pemasukan vs Pengeluaran {year}</CardTitle>
        </CardHeader>
        <CardContent>
          {summaryLoading ? (
            <div className="flex h-48 items-center justify-center text-muted-foreground text-sm">
              Memuat...
            </div>
          ) : (
            <ChartContainer config={chartConfig} className="h-64 w-full">
              <BarChart data={chartData} margin={{ left: 16, right: 16 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 11 }}
                  tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value) => formatCurrency(value)}
                    />
                  }
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="income" fill="var(--color-income)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill="var(--color-expense)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>

      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <h2 className="text-sm font-semibold">Detail Bulan</h2>
          <Select value={month} onValueChange={setMonth}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MONTHS.map((m) => (
                <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <CardTitle className="text-sm font-medium">
                  Pemasukan —{' '}
                  {detailLoading ? '—' : formatCurrency(detail?.income?.total ?? 0)}
                </CardTitle>
                <div className="flex rounded-md border text-xs overflow-hidden">
                  {[
                    { value: 'all', label: 'Semua' },
                    { value: 'security', label: 'Keamanan' },
                    { value: 'cleaning', label: 'Kebersihan' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => { setIncomeTypeFilter(opt.value); setShowAllIncome(false) }}
                      className={`px-2.5 py-1 transition-colors ${
                        incomeTypeFilter === opt.value
                          ? 'bg-foreground text-background'
                          : 'hover:bg-muted'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>No. Rumah</TableHead>
                    <TableHead>Penghuni</TableHead>
                    <TableHead>Jenis</TableHead>
                    <TableHead className="text-right">Nominal</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {detailLoading ? (
                    <TableRow>
                      <TableCell colSpan={4} className="h-20 text-center text-muted-foreground">
                        Memuat...
                      </TableCell>
                    </TableRow>
                  ) : filteredIncomeItems.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="h-20 text-center text-muted-foreground">
                        Tidak ada pemasukan.
                      </TableCell>
                    </TableRow>
                  ) : (
                    visibleIncomeItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.house_number}</TableCell>
                        <TableCell>{item.resident_name}</TableCell>
                        <TableCell>{TYPE_LABEL[item.type]}</TableCell>
                        <TableCell className="text-right">{formatCurrency(item.amount)}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
              {filteredIncomeItems.length > LIMIT && (
                <div className="border-t p-2 text-center">
                  <button
                    onClick={() => setShowAllIncome((v) => !v)}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showAllIncome
                      ? 'Lihat lebih sedikit'
                      : `Lihat lebih banyak (${filteredIncomeItems.length - LIMIT} lainnya)`}
                  </button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">
                Pengeluaran —{' '}
                {detailLoading ? '—' : formatCurrency(detail?.expense?.total ?? 0)}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Deskripsi</TableHead>
                    <TableHead className="text-right">Nominal</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {detailLoading ? (
                    <TableRow>
                      <TableCell colSpan={3} className="h-20 text-center text-muted-foreground">
                        Memuat...
                      </TableCell>
                    </TableRow>
                  ) : visibleExpenseItems.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={3} className="h-20 text-center text-muted-foreground">
                        Tidak ada pengeluaran.
                      </TableCell>
                    </TableRow>
                  ) : (
                    visibleExpenseItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.category}</TableCell>
                        <TableCell className="text-muted-foreground">
                          {item.description || '—'}
                        </TableCell>
                        <TableCell className="text-right">{formatCurrency(item.amount)}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
              {(detail?.expense?.items ?? []).length > LIMIT && (
                <div className="border-t p-2 text-center">
                  <button
                    onClick={() => setShowAllExpense((v) => !v)}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showAllExpense
                      ? 'Lihat lebih sedikit'
                      : `Lihat lebih banyak (${(detail?.expense?.items ?? []).length - LIMIT} lainnya)`}
                  </button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
