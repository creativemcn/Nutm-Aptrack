import { CircleCheck, FileCheck, FileUp, UserCheck, UserPlus, Users } from 'lucide-react'

const steps = [
  { tag: 'Onboarding', title: 'Create Account or Sign In', Icon: UserPlus, text: 'Register as a new applicant or sign in to your existing account to access the application portal.' },
  { tag: 'Documentation', title: 'Submit Documents', Icon: FileUp, text: 'Complete your application details and upload your CV, academic qualifications, certificates and other required supporting documents.' },
  { tag: 'Internal Review', title: 'HoD Review', Icon: UserCheck, text: 'Your application is forwarded to your Head of Department for an initial review and assessment.' },
  { tag: 'Committee Review', title: 'Committee Review', Icon: Users, text: 'The designated committee evaluates your application and supporting documents in accordance with institutional requirements.' },
  { tag: 'HR Review', title: 'HR Review', Icon: FileCheck, text: 'The Human Resources department reviews the application and verifies the necessary information before the final decision.' },
  { tag: 'Authority Approval', title: 'Approval', Icon: CircleCheck, text: 'The application proceeds to the appropriate approval authority. View the outcome and track the final status through your dashboard.' },
]

export default function ProcessSteps() {
  return (
    <section id="how" className="border-b border-line px-6 py-8 lg:px-20">
      <h2 className="text-2xl font-bold">
        A Clear and Transparent <span className="text-[#0F766E]">Application Process</span>
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        From account creation to final approval, APTrack makes every stage of the application process easier to follow.
      </p>
      <div className="mt-4 grid gap-8 lg:grid-cols-3">
        {steps.map(({ tag, title, Icon, text }, i) => (
          <article key={title} className="rounded-xl border border-line bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-xl font-semibold text-primary">0{i + 1}</span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">{tag}</span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                <Icon size={20} />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-5">{text}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
