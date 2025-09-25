"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Facebook, Twitter, Linkedin, ArrowRight } from "lucide-react"

const footerSections = [
  {
    title: "Information",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Helpful Links",
    links: [
      { name: "Help Center", href: "/help" },
      { name: "Support", href: "/support" },
      { name: "FAQs", href: "/faq" },
      { name: "Documentation", href: "/docs" },
    ],
  },
  {
    title: "Our Services",
    links: [
      { name: "Browse Jobs", href: "/jobs" },
      { name: "Post Jobs", href: "/post-job" },
      { name: "Knowledge Base", href: "/knowledge-base" },
      { name: "Career Guidance", href: "/career-guidance" },
    ],
  },
]

const floatingAvatars = [
  { id: 1, position: "top-20 right-32", delay: "0s" },
  { id: 2, position: "top-32 right-16", delay: "0.5s" },
  { id: 3, position: "top-48 right-24", delay: "1s" },
  { id: 4, position: "top-16 right-48", delay: "1.5s" },
  { id: 5, position: "top-40 right-8", delay: "2s" },
  { id: 6, position: "bottom-16 right-20", delay: "2.5s" },
]

export function Footer() {
  const [email, setEmail] = useState("")

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Subscribing email:", email)
    setEmail("")
  }

  return (
    <footer className="bg-gray-50 text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative py-20 overflow-hidden">
          <div className="bg-white rounded-3xl p-12 relative">
            {/* Ghana Flag Bouncing Balls Animation */}
            <div className="absolute top-8 right-8 flex space-x-3">
              <div className="w-4 h-4 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
              <div className="w-4 h-4 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
              <div className="w-4 h-4 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }} />
              <div className="w-4 h-4 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: "0.6s" }} />
              <div className="w-4 h-4 bg-yellow-400 rounded-full animate-bounce" style={{ animationDelay: "0.8s" }} />
              <div className="w-4 h-4 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: "1s" }} />
            </div>

            {/* Floating Avatars */}
            {floatingAvatars.map((avatar) => (
              <div
                key={avatar.id}
                className={`absolute ${avatar.position} w-12 h-12 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full animate-pulse shadow-lg`}
                style={{ animationDelay: avatar.delay }}
              />
            ))}

            <div className="max-w-2xl">
              <div className="text-sm text-gray-500 mb-4 font-medium">Join Our Network</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Connect with Ghana's Labour Market
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Access exclusive employment opportunities, career development resources, and stay informed about Ghana's
                evolving labour landscape.
              </p>
              <Button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105">
                Get Connected
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="py-16 border-t border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-4 mb-8">
                <Image
                  src="/images/ghana-logo.png"
                  alt="Ghana Coat of Arms"
                  width={50}
                  height={50}
                  className="object-contain"
                />
                <div>
                  <div className="font-bold text-xl text-gray-900">Labour Department Ghana</div>
                  <div className="text-gray-600 text-sm font-medium">Ministry of Employment and Labour Relations</div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed mb-8 font-medium">
                The most comprehensive labour market platform and employment system for Ghana's workforce development.
              </p>
            </div>

            {/* Footer Links */}
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="font-bold text-gray-900 mb-6 text-lg">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Newsletter */}
            <div>
              <h3 className="font-bold text-gray-900 mb-6 text-lg">Newsletter</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Receive employment updates, news, and exclusive opportunities.
              </p>
              <form onSubmit={handleSubscribe} className="space-y-4">
                <Input
                  type="email"
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-500 rounded-lg"
                  required
                />
                <Button
                  type="submit"
                  className="w-full bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-semibold"
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-200 mt-16 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-600 font-medium">
                © 2025 Labour Department Ghana • All rights reserved • Made with Ghana
              </p>
              <div className="flex items-center gap-6">
                <div className="flex gap-4">
                  {[
                    { icon: Facebook, href: "#", label: "Facebook" },
                    { icon: Linkedin, href: "#", label: "LinkedIn" },
                    { icon: Twitter, href: "#", label: "Twitter" },
                  ].map(({ icon: Icon, href, label }) => (
                    <Link
                      key={label}
                      href={href}
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all duration-300 text-gray-600"
                      aria-label={label}
                    >
                      <Icon className="h-4 w-4" />
                    </Link>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span>Built in</span>
                  <Image src="/images/ghana-logo.png" alt="Ghana" width={16} height={16} />
                  <span>Ghana</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
