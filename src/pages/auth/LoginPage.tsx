import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { z } from 'zod'
import { USE_MOCK } from '@/api/client'
import { FormError } from '@/components/feedback/ErrorState'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Seo } from '@/components/ui/Seo'
import { useLogin } from '@/hooks/useAuth'
import { safeNext } from '@/utils/site'
import { emailField } from '@/utils/validation'

const schema = z.object({ email: emailField, password: z.string().min(1, 'Enter your password') })

export default function LoginPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const login = useLogin()
  const { register, handleSubmit, formState } = useForm({ resolver: zodResolver(schema) })
  const next = safeNext(params.get('next'))
  const { errors } = formState

  function onSubmit(values: z.infer<typeof schema>) {
    login.mutate(values, {
      onSuccess: (user) => navigate(next ?? (user.role === 'admin' ? '/admin' : '/account'), { replace: true }),
    })
  }

  return (
    <>
      <Seo title="Sign in" noindex />
      <h1 className="font-heading text-h1">Sign in</h1>
      <p className="mt-2 text-muted">
        New here?{' '}
        <Link to={next ? `/register?next=${encodeURIComponent(next)}` : '/register'} className="font-semibold text-charcoal underline underline-offset-4">
          Create an account
        </Link>
      </p>
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-5">
        <Input label="Email" type="email" autoComplete="email" {...register('email')} error={errors.email?.message} />
        <Input label="Password" type="password" autoComplete="current-password" {...register('password')} error={errors.password?.message} />
        <Link to="/forgot-password" className="-mt-1 justify-self-start text-sm font-medium underline underline-offset-4">
          Forgot password?
        </Link>
        {login.isError && <FormError error={login.error} />}
        <Button type="submit" size="lg" loading={login.isPending}>
          Sign in
        </Button>
      </form>
      {USE_MOCK && (
        <div className="mt-8 border-l-4 border-info bg-white p-4 text-sm">
          <p className="font-semibold">Sample accounts</p>
          <p className="mt-1 text-muted">Customer: customer@pace.test · Admin: admin@pace.test · Password for both: pace1234</p>
        </div>
      )}
    </>
  )
}
