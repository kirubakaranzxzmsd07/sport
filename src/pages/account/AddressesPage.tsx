import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { MapPin, Plus } from 'lucide-react'
import { deleteAddress, saveAddress } from '@/api/shop'
import { AddressFields } from '@/components/checkout/AddressFields'
import { EmptyState } from '@/components/feedback/EmptyState'
import { FormError } from '@/components/feedback/ErrorState'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Seo } from '@/components/ui/Seo'
import { useMe } from '@/hooks/useAuth'
import { useUi } from '@/store/shop'
import type { Address, User } from '@/types'
import { addressSchema, type AddressForm } from '@/utils/validation'

const empty: AddressForm = { name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '' }

export default function AddressesPage() {
  const { data: user } = useMe()
  const queryClient = useQueryClient()
  const { toast } = useUi()
  const [editing, setEditing] = useState<Address | 'new' | null>(null)
  const [removing, setRemoving] = useState<Address | null>(null)
  const form = useForm({ resolver: zodResolver(addressSchema), defaultValues: empty })

  const onSaved = (updated: User, message: string) => {
    queryClient.setQueryData(['me'], updated)
    toast(message)
  }
  const save = useMutation({
    mutationFn: (values: AddressForm) => saveAddress(values, editing && editing !== 'new' ? editing.id : undefined),
    onSuccess: (updated) => {
      onSaved(updated, 'Address saved')
      setEditing(null)
    },
  })
  const remove = useMutation({
    mutationFn: (address: Address) => deleteAddress(address.id),
    onSuccess: (updated) => {
      onSaved(updated, 'Address removed')
      setRemoving(null)
    },
  })

  function open(address: Address | 'new') {
    form.reset(address === 'new' ? empty : { ...address, line2: address.line2 ?? '' })
    save.reset()
    setEditing(address)
  }

  const addresses = user?.addresses ?? []

  return (
    <section aria-labelledby="addresses-title">
      <Seo title="Addresses" noindex />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="addresses-title" className="font-heading text-h3">
          Addresses
        </h2>
        <Button variant="outline" onClick={() => open('new')}>
          <Plus className="size-4" aria-hidden="true" /> Add address
        </Button>
      </div>

      {addresses.length === 0 ? (
        <EmptyState icon={MapPin} title="No saved addresses." text="Save an address to check out faster." />
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
          {addresses.map((address) => (
            <li key={address.id} className="flex flex-col bg-white p-5">
              <address className="text-sm not-italic">
                <span className="font-semibold">{address.name}</span>
                <br />
                {address.line1}
                {address.line2 && `, ${address.line2}`}
                <br />
                {address.city}, {address.state} {address.pincode}
                <br />
                {address.phone}
              </address>
              <div className="mt-4 flex gap-4 text-sm font-medium">
                <button type="button" className="cursor-pointer underline underline-offset-4" onClick={() => open(address)}>
                  Edit<span className="sr-only"> address for {address.name}</span>
                </button>
                <button type="button" className="cursor-pointer underline underline-offset-4" onClick={() => setRemoving(address)}>
                  Remove<span className="sr-only"> address for {address.name}</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal open={editing !== null} onClose={() => setEditing(null)} title={editing === 'new' ? 'Add address' : 'Edit address'}>
        <FormProvider {...form}>
          <form noValidate onSubmit={form.handleSubmit((v) => save.mutate(v))} className="grid gap-5">
            <AddressFields />
            {save.isError && <FormError error={save.error} />}
            <Button type="submit" loading={save.isPending}>
              Save address
            </Button>
          </form>
        </FormProvider>
      </Modal>

      <Modal open={removing !== null} onClose={() => setRemoving(null)} title="Remove address?">
        <p>This address will be removed from your account.</p>
        {remove.isError && (
          <div className="mt-4">
            <FormError error={remove.error} />
          </div>
        )}
        <div className="mt-6 flex gap-3">
          <Button loading={remove.isPending} onClick={() => removing && remove.mutate(removing)}>
            Remove
          </Button>
          <Button variant="ghost" onClick={() => setRemoving(null)}>
            Keep it
          </Button>
        </div>
      </Modal>
    </section>
  )
}
