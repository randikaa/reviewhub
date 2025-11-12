"use client"

import { useParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { RatingStars } from "@/components/rating-stars"
import { Accordion } from "@/components/accordion"
import { ProductTable } from "@/components/product-table"
import { Button } from "@/components/ui/button"
import { products } from "@/lib/data/products"
import { Badge } from "@/components/ui/badge"
import { Check, X, ExternalLink } from "lucide-react"

export default function ProductPage() {
  const params = useParams()
  const id = Number.parseInt(params.id as string)
  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Product not found</h1>
            <p className="text-muted-foreground">We couldn't find that product.</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const accordionItems = [
    {
      title: "Pros",
      content: (
        <ul className="space-y-2">
          {product.pros.map((pro, i) => (
            <li key={i} className="flex gap-3">
              <Check className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
              <span>{pro}</span>
            </li>
          ))}
        </ul>
      ),
      open: true,
    },
    {
      title: "Cons",
      content: (
        <ul className="space-y-2">
          {product.cons.map((con, i) => (
            <li key={i} className="flex gap-3">
              <X className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
              <span>{con}</span>
            </li>
          ))}
        </ul>
      ),
      open: true,
    },
  ]

  const comparisonRows = [
    ["Feature", "Rating"],
    ["Overall Quality", `${product.rating}/5`],
    ["Price Point", "Competitive"],
    ["Availability", "In Stock"],
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Product Hero */}
      <section className="py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="flex items-center justify-center">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full max-w-md rounded-lg"
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-center">
              <Badge className="w-fit mb-4" variant="outline">
                {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
              </Badge>
              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

              <div className="mb-6">
                <RatingStars rating={product.rating} size={24} />
              </div>

              <p className="text-lg text-muted-foreground mb-8">{product.description}</p>

              <div className="mb-8">
                <div className="text-3xl font-bold text-primary mb-4">{product.price}</div>
                <Button size="lg" asChild className="w-full md:w-fit">
                  <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">
                    Buy Now <ExternalLink className="ml-2" size={20} />
                  </a>
                </Button>
              </div>

              <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
                <p className="text-sm text-amber-900 dark:text-amber-100">
                  <strong>Affiliate Disclosure:</strong> This site may earn a commission when you click our affiliate
                  links and make a purchase.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Product Highlights</h2>
          <Accordion items={accordionItems} />
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-12 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Key Specifications</h2>
          <ProductTable headers={comparisonRows[0] as string[]} rows={comparisonRows.slice(1)} />
        </div>
      </section>

      {/* Related Products */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-8">Other Products to Consider</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products
              .filter((p) => p.category === product.category && p.id !== product.id)
              .slice(0, 3)
              .map((relatedProduct) => (
                <div
                  key={relatedProduct.id}
                  className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition"
                >
                  <img
                    src={relatedProduct.image || "/placeholder.svg"}
                    alt={relatedProduct.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold mb-2 line-clamp-2">{relatedProduct.name}</h3>
                    <div className="flex justify-between items-center">
                      <span className="text-primary font-bold">{relatedProduct.price}</span>
                      <RatingStars rating={relatedProduct.rating} size={16} />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
