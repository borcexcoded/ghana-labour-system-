"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Users, BarChart3 } from "lucide-react"
import { ShimmerSkeleton } from "./shimmer-skeleton"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"

const indicators = [
  {
    title: "Unemployment Rate",
    value: "14.70",
    unit: "% PHC - 2023",
    icon: TrendingDown,
    trend: "down",
    color: "text-red-700",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    gradientColor: "from-red-100 to-red-200",
  },
  {
    title: "Youth Unemployment Rate (15-24)",
    value: "29.70",
    unit: "% PHC - 2023",
    icon: TrendingDown,
    trend: "down",
    color: "text-amber-700",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    gradientColor: "from-amber-100 to-amber-200",
  },
  {
    title: "Labour Force Participation Rate",
    value: "72.90",
    unit: "% PHC - 2023",
    icon: TrendingUp,
    trend: "up",
    color: "text-green-700",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    gradientColor: "from-green-100 to-green-200",
  },
  {
    title: "Persons Outside Labour Force",
    value: "5,000,000",
    unit: "PHC - 2023",
    icon: Users,
    trend: "neutral",
    color: "text-slate-700",
    bgColor: "bg-slate-50",
    borderColor: "border-slate-200",
    gradientColor: "from-slate-100 to-slate-200",
  },
]

const chartData = [
  { year: "2019", unemployment: 4.5, youth: 12.3, participation: 68.2 },
  { year: "2020", unemployment: 6.8, youth: 15.7, participation: 65.8 },
  { year: "2021", unemployment: 8.2, youth: 18.9, participation: 67.4 },
  { year: "2022", unemployment: 12.1, youth: 24.6, participation: 70.1 },
  { year: "2023", unemployment: 14.7, youth: 29.7, participation: 72.9 },
]

const sectorData = [
  { sector: "Agriculture", jobs: 850 },
  { sector: "Services", jobs: 1200 },
  { sector: "Industry", jobs: 650 },
  { sector: "Manufacturing", jobs: 420 },
]

export function DashboardSection() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <section className="py-20 section-dashboard">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <ShimmerSkeleton className="h-8 w-64 mx-auto rounded mb-4" />
            <ShimmerSkeleton className="h-6 w-96 mx-auto rounded" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="relative overflow-hidden">
                <CardHeader className="pb-3">
                  <ShimmerSkeleton className="h-5 w-32 rounded" />
                </CardHeader>
                <CardContent>
                  <ShimmerSkeleton className="h-8 w-20 rounded mb-2" />
                  <ShimmerSkeleton className="h-4 w-24 rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 section-dashboard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-6">Labour Market Indicators</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Real-time insights into Ghana's employment landscape and economic indicators
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {indicators.map((indicator, index) => {
            const Icon = indicator.icon
            return (
              <Card
                key={index}
                className={`relative overflow-hidden hover:shadow-xl transition-all duration-300 border-2 ${indicator.borderColor} bg-gradient-to-br ${indicator.gradientColor}`}
              >
                <CardHeader className="pb-4">
                  <CardTitle className={`text-sm font-semibold ${indicator.color} flex items-center justify-between`}>
                    <span className="leading-tight">{indicator.title}</span>
                    <div className={`p-2 rounded-lg bg-white/60 backdrop-blur-sm`}>
                      <Icon className={`h-5 w-5 ${indicator.color}`} />
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className={`text-4xl font-bold ${indicator.color}`}>{indicator.value}</div>
                    <div className="text-sm text-gray-600 font-medium">{indicator.unit}</div>
                  </div>
                </CardContent>

                {/* Enhanced accent border */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r ${
                    indicator.color === "text-green-700"
                      ? "from-green-300 to-green-500"
                      : indicator.color === "text-red-700"
                        ? "from-red-300 to-red-500"
                        : indicator.color === "text-amber-700"
                          ? "from-amber-300 to-amber-500"
                          : "from-slate-300 to-slate-500"
                  }`}
                />
              </Card>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="p-6">
            <CardHeader className="pb-6">
              <CardTitle className="text-xl font-bold text-foreground flex items-center gap-3">
                <BarChart3 className="h-6 w-6 text-primary" />
                Employment Trends (2019-2023)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Line type="monotone" dataKey="unemployment" stroke="#dc2626" strokeWidth={3} name="Unemployment %" />
                  <Line type="monotone" dataKey="youth" stroke="#ea580c" strokeWidth={3} name="Youth Unemployment %" />
                  <Line
                    type="monotone"
                    dataKey="participation"
                    stroke="#16a34a"
                    strokeWidth={3}
                    name="Participation %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="p-6">
            <CardHeader className="pb-6">
              <CardTitle className="text-xl font-bold text-foreground flex items-center gap-3">
                <BarChart3 className="h-6 w-6 text-primary" />
                Job Vacancies by Sector
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={sectorData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="sector" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Bar dataKey="jobs" fill="#16a34a" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
