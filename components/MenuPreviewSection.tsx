import Link from 'next/link'
import { SectionHeading } from '@/components/SectionHeading'
import { MenuCard } from '@/components/MenuCard'
import { Button } from '@/components/ui/button'

const featuredItems = [
  {
    name: 'Burrata Caprese',
    description: 'Creamy burrata, heirloom tomatoes, fresh basil, aged balsamic reduction',
    price: '$18',
    badge: "Chef's Choice",
  },
  {
    name: 'Tagliatelle al Tartufo',
    description: 'House-made tagliatelle, black truffle cream sauce, Parmigiano-Reggiano',
    price: '$34',
    badge: 'Signature',
  },
  {
    name: 'Ossobuco alla Milanese',
    description: 'Braised veal shank, saffron risotto, gremolata, slow-cooked for 4 hours',
    price: '$42',
    badge: 'House Favorite',
  },
  {
    name: 'Tiramisù della Nonna',
    description: 'Traditional recipe with mascarpone, espresso-soaked savoiardi, cocoa',
    price: '$14',
    badge: 'Family Recipe',
  },
]

export function MenuPreviewSection() {
  return (
    <section id="menu-preview" className="bg-muted/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading title="Our Signature Dishes" subtitle="Handcrafted with passion, served with pride" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {featuredItems.map((item) => (
            <MenuCard key={item.name} {...item} />
          ))}
        </div>
        <Button asChild className="mt-10">
          <Link href="/menu">Explore Full Menu</Link>
        </Button>
      </div>
    </section>
  )
}
