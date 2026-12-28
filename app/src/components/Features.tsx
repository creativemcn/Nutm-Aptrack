const features = [
  ['Apply Online', 'Create an account and submit your academic appointment or promotion application online. Upload your CV, certificates and supporting documents securely in one convenient place.'],
  ['Check Eligibility and Completeness', 'Review your application requirements and check that all necessary documents and information have been provided before submission.'],
  ['Track Application Progress', 'Follow your application as it moves through departmental, committee and HR reviews. Stay updated on its progress and approval status.'],
]

export default function Features() {
  return (
    <section className="border-b border-line px-6 py-8 lg:px-20">
      <h2 className="text-2xl font-bold">
        Applications and Promotions <span className="text-[#0F766E]">Made Easy</span>
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        A simpler, more transparent way to manage academic applications and follow each stage of the review process.
      </p>
      <div className="mt-4 grid gap-8 lg:grid-cols-3">
        {features.map(([title, text], i) => (
          <article key={title} className="rounded-xl border border-line bg-white p-6">
            <img src={`/feature-${i + 1}.png`} alt="" className="mb-4 h-56 w-full object-contain" />
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-5">{text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
