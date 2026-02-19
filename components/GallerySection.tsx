import { SectionHeading } from '@/components/SectionHeading'

const images = [
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
    alt: 'Warm restaurant interior with exposed brick',
  },
  {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    alt: 'Fresh pasta being prepared',
  },
  {
    src: 'https://images.unsplash.com/photo-1510626176961-4b57d4fbad03?auto=format&fit=crop&w=800&q=80',
    alt: 'Curated Italian wine selection',
  },
  {
    src: 'https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=800&q=80',
    alt: 'Artisan dessert presentation',
  },
  {
    src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=800&q=80',
    alt: 'Romantic outdoor patio dining',
  },
  {
    src: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80',
    alt: 'Our passionate culinary team',
  },
]

export function GallerySection() {
  return (
    <section id="gallery" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading title="A Feast for the Eyes" subtitle="Moments captured at La Dolce Vita" />
        <div className="mt-10 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
          {images.map((image) => (
            <div key={image.alt} className="overflow-hidden rounded-lg">
              <img src={image.src} alt={image.alt} className="w-full rounded-lg object-cover transition duration-300 hover:scale-105" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
