"use client"

import type React from "react"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { CategoryCard } from "@/components/category-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { products, categories } from "@/lib/data/products"
import { ArrowRight, Mail, Check } from "lucide-react"
import Link from "next/link"

export default function Home() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  const featuredProducts = products.slice(0, 3)
  const categoryCount = (slug: string) => products.filter((p) => p.category === slug).length

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                <text-balance>Discover the Best Products for Your Lifestyle</text-balance>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Read honest, in-depth reviews from our experts. Find exactly what you need with our comprehensive
                product guides and comparisons.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Button size="lg" asChild>
                  <Link href="/category/tech">
                    Browse Products <ArrowRight className="ml-2" size={20} />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/blog">Read Our Blog</Link>
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <img src="/product-showcase-lifestyle.jpg" alt="Product showcase" className="w-full rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <CategoryCard
                key={cat.slug}
                slug={cat.slug}
                name={cat.name}
                icon={cat.icon}
                productCount={categoryCount(cat.slug)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold">Featured Reviews</h2>
            <Button variant="outline" asChild>
              <Link href="/category/tech">
                View All <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Why Choose ReviewHub?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-block bg-primary/10 rounded-full p-4 mb-4">
                <Check className="text-primary" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-3">Expert Reviews</h3>
              <p className="text-muted-foreground">
                Our team rigorously tests every product to provide honest, detailed reviews you can trust.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-block bg-primary/10 rounded-full p-4 mb-4">
                <Check className="text-primary" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-3">Unbiased Comparisons</h3>
              <p className="text-muted-foreground">
                Compare side-by-side to find the perfect product for your needs and budget.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-block bg-primary/10 rounded-full p-4 mb-4">
                <Check className="text-primary" size={24} />
              </div>
              <h3 className="font-semibold text-lg mb-3">Always Updated</h3>
              <p className="text-muted-foreground">Stay current with the latest product releases and market trends.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Mail className="mx-auto mb-4" size={32} />
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-lg mb-8 opacity-90">
            Subscribe to our newsletter for the latest product reviews and buying guides.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-primary-foreground text-primary"
            />
            <Button type="submit" variant="outline" className="whitespace-nowrap bg-transparent">
              {subscribed ? "Subscribed!" : "Subscribe"}
            </Button>
          </form>
          {subscribed && <p className="text-sm mt-4 opacity-90">Thank you for subscribing!</p>}
        </div>
      </section>

      <Footer />
    </div>
  )
}
