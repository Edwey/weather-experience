'use client'

import { motion } from 'framer-motion'

interface LoadingSkeletonProps {
  variant?: 'card' | 'text' | 'chart'
  lines?: number
  className?: string
}

export default function LoadingSkeleton({ variant = 'text', lines = 3, className = '' }: LoadingSkeletonProps) {
  if (variant === 'card') {
    return (
      <div className={`space-y-3 ${className}`}>
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-white/20 rounded-full"></div>
          <div className="space-y-2 flex-1">
            <div className="h-4 bg-white/20 rounded w-3/4"></div>
            <div className="h-3 bg-white/10 rounded w-1/2"></div>
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-3 bg-white/10 rounded"></div>
          <div className="h-3 bg-white/10 rounded w-5/6"></div>
        </div>
      </div>
    )
  }

  if (variant === 'chart') {
    return (
      <div className={`${className}`}>
        <div className="h-6 bg-white/20 rounded w-1/3 mb-4"></div>
        <div className="h-48 bg-white/10 rounded"></div>
        <div className="flex justify-between mt-4">
          <div className="h-4 bg-white/10 rounded w-16"></div>
          <div className="h-4 bg-white/10 rounded w-16"></div>
          <div className="h-4 bg-white/10 rounded w-16"></div>
        </div>
      </div>
    )
  }

  // Text variant (default)
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`h-4 bg-white/20 rounded`}
          style={{
            width: `${Math.random() * 40 + 60}%`,
          }}
        />
      ))}
    </div>
  )
}
