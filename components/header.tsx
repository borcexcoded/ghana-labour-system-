"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronDown, Menu, X, Phone, Mail, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  {
    name: "Job Seeker",
    href: "/job-seeker",
    submenu: [
      { name: "Browse Jobs", href: "/jobs" },
      { name: "Career Guidance", href: "/career-guidance" },
      { name: "Skills Assessment", href: "/skills" },
    ],
  },
  {
    name: "Employer",
    href: "/employer",
    submenu: [
      { name: "Post Jobs", href: "/post-job" },
      { name: "Find Candidates", href: "/candidates" },
      { name: "Employer Resources", href: "/employer-resources" },
    ],
  },
  {
    name: "Statistics",
    href: "/statistics",
    submenu: [
      { name: "Labour Market Indicators", href: "/statistics" },
      { name: "Employment Data", href: "/employment-data" },
      { name: "Regional Statistics", href: "/regional-stats" },
    ],
  },
  {
    name: "Employment Agencies",
    href: "/agencies",
  },
  {
    name: "Knowledge Base",
    href: "/knowledge-base",
    submenu: [
      { name: "Help Center", href: "/help" },
      { name: "FAQs", href: "/faq" },
      { name: "Resources", href: "/resources" },
    ],
  },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  return (
    <>
      <div className="bg-primary text-primary-foreground py-3 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 font-medium group relative">
              {/* Desktop: Show full number with icon */}
              <div className="hidden md:flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:0800600300" className="hover:text-warm-yellow transition-colors">
                  toll-free: 0800-600-300
                </a>
              </div>
              {/* Mobile: Show only icon with hover tooltip */}
              <div className="md:hidden relative">
                <a
                  href="tel:0800600300"
                  className="flex items-center hover:text-warm-yellow transition-colors"
                  title="Call 0800-600-300"
                >
                  <Phone className="h-4 w-4" />
                </a>
                {/* Hover tooltip for mobile */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-earth-tone-1 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none z-50">
                  0800-600-300
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-earth-tone-1"></div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 font-medium">
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">info@labourdepartment.gov.gh</span>
              <span className="sm:hidden">Email</span>
            </div>
          </div>
          <div className="flex items-center gap-2 font-medium">
            <ExternalLink className="h-4 w-4" />
            <span>GRM</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="bg-background border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-background/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex items-center gap-4">
              <Image
                src="/images/ghana-logo.png"
                alt="Ghana Coat of Arms"
                width={60}
                height={60}
                className="object-contain"
              />
              <div>
                <div className="font-bold text-foreground text-lg leading-tight">Ghana Labour Market</div>
                <div className="text-muted-foreground text-sm">Information System</div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.submenu && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary transition-colors py-2 px-3 rounded-lg hover:bg-accent/50",
                      item.submenu && "cursor-pointer",
                    )}
                  >
                    {item.name}
                    {item.submenu && (
                      <ChevronDown
                        className={cn("h-4 w-4 transition-transform", activeDropdown === item.name && "rotate-180")}
                      />
                    )}
                  </Link>

                  {item.submenu && activeDropdown === item.name && (
                    <div className="absolute top-full left-0 mt-2 w-64 bg-card border border-border rounded-xl shadow-xl py-3 z-50 animate-in slide-in-from-top-2">
                      {item.submenu.map((subitem) => (
                        <Link
                          key={subitem.name}
                          href={subitem.href}
                          className="block px-4 py-3 text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors rounded-lg mx-2"
                        >
                          {subitem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <Button variant="ghost" size="sm" className="btn-rounded font-semibold">
                Login
              </Button>
              <Button size="sm" className="bg-primary hover:bg-primary/90 btn-rounded font-semibold">
                Sign up
              </Button>
            </div>

            {/* Mobile menu button */}
            <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-sm">
            <div className="px-4 py-6 space-y-4">
              {navigation.map((item) => (
                <div key={item.name}>
                  <Link
                    href={item.href}
                    className="block text-sm font-semibold text-foreground hover:text-primary py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                  {item.submenu && (
                    <div className="ml-4 mt-2 space-y-2">
                      {item.submenu.map((subitem) => (
                        <Link
                          key={subitem.name}
                          href={subitem.href}
                          className="block text-sm text-muted-foreground hover:text-foreground py-1"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {subitem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 border-t border-border flex gap-3">
                <Button variant="ghost" size="sm" className="flex-1 btn-rounded">
                  Login
                </Button>
                <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 btn-rounded">
                  Sign up
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
