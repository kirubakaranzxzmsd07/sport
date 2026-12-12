import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useSearchParams } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import { CircleCheck } from 'lucide-react'
import { z } from 'zod'
import { resetPassword } from '@/api/auth'
import { FormError } from '@/components/feedback/ErrorState'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Seo } from '@/components/ui/Seo'
import { passwordField } from '@/utils/validation'

const schema = z
  .object({ password: passwordField, confirm: z.string() })
  .refine((v) => v.password === v.confirm, { message: 'The passwords don’t match', path: ['confirm'] })

export default function ResetPasswordPage() {
  const [params] = useSearchParams()
  const token = params.get('token') ?? ''
  const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema) })
  const save = useMutation({ mutationFn: (values: z.infer<typeof schema>) => resetPassword(token, values.password) })
  const { errors } = formState

  return (
    <>
      <Seo title="Set a new password" noindex />
      <h1 className="font-heading text-h1">Set a new password</h1>
      {!token ? (
        <div className="mt-6 grid gap-4">
          <p className="text-lg">This reset link is invalid or has expired.</p>
          <Link to="/forgot-password" className="font-semibold underline underline-offset-4">
            Request a new link
          </Link>
        </div>
      ) : save.isSuccess ? (
        <div role="status" className="mt-8 grid gap-4">
          <CircleCheck className="size-10 text-orange" strokeWidth={1.5} aria-hidden="true" />
          <p className="text-lg">Your password has been updated.</p>
          <Link to="/login" className="font-semibold underline underline-offset-4">
            Sign in
          </Link>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit((v) => save.mutate(v))} className="mt-8 grid gap-5">
          <Input
            label="New password"
            type="password"
            autoComplete="new-password"
            hint="At least 8 characters, with a letter and a number"
            {...register('password')}
            error={errors.password?.message}
          />
          <Input label="Confirm new password" type="password" autoComplete="new-password" {...register('confirm')} error={errors.confirm?.message} />
          {save.isError && <FormError error={save.error} />}
          <Button type="submit" size="lg" loading={save.isPending}>
            Save new password
          </Button>
        </form>
      )}
    </>
  )
}
