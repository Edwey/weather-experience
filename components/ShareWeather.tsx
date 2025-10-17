'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Share2, Copy, Twitter, Facebook, Check, Download, MessageCircle, Instagram, Camera } from 'lucide-react'
import html2canvas from 'html2canvas'

interface ShareWeatherProps {
  location: string
  temp: number
  description: string
  icon: string
  unit: string
}

export default function ShareWeather({ location, temp, description, icon, unit }: ShareWeatherProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)

  const shareText = `${icon} ${temp}°${unit} and ${description} in ${location}! Check out Weather Experience for beautiful forecasts.`
  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareText + '\n' + shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Weather Experience',
          text: shareText,
          url: shareUrl
        })
      } catch (error) {
        console.error('Share failed:', error)
      }
    }
  }

  const handleTwitterShare = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`
    window.open(twitterUrl, '_blank', 'width=550,height=420')
  }

  const handleFacebookShare = () => {
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
    window.open(facebookUrl, '_blank', 'width=550,height=420')
  }

  const handleWhatsAppShare = () => {
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`
    window.open(whatsappUrl, '_blank')
  }

  const handleInstagramShare = async () => {
    // Instagram doesn't support direct web sharing
    // Download image and show instructions
    await handleDownloadImage()
    alert('📸 Image downloaded! Open Instagram and upload from your gallery.')
  }

  const handleSnapchatShare = async () => {
    // Snapchat has limited web share, download and copy text
    await handleDownloadImage()
    await navigator.clipboard.writeText(shareText)
    alert('📸 Image downloaded & text copied! Open Snapchat and upload from your gallery.')
  }

  const handleDownloadImage = async () => {
    setDownloading(true)
    try {
      // Capture the main weather section
      const element = document.querySelector('[data-weather-card]') as HTMLElement
      if (!element) {
        alert('Weather card not found')
        return
      }

      const canvas = await html2canvas(element, {
        backgroundColor: null,
        scale: 2,
        logging: false
      })

      const link = document.createElement('a')
      link.download = `weather-${location}-${Date.now()}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch (error) {
      console.error('Screenshot failed:', error)
      alert('Failed to capture screenshot')
    } finally {
      setDownloading(false)
    }
  }

  return (
    <>
      {/* Share Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed top-20 right-4 z-40 glass p-3 rounded-full shadow-lg hover:shadow-xl transition-shadow group"
        title="Share weather"
      >
        <Share2 className="w-5 h-5 text-white group-hover:rotate-12 transition-transform" />
      </motion.button>

      {/* Share Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 flex items-center justify-center z-50 px-4 pointer-events-none"
            >
              <div className="glass rounded-3xl p-6 shadow-2xl w-full max-w-md pointer-events-auto">
                {/* Header */}
                <div className="text-center mb-6">
                  <div className="text-4xl mb-2">{icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-1">Share Weather</h3>
                  <p className="text-white/60 text-sm">
                    {temp}°{unit} in {location}
                  </p>
                </div>

                {/* Share Options */}
                <div className="space-y-3">
                  {/* Native Share (Mobile) */}
                  {typeof window !== 'undefined' && 'share' in navigator && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleNativeShare}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-shadow"
                    >
                      <Share2 className="w-5 h-5" />
                      Share via...
                    </motion.button>
                  )}

                  {/* Twitter */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleTwitterShare}
                    className="w-full bg-[#1DA1F2] text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <Twitter className="w-5 h-5" />
                    Share on Twitter
                  </motion.button>

                  {/* Facebook */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleFacebookShare}
                    className="w-full bg-[#4267B2] text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <Facebook className="w-5 h-5" />
                    Share on Facebook
                  </motion.button>

                  {/* WhatsApp */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleWhatsAppShare}
                    className="w-full bg-[#25D366] text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Share on WhatsApp
                  </motion.button>

                  {/* Instagram */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleInstagramShare}
                    className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <Instagram className="w-5 h-5" />
                    Share on Instagram
                  </motion.button>

                  {/* Snapchat */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSnapchatShare}
                    className="w-full bg-[#FFFC00] text-black font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <Camera className="w-5 h-5" />
                    Share on Snapchat
                  </motion.button>

                  {/* Divider */}
                  <div className="border-t border-white/10 my-2"></div>

                  {/* Copy Link */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCopyLink}
                    className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-3 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-5 h-5 text-green-400" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-5 h-5" />
                        Copy to Clipboard
                      </>
                    )}
                  </motion.button>

                  {/* Download Screenshot */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDownloadImage}
                    disabled={downloading}
                    className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-3 transition-colors disabled:opacity-50"
                  >
                    <Download className="w-5 h-5" />
                    {downloading ? 'Capturing...' : 'Download Image'}
                  </motion.button>
                </div>

                {/* Close Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsOpen(false)}
                  className="w-full mt-4 py-2 text-white/60 hover:text-white text-sm transition-colors"
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
