import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useResidentList } from '../hooks/useResidents'
import ResidentDeleteDialog from '../components/ResidentDeleteDialog'
import ResidentFormModal from '../components/ResidentFormModal'

const STATUS_LABEL = { permanent: 'Tetap', contract: 'Kontrak' }

export default function ResidentsPage() {
  const [page, setPage] = useState(1)
  const [formModal, setFormModal] = useState({ open: false, resident: null })
  const [deleteDialog, setDeleteDialog] = useState({ open: false, resident: null })

  const { data, isLoading } = useResidentList(page)

  const openCreate = () => setFormModal({ open: true, resident: null })
  const openEdit = (resident) => setFormModal({ open: true, resident })
  const openDelete = (resident) => setDeleteDialog({ open: true, resident })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {data ? `Total: ${data.meta.total} penghuni` : ''}
        </p>
        <Button size="sm" onClick={openCreate}>
          <Plus size={16} />
          Tambah Penghuni
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">No.</TableHead>
              <TableHead>Nama Lengkap</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Nomor HP</TableHead>
              <TableHead>Pernikahan</TableHead>
              <TableHead>Foto KTP</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                  Memuat data...
                </TableCell>
              </TableRow>
            ) : data?.data?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-32 text-center text-muted-foreground">
                  Belum ada data penghuni.
                </TableCell>
              </TableRow>
            ) : (
              data?.data?.map((resident, index) => (
                <TableRow key={resident.id}>
                  <TableCell className="text-muted-foreground">
                    {(page - 1) * 15 + index + 1}
                  </TableCell>
                  <TableCell className="font-medium">{resident.full_name}</TableCell>
                  <TableCell>
                    <Badge variant={resident.status === 'permanent' ? 'default' : 'secondary'}>
                      {STATUS_LABEL[resident.status]}
                    </Badge>
                  </TableCell>
                  <TableCell>{resident.phone_number}</TableCell>
                  <TableCell>{resident.is_married ? 'Menikah' : 'Belum Menikah'}</TableCell>
                  <TableCell>
                    {resident.id_card_image ? (
                      <a
                        href={resident.id_card_image}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm underline underline-offset-4"
                      >
                        Lihat
                      </a>
                    ) : (
                      '—'
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(resident)}>
                        <Pencil size={14} />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => openDelete(resident)}>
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

      {data && data.meta.last_page > 1 && (
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>
            Halaman {data.meta.current_page} dari {data.meta.last_page}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => p - 1)}
              disabled={data.meta.current_page === 1}
            >
              Sebelumnya
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => p + 1)}
              disabled={data.meta.current_page === data.meta.last_page}
            >
              Berikutnya
            </Button>
          </div>
        </div>
      )}

      <ResidentFormModal
        open={formModal.open}
        onOpenChange={(open) => setFormModal((prev) => ({ ...prev, open }))}
        resident={formModal.resident}
      />
      <ResidentDeleteDialog
        open={deleteDialog.open}
        onOpenChange={(open) => setDeleteDialog((prev) => ({ ...prev, open }))}
        resident={deleteDialog.resident}
      />
    </div>
  )
}
