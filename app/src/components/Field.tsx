import { useState } from 'react'
import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; hint?: string }

export default function Field({ label, error, hint, type, ...input }: Props) {
  const [show, setShow] = useState(false)
  const password = type === 'password'

  return (
    <label className="block text-sm font-semibold">
      {label}
      <span className="relative mt-2 block">
        <input {...input} type={password && show ? 'text' : type} aria-invalid={!!error}
          className="h-10 w-full rounded-lg bg-white px-4 text-base font-normal" />
        {password && (
          <button type="button" className="absolute top-2 right-4 text-primary" onClick={() => setShow(!show)}>
            {show ? 'Hide' : 'Show'}
          </button>
        )}
      </span>
      {(error || hint) && (
        <span className={`mt-1 block text-sm font-normal ${error ? 'text-[#B91C1C]' : 'text-slate-500'}`}>{error || hint}</span>
      )}
    </label>
  )
}
