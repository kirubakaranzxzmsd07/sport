import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import { updateProfile } from '@/api/shop'
import { FormError } from '@/components/feedback/ErrorState'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Seo } from '@/components/ui/Seo'
import { useMe } from '@/hooks/useAuth'
import { useUi } from '@/store/shop'
import { phoneField, requiredField } from '@/utils/validation'

const schema = z.object({ name: requiredField('your name'), phone: phoneField.or(z.literal('')) })

export default function ProfilePage() {
  const { data: user } = useMe()
  const queryClient = useQueryClient()
  const { toast } = useUi()
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: user?.name ?? '', phone: user?.phone ?? '' },
  })
  const save = useMutation({
    mutationFn: (v: z.infer<typeof schema>) => updateProfile({ name: v.name, phone: v.phone || undefined }),
    onSuccess: (updated) => {
      queryClient.setQueryData(['me'], updated)
      toast('Profile saved')
    },
  })

  return (
    <section aria-labelledby="profile-title">
      <Seo title="Profile" noindex />
      <h2 id="profile-title" className="font-heading text-h3">
        Profile
      </h2>
      <form noValidate onSubmit={handleSubmit((v) => save.mutate(v))} className="mt-6 grid max-w-xl gap-5 bg-white p-5 md:p-6">
        <Input label="Full name" autoComplete="name" {...register('name')} error={formState.errors.name?.message} />
        <Input label="Email" type="email" value={user?.email ?? ''} readOnly disabled hint="Contact us to change your email address" />
        <Input label="Mobile number (optional)" type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" {...register('phone')} error={formState.errors.phone?.message} />
        {save.isError && <FormError error={save.error} />}
        <Button type="submit" loading={save.isPending} className="justify-self-start">
          Save changes
        </Button>
      </form>
    </section>
  )
}
