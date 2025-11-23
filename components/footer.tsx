import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-accent">Minutes</h3>
            <p className="text-muted-foreground text-sm">Ultra-fast grocery delivery in 10 minutes</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground transition">
                  Grocery
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-foreground transition">
                  Pharmacy
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-foreground transition">
                  Electronics
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-foreground transition">
                  Gaming
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/contact" className="hover:text-foreground transition">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-foreground transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-foreground transition">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-foreground transition">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
                <span>9835010176</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
                <span>nancy.aimll.2022@mitmeerut.ac.in</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
                <span>Meerut, Uttar Pradesh</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2025 Minutes. All rights reserved.</p>
            <p className="mt-4 md:mt-0">
              Developed by <span className="font-semibold text-foreground">Nancy</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
