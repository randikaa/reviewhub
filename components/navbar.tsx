"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="font-bold text-2xl text-primary">
            ReviewHub
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            <Link href="/category/tech" className="text-foreground hover:text-primary transition">
              Tech
            </Link>
            <Link href="/category/health" className="text-foreground hover:text-primary transition">
              Health
            </Link>
            <Link href="/category/fashion" className="text-foreground hover:text-primary transition">
              Fashion
            </Link>
            <Link href="/blog" className="text-foreground hover:text-primary transition">
              Blog
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition">
              About
            </Link>
            <Button asChild>
              <Link href="/contact">Contact</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="/category/tech" className="text-foreground hover:text-primary transition">
              Tech
            </Link>
            <Link href="/category/health" className="text-foreground hover:text-primary transition">
              Health
            </Link>
            <Link href="/category/fashion" className="text-foreground hover:text-primary transition">
              Fashion
            </Link>
            <Link href="/blog" className="text-foreground hover:text-primary transition">
              Blog
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition">
              About
            </Link>
            <Button asChild className="w-full">
              <Link href="/contact">Contact</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
