"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { RatingStars } from "@/components/rating-stars"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { products } from "@/lib/data/products"
import { X, ExternalLink } from "lucide-react"

export default function ComparePage() {
  const [selectedIds, setSelectedIds] = useState<number[]>([1, 2])

  const selectedProducts = products.filter((p) => selectedIds.includes(p.id))
  const availableProducts = products.filter((p) => !selectedIds.includes(p.id))

  const toggleProduct = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((pid) => pid !== id))
    } else if (selectedIds.length < 4) {
      setSelectedIds([...selectedIds, id])
    }
  }

  const removeProduct = (id: number) => {
    setSelectedIds(selectedIds.filter((pid) => pid !== id))
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-secondary/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Compare Products</h1>
          <p className="text-muted-foreground">
            Compare up to 4 products side by side to find the perfect fit for your needs
          </p>
        </div>
      </section>

      {/* Product Selection */}
      <section className="py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-semibold mb-4">Add Products to Compare</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {availableProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => toggleProduct(product.id)}
                className="p-3 border border-border rounded-lg hover:bg-secondary/50 transition text-left"
              >
                <p className="font-semibold text-sm line-clamp-2">{product.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{product.price}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-12 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {selectedProducts.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <tbody>
                  {/* Product Names & Images */}
                  <tr className="border-b border-border">
                    <td className="w-32 pr-4 py-4 font-semibold">Product</td>
                    {selectedProducts.map((product) => (
                      <td key={product.id} className="px-4 py-4 min-w-48 text-center relative">
                        <button
                          onClick={() => removeProduct(product.id)}
                          className="absolute top-2 right-2 p-1 hover:bg-destructive/20 rounded transition"
                          aria-label="Remove"
                        >
                          <X size={16} className="text-destructive" />
                        </button>
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-40 object-cover rounded mb-3"
                        />
                        <h3 className="font-semibold text-sm mb-2">{product.name}</h3>
                      </td>
                    ))}
                  </tr>

                  {/* Price */}
                  <tr className="border-b border-border bg-secondary/30">
                    <td className="w-32 pr-4 py-4 font-semibold">Price</td>
                    {selectedProducts.map((product) => (
                      <td key={product.id} className="px-4 py-4 text-center">
                        <span className="text-xl font-bold text-primary">{product.price}</span>
                      </td>
                    ))}
                  </tr>

                  {/* Rating */}
                  <tr className="border-b border-border">
                    <td className="w-32 pr-4 py-4 font-semibold">Rating</td>
                    {selectedProducts.map((product) => (
                      <td key={product.id} className="px-4 py-4 text-center">
                        <div className="flex justify-center">
                          <RatingStars rating={product.rating} size={16} />
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Category */}
                  <tr className="border-b border-border bg-secondary/30">
                    <td className="w-32 pr-4 py-4 font-semibold">Category</td>
                    {selectedProducts.map((product) => (
                      <td key={product.id} className="px-4 py-4 text-center">
                        <Badge variant="outline">
                          {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                        </Badge>
                      </td>
                    ))}
                  </tr>

                  {/* Description */}
                  <tr className="border-b border-border">
                    <td className="w-32 pr-4 py-4 font-semibold">Description</td>
                    {selectedProducts.map((product) => (
                      <td key={product.id} className="px-4 py-4 text-center text-sm">
                        {product.description}
                      </td>
                    ))}
                  </tr>

                  {/* Key Pros */}
                  <tr className="border-b border-border bg-secondary/30">
                    <td className="w-32 pr-4 py-4 font-semibold align-top">Top Pros</td>
                    {selectedProducts.map((product) => (
                      <td key={product.id} className="px-4 py-4">
                        <ul className="text-sm space-y-1">
                          {product.pros.slice(0, 2).map((pro, i) => (
                            <li key={i}>• {pro}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>

                  {/* Key Cons */}
                  <tr className="border-b border-border">
                    <td className="w-32 pr-4 py-4 font-semibold align-top">Key Cons</td>
                    {selectedProducts.map((product) => (
                      <td key={product.id} className="px-4 py-4">
                        <ul className="text-sm space-y-1">
                          {product.cons.slice(0, 2).map((con, i) => (
                            <li key={i}>• {con}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>

                  {/* Buy Buttons */}
                  <tr>
                    <td className="w-32 pr-4 py-4"></td>
                    {selectedProducts.map((product) => (
                      <td key={product.id} className="px-4 py-4">
                        <Button asChild className="w-full">
                          <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">
                            Buy Now <ExternalLink className="ml-2" size={16} />
                          </a>
                        </Button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold mb-2">No products selected</h2>
              <p className="text-muted-foreground">Select products from the list above to compare them</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
