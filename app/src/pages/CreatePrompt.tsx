import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'

const paths = [
  { title: 'NUTM Staff?', image: '/campus.jpg', label: 'Activate Your Account', to: '/activate' },
  { title: 'New Applicant?', image: '/office.jpg', label: 'Create Your Account', to: '#' },
]

export default function CreatePrompt() {
  return (
    <AuthLayout>
      <h1 className="text-center text-3xl font-bold">Create or Activate Your <span className="text-[#0F766E]">Account</span></h1>
      <div className="mt-12 grid w-full max-w-3xl gap-8 md:grid-cols-2">
        {paths.map(path => (
          <section key={path.title} className="flex flex-col items-center gap-8 rounded-xl border border-line bg-white p-4 shadow-xl">
            <h2 className="mt-2 text-xl font-semibold">{path.title}</h2>
            <img src={path.image} alt="" className="w-full rounded-lg" />
            <Link to={path.to} className="mb-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white">{path.label}</Link>
          </section>
        ))}
      </div>
      <p className="mt-10 text-sm">Already have an account? <a href="#" className="font-semibold text-primary">Sign In</a></p>
      <p className="mt-6 rounded bg-yellow-50 px-2 py-1 text-center text-sm">Note: Creating an account does not guarantee selection, employment or promotion.</p>
    </AuthLayout>
  )
}
