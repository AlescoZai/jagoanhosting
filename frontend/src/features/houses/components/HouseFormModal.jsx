import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useCreateHouse, useUpdateHouse } from '../hooks/useHouses'

const EMPTY_FORM = { house_number: '', address: '' }

export default function HouseFormModal({ open, onOpenChange, house }) {
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})

  const { mutate: create, isPending: isCreating } = useCreateHouse()
  const { mutate: update, isPending: isUpdating } = useUpdateHouse()
  const isPending = isCreating || isUpdating
  const isEdit = !!house

  useEffect(() => {
    if (open) {
      setFormData(house ? { house_number: house.house_number, address: house.address } : EMPTY_FORM)
      setErrors({})
    }
  }, [open, house])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }))
  }

  const handleError = (err) => {
    if (err.response?.status === 422) setErrors(err.response.data.errors ?? {})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isEdit) {
      update({ id: house.id, data: formData }, {
        onSuccess: () => onOpenChange(false),
        onError: handleError,
      })
    } else {
      create(formData, {
        onSuccess: () => onOpenChange(false),
        onError: handleError,
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit Rumah' : 'Tambah Rumah'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="house_number">Nomor Rumah</Label>
            <Input
              id="house_number"
              name="house_number"
              value={formData.house_number}
              onChange={handleChange}
              placeholder="Contoh: A01"
              required
            />
            {errors.house_number && (
              <p className="text-sm text-destructive">{errors.house_number[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Alamat</Label>
            <Textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Contoh: Jl. Mawar No. 1"
              rows={3}
              required
            />
            {errors.address && (
              <p className="text-sm text-destructive">{errors.address[0]}</p>
            )}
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
