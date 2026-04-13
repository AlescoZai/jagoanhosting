import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useCreateResident, useUpdateResident } from '../hooks/useResidents'

const EMPTY_FORM = {
  full_name: '',
  status: '',
  phone_number: '',
  is_married: false,
  id_card_image: null,
}

export default function ResidentFormModal({ open, onOpenChange, resident }) {
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [imagePreview, setImagePreview] = useState(null)
  const [errors, setErrors] = useState({})

  const { mutate: create, isPending: isCreating } = useCreateResident()
  const { mutate: update, isPending: isUpdating } = useUpdateResident()
  const isPending = isCreating || isUpdating
  const isEdit = !!resident

  useEffect(() => {
    if (open) {
      if (resident) {
        setFormData({
          full_name: resident.full_name,
          status: resident.status,
          phone_number: resident.phone_number,
          is_married: resident.is_married,
          id_card_image: null,
        })
        setImagePreview(resident.id_card_image)
      } else {
        setFormData(EMPTY_FORM)
        setImagePreview(null)
      }
      setErrors({})
    }
  }, [open, resident])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setFormData((prev) => ({ ...prev, id_card_image: file }))
    setImagePreview(URL.createObjectURL(file))
  }

  const buildFormData = () => {
    const fd = new FormData()
    fd.append('full_name', formData.full_name)
    fd.append('status', formData.status)
    fd.append('phone_number', formData.phone_number)
    fd.append('is_married', formData.is_married ? '1' : '0')
    if (formData.id_card_image) {
      fd.append('id_card_image', formData.id_card_image)
    }
    if (isEdit) {
      fd.append('_method', 'PATCH')
    }
    return fd
  }

  const handleError = (err) => {
    if (err.response?.status === 422) {
      setErrors(err.response.data.errors ?? {})
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const fd = buildFormData()
    if (isEdit) {
      update({ id: resident.id, formData: fd }, {
        onSuccess: () => onOpenChange(false),
        onError: handleError,
      })
    } else {
      create(fd, {
        onSuccess: () => onOpenChange(false),
        onError: handleError,
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit Penghuni' : 'Tambah Penghuni'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="full_name">Nama Lengkap</Label>
            <Input
              id="full_name"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              required
            />
            {errors.full_name && (
              <p className="text-sm text-destructive">{errors.full_name[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone_number">Nomor HP</Label>
            <Input
              id="phone_number"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              required
            />
            {errors.phone_number && (
              <p className="text-sm text-destructive">{errors.phone_number[0]}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value) => {
                setFormData((prev) => ({ ...prev, status: value }))
                if (errors.status) setErrors((prev) => ({ ...prev, status: null }))
              }}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Pilih status..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="permanent">Tetap</SelectItem>
                <SelectItem value="contract">Kontrak</SelectItem>
              </SelectContent>
            </Select>
            {errors.status && (
              <p className="text-sm text-destructive">{errors.status[0]}</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="is_married"
              checked={formData.is_married}
              onCheckedChange={(checked) =>
                setFormData((prev) => ({ ...prev, is_married: checked }))
              }
            />
            <Label htmlFor="is_married" className="cursor-pointer font-normal">
              Sudah menikah
            </Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="id_card_image">
              Foto KTP{' '}
              {isEdit && (
                <span className="font-normal text-muted-foreground">
                  (kosongkan jika tidak ingin mengubah)
                </span>
              )}
            </Label>
            <Input
              id="id_card_image"
              type="file"
              accept="image/jpg,image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              required={!isEdit}
            />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="Preview KTP"
                className="h-32 w-full rounded-md border object-cover"
              />
            )}
            {errors.id_card_image && (
              <p className="text-sm text-destructive">{errors.id_card_image[0]}</p>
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
