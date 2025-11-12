import Link from "next/link"
import { Facebook, Twitter, Instagram, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">ReviewHub</h3>
            <p className="text-sm opacity-75">Your trusted source for product reviews and recommendations.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/category/tech" className="hover:underline">
                  Technology
                </Link>
              </li>
              <li>
                <Link href="/category/health" className="hover:underline">
                  Health & Fitness
                </Link>
              </li>
              <li>
                <Link href="/category/fashion" className="hover:underline">
                  Fashion
                </Link>
              </li>
              <li>
                <Link href="/category/home" className="hover:underline">
                  Home & Garden
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:underline">
                  Affiliate Disclosure
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" aria-label="Facebook" className="hover:text-primary transition">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="Twitter" className="hover:text-primary transition">
                <Twitter size={20} />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-primary transition">
                <Instagram size={20} />
              </a>
              <a href="#" aria-label="Email" className="hover:text-primary transition">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-secondary-foreground/20 pt-8 text-center text-sm opacity-75">
          <p>&copy; 2025 ReviewHub. All rights reserved. As an Amazon Associate, we earn from qualifying purchases.</p>
        </div>
      </div>
    </footer>
  )
}
