"use client"

import { useParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { blogPosts } from "@/lib/data/blog"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function BlogPostPage() {
  const params = useParams()
  const slug = params.slug as string
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Post not found</h1>
            <p className="text-muted-foreground mb-6">We couldn't find that blog post.</p>
            <Button asChild>
              <Link href="/blog">Back to Blog</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Article Header */}
      <section className="bg-secondary/30 py-12 border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" asChild className="mb-6 -ml-3">
            <Link href="/blog">
              <ArrowLeft size={20} className="mr-2" />
              Back to Blog
            </Link>
          </Button>

          <div className="flex items-center gap-3 mb-4 text-sm">
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full">{post.category}</span>
            <span className="text-muted-foreground">
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="text-muted-foreground">by {post.author}</span>
          </div>

          <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
          <p className="text-lg text-muted-foreground">{post.excerpt}</p>
        </div>
      </section>

      {/* Featured Image */}
      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full rounded-lg" />
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12 flex-1">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose dark:prose-invert max-w-none">
          <div className="text-lg leading-relaxed text-foreground space-y-6">
            <p>{post.content}</p>

            <div className="bg-primary/5 border-l-4 border-primary p-6 rounded my-8">
              <p className="text-sm font-semibold text-primary mb-2">Key Takeaway</p>
              <p>
                Whether you're a first-time buyer or a seasoned expert, finding the right product is crucial for your
                satisfaction and success.
              </p>
            </div>

            <p>
              Our team of reviewers is committed to providing you with accurate, unbiased information to help you make
              informed purchasing decisions.
            </p>

            <div className="bg-accent/10 p-6 rounded">
              <p className="font-semibold mb-3">Looking for product recommendations?</p>
              <p className="mb-4">
                Check out our product reviews and comparisons to find the perfect item for your needs.
              </p>
              <Button asChild>
                <Link href="/category/tech">Browse Products</Link>
              </Button>
            </div>
          </div>
        </article>
      </section>

      <Footer />
    </div>
  )
}
