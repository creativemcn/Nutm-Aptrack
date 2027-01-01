const columns = [
  { title: 'Quick Links', links: [['Home', '#home'], ['How It Works', '#how'], ['Vacancies', '#vacancies'], ['FAQs', '#faqs']] },
  { title: 'Account', links: [['Create Account', '/create-account'], ['Sign In', '#']] },
  { title: 'Legal', links: [['Terms and Conditions', '#'], ['Official Page', '#'], ['Support', '#'], ['Privacy Policy', '#']] },
]

export default function Footer() {
  return (
    <footer className="bg-ink px-6 py-8 text-slate-300 lg:px-20">
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-bold text-white">APTrack</p>
          <p className="mt-3 max-w-xs text-sm">A smarter and more transparent way to manage academic appointments and promotions at the Nigerian University of Technology and Management.</p>
        </div>
        {columns.map(column => (
          <nav key={column.title}>
            <h3 className="text-lg font-semibold text-white">{column.title}</h3>
            {column.links.map(([name, href]) => (
              <a key={name} href={href} className="mt-3 block text-sm font-semibold">{name}</a>
            ))}
          </nav>
        ))}
      </div>
      <p className="mt-8 border-t border-slate-700 pt-6 text-center text-xs">© 2026. All rights reserved. Created by Team EMANY for <b className="text-white">ATF HACKATHON</b></p>
    </footer>
  )
}
