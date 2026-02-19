import { SectionHeading } from '@/components/SectionHeading'
import { MapEmbed } from '@/components/MapEmbed'

const hours = [
  { days: 'Monday - Thursday', time: '5:00 PM - 10:00 PM' },
  { days: 'Friday - Saturday', time: '5:00 PM - 11:00 PM' },
  { days: 'Sunday', time: '4:00 PM - 9:00 PM' },
  { days: 'Sunday Brunch', time: '11:00 AM - 2:30 PM' },
]

export function LocationSection() {
  return (
    <section id="location" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading title="Visit Us" subtitle="We can't wait to welcome you" />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <MapEmbed />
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
              <p className="mt-2 text-muted-foreground">reservations@ladolcevita.com</p>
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
            <p className="text-sm text-muted-foreground">
              Complimentary valet parking available Friday - Sunday.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
