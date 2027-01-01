import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import Field from '../components/Field'

// DEMO ONLY: a real backend must send and check the code
const DEMO_CODE = 'NU5675'
const primary = 'h-10 w-full rounded-lg bg-primary text-sm font-semibold text-white'
const card = 'w-full max-w-md space-y-4 rounded-xl border border-line bg-white p-6'
const details = [['Full Name', 'Uche Akile John'], ['Department', 'Civil Engineering'], ['Current Rank', 'Professor'], ['Position', 'Head of Department'], ['Staff Category', 'Academic Staff']]

export default function Activate() {
  const [step, setStep] = useState<'form' | 'confirm' | 'welcome'>('form')
  const [values, setValues] = useState({ id: '', email: '', code: '', password: '', repeat: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState('')
  const [sent, setSent] = useState(false)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    if (seconds === 0) return
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  const bind = (name: keyof typeof values) => ({
    value: values[name],
    error: errors[name],
    onChange: (e: { target: { value: string } }) => setValues({ ...values, [name]: e.target.value }),
  })

  // pretends to talk to a server
  const wait = (label: string, then: () => void) => {
    setBusy(label)
    setTimeout(() => { setBusy(''); then() }, 1200)
  }

  const idErrors = () => {
    const found: Record<string, string> = {}
    if (!values.id.trim()) found.id = 'Enter a valid Staff ID.'
    if (!values.email.trim().endsWith('@nutm.edu.ng')) found.email = 'Enter your NUTM work email, ending in @nutm.edu.ng.'
    return found
  }

  const sendCode = () => {
    const found = idErrors()
    setErrors(found)
    if (Object.keys(found).length) return
    wait('send', () => { setSent(true); setSeconds(45) })
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const found = idErrors()
    if (values.code.trim().toUpperCase() !== DEMO_CODE) found.code = 'That code is incorrect. Check it and try again.'
    if (!/^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(values.password)) found.password = 'Use at least 8 characters, with a letter, a number and a special character.'
    if (values.repeat !== values.password) found.repeat = "Passwords don't match."
    setErrors(found)
    if (!Object.keys(found).length) wait('verify', () => setStep('confirm'))
  }

  if (step === 'welcome') return (
    <main className="flex min-h-screen flex-col bg-[#172033] text-white lg:flex-row">
      <img src="/welcome.jpg" alt="NUTM main gate" className="h-64 w-full object-cover lg:h-auto lg:w-[58%]" />
      <div className="flex flex-1 flex-col justify-center gap-4 bg-linear-160 from-[#455F99] to-[#172033] p-8 lg:p-12">
        <h1 className="text-4xl font-bold">Welcome to APTrack</h1>
        <p>Your account has been successfully activated. You can continue with your applications.</p>
        <button className={`${primary} mt-12`}>Continue to Dashboard</button>
      </div>
    </main>
  )

  if (step === 'confirm') return (
    <AuthLayout>
      <div className={card}>
        <h1 className="text-xl font-semibold">Confirm Your Details</h1>
        <p className="text-sm text-slate-500">Check that your details are accurate before continuing.</p>
        <dl>
          {details.map(([label, value]) => (
            <div key={label} className="mb-4"><dt className="text-sm font-semibold">{label}</dt><dd className="mt-1">{value}</dd></div>
          ))}
        </dl>
        <div className="flex gap-8">
          <button className="h-10 rounded-lg border border-line px-6 text-sm font-semibold" onClick={() => setStep('form')}>Back</button>
          <button className={primary} disabled={!!busy} onClick={() => wait('activate', () => setStep('welcome'))}>
            {busy === 'activate' ? 'Activating…' : 'Activate Account'}
          </button>
        </div>
      </div>
      <p className="mt-6 text-sm">Not your details or details mismatch? <a href="mailto:HR@aptrack.edu.ng" className="font-semibold text-primary">Contact HR</a></p>
    </AuthLayout>
  )

  return (
    <AuthLayout>
      <form className={card} onSubmit={submit} noValidate>
        <h1 className="text-2xl font-semibold">Activate your account</h1>
        <p className="text-sm text-slate-500">Use your university details.</p>
        <Field label="Staff ID" placeholder="e.g. NUTM/345/BUR" {...bind('id')} />
        <Field label="Work Email" type="email" placeholder="e.g. ucheakile@nutm.edu.ng" hint="A verification code will be sent to your email" {...bind('email')} />
        <div className="text-center text-sm">
          {!sent ? (
            <button type="button" className="h-10 rounded-lg bg-primary px-4 font-semibold text-white" disabled={!!busy} onClick={sendCode}>
              {busy === 'send' ? 'Sending code…' : 'Get Verification Code'}
            </button>
          ) : (
            <p>Didn't get the code?{' '}
              <button type="button" className="font-semibold text-primary" disabled={seconds > 0} onClick={sendCode}>Resend Code</button>
              {seconds > 0 && <span className="ml-2 text-slate-500">{seconds}s</span>}
              <span className="mt-1 block text-slate-500">Demo code: {DEMO_CODE}</span>
            </p>
          )}
        </div>
        <Field label="Verification Code" placeholder="e.g. N456BA" disabled={!sent} {...bind('code')} />
        <Field label="Password" type="password" placeholder="At least 8 characters" hint="Use a letter, a number and a special character." disabled={!sent} {...bind('password')} />
        <Field label="Confirm Password" type="password" disabled={!sent} {...bind('repeat')} />
        <button type="submit" className={primary} disabled={!sent || !!busy}>{busy === 'verify' ? 'Verifying…' : 'Continue'}</button>
      </form>
      <p className="mt-6 text-sm">Already have an account? <Link to="#" className="font-semibold text-primary">Sign In</Link></p>
    </AuthLayout>
  )
}
