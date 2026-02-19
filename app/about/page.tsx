import { SimpleHero } from '@/components/SimpleHero'
import { FeatureSplit } from '@/components/FeatureSplit'
import { SectionHeading } from '@/components/SectionHeading'
import { Card } from '@/components/ui/card'

const values = [
  {
    title: 'Authenticity',
    description: 'True to our Italian roots in every dish',
  },
  {
    title: 'Quality',
    description: 'Only the finest ingredients, no shortcuts',
  },
  {
    title: 'Family',
    description: 'Every guest treated like family',
  },
  {
    title: 'Tradition',
    description: 'Honoring recipes passed through generations',
  },
]

const team = [
  {
    name: 'Marco Rossi',
    role: 'Executive Chef & Owner',
    image: 'https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?auto=format&fit=crop&w=800&q=80',
    bio: 'Third-generation chef trained in Bologna and Rome.',
  },
  {
    name: 'Sofia Rossi',
    role: 'Pastry Chef',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
    bio: "Marco's daughter, specializing in traditional Italian desserts.",
  },
  {
    name: 'Antonio Rossi',
    role: 'Sous Chef',
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80',
    bio: "Marco's son, master of fresh pasta and ragù.",
  },
  {
    name: 'Elena Marchetti',
    role: 'Sommelier',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
    bio: 'Certified sommelier with expertise in Italian wines.',
  },
]

const awards = [
  { name: 'Best Italian Restaurant 2023', source: 'City Dining Awards' },
  { name: 'Certificate of Excellence', source: 'TripAdvisor 2020-2024' },
  { name: 'James Beard Nominee', source: 'Outstanding Restaurant 2019' },
  { name: 'Wine Spectator Award', source: 'Award of Excellence 2022' },
]

export default function AboutPage() {
  return (
    <div>
      <SimpleHero
        title="Our Story"
        subtitle="Four generations of Italian culinary tradition"
        image="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1400&q=80"
      />
      <FeatureSplit
        id="history"
        headline="From Bologna to Your Table"
        subheadline="A Family Legacy Since 1987"
        description="The Rossi family's culinary journey began in 1952 when Nonna Maria opened a small trattoria in Bologna's historic center. Her recipes, passed down from her mother and grandmother, became legendary in the neighborhood. When her grandson Marco emigrated to America in 1987, he carried with him a worn leather notebook filled with those cherished family recipes.\n\nLa Dolce Vita opened its doors on Mulberry Street that same year, bringing authentic Emilia-Romagna cuisine to New York. Today, Chef Marco's children work alongside him in the kitchen, ensuring that Nonna Maria's legacy continues for generations to come."
        image="https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=1400&q=80"
      />
      <section className="bg-muted/40 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading title="Our Philosophy" subtitle="Simple food made with exceptional ingredients." />
          <p className="mt-6 max-w-4xl text-muted-foreground">
            We believe that great Italian food is simple food made with exceptional ingredients and genuine love. We
            import our olive oil from a family farm in Umbria, our San Marzano tomatoes from the slopes of Mount
            Vesuvius, and our Parmigiano-Reggiano from a cooperative in Parma that has been making cheese for 200 years.
            Our pasta is made fresh every morning, our sauces simmer for hours, and every dish is prepared with the
            same care Nonna Maria put into her cooking.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {values.map((value) => (
              <Card key={value.title} className="p-6">
                <h3 className="text-lg font-semibold text-foreground">{value.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading title="Meet Our Team" subtitle="The passionate people behind every dish" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <Card key={member.name} className="p-6 text-center">
                <div
                  className="mx-auto mb-4 h-32 w-32 rounded-full bg-cover bg-center"
                  style={{ backgroundImage: `url('${member.image}')` }}
                />
                <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-primary">{member.role}</p>
                <p className="mt-3 text-sm text-muted-foreground">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-muted/40 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading title="Recognition" subtitle="Awards celebrating our culinary journey" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {awards.map((award) => (
              <Card key={award.name} className="p-6">
                <h3 className="text-lg font-semibold text-foreground">{award.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{award.source}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
