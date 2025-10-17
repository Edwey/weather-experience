'use client'

import { useState } from 'react'

export default function SimplePage() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-8">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border border-white/20">
        <h1 className="text-6xl font-black text-white mb-6 text-center">
          🌈 Weather App Test
        </h1>
        
        <div className="bg-white/20 rounded-2xl p-8 mb-6">
          <p className="text-white text-2xl mb-4">Counter Test:</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCount(count - 1)}
              className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold text-xl transition-colors"
            >
              -
            </button>
            <div className="text-5xl font-black text-white min-w-[100px] text-center">
              {count}
            </div>
            <button
              onClick={() => setCount(count + 1)}
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold text-xl transition-colors"
            >
              +
            </button>
          </div>
        </div>

        <div className="space-y-3 text-white">
          <p className="flex items-center gap-2">
            <span className="text-2xl">✅</span>
            <span>React is working</span>
          </p>
          <p className="flex items-center gap-2">
            <span className="text-2xl">✅</span>
            <span>Tailwind CSS is working</span>
          </p>
          <p className="flex items-center gap-2">
            <span className="text-2xl">✅</span>
            <span>State management is working</span>
          </p>
        </div>

        <div className="mt-8 flex gap-4">
          <a
            href="/"
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
          >
            Main App
          </a>
          <a
            href="/demo"
            className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-colors"
          >
            Demo Page
          </a>
        </div>
      </div>
    </div>
  )
}
