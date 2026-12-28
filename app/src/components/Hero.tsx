const button = 'flex h-10 w-full items-center justify-center rounded-lg px-4 text-sm font-semibold sm:w-[180px]'

export default function Hero() {
  return (
    <section className="flex flex-col gap-8 bg-[#F2F3FD] px-6 py-8 lg:flex-row lg:items-start lg:px-20">
      <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
        <span className="flex items-center gap-2 rounded-full bg-[#F0FDF4] px-2 py-1 text-xs text-[#15803D]">
          <img src="/dot.svg" alt="" className="size-1.5" />
          Vacancies Open
        </span>
        <h1 className="max-w-lg text-[40px] font-bold leading-12">
          Your Academic and Work Career. Simplified.
        </h1>
        <p className="max-w-lg text-base text-[#27324A]">
          Explore academic opportunities and manage appointment and promotion applications through one transparent digital platform. Built to make the process easy and speedy.
        </p>
        <div className="flex w-full flex-col gap-4 sm:flex-row sm:gap-8">
          <button className={`${button} border border-line bg-white`}>Sign In</button>
          <a href="#vacancies" className={`${button} bg-primary text-white`}>Explore Vacancies</a>
        </div>
      </div>
      <img src="/hero.png" alt="APTrack dashboard on a laptop and phone" className="aspect-[730/306] w-full object-cover lg:w-[57%]" />
    </section>
  )
}
