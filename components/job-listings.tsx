"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Building, ArrowRight, Briefcase } from "lucide-react"
import { ShimmerSkeleton } from "./shimmer-skeleton"

const jobs = [
  {
    title: "Receptionist & Website Management Officer",
    company: "Confidential",
    location: "Accra",
    type: "Full-time",
    category: "Water Supply, Sewerage and Waste Management",
    tags: ["Full-time", "On-Site"],
    posted: "2 days ago",
    salary: "GHS 2,500 - 3,500",
    urgent: false,
  },
  {
    title: "Logistics Coordinator",
    company: "Right To Play",
    location: "Bolgatanga",
    type: "Full-time",
    category: "Administrative and Support Service Activity",
    tags: ["Full-time", "On-Site"],
    posted: "3 days ago",
    salary: "GHS 3,000 - 4,200",
    urgent: true,
  },
  {
    title: "Assistant Electrical Technicians, Assistant Plumbers, Assistant Technicians",
    company: "NABS Recruitment Consult",
    location: "Dubai",
    type: "Full-time",
    category: "Manufacturing",
    tags: ["Full-time", "On-Site"],
    posted: "1 week ago",
    salary: "USD 800 - 1,200",
    urgent: false,
  },
  {
    title: "Lashers (Port Helpers), Aviation Loaders",
    company: "NABS Recruitment Consult",
    location: "Dubai",
    type: "Full-time",
    category: "Other Services",
    tags: ["Full-time", "On-Site"],
    posted: "1 week ago",
    salary: "USD 700 - 1,000",
    urgent: false,
  },
]

export function JobListings() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <section className="py-20 section-jobs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <ShimmerSkeleton className="h-8 w-64 mx-auto rounded mb-4" />
            <ShimmerSkeleton className="h-6 w-96 mx-auto rounded" />
          </div>

          <div className="grid gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="relative overflow-hidden">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-2 flex-1">
                      <ShimmerSkeleton className="h-6 w-3/4 rounded" />
                      <ShimmerSkeleton className="h-4 w-1/2 rounded" />
                    </div>
                    <ShimmerSkeleton className="h-10 w-20 rounded-full" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <ShimmerSkeleton className="h-4 w-20 rounded" />
                    <ShimmerSkeleton className="h-4 w-24 rounded" />
                    <ShimmerSkeleton className="h-4 w-16 rounded" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 section-jobs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="relative mb-8">
            <Image
              src="/images/reskilling-banner.jpg"
              alt="Professional Development"
              width={800}
              height={200}
              className="mx-auto rounded-2xl shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60 rounded-2xl flex items-center justify-center">
              <div className="text-center text-white">
                <h2 className="text-4xl font-bold mb-4">Current Job Vacancies</h2>
                <p className="text-xl max-w-2xl">
                  Discover exciting career opportunities across various sectors in Ghana
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8">
          {jobs.map((job, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-all duration-300 group border-2 hover:border-primary/20 bg-gradient-to-r from-white to-gray-50/50"
            >
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-3">
                      {job.urgent && (
                        <Badge className="bg-red-500 hover:bg-red-600 text-white font-semibold">URGENT</Badge>
                      )}
                      <Badge variant="outline" className="font-medium">
                        {job.type}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                      {job.title}
                    </CardTitle>
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Building className="h-5 w-5 text-primary" />
                        <span className="font-semibold text-foreground">{job.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-primary" />
                        <span className="font-medium">{job.location}</span>
                      </div>
                    </div>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 btn-rounded font-semibold px-8">
                    Apply Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="font-medium">Posted {job.posted}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Briefcase className="h-4 w-4 text-primary" />
                      <span className="font-semibold text-green-600">{job.salary}</span>
                    </div>
                    {job.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="font-medium">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold text-foreground">Category:</span>{" "}
                    <span className="text-muted-foreground">{job.category}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button variant="outline" size="lg" className="btn-rounded font-semibold px-8 bg-transparent">
            See more vacancies
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
