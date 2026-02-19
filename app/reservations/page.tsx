import { SimpleHero } from '@/components/SimpleHero'
import { ReservationSection } from '@/components/ReservationSection'
import { FeatureSplit } from '@/components/FeatureSplit'
import { SectionHeading } from '@/components/SectionHeading'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const policies = [
  {
    title: 'Cancellation',
    description: 'Please cancel at least 24 hours in advance. Late cancellations may incur a $25 per person fee.',
  },
  {
    title: 'Large Parties',
    description: 'Groups of 6+ may require a credit card to hold the reservation.',
  },
  {
    title: 'Dress Code',
    description: 'Smart casual attire. No athletic wear or flip-flops please.',
  },
  {
    title: 'Wait Time',
    description: 'Tables held for 15 minutes past reservation time. Please call if running late.',
  },
]

export default function ReservationsPage() {
  return (
    <div>
      <SimpleHero
        title="Reserve Your Table"
        subtitle="Join us for an unforgettable dining experience"
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80"
      />
      <ReservationSection />
      <FeatureSplit
        id="private-dining"
        headline="Private Dining"
        subheadline="Exclusive spaces for special occasions"
        description="Our elegant private dining room accommodates up to 40 guests, perfect for rehearsal dinners, corporate events, birthday celebrations, and intimate gatherings. Enjoy a customized menu crafted by Chef Marco specifically for your event."
        image="https://images.unsplash.com/photo-1481833761820-0509d3217039?auto=format&fit=crop&w=1400&q=80"
        features={[
          { title: 'Customized tasting menus', description: 'Personalized courses for your celebration.' },
          { title: 'Dedicated service staff', description: 'Attentive service throughout your event.' },
          { title: 'Audio/visual equipment', description: 'Presentation-ready private dining.' },
          { title: 'Wine pairing packages', description: 'Curated by our sommelier.' },
        ]}
      />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading title="Reservation Policies" subtitle="Help us keep every experience seamless." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {policies.map((policy) => (
              <Card key={policy.title} className="p-6">
                <h3 className="text-lg font-semibold text-foreground">{policy.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{policy.description}</p>
              </Card>
            ))}
          </div>
          <Button asChild className="mt-10">
            <a href="mailto:events@ladolcevita.com">Inquire About Private Events</a>
          </Button>
        </div>
      </section>
    </div>
  )
}
