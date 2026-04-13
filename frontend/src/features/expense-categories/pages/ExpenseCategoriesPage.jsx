import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useExpenseCategoryList } from '../hooks/useExpenseCategories'
import ExpenseCategoryDeleteDialog from '../components/ExpenseCategoryDeleteDialog'
import ExpenseCategoryFormModal from '../components/ExpenseCategoryFormModal'

export default function ExpenseCategoriesPage() {
  const [formModal, setFormModal] = useState({ open: false, category: null })
  const [deleteDialog, setDeleteDialog] = useState({ open: false, category: null })

  const { data, isLoading } = useExpenseCategoryList()

  const openCreate = () => setFormModal({ open: true, category: null })
  const openEdit = (category) => setFormModal({ open: true, category })
  const openDelete = (category) => setDeleteDialog({ open: true, category })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {data ? `Total: ${data.length} kategori` : ''}
        </p>
        <Button size="sm" onClick={openCreate}>
          <Plus size={16} />
          Tambah Kategori
        </Button>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">No.</TableHead>
              <TableHead>Nama Kategori</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={3} className="h-32 text-center text-muted-foreground">
                  Memuat data...
                </TableCell>
              </TableRow>
            ) : data?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} className="h-32 text-center text-muted-foreground">
                  Belum ada kategori pengeluaran.
                </TableCell>
              </TableRow>
            ) : (
              data?.map((category, index) => (
                <TableRow key={category.id}>
                  <TableCell className="text-muted-foreground">{index + 1}</TableCell>
                  <TableCell className="font-medium">{category.name}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(category)}>
                        <Pencil size={14} />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => openDelete(category)}>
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

      <ExpenseCategoryFormModal
        open={formModal.open}
        onOpenChange={(open) => setFormModal((prev) => ({ ...prev, open }))}
        category={formModal.category}
      />
      <ExpenseCategoryDeleteDialog
        open={deleteDialog.open}
        onOpenChange={(open) => setDeleteDialog((prev) => ({ ...prev, open }))}
        category={deleteDialog.category}
      />
    </div>
  )
}
