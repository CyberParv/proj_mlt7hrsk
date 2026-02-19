'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { MenuCard } from '@/components/MenuCard'

interface MenuItem {
  name: string
  description: string
  price: string
  badge?: string
}

interface MenuCategory {
  name: string
  description: string
  items: MenuItem[]
}

interface MenuTabsProps {
  categories: MenuCategory[]
}

export function MenuTabs({ categories }: MenuTabsProps) {
  const [active, setActive] = React.useState(categories[0]?.name ?? '')
  const activeCategory = categories.find((category) => category.name === active)

  return (
    <div>
      <div className="flex flex-wrap gap-4 border-b border-border/60 pb-4">
        {categories.map((category) => (
          <button
            key={category.name}
            onClick={() => setActive(category.name)}
            className={cn(
              'text-sm font-medium uppercase tracking-wide text-muted-foreground transition-colors',
              active === category.name && 'text-primary'
            )}
          >
            {category.name}
          </button>
        ))}
      </div>
      {activeCategory ? (
        <div className="mt-8">
          <p className="text-muted-foreground">{activeCategory.description}</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {activeCategory.items.map((item) => (
              <MenuCard key={item.name} {...item} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}
