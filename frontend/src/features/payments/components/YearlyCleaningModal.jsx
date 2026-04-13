import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useHouseList } from '@/features/houses/hooks/useHouses'
import { useYearlyCleaningPayment } from '../hooks/usePayments'

export default function YearlyCleaningModal({ open, onOpenChange }) {
  const [houseId, setHouseId] = useState('')

  const { data: housesData } = useHouseList(1)
  const { mutate: pay, isPending } = useYearlyCleaningPayment()

  const handleSubmit = (e) => {
    e.preventDefault()
    pay(Number(houseId), { onSuccess: () => { onOpenChange(false); setHouseId('') } })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Lunasi Kebersihan Tahunan</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Rumah</Label>
            <Select value={houseId} onValueChange={setHouseId} required>
              <SelectTrigger>
                <SelectValue placeholder="Pilih rumah..." />
              </SelectTrigger>
              <SelectContent>
                {housesData?.data?.map((h) => (
                  <SelectItem key={h.id} value={String(h.id)}>
                    {h.house_number} — {h.address}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Batal
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Memproses...' : 'Lunasi'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
