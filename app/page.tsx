import { HeroSection } from '@/components/HeroSection'
import { FeatureSplit } from '@/components/FeatureSplit'
import { MenuPreviewSection } from '@/components/MenuPreviewSection'
import { CTABanner } from '@/components/CTABanner'
import { GallerySection } from '@/components/GallerySection'
import { TestimonialsSection } from '@/components/TestimonialsSection'
import { LocationSection } from '@/components/LocationSection'
import { AboutSection } from '@/components/AboutSection'
import { Leaf, Award, Heart } from 'lucide-react'

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeatureSplit
        id="introduction"
        headline="Where Every Meal Tells a Story"
        subheadline="From Nonna's Kitchen to Your Table"
        description="For over 35 years, La Dolce Vita has been serving the community with dishes that transport you straight to the rolling hills of Tuscany. Our recipes have been passed down through four generations of the Rossi family, each adding their own touch while preserving the authentic flavors that make Italian cuisine so beloved."
        image="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=80"
        features={[
          {
            title: 'Fresh Ingredients',
            description: 'Daily deliveries of local produce and imported Italian specialties.',
            icon: <Leaf className="h-5 w-5 text-primary" />,
          },
          {
            title: 'Award Winning',
            description: 'Best Italian Restaurant 2023 - City Dining Awards.',
            icon: <Award className="h-5 w-5 text-primary" />,
          },
          {
            title: 'Made with Love',
            description: 'Every dish prepared with passion and tradition.',
            icon: <Heart className="h-5 w-5 text-primary" />,
          },
        ]}
      />
      <MenuPreviewSection />
      <AboutSection />
      <CTABanner />
      <FeatureSplit
        id="chef-story"
        headline="Meet Chef Marco Rossi"
        subheadline="Third Generation Italian Chef"
        description="Born in Bologna and trained in the finest kitchens of Rome and Florence, Chef Marco brought his family's culinary legacy to America in 1987. His commitment to authenticity means every sauce is simmered for hours, every pasta is rolled by hand, and every dish carries the soul of Italian tradition."
        image="https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=1400&q=80"
        reverse
        quote="Cooking is not just about ingredients. It's about memories, family, and the love we put into every dish."
        credentials={[
          'Trained at Culinary Institute of Bologna',
          'Former sous chef at Ristorante Pappagallo',
          'James Beard Award Nominee 2019',
        ]}
      />
      <GallerySection />
      <TestimonialsSection />
      <LocationSection />
    </div>
  )
}
