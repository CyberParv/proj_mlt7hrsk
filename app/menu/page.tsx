import { MenuTabs } from '@/components/MenuTabs'
import { SimpleHero } from '@/components/SimpleHero'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/ui/button'

const menuCategories = [
  {
    name: 'Antipasti',
    description: 'Begin your journey with our selection of Italian starters',
    items: [
      {
        name: 'Burrata Caprese',
        description: 'Creamy burrata, heirloom tomatoes, fresh basil, aged balsamic reduction, extra virgin olive oil',
        price: '$18',
      },
      {
        name: 'Carpaccio di Manzo',
        description: 'Thinly sliced beef tenderloin, arugula, capers, shaved Parmigiano, lemon aioli',
        price: '$19',
      },
      {
        name: 'Calamari Fritti',
        description: 'Crispy fried calamari, cherry peppers, marinara sauce, lemon wedges',
        price: '$16',
      },
      {
        name: 'Bruschetta Trio',
        description: 'Classic tomato basil, wild mushroom, whipped ricotta with honey',
        price: '$14',
      },
      {
        name: 'Antipasto Board',
        description: 'Prosciutto di Parma, sopressata, mortadella, aged cheeses, olives, grilled vegetables',
        price: '$26',
      },
    ],
  },
  {
    name: 'Pasta',
    description: 'All pasta made fresh daily in our kitchen',
    items: [
      {
        name: 'Tagliatelle al Tartufo',
        description: 'House-made tagliatelle, black truffle cream sauce, Parmigiano-Reggiano',
        price: '$34',
        badge: 'Signature',
      },
      {
        name: 'Spaghetti alle Vongole',
        description: 'Spaghetti, littleneck clams, white wine, garlic, chili flakes, fresh parsley',
        price: '$28',
      },
      {
        name: 'Rigatoni alla Bolognese',
        description: 'Rigatoni, slow-simmered beef and pork ragù, San Marzano tomatoes',
        price: '$24',
      },
      {
        name: 'Ravioli di Zucca',
        description: 'Butternut squash ravioli, brown butter, crispy sage, amaretti crumble',
        price: '$26',
      },
      {
        name: 'Cacio e Pepe',
        description: 'Tonnarelli pasta, Pecorino Romano, freshly cracked black pepper',
        price: '$22',
      },
      {
        name: 'Lasagna della Nonna',
        description: 'Layers of fresh pasta, beef ragù, béchamel, mozzarella, baked golden',
        price: '$25',
      },
    ],
  },
  {
    name: 'Secondi',
    description: 'Main courses prepared with the finest meats and seafood',
    items: [
      {
        name: 'Ossobuco alla Milanese',
        description: 'Braised veal shank, saffron risotto, gremolata, slow-cooked 4 hours',
        price: '$42',
        badge: 'House Favorite',
      },
      {
        name: 'Branzino al Forno',
        description: 'Whole roasted Mediterranean sea bass, lemon, capers, roasted potatoes',
        price: '$38',
      },
      {
        name: 'Pollo alla Parmigiana',
        description: 'Breaded chicken breast, San Marzano tomato sauce, fresh mozzarella, basil',
        price: '$28',
      },
      {
        name: 'Bistecca Fiorentina',
        description: '32oz dry-aged porterhouse, rosemary, garlic, Tuscan olive oil (serves 2)',
        price: '$95',
      },
      {
        name: 'Saltimbocca alla Romana',
        description: 'Veal medallions, prosciutto, sage, white wine butter sauce',
        price: '$36',
      },
    ],
  },
  {
    name: 'Dolci',
    description: 'Sweet endings to complete your meal',
    items: [
      {
        name: 'Tiramisù della Nonna',
        description: 'Traditional recipe, mascarpone, espresso-soaked savoiardi, cocoa',
        price: '$14',
        badge: 'Family Recipe',
      },
      {
        name: 'Panna Cotta',
        description: 'Vanilla bean cream, seasonal berry compote, mint',
        price: '$12',
      },
      {
        name: 'Cannoli Siciliani',
        description: 'Crispy shells, sweet ricotta, chocolate chips, candied orange',
        price: '$11',
      },
      {
        name: 'Affogato',
        description: 'Vanilla gelato drowned in fresh espresso, amaretto',
        price: '$10',
      },
      {
        name: 'Torta di Cioccolato',
        description: 'Flourless chocolate cake, raspberry coulis, whipped cream',
        price: '$13',
      },
    ],
  },
]

export default function MenuPage() {
  return (
    <div>
      <SimpleHero
        title="Our Menu"
        subtitle="Traditional recipes, exceptional ingredients, unforgettable flavors"
        image="https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=1400&q=80"
      />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            title="Curated with Care"
            subtitle="Please inform your server of any allergies. Gluten-free pasta available upon request."
          />
          <div className="mt-12">
            <MenuTabs categories={menuCategories} />
          </div>
        </div>
      </section>
      <section className="bg-muted/50 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            title="Wine Selection"
            subtitle="Curated by our sommelier from Italy's finest regions"
          />
          <p className="mt-6 max-w-3xl text-muted-foreground">
            Our wine cellar features over 200 labels from Piedmont, Tuscany, Veneto, and Sicily. Ask about our wine
            pairing menu or let our sommelier guide your selection.
          </p>
          <Button asChild className="mt-8">
            <a href="/menu#wine">View Wine List</a>
          </Button>
        </div>
      </section>
    </div>
  )
}
