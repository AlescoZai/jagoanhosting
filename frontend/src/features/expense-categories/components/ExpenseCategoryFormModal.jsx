import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useCreateExpenseCategory, useUpdateExpenseCategory } from '../hooks/useExpenseCategories'

export default function ExpenseCategoryFormModal({ open, onOpenChange, category }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const { mutate: create, isPending: isCreating } = useCreateExpenseCategory()
  const { mutate: update, isPending: isUpdating } = useUpdateExpenseCategory()
  const isPending = isCreating || isUpdating
  const isEdit = !!category

  useEffect(() => {
    if (open) {
      setName(category ? category.name : '')
      setError('')
    }
  }, [open, category])

  const handleError = (err) => {
    if (err.response?.status === 422) {
      const errors = err.response.data.errors ?? {}
      setError(errors.name?.[0] ?? '')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isEdit) {
      update({ id: category.id, data: { name } }, {
        onSuccess: () => onOpenChange(false),
        onError: handleError,
      })
    } else {
      create({ name }, {
        onSuccess: () => onOpenChange(false),
        onError: handleError,
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit Kategori' : 'Tambah Kategori'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Kategori</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (error) setError('')
              }}
              placeholder="Contoh: Kebersihan"
              required
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Batal
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Menyimpan...' : 'Simpan'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
