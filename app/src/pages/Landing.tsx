import Header from '../components/Header'
import Hero from '../components/Hero'
import Features from '../components/Features'
import CallToAction from '../components/CallToAction'
import Footer from '../components/Footer'
import Faq from '../components/Faq'
import Vacancies from '../components/Vacancies'
import ProcessSteps from '../components/ProcessSteps'

export default function Landing() {
  return (
    <main className="min-h-screen bg-page text-ink">
      <Header />
      <Hero />
      <Features />
      <ProcessSteps />
      <Vacancies />
      <Faq />
      <CallToAction />
      <Footer />
    </main>
  )
}
