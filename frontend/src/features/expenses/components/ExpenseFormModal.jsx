import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useExpenseCategoryList } from '@/features/expense-categories/hooks/useExpenseCategories'
import { useCreateExpense, useUpdateExpense } from '../hooks/useExpenses'

const EMPTY_FORM = { expense_category_id: '', description: '', amount: '', expense_date: '' }

export default function ExpenseFormModal({ open, onOpenChange, expense }) {
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  const { data: categories } = useExpenseCategoryList()
  const { mutate: create, isPending: isCreating } = useCreateExpense()
  const { mutate: update, isPending: isUpdating } = useUpdateExpense()
  const isPending = isCreating || isUpdating
  const isEdit = !!expense

  useEffect(() => {
    if (open) {
      setFormData(
        expense
          ? {
              expense_category_id: String(expense.category.id),
              description: expense.description ?? '',
              amount: String(expense.amount),
              expense_date: expense.expense_date,
            }
          : EMPTY_FORM
      )
      setErrors({})
    }
  }, [open, expense])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }))
  }

  const buildPayload = () => ({
    expense_category_id: Number(formData.expense_category_id),
    description: formData.description || null,
    amount: Number(formData.amount),
    expense_date: formData.expense_date,
  })

  const handleError = (err) => {
    if (err.response?.status === 422) setErrors(err.response.data.errors ?? {})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = buildPayload()
    if (isEdit) {
      update({ id: expense.id, data: payload }, {
        onSuccess: () => onOpenChange(false),
        onError: handleError,
      })
    } else {
      create(payload, {
        onSuccess: () => onOpenChange(false),
        onError: handleError,
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit Pengeluaran' : 'Tambah Pengeluaran'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Kategori</Label>
            <Select
              value={formData.expense_category_id}
              onValueChange={(v) => {
                setFormData((p) => ({ ...p, expense_category_id: v }))
                if (errors.expense_category_id)
                  setErrors((p) => ({ ...p, expense_category_id: null }))
              }}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih kategori..." />
              </SelectTrigger>
              <SelectContent>
                {categories?.map((c) => (
                  <SelectItem key={c.id} value={String(c.id)}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.expense_category_id && (
              <p className="text-sm text-destructive">{errors.expense_category_id[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="expense_date">Tanggal</Label>
            <Input
              id="expense_date"
              name="expense_date"
              type="date"
              value={formData.expense_date}
              onChange={handleChange}
              required
            />
            {errors.expense_date && (
              <p className="text-sm text-destructive">{errors.expense_date[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Nominal (Rp)</Label>
            <Input
              id="amount"
              name="amount"
              type="number"
              min="0"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0"
              required
            />
            {errors.amount && (
              <p className="text-sm text-destructive">{errors.amount[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">
              Deskripsi <span className="font-normal text-muted-foreground">(opsional)</span>
            </Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={2}
            />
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
