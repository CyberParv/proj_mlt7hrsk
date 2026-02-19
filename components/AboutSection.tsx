import Link from 'next/link'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/ui/button'

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading title="A Family Legacy" subtitle="Four generations of culinary tradition" />
          <p className="mt-6 text-muted-foreground">
            Since 1987, the Rossi family has shared the recipes of their Bologna roots with New York City. La Dolce
            Vita is where handmade pasta, slow-simmered sauces, and warm hospitality come together to create a truly
            Italian experience.
          </p>
          <Button asChild className="mt-8">
            <Link href="/about">Read Our Story</Link>
          </Button>
        </div>
        <div
          className="aspect-[4/3] w-full rounded-lg bg-cover bg-center shadow-lg"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=1400&q=80')",
          }}
        />
      </div>
    </section>
  )
}
