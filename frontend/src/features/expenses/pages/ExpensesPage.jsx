import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useExpenseList } from '../hooks/useExpenses'
import ExpenseDeleteDialog from '../components/ExpenseDeleteDialog'
import ExpenseFormModal from '../components/ExpenseFormModal'

const MONTHS = [
  { value: '1', label: 'Januari' }, { value: '2', label: 'Februari' },
  { value: '3', label: 'Maret' }, { value: '4', label: 'April' },
  { value: '5', label: 'Mei' }, { value: '6', label: 'Juni' },
  { value: '7', label: 'Juli' }, { value: '8', label: 'Agustus' },
  { value: '9', label: 'September' }, { value: '10', label: 'Oktober' },
  { value: '11', label: 'November' }, { value: '12', label: 'Desember' },
]

const currentYear = new Date().getFullYear()
const YEARS = Array.from({ length: 5 }, (_, i) => String(currentYear - 2 + i))

const formatCurrency = (amount) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount)

export default function ExpensesPage() {
  const [year, setYear] = useState(String(currentYear))
  const [month, setMonth] = useState('')
  const [page, setPage] = useState(1)
  const [formModal, setFormModal] = useState({ open: false, expense: null })
  const [deleteDialog, setDeleteDialog] = useState({ open: false, expense: null })

  const params = { year, ...(month && { month }), ...(!month && { page }) }
  const { data, isLoading } = useExpenseList(params)

  const isPaginated = !month
  const rows = data?.data ?? []
  const meta = data?.meta

  const handleYearChange = (v) => { setYear(v); setPage(1) }
  const handleMonthChange = (v) => { setMonth(v === 'all' ? '' : v); setPage(1) }

  const totalAmount = rows.reduce((sum, e) => sum + Number(e.amount), 0)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Select value={year} onValueChange={handleYearChange}>
          <SelectTrigger className="w-28">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {YEARS.map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select value={month || 'all'} onValueChange={handleMonthChange}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Semua Bulan" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Bulan</SelectItem>
            {MONTHS.map((m) => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}
          </SelectContent>
        </Select>

        <div className="ml-auto flex items-center gap-3">
          {rows.length > 0 && (
            <p className="text-sm text-muted-foreground">
              Total: <span className="font-medium text-foreground">{formatCurrency(totalAmount)}</span>
            </p>
          )}
          <Button size="sm" onClick={() => setFormModal({ open: true, expense: null })}>
            <Plus size={16} />
            Tambah Pengeluaran
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">No.</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead>Deskripsi</TableHead>
              <TableHead className="text-right">Nominal</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                  Memuat data...
                </TableCell>
              </TableRow>
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                  Belum ada data pengeluaran.
                </TableCell>
              </TableRow>
            ) : (
              rows.map((expense, index) => (
                <TableRow key={expense.id}>
                  <TableCell className="text-muted-foreground">
                    {isPaginated ? (page - 1) * 15 + index + 1 : index + 1}
                  </TableCell>
                  <TableCell>{expense.expense_date}</TableCell>
                  <TableCell>{expense.category.name}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {expense.description || '—'}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(expense.amount)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => setFormModal({ open: true, expense })}>
                        <Pencil size={14} />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteDialog({ open: true, expense })}>
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {isPaginated && meta && meta.last_page > 1 && (
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Halaman {meta.current_page} dari {meta.last_page}</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setPage((p) => p - 1)} disabled={meta.current_page === 1}>
              Sebelumnya
            </Button>
            <Button variant="outline" size="sm" onClick={() => setPage((p) => p + 1)} disabled={meta.current_page === meta.last_page}>
              Berikutnya
            </Button>
          </div>
        </div>
      )}

      <ExpenseFormModal
        open={formModal.open}
        onOpenChange={(open) => setFormModal((prev) => ({ ...prev, open }))}
        expense={formModal.expense}
      />
      <ExpenseDeleteDialog
        open={deleteDialog.open}
        onOpenChange={(open) => setDeleteDialog((prev) => ({ ...prev, open }))}
        expense={deleteDialog.expense}
      />
    </div>
  )
}
