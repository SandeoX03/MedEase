import Link from "next/link"
import { Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-muted py-12 mt-auto">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">MedEase</h3>
            <p className="text-sm text-muted-foreground">
              Your trusted partner for all your medicine needs. Fast delivery, genuine products, and exceptional
              service.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/products/category/pain-relief"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Pain Relief
                </Link>
              </li>
              <li>
                <Link
                  href="/products/category/cold-flu"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Cold & Flu
                </Link>
              </li>
              <li>
                <Link
                  href="/products/category/vitamins-supplements"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Vitamins & Supplements
                </Link>
              </li>
              <li>
                <Link
                  href="/products/category/digestive-health"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Digestive Health
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <address className="not-italic text-sm text-muted-foreground space-y-2">
              <p>123 Health Street</p>
              <p>Medical District, MD 12345</p>
              <p>Email: support@medease.com</p>
              <p>Phone: (123) 456-7890</p>
            </address>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MedEase. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

