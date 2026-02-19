import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative min-h-[80vh] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-center px-4 py-20 sm:px-6">
        <div className="max-w-2xl space-y-6 text-white">
          <span className="inline-flex w-fit items-center rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.2em]">
            Est. 1987 • Family Owned
          </span>
          <h1 className="text-5xl font-semibold md:text-7xl">A Taste of Italy, Made with Love</h1>
          <p className="text-lg text-white/80 md:text-xl">
            Experience authentic Italian flavors crafted from generations of family recipes, using only the freshest
            ingredients imported directly from Italy.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/reservations">Reserve Your Table</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10">
              <Link href="/menu">View Our Menu</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
