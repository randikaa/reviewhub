import Link from "next/link"
import type { Product } from "@/lib/data/products"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RatingStars } from "./rating-stars"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col p-0">
      <div className="relative h-48 w-full bg-muted">
        <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <CardContent className="p-4 flex flex-col flex-grow">
        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold text-lg hover:text-primary transition mb-2 line-clamp-2">{product.name}</h3>
        </Link>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
        <div className="mb-3">
          <RatingStars rating={product.rating} />
        </div>
        <div className="flex justify-between items-center mt-auto">
          <span className="text-xl font-bold text-primary">{product.price}</span>
          <Button asChild size="sm">
            <Link href={`/product/${product.id}`}>View Review</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
