import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { CircleCheck } from 'lucide-react'
import { z } from 'zod'
import { subscribe } from '@/api/shop'
import { FormError } from '@/components/feedback/ErrorState'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Input } from '@/components/ui/Input'
import { emailField } from '@/utils/validation'

const schema = z.object({ email: emailField })

export default function Newsletter() {
  const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema) })
  const signup = useMutation({ mutationFn: (values: z.infer<typeof schema>) => subscribe(values.email) })

  return (
    <section className="surface-dark py-14 md:py-20">
      <Container className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="font-heading text-eyebrow text-orange uppercase">Newsletter</p>
          <h2 className="mt-3 font-heading text-h1 uppercase">Join the team</h2>
          <p className="mt-4 max-w-md text-light-grey">New arrivals, training tips and members-only offers. One email a week at most.</p>
        </div>
        {signup.isSuccess ? (
          <p role="status" className="flex items-center gap-3 text-lg font-medium">
            <CircleCheck className="size-6 text-orange" aria-hidden="true" />
            Thanks for subscribing. Check your inbox to confirm.
          </p>
        ) : (
          <form noValidate onSubmit={handleSubmit((v) => signup.mutate(v))} className="grid gap-3">
            <div className="flex flex-col gap-3 md:flex-row md:items-start">
              <Input label="Email address" type="email" autoComplete="email" className="flex-1" {...register('email')} error={formState.errors.email?.message} />
              <Button type="submit" size="field" loading={signup.isPending} className="md:mt-[27px]">
                Subscribe
              </Button>
            </div>
            {signup.isError && <FormError error={signup.error} />}
            <p className="text-xs text-light-grey">You can unsubscribe at any time from any email.</p>
          </form>
        )}
      </Container>
    </section>
  )
}
