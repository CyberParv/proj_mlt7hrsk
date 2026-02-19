import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function CTABanner() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-primary/70" />
      <div className="relative mx-auto max-w-6xl px-4 text-center text-primary-foreground sm:px-6">
        <h2 className="text-3xl font-semibold md:text-5xl">Reserve Your Experience</h2>
        <p className="mt-4 text-lg text-primary-foreground/80">
          Join us for an unforgettable evening of authentic Italian dining.
        </p>
        <ul className="mt-6 space-y-2 text-primary-foreground/80">
          <li>Private dining rooms available</li>
          <li>Special occasion celebrations</li>
          <li>Wine pairing experiences</li>
        </ul>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild variant="secondary">
            <Link href="/reservations">Book a Table</Link>
          </Button>
          <span className="text-sm uppercase tracking-[0.2em]">(555) 234-5678</span>
        </div>
      </div>
    </section>
  )
}
