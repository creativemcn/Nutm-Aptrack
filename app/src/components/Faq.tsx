const faqs = [
  ['Who can create an account on APTrack?', 'APTrack supports prospective applicants seeking academic appointments at NUTM as well as existing university staff managing appointment and promotion applications. Select the appropriate account access option to get started.'],
  ['What documents do I need to submit?', 'Required documents depend on the position or promotion category. These may include your curriculum vitae, academic certificates, professional qualifications, publications and other supporting evidence specified in the application requirements.'],
  ['Can I save my application and continue later?', "You can access your application through your account dashboard. The availability of draft saving and editing will depend on the application's submission rules."],
  ['How do I know if my application is complete?', 'Review the application requirements and ensure that all mandatory information and supporting documents have been provided. APTrack helps you identify missing application information before submission.'],
  ['How can I track my application status?', "Sign in to your account and visit your dashboard to follow your application's progress through the departmental, committee and HR review stages."],
  ['Can I edit my application after submission?', 'Once submitted, an application may be restricted from further editing. Contact the appropriate university administrative office if you need assistance.'],
  ['Still have questions?', 'Contact HR by email at HR@aptrack.edu.ng'],
]

export default function Faq() {
  return (
    <section id="faqs" className="border-b border-line px-6 py-8 lg:px-20">
      <h2 className="text-2xl font-bold">Frequently Asked <span className="text-[#0F766E]">Questions</span></h2>
      <p className="mt-2 text-base">Find answers to common questions about applications, eligibility, document submission and tracking your progress on APTrack.</p>
      <div className="mt-3 space-y-2">
        {faqs.map(([question, answer], i) => (
          <details key={question} open={i === 0} className="group rounded-lg border border-teal-200 bg-white">
            <summary className="flex cursor-pointer list-none justify-between gap-4 px-6 py-3 text-lg font-semibold">
              {question}
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </summary>
            <p className="px-6 pb-4 text-sm">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
