import Link from "next/link"
import { Card } from "@/components/ui/card"
import * as Icons from "lucide-react"

interface CategoryCardProps {
  slug: string
  name: string
  icon: string
  productCount?: number
}

export function CategoryCard({ slug, name, icon, productCount }: CategoryCardProps) {
  const IconComponent = Icons[icon as keyof typeof Icons] || Icons.Package

  return (
    <Link href={`/category/${slug}`}>
      <Card className="p-6 text-center hover:shadow-lg hover:bg-accent transition-all cursor-pointer h-full">
        <div className="flex justify-center mb-4">
          <IconComponent size={32} className="text-primary" />
        </div>
        <h3 className="font-semibold text-lg mb-1">{name}</h3>
        {productCount && <p className="text-sm text-muted-foreground">{productCount} products</p>}
      </Card>
    </Link>
  )
}
