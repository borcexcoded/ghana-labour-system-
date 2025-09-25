"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Users, MapPin, Briefcase } from "lucide-react"
import { ShimmerSkeleton } from "./shimmer-skeleton"

export function HeroSection() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <section className="relative section-hero py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <ShimmerSkeleton className="h-16 w-3/4 rounded-lg" />
              <ShimmerSkeleton className="h-6 w-full rounded" />
              <ShimmerSkeleton className="h-6 w-5/6 rounded" />
              <div className="flex gap-4">
                <ShimmerSkeleton className="h-12 w-32 rounded-full" />
                <ShimmerSkeleton className="h-12 w-28 rounded-full" />
              </div>
            </div>
            <div className="relative">
              <ShimmerSkeleton className="h-96 w-full rounded-2xl" />
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative section-hero py-32 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 relative">
        <div className="grid lg:grid-cols-2 gap-20 items-center min-h-[700px]">
          <div className="space-y-12">
            <div className="space-y-10">
              <h1 className="text-6xl lg:text-8xl text-hero text-balance leading-tight text-earth-tone-1">
                Empowering Ghana's
                <span className="warm-yellow block">Workforce</span>
              </h1>
              <p className="text-xl text-earth-tone-3 text-pretty leading-relaxed max-w-2xl font-medium">
                Connect with opportunities, access labour market insights, and build a stronger economic future for
                Ghana through our comprehensive employment platform.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-8">
              <Button
                size="lg"
                className="bg-warm-yellow hover:bg-yellow-400 text-earth-tone-2 font-bold btn-rounded px-10 py-5 text-lg shadow-lg"
              >
                Browse Jobs
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="btn-view-stats btn-rounded font-bold px-10 py-5 text-lg bg-transparent"
              >
                View Statistics
              </Button>
            </div>

            <div className="pt-20 border-t border-gray-200">
              <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_1px_1.5fr_1px_1fr] gap-6 md:gap-6 items-center">
                  <div className="text-center group">
                    <div className="flex items-center justify-center w-16 md:w-20 h-16 md:h-20 bg-earth-green/10 rounded-3xl mx-auto mb-4 md:mb-6 group-hover:bg-earth-green/20 transition-all duration-200">
                      <Users className="h-8 md:h-10 w-8 md:w-10 text-earth-green" />
                    </div>
                    <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-earth-green mb-2">5M+</div>
                    <div className="text-xs md:text-sm lg:text-base text-earth-tone-4 font-semibold">Active Users</div>
                  </div>

                  <div className="hidden md:block h-24 w-px bg-gray-200"></div>

                  <div className="block md:hidden h-px w-full bg-gray-200 my-4"></div>

                  <div className="text-center group px-0 md:px-2">
                    <div className="flex items-center justify-center w-16 md:w-20 h-16 md:h-20 bg-warm-yellow/10 rounded-3xl mx-auto mb-4 md:mb-6 group-hover:bg-warm-yellow/20 transition-all duration-200">
                      <TrendingUp className="h-8 md:h-10 w-8 md:w-10 text-warm-yellow" />
                    </div>
                    <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-warm-yellow mb-2">72.90%</div>
                    <div className="text-xs md:text-sm lg:text-base text-earth-tone-4 font-semibold">Labour Force</div>
                  </div>

                  <div className="hidden md:block h-24 w-px bg-gray-200"></div>

                  <div className="block md:hidden h-px w-full bg-gray-200 my-4"></div>

                  <div className="text-center group">
                    <div className="flex items-center justify-center w-16 md:w-20 h-16 md:h-20 bg-dark-earth-green/10 rounded-3xl mx-auto mb-4 md:mb-6 group-hover:bg-dark-earth-green/20 transition-all duration-200">
                      <MapPin className="h-8 md:h-10 w-8 md:w-10 text-dark-earth-green" />
                    </div>
                    <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-earth-green mb-2">16</div>
                    <div className="text-xs md:text-sm lg:text-base text-earth-tone-4 font-semibold">Regions</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative flex items-center justify-center mb-8">
              <Image
                src="/images/construction-worker.png"
                alt="Ghana Construction Worker"
                width={400}
                height={400}
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>

            <div className="relative bg-white/90 backdrop-blur-xl rounded-3xl p-12 border border-gray-200 shadow-2xl card-hover">
              <div className="space-y-10">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-warm-yellow rounded-3xl flex items-center justify-center shadow-xl">
                    <Briefcase className="h-8 w-8 text-earth-tone-2" />
                  </div>
                  <div>
                    <div className="font-bold text-3xl text-earth-tone-1 text-section-title">
                      National Daily Minimum Wage
                    </div>
                    <div className="text-base text-earth-tone-4 font-medium">2023 Data</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="bg-earth-green/10 rounded-3xl p-8 border border-earth-green/20 card-hover">
                    <div className="text-4xl font-bold text-earth-green mb-2">GHS 14.88</div>
                    <div className="text-base text-earth-tone-4 font-medium">Current Rate</div>
                  </div>
                  <div className="bg-warm-yellow/10 rounded-3xl p-8 border border-warm-yellow/20 card-hover">
                    <div className="text-4xl font-bold text-warm-yellow mb-2">+12.5%</div>
                    <div className="text-base text-earth-tone-4 font-medium">YoY Growth</div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-center p-6 bg-white/15 rounded-2xl backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                    <span className="text-base text-earth-tone-4 font-medium">Public Sector Base Pay</span>
                    <span className="font-bold text-earth-tone-1 text-xl">GHS 16.37</span>
                  </div>
                  <div className="flex justify-between items-center p-6 bg-white/15 rounded-2xl backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                    <span className="text-base text-earth-tone-4 font-medium">Employment Rate</span>
                    <span className="font-bold text-warm-yellow text-xl">85.3%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
