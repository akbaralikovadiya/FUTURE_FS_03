"use client"

import Link from "next/link"
import { Search, ShoppingBag, Heart, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export function Header() {
  const [cartCount] = useState(3)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="mx-auto max-w-[1920px]">
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 py-2 text-xs">
          <div className="flex gap-4">
            <Link href="/stores" className="hover:text-muted-foreground transition-colors">
              Find a Store
            </Link>
            <span className="text-border">|</span>
            <Link href="/help" className="hover:text-muted-foreground transition-colors">
              Help
            </Link>
            <span className="text-border">|</span>
            <Link href="/join" className="hover:text-muted-foreground transition-colors">
              Join Us
            </Link>
          </div>
          <div className="flex gap-4">
            <Link href="/account" className="hover:text-muted-foreground transition-colors">
              Sign In
            </Link>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between px-8 py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <svg viewBox="0 0 120 40" className="h-10 w-28 fill-foreground">
              <path d="M10 20 L35 10 L35 30 Z" />
              <text x="45" y="28" className="text-2xl font-black tracking-tight">
                STRIDE
              </text>
            </svg>
          </Link>

          {/* Navigation - Updated links to point to new pages */}
          <nav className="hidden lg:flex items-center gap-6 text-base font-medium">
            <Link href="/" className="hover:text-muted-foreground transition-colors">
              New & Featured
            </Link>
            <Link href="/products" className="hover:text-muted-foreground transition-colors">
              Men
            </Link>
            <Link href="/products" className="hover:text-muted-foreground transition-colors">
              Women
            </Link>
            <Link href="/products" className="hover:text-muted-foreground transition-colors">
              Kids
            </Link>
            <Link href="/products" className="hover:text-muted-foreground transition-colors">
              Sale
            </Link>
            <Link href="/products" className="hover:text-muted-foreground transition-colors font-semibold">
              SNKRS
            </Link>
          </nav>

          {/* Search and icons */}
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 rounded-full bg-secondary px-4 py-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search"
                className="w-40 border-0 bg-transparent p-0 text-sm placeholder:text-muted-foreground focus-visible:ring-0"
              />
            </div>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Heart className="h-5 w-5" />
            </Button>
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="rounded-full relative">
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>
            <Button variant="ghost" size="icon" className="lg:hidden rounded-full">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
