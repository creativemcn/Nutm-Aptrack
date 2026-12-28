import { useState } from 'react'

const requirements = [
  'Relevant postgraduate qualification in the required discipline.',
  'Demonstrable teaching and research experience.',
  'Evidence of scholarly publications, where applicable.',
  'Relevant professional qualifications and supporting documents.',
]
const jobs = [
  { title: 'Lecturer 1', dept: 'Medical Rehabilitation', type: 'Academic', advert: 'Internal', deadline: '28th April 2027', needs: requirements },
  { title: 'Accounting Officer', dept: 'Bursary Department', type: 'Non-Academic', advert: 'External', deadline: '28th April 2027', needs: ['Requirements to be confirmed.'] },
  { title: 'Senior Lecturer', dept: 'Chemical Engineering', type: 'Academic', advert: 'Internal', deadline: '2nd July 2028', needs: requirements },
]
const field = 'h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm'

export default function Vacancies() {
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')
  const [open, setOpen] = useState('Lecturer 1')
  const shown = jobs.filter(job =>
    (!type || job.type === type) &&
    `${job.title} ${job.dept}`.toLowerCase().includes(search.toLowerCase()))

  return (
    <section id="vacancies" className="border-b border-line px-6 py-8 lg:px-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Open <span className="text-[#0F766E]">Positions</span></h2>
        <div className="flex flex-wrap gap-4">
          <select aria-label="Filter by type" className={field} value={type} onChange={e => setType(e.target.value)}>
            <option value="">All positions</option>
            <option>Academic</option>
            <option>Non-Academic</option>
          </select>
          <input type="search" aria-label="Search vacancies" placeholder="Search For Vacancies" className={field} value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-500">Discover opportunities at NUTM and find a position that matches your qualifications and professional experience.</p>
      <p className="mt-4 rounded-lg bg-yellow-50 px-4 py-2 text-xs">
        <b>Beware of recruitment scams:</b> NUTM does not charge any fee to apply or be appointed. Apply only through Aptrack.edu.ng and never share your passwords or send money to anyone promising a job. Report suspicious messages to HR@aptrack.edu.ng
      </p>
      <div className="mt-4 space-y-2">
        {shown.map(job => (
          <article key={job.title} className="rounded-xl border border-line bg-white p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold">{job.title}</h3>
                <p className="text-sm">{job.dept} · {job.type} Position</p>
              </div>
              <div className="flex gap-2 text-xs">
                <span className="rounded-full bg-green-50 px-3 py-1 text-green-700">Open</span>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-700">{job.advert} Advert</span>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-4 text-sm">
              <p><span className="text-xs text-slate-500">Application Deadline</span><br />{job.deadline}</p>
              <p><span className="text-xs text-slate-500">Employment Type</span><br />Full-time</p>
              <button className="h-10 rounded-lg border border-line px-4 font-semibold" aria-expanded={open === job.title} onClick={() => setOpen(open === job.title ? '' : job.title)}>
                {open === job.title ? 'Hide' : 'View'} Details
              </button>
            </div>
            {open === job.title && (
              <div className="mt-4 border-t border-line pt-4">
                <h4 className="font-semibold">Requirements</h4>
                <ul className="my-3 list-disc pl-5 text-sm text-slate-500">
                  {job.needs.map(need => <li key={need}>{need}</li>)}
                </ul>
                <button className="h-10 w-32 rounded-lg bg-primary text-sm font-semibold text-white">Apply</button>
              </div>
            )}
          </article>
        ))}
        {shown.length === 0 && <p className="text-sm">No vacancies match your search.</p>}
      </div>
    </section>
  )
}
