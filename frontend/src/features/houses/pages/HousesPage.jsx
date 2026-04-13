import { useState } from 'react'
import { Pencil, Plus, Trash2, Users } from 'lucide-react'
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
import { useHouseList } from '../hooks/useHouses'
import HouseDeleteDialog from '../components/HouseDeleteDialog'
import HouseFormModal from '../components/HouseFormModal'
import HouseResidentsSheet from '../components/HouseResidentsSheet'

export default function HousesPage() {
  const [page, setPage] = useState(1)
  const [formModal, setFormModal] = useState({ open: false, house: null })
  const [deleteDialog, setDeleteDialog] = useState({ open: false, house: null })
  const [selectedHouseId, setSelectedHouseId] = useState(null)

  const { data, isLoading } = useHouseList(page)

  const selectedHouse = data?.data?.find((h) => h.id === selectedHouseId) ?? null

  const openCreate = () => setFormModal({ open: true, house: null })
  const openEdit = (house) => setFormModal({ open: true, house })
  const openDelete = (house) => setDeleteDialog({ open: true, house })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {data ? `Total: ${data.meta.total} rumah` : ''}
        </p>
        <Button size="sm" onClick={openCreate}>
          <Plus size={16} />
          Tambah Rumah
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">No.</TableHead>
              <TableHead>No. Rumah</TableHead>
              <TableHead>Alamat</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Penghuni Aktif</TableHead>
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
            ) : data?.data?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                  Belum ada data rumah.
                </TableCell>
              </TableRow>
            ) : (
              data?.data?.map((house, index) => (
                <TableRow key={house.id}>
                  <TableCell className="text-muted-foreground">
                    {(page - 1) * 20 + index + 1}
                  </TableCell>
                  <TableCell className="font-medium">{house.house_number}</TableCell>
                  <TableCell>{house.address}</TableCell>
                  <TableCell>
                    <Badge variant={house.is_occupied ? 'default' : 'secondary'}>
                      {house.is_occupied ? 'Ditempati' : 'Kosong'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {house.active_residents?.length === 0 ? (
                      <span className="text-sm text-muted-foreground">—</span>
                    ) : (
                      <span className="text-sm">
                        {house.active_residents.map((hr) => hr.resident.full_name).join(', ')}
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Kelola Penghuni"
                        onClick={() => setSelectedHouseId(house.id)}
                      >
                        <Users size={14} />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => openEdit(house)}>
                        <Pencil size={14} />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => openDelete(house)}>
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

      <HouseFormModal
        open={formModal.open}
        onOpenChange={(open) => setFormModal((prev) => ({ ...prev, open }))}
        house={formModal.house}
      />
      <HouseDeleteDialog
        open={deleteDialog.open}
        onOpenChange={(open) => setDeleteDialog((prev) => ({ ...prev, open }))}
        house={deleteDialog.house}
      />
      <HouseResidentsSheet
        open={!!selectedHouseId}
        onOpenChange={(open) => !open && setSelectedHouseId(null)}
        house={selectedHouse}
      />
    </div>
  )
}
