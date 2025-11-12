"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      title: "Trustworthy",
      description: "We provide unbiased, honest reviews that you can rely on.",
    },
    {
      title: "Thorough",
      description: "Every product is rigorously tested before we recommend it.",
    },
    {
      title: "Transparent",
      description: "We clearly disclose our affiliate relationships and partnerships.",
    },
    {
      title: "Current",
      description: "We continuously update our reviews with the latest models and trends.",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero */}
      <section className="bg-secondary/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">About ReviewHub</h1>
          <p className="text-lg text-muted-foreground">
            Your trusted source for honest product reviews and buying guides
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-4">
                At ReviewHub, we believe that everyone deserves access to honest, expert product reviews. Our mission is
                to help you make informed purchasing decisions by providing comprehensive, unbiased information about
                the products you're considering.
              </p>
              <p className="text-lg text-muted-foreground">
                We test products rigorously, compare features objectively, and present both pros and cons so you can
                choose exactly what's right for you.
              </p>
            </div>
            <div>
              <img src="/placeholder.svg?key=au8b9" alt="Our team" className="w-full rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <CheckCircle2 className="text-primary mb-4" size={28} />
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Affiliate Disclosure */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-6">Affiliate Disclosure</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              ReviewHub participates in various affiliate marketing programs. As an Amazon Associate and affiliate
              partner with other retailers, we earn a commission when you click on our links and make a purchase.
            </p>
            <p>
              However, this does not influence our reviews. We only recommend products that we believe are genuinely
              excellent and provide good value for the price. Our editorial opinions are our own and are never
              influenced by commissions or partnerships.
            </p>
            <p>
              Our primary goal is always to provide you with honest, useful information to help you make the best
              purchasing decisions. The commissions we earn help us continue to operate this site and produce
              high-quality reviews for our readers.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Chen", role: "Founder & Tech Expert" },
              { name: "Mike Johnson", role: "Fitness & Health Specialist" },
              { name: "Emma Wilson", role: "Fashion & Lifestyle Editor" },
            ].map((member, i) => (
              <div key={i} className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 bg-muted rounded-full overflow-hidden">
                  <img
                    src={`/generic-placeholder-graphic.png?key=${i}`}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg">{member.name}</h3>
                <p className="text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
