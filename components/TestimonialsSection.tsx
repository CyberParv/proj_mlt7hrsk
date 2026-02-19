import { Star } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { SectionHeading } from '@/components/SectionHeading'

interface Testimonial {
  name: string
  quote: string
  rating: number
  location: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah M.',
    quote:
      'The best Italian food outside of Italy. The tagliatelle al tartufo transported me straight to Florence.',
    rating: 5,
    location: 'Local Guide',
  },
  {
    name: 'Robert & Linda K.',
    quote:
      'We celebrated our 25th anniversary here and it was magical. The wine pairing and impeccable service were perfection.',
    rating: 5,
    location: 'Anniversary Celebration',
  },
  {
    name: 'Michael T.',
    quote:
      "Chef Marco's ossobuco is legendary. I've been coming here for 15 years and the quality never wavers.",
    rating: 5,
    location: 'Regular Guest',
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-muted/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title="What Our Guests Say" subtitle="Stories from our table to yours" />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-border/60 p-6 shadow-sm">
              <div className="flex items-center gap-1">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">“{testimonial.quote}”</p>
              <p className="mt-4 text-sm font-semibold text-foreground">{testimonial.name}</p>
              <p className="text-xs text-muted-foreground">{testimonial.location}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
