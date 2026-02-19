import { SectionHeading } from '@/components/SectionHeading'

interface FeatureItem {
  title: string
  description: string
  icon?: React.ReactNode
}

interface FeatureSplitProps {
  id?: string
  headline: string
  subheadline?: string
  description: string
  image: string
  reverse?: boolean
  features?: FeatureItem[]
  quote?: string
  credentials?: string[]
}

export function FeatureSplit({
  id,
  headline,
  subheadline,
  description,
  image,
  reverse,
  features,
  quote,
  credentials,
}: FeatureSplitProps) {
  return (
    <section id={id} className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div className={reverse ? 'order-2 lg:order-1' : 'order-1'}>
          <SectionHeading title={headline} subtitle={subheadline} />
          <p className="mt-6 whitespace-pre-line text-muted-foreground">{description}</p>
          {quote ? (
            <blockquote className="mt-6 border-l-4 border-accent pl-4 text-lg italic text-foreground">
              “{quote}”
            </blockquote>
          ) : null}
          {features ? (
            <ul className="mt-6 space-y-4">
              {features.map((feature) => (
                <li key={feature.title} className="flex items-start gap-3">
                  {feature.icon ? (
                    <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                      {feature.icon}
                    </span>
                  ) : null}
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : null}
          {credentials ? (
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              {credentials.map((credential) => (
                <li key={credential}>• {credential}</li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className={reverse ? 'order-1 lg:order-2' : 'order-2'}>
          <div
            className="aspect-[4/3] w-full rounded-lg bg-cover bg-center shadow-lg"
            style={{ backgroundImage: `url('${image}')` }}
          />
        </div>
      </div>
    </section>
  )
}
