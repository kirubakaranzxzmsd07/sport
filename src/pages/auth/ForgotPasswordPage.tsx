import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router'
import { useMutation } from '@tanstack/react-query'
import { MailCheck } from 'lucide-react'
import { z } from 'zod'
import { forgotPassword } from '@/api/auth'
import { FormError } from '@/components/feedback/ErrorState'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Seo } from '@/components/ui/Seo'
import { emailField } from '@/utils/validation'

const schema = z.object({ email: emailField })

export default function ForgotPasswordPage() {
  const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema) })
  const reset = useMutation({ mutationFn: (values: z.infer<typeof schema>) => forgotPassword(values.email) })

  return (
    <>
      <Seo title="Reset your password" noindex />
      <h1 className="font-heading text-h1">Forgot password</h1>
      {reset.isSuccess ? (
        // The same message whether or not the email has an account, so accounts can't be guessed
        <div role="status" className="mt-8 grid gap-4">
          <MailCheck className="size-10 text-orange" strokeWidth={1.5} aria-hidden="true" />
          <p className="text-lg">If an account exists for that email, we've sent a link to reset your password. It expires in 1 hour.</p>
          <Link to="/login" className="font-semibold underline underline-offset-4">
            Back to sign in
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-2 text-muted">Enter your email and we'll send you a link to set a new password.</p>
          <form noValidate onSubmit={handleSubmit((v) => reset.mutate(v))} className="mt-8 grid gap-5">
            <Input label="Email" type="email" autoComplete="email" {...register('email')} error={formState.errors.email?.message} />
            {reset.isError && <FormError error={reset.error} />}
            <Button type="submit" size="lg" loading={reset.isPending}>
              Send reset link
            </Button>
            <Link to="/login" className="justify-self-start text-sm font-medium underline underline-offset-4">
              Back to sign in
            </Link>
          </form>
        </>
      )}
    </>
  )
}
