import { useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { STATES, type AddressForm } from '@/utils/validation'

// Used inside a <FormProvider> by checkout and the address book
export function AddressFields() {
  const { register, formState } = useFormContext<AddressForm>()
  const { errors } = formState

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <Input label="Full name" autoComplete="name" {...register('name')} error={errors.name?.message} />
      <Input
        label="Mobile number"
        type="tel"
        inputMode="numeric"
        maxLength={10}
        autoComplete="tel-national"
        hint="For delivery updates"
        {...register('phone')}
        error={errors.phone?.message}
      />
      <Input className="md:col-span-2" label="Flat, house number, street" autoComplete="address-line1" {...register('line1')} error={errors.line1?.message} />
      <Input className="md:col-span-2" label="Area or landmark (optional)" autoComplete="address-line2" {...register('line2')} />
      <Input label="City" autoComplete="address-level2" {...register('city')} error={errors.city?.message} />
      <Select label="State" autoComplete="address-level1" {...register('state')} error={errors.state?.message}>
        <option value="">Select a state</option>
        {STATES.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </Select>
      <Input label="PIN code" inputMode="numeric" maxLength={6} autoComplete="postal-code" {...register('pincode')} error={errors.pincode?.message} />
    </div>
  )
}
