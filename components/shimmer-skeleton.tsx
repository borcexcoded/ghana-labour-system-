import type React from "react"
import { cn } from "@/lib/utils"

interface ShimmerSkeletonProps {
  className?: string
  children?: React.ReactNode
}

export function ShimmerSkeleton({ className, children }: ShimmerSkeletonProps) {
  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      <div className="absolute inset-0 shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      {children}
    </div>
  )
}
