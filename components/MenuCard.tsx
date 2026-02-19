import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface MenuCardProps {
  name: string
  description: string
  price: string
  badge?: string
}

export function MenuCard({ name, description, price, badge }: MenuCardProps) {
  return (
    <Card className="p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        </div>
        <span className="text-lg font-semibold text-foreground">{price}</span>
      </div>
      {badge ? <Badge className="mt-4">{badge}</Badge> : null}
    </Card>
  )
}
