import { Leaf, Flame, Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { Card } from '@/components/ui/card'

interface FeatureItem {
  title: string
  description: string
  icon: ReactNode
}

const features: FeatureItem[] = [
  {
    title: 'Fresh Ingredients',
    description: 'Seasonal produce, artisan cheeses, and imported Italian specialties delivered daily.',
    icon: <Leaf className="h-6 w-6 text-primary" />,
  },
  {
    title: 'House-Made Pasta',
    description: 'Hand-rolled tagliatelle, ravioli, and gnocchi prepared every morning.',
    icon: <Flame className="h-6 w-6 text-primary" />,
  },
  {
    title: 'Warm Hospitality',
    description: 'Candlelit dining room, curated wine list, and service rooted in tradition.',
    icon: <Sparkles className="h-6 w-6 text-primary" />,
  },
]

export function FeaturesSection() {
  return (
    <section id="menu" className="bg-background py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground">Menu highlights & story</h2>
          <p className="mt-3 text-muted-foreground">
            From fire-roasted entrées to decadent desserts, our kitchen celebrates the flavors of the season.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="border-border/60 p-6 shadow-sm">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
