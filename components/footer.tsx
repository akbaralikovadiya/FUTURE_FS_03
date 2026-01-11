import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1920px] px-8 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">Get Help</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/order-status" className="hover:text-primary-foreground/70 transition-colors">
                  Order Status
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="hover:text-primary-foreground/70 transition-colors">
                  Delivery
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-primary-foreground/70 transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="/payment-options" className="hover:text-primary-foreground/70 transition-colors">
                  Payment Options
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-foreground/70 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">About Stride</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/news" className="hover:text-primary-foreground/70 transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-primary-foreground/70 transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/investors" className="hover:text-primary-foreground/70 transition-colors">
                  Investors
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="hover:text-primary-foreground/70 transition-colors">
                  Sustainability
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">Resources</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/size-guide" className="hover:text-primary-foreground/70 transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="/gift-cards" className="hover:text-primary-foreground/70 transition-colors">
                  Gift Cards
                </Link>
              </li>
              <li>
                <Link href="/membership" className="hover:text-primary-foreground/70 transition-colors">
                  Membership
                </Link>
              </li>
              <li>
                <Link href="/student-discount" className="hover:text-primary-foreground/70 transition-colors">
                  Student Discount
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Social */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider">Follow Us</h3>
            <div className="flex gap-4">
              <Link href="https://twitter.com" className="hover:text-primary-foreground/70 transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="https://facebook.com" className="hover:text-primary-foreground/70 transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="https://instagram.com" className="hover:text-primary-foreground/70 transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="https://youtube.com" className="hover:text-primary-foreground/70 transition-colors">
                <Youtube className="h-5 w-5" />
                <span className="sr-only">YouTube</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/20 pt-8 text-xs md:flex-row">
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-primary-foreground/70 transition-colors">
              Terms of Use
            </Link>
            <Link href="/privacy" className="hover:text-primary-foreground/70 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cookies" className="hover:text-primary-foreground/70 transition-colors">
              Cookie Settings
            </Link>
          </div>
          <p className="text-primary-foreground/70">© 2026 STRIDE, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
