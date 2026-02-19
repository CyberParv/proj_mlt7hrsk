interface SimpleHeroProps {
  title: string
  subtitle: string
  image: string
}

export function SimpleHero({ title, subtitle, image }: SimpleHeroProps) {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${image}')` }} />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative mx-auto max-w-5xl px-4 text-center text-white sm:px-6">
        <h1 className="text-4xl font-semibold md:text-6xl">{title}</h1>
        <p className="mt-4 text-lg text-white/80 md:text-xl">{subtitle}</p>
      </div>
    </section>
  )
}
