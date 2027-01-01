import type { ReactNode } from 'react'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen bg-page text-ink">
      <aside className="hidden w-[36%] flex-col justify-between bg-linear-160 from-[#455F99] from-30% to-[#172033] to-75% p-20 text-white lg:flex">
        <div className="rounded bg-white p-3"><img src="/logo.png" alt="APTrack" className="w-48" /></div>
        <div>
          <p className="text-3xl font-bold">Intelligent Administration. Transparent Progress.</p>
          <p className="mt-4 text-slate-300">Appointments and promotions at NUTM, in one place.</p>
        </div>
      </aside>
      <div className="flex flex-1 flex-col items-center px-4 py-12">
        <img src="/logo.png" alt="APTrack" className="mb-6 w-40 lg:hidden" />
        {children}
      </div>
    </main>
  )
}
