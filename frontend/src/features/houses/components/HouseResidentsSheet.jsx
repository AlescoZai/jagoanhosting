import { useEffect, useState } from 'react'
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
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useAssignResident, useEndResidency, useHouseHistory, useResidentsForSelect } from '../hooks/useHouses'

const EMPTY_ASSIGN = { resident_id: '', is_head: false, start_date: '' }

export default function HouseResidentsSheet({ open, onOpenChange, house }) {
  const [assignForm, setAssignForm] = useState(EMPTY_ASSIGN)
  const [assignErrors, setAssignErrors] = useState({})
  const [endTarget, setEndTarget] = useState(null)
  const [showHistory, setShowHistory] = useState(false)
  const [historyPage, setHistoryPage] = useState(1)

  const { data: residentsForSelect } = useResidentsForSelect()
  const { data: historyData, isLoading: historyLoading } = useHouseHistory(
    house?.id,
    historyPage,
    showHistory
  )
  const { mutate: assign, isPending: isAssigning } = useAssignResident()
  const { mutate: endResidencyMutate, isPending: isEnding } = useEndResidency()

  useEffect(() => {
    if (open) {
      setAssignForm(EMPTY_ASSIGN)
      setAssignErrors({})
      setShowHistory(false)
      setHistoryPage(1)
      setEndTarget(null)
    }
  }, [open, house?.id])

  const handleAssign = (e) => {
    e.preventDefault()
    assign(
      {
        houseId: house.id,
        data: {
          resident_id: Number(assignForm.resident_id),
          is_head: assignForm.is_head ? 1 : 0,
          start_date: assignForm.start_date,
        },
      },
      {
        onSuccess: () => {
          setAssignForm(EMPTY_ASSIGN)
          setAssignErrors({})
        },
        onError: (err) => {
          if (err.response?.status === 422) setAssignErrors(err.response.data.errors ?? {})
        },
      }
    )
  }

  const handleEndResidency = () => {
    if (!endTarget) return
    endResidencyMutate(
      { houseId: house.id, houseResidentId: endTarget.id },
      { onSuccess: () => setEndTarget(null) }
    )
  }

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="flex w-full flex-col gap-0 overflow-y-auto sm:max-w-md">
          <SheetHeader className="border-b pb-4">
            <SheetTitle>Penghuni Rumah {house?.house_number}</SheetTitle>
            <SheetDescription>{house?.address}</SheetDescription>
          </SheetHeader>

          <div className="flex flex-col gap-6 px-6 py-6">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold">Penghuni Aktif</h3>
              {house?.active_residents?.length === 0 ? (
                <p className="text-sm text-muted-foreground">Belum ada penghuni aktif.</p>
              ) : (
                <div className="space-y-2">
                  {house?.active_residents?.map((hr) => (
                    <div
                      key={hr.id}
                      className="flex items-center justify-between rounded-md border px-3 py-2"
                    >
                      <div>
                        <p className="text-sm font-medium">{hr.resident.full_name}</p>
                        <p className="text-xs text-muted-foreground">
                          {hr.is_head ? 'Kepala KK · ' : ''}Sejak {hr.start_date}
                        </p>
                      </div>
                      <Button variant="outline" size="sm" onClick={() => setEndTarget(hr)}>
                        Akhiri Hunian
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="text-sm font-semibold">Tambah Penghuni</h3>
              <form onSubmit={handleAssign} className="space-y-3">
                <div className="space-y-1.5">
                  <Label>Penghuni</Label>
                  <Select
                    value={assignForm.resident_id}
                    onValueChange={(v) => {
                      setAssignForm((p) => ({ ...p, resident_id: v }))
                      if (assignErrors.resident_id)
                        setAssignErrors((p) => ({ ...p, resident_id: null }))
                    }}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih penghuni..." />
                    </SelectTrigger>
                    <SelectContent>
                      {residentsForSelect?.map((r) => (
                        <SelectItem key={r.id} value={String(r.id)}>
                          {r.full_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {assignErrors.resident_id && (
                    <p className="text-xs text-destructive">{assignErrors.resident_id[0]}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="start_date">Tanggal Mulai Huni</Label>
                  <Input
                    id="start_date"
                    type="date"
                    value={assignForm.start_date}
                    onChange={(e) => setAssignForm((p) => ({ ...p, start_date: e.target.value }))}
                    required
                  />
                  {assignErrors.start_date && (
                    <p className="text-xs text-destructive">{assignErrors.start_date[0]}</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Checkbox
                    id="is_head"
                    checked={assignForm.is_head}
                    onCheckedChange={(c) => setAssignForm((p) => ({ ...p, is_head: c }))}
                  />
                  <Label htmlFor="is_head" className="cursor-pointer font-normal">
                    Kepala Keluarga
                  </Label>
                </div>

                <Button type="submit" size="sm" disabled={isAssigning}>
                  {isAssigning ? 'Menyimpan...' : 'Tambah Penghuni'}
                </Button>
              </form>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Riwayat Hunian</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowHistory((v) => !v)
                    setHistoryPage(1)
                  }}
                >
                  {showHistory ? 'Sembunyikan' : 'Tampilkan'}
                </Button>
              </div>

              {showHistory && (
                <div className="space-y-2">
                  {historyLoading ? (
                    <p className="text-sm text-muted-foreground">Memuat...</p>
                  ) : historyData?.data?.length === 0 ? (
                    <p className="text-sm text-muted-foreground">Belum ada riwayat.</p>
                  ) : (
                    <>
                      {historyData?.data?.map((hr) => (
                        <div key={hr.id} className="rounded-md border px-3 py-2">
                          <p className="text-sm font-medium">{hr.resident.full_name}</p>
                          <p className="text-xs text-muted-foreground">
                            {hr.is_head ? 'Kepala KK · ' : ''}
                            {hr.start_date} — {hr.end_date ?? 'sekarang'}
                          </p>
                        </div>
                      ))}
                      {historyData?.meta?.last_page > 1 && (
                        <div className="flex justify-end gap-2 pt-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setHistoryPage((p) => p - 1)}
                            disabled={historyData.meta.current_page === 1}
                          >
                            Sebelumnya
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setHistoryPage((p) => p + 1)}
                            disabled={
                              historyData.meta.current_page === historyData.meta.last_page
                            }
                          >
                            Berikutnya
                          </Button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </SheetContent>
      </Sheet>

      <AlertDialog open={!!endTarget} onOpenChange={(open) => !open && setEndTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Akhiri Hunian</AlertDialogTitle>
            <AlertDialogDescription>
              Akhiri hunian{' '}
              <span className="font-semibold text-foreground">
                {endTarget?.resident?.full_name}
              </span>
              ? Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isEnding}>Batal</AlertDialogCancel>
            <AlertDialogAction onClick={handleEndResidency} disabled={isEnding}>
              {isEnding ? 'Memproses...' : 'Akhiri Hunian'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
