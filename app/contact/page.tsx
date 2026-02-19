import { SimpleHero } from '@/components/SimpleHero'
import { ContactForm } from '@/components/ContactForm'
import { SectionHeading } from '@/components/SectionHeading'
import { MapEmbed } from '@/components/MapEmbed'

const hours = [
  { days: 'Monday - Thursday', time: '5:00 PM - 10:00 PM' },
  { days: 'Friday - Saturday', time: '5:00 PM - 11:00 PM' },
  { days: 'Sunday', time: '4:00 PM - 9:00 PM' },
  { days: 'Sunday Brunch', time: '11:00 AM - 2:30 PM' },
]

export default function ContactPage() {
  return (
    <div>
      <SimpleHero
        title="Get in Touch"
        subtitle="We'd love to hear from you"
        image="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1400&q=80"
      />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading title="Contact Information" subtitle="Visit, call, or message our team" />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Address</h3>
                <p className="mt-2 text-muted-foreground">247 Mulberry Street, Little Italy, NY 10012</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Phone</h3>
                <p className="mt-2 text-muted-foreground">(555) 234-5678</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Email</h3>
                <p className="mt-2 text-muted-foreground">info@ladolcevita.com</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Hours</h3>
                <ul className="mt-2 space-y-2 text-muted-foreground">
                  {hours.map((item) => (
                    <li key={item.days} className="flex justify-between">
                      <span>{item.days}</span>
                      <span>{item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Social</h3>
                <p className="mt-2 text-muted-foreground">Instagram: @ladolcevitanyc</p>
                <p className="text-muted-foreground">Facebook: LaDolceVitaNYC</p>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
      <section className="bg-muted/40 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading title="Find Us" subtitle="Easy access via subway, taxi, or valet." />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <MapEmbed />
            <div className="space-y-4 text-muted-foreground">
              <p>Parking: Complimentary valet parking available Friday - Sunday evenings.</p>
              <p>Transit: Subway - Spring St (6), Broadway-Lafayette (B/D/F/M).</p>
              <p>We are located just steps from the historic heart of Little Italy.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
