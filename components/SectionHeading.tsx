interface SectionHeadingProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ title, subtitle, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'text-center' : 'text-left'}>
      <p className="mb-3 text-sm uppercase tracking-[0.2em] text-primary">La Dolce Vita</p>
      <h2 className="text-3xl font-semibold text-foreground md:text-5xl">{title}</h2>
      {subtitle ? <p className="mt-3 text-muted-foreground md:text-lg">{subtitle}</p> : null}
      <div className={align === 'center' ? 'mx-auto mt-6 h-[2px] w-16 bg-accent' : 'mt-6 h-[2px] w-16 bg-accent'} />
    </div>
  )
}
