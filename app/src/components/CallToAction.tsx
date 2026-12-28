const button = 'flex h-10 w-full items-center justify-center rounded-lg text-sm font-semibold sm:w-[180px]'

export default function CallToAction() {
  return (
    <section className="px-6 py-8 text-center">
      <h2 className="text-3xl font-bold lg:text-[40px]">Ready to take the <span className="text-[#0F766E]">next step?</span></h2>
      <p className="mt-4 text-sm">Explore open positions at NUTM or sign in to continue your application.</p>
      <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
        <button className={`${button} border border-line bg-white`}>Sign In</button>
        <a href="#vacancies" className={`${button} bg-primary text-white`}>Explore Vacancies</a>
      </div>
    </section>
  )
}
