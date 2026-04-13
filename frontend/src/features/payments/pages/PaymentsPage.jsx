import { useState } from 'react'
import { CheckCircle, Plus, Trash2, Wind } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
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
import { useHouseList } from '@/features/houses/hooks/useHouses'
import { useDeletePayment, useMarkPaid, usePaymentList } from '../hooks/usePayments'
import GeneratePaymentModal from '../components/GeneratePaymentModal'
import YearlyCleaningModal from '../components/YearlyCleaningModal'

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

const TYPE_LABEL = { security: 'Keamanan', cleaning: 'Kebersihan' }

const formatCurrency = (amount) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount)

export default function PaymentsPage() {
  const [year, setYear] = useState(String(currentYear))
  const [month, setMonth] = useState(String(new Date().getMonth() + 1))
  const [status, setStatus] = useState('all')
  const [houseId, setHouseId] = useState('all')
  const [page, setPage] = useState(1)
  const [generateModal, setGenerateModal] = useState(false)
  const [cleaningModal, setCleaningModal] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const params = {
    year,
    month,
    ...(status !== 'all' && { status }),
    ...(houseId !== 'all' && { house_id: houseId }),
    page,
  }

  const { data: housesData } = useHouseList(1)
  const { data, isLoading } = usePaymentList(params)
  const { mutate: markPaid, isPending: isMarking } = useMarkPaid()
  const { mutate: deletePayment, isPending: isDeleting } = useDeletePayment()

  const handleYearChange = (v) => { setYear(v); setPage(1) }
  const handleMonthChange = (v) => { setMonth(v); setPage(1) }
  const handleStatusChange = (v) => { setStatus(v); setPage(1) }
  const handleHouseChange = (v) => { setHouseId(v); setPage(1) }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Select value={year} onValueChange={handleYearChange}>
          <SelectTrigger className="w-28"><SelectValue /></SelectTrigger>
          <SelectContent>
            {YEARS.map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select value={month} onValueChange={handleMonthChange}>
          <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
          <SelectContent>
            {MONTHS.map((m) => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select value={status} onValueChange={handleStatusChange}>
          <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Status</SelectItem>
            <SelectItem value="paid">Lunas</SelectItem>
            <SelectItem value="unpaid">Belum Lunas</SelectItem>
          </SelectContent>
        </Select>

        <Select value={houseId} onValueChange={handleHouseChange}>
          <SelectTrigger className="w-36"><SelectValue placeholder="Semua Rumah" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Rumah</SelectItem>
            {housesData?.data?.map((h) => (
              <SelectItem key={h.id} value={String(h.id)}>{h.house_number}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="ml-auto flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => setCleaningModal(true)}>
            <Wind size={14} />
            Kebersihan Tahunan
          </Button>
          <Button size="sm" onClick={() => setGenerateModal(true)}>
            <Plus size={14} />
            Generate Tagihan
          </Button>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">No.</TableHead>
              <TableHead>No. Rumah</TableHead>
              <TableHead>Penghuni</TableHead>
              <TableHead>Jenis</TableHead>
              <TableHead>Periode</TableHead>
              <TableHead className="text-right">Nominal</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                  Memuat data...
                </TableCell>
              </TableRow>
            ) : data?.data?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-32 text-center text-muted-foreground">
                  Belum ada data tagihan.
                </TableCell>
              </TableRow>
            ) : (
              data?.data?.map((payment, index) => (
                <TableRow key={payment.id}>
                  <TableCell className="text-muted-foreground">
                    {(page - 1) * 20 + index + 1}
                  </TableCell>
                  <TableCell className="font-medium">{payment.house.house_number}</TableCell>
                  <TableCell>{payment.resident.full_name}</TableCell>
                  <TableCell>{TYPE_LABEL[payment.type]}</TableCell>
                  <TableCell>
                    {MONTHS.find((m) => m.value === String(payment.period_month))?.label}{' '}
                    {payment.period_year}
                  </TableCell>
                  <TableCell className="text-right">{formatCurrency(payment.amount)}</TableCell>
                  <TableCell>
                    <Badge variant={payment.is_paid ? 'default' : 'secondary'}>
                      {payment.is_paid ? 'Lunas' : 'Belum Lunas'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      {!payment.is_paid && (
                        <Button
                          variant="ghost"
                          size="icon"
                          title="Tandai Lunas"
                          disabled={isMarking}
                          onClick={() => markPaid(payment.id)}
                        >
                          <CheckCircle size={14} />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setDeleteTarget(payment)}
                      >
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

      {data?.meta && data.meta.last_page > 1 && (
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Halaman {data.meta.current_page} dari {data.meta.last_page}</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setPage((p) => p - 1)} disabled={data.meta.current_page === 1}>
              Sebelumnya
            </Button>
            <Button variant="outline" size="sm" onClick={() => setPage((p) => p + 1)} disabled={data.meta.current_page === data.meta.last_page}>
              Berikutnya
            </Button>
          </div>
        </div>
      )}

      <GeneratePaymentModal open={generateModal} onOpenChange={setGenerateModal} />
      <YearlyCleaningModal open={cleaningModal} onOpenChange={setCleaningModal} />

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Tagihan</AlertDialogTitle>
            <AlertDialogDescription>
              Hapus tagihan {TYPE_LABEL[deleteTarget?.type]}{' '}
              <span className="font-semibold text-foreground">
                {deleteTarget?.house?.house_number}
              </span>{' '}
              periode{' '}
              {MONTHS.find((m) => m.value === String(deleteTarget?.period_month))?.label}{' '}
              {deleteTarget?.period_year}?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Batal</AlertDialogCancel>
            <AlertDialogAction
              disabled={isDeleting}
              onClick={() =>
                deletePayment(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })
              }
            >
              {isDeleting ? 'Menghapus...' : 'Hapus'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
