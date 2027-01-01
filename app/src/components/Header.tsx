import { useState } from 'react'

const links = [
  ['Home', '#home'],
  ['Vacancies', '#vacancies'],
  ['How It Works', '#how'],
  ['FAQs', '#faqs'],
]
const button = 'flex h-10 cursor-pointer items-center justify-center rounded-lg px-4 text-sm font-semibold'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header id="home" className="flex flex-wrap items-center justify-between gap-3 bg-white px-6 py-4 lg:px-20">
      <img src="/logo.png" alt="APTrack" className="w-40" />
      <button className={`${button} border border-line lg:hidden`} aria-expanded={open} onClick={() => setOpen(!open)}>
        ☰ Menu
      </button>
      <nav className={`${open ? 'flex' : 'hidden'} order-last w-full flex-col gap-2 lg:order-none lg:flex lg:w-auto lg:flex-row`}>
        {links.map(([name, href]) => (
          <a key={name} href={href} className={`${button} text-primary`} onClick={() => setOpen(false)}>
            {name}
          </a>
        ))}
      </nav>
      <div className={`${open ? 'flex' : 'hidden'} order-last w-full justify-center gap-8 lg:order-none lg:flex lg:w-auto`}>
        <button className={`${button} w-[120px] border border-line bg-white`}>Sign In</button>
        <a href="/create-account" className={`${button} bg-primary text-white`}>Create Account</a>
      </div>
    </header>
  )
}
