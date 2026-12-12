import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { z } from 'zod'
import { FormError } from '@/components/feedback/ErrorState'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Seo } from '@/components/ui/Seo'
import { useRegister } from '@/hooks/useAuth'
import { safeNext } from '@/utils/site'
import { emailField, passwordField, requiredField } from '@/utils/validation'

const schema = z.object({ name: requiredField('your name'), email: emailField, password: passwordField })

export default function RegisterPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const signup = useRegister()
  const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema) })
  const { errors } = formState

  function onSubmit(values: z.infer<typeof schema>) {
    signup.mutate(values, { onSuccess: () => navigate(safeNext(params.get('next')) ?? '/account', { replace: true }) })
  }

  return (
    <>
      <Seo title="Create an account" noindex />
      <h1 className="font-heading text-h1">Create an account</h1>
      <p className="mt-2 text-muted">
        Already a member?{' '}
        <Link to="/login" className="font-semibold text-charcoal underline underline-offset-4">
          Sign in
        </Link>
      </p>
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-5">
        <Input label="Full name" autoComplete="name" {...register('name')} error={errors.name?.message} />
        <Input label="Email" type="email" autoComplete="email" {...register('email')} error={errors.email?.message} />
        <Input
          label="Password"
          type="password"
          autoComplete="new-password"
          hint="At least 8 characters, with a letter and a number"
          {...register('password')}
          error={errors.password?.message}
        />
        {signup.isError && <FormError error={signup.error} />}
        <Button type="submit" size="lg" loading={signup.isPending}>
          Create account
        </Button>
        <p className="text-xs text-muted">By creating an account you agree to our terms of sale and privacy policy.</p>
      </form>
    </>
  )
}
