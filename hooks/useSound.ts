import { useCallback, useRef, useState, useEffect } from 'react'

export type SoundType = 'click' | 'success' | 'error' | 'whoosh' | 'pop'

// Simple sound effects using Web Audio API
export function useSound(enabled: boolean = true) {
  const audioContextRef = useRef<AudioContext | null>(null)
  const [isEnabled, setIsEnabled] = useState(enabled)

  useEffect(() => {
    if (typeof window !== 'undefined' && isEnabled) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    }
  }, [isEnabled])

  const playSound = useCallback((type: SoundType, volume: number = 0.3) => {
    if (!isEnabled || !audioContextRef.current) return

    const ctx = audioContextRef.current
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    gainNode.gain.value = volume

    switch (type) {
      case 'click':
        oscillator.frequency.value = 800
        oscillator.type = 'sine'
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1)
        break
      case 'success':
        oscillator.frequency.value = 523.25
        oscillator.type = 'sine'
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3)
        break
      case 'error':
        oscillator.frequency.value = 200
        oscillator.type = 'sawtooth'
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2)
        break
      case 'whoosh':
        oscillator.frequency.setValueAtTime(800, ctx.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.3)
        oscillator.type = 'sine'
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3)
        break
      case 'pop':
        oscillator.frequency.value = 150
        oscillator.type = 'square'
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05)
        break
    }

    oscillator.start(ctx.currentTime)
    oscillator.stop(ctx.currentTime + 0.5)
  }, [isEnabled])

  const toggle = useCallback(() => {
    setIsEnabled(prev => !prev)
  }, [])

  return { playSound, toggle, isEnabled }
}
