'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Trash2, Sparkles } from 'lucide-react'
import { useHaptic } from '@/hooks/useHaptic'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface WeatherBuddyChatProps {
  weather: {
    description: string
    temp: number
    unit: string
    humidity: number
    windSpeed: number
    weatherCode: number
  }
  location: string
}

export default function WeatherBuddyChat({ weather, location }: WeatherBuddyChatProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const haptic = useHaptic()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const sendMessage = async (userMessage: string) => {
    if (!userMessage.trim()) return

    const newUserMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, newUserMessage])
    setInputValue('')
    setLoading(true)
    haptic.light()

    try {
      // Check for commands
      const command = detectCommand(userMessage)
      if (command) {
        const response = handleCommand(command)
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: response,
          timestamp: new Date()
        }
        setMessages(prev => [...prev, botMessage])
        setLoading(false)
        haptic.success()
        return
      }

      // AI chat
      const response = await fetch('/api/weather-buddy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          weather, 
          location,
          userMessage,
          conversationHistory: messages.slice(-6)
        })
      })

      if (!response.ok) {
        console.error('API Error:', response.status, response.statusText)
        const errorText = await response.text()
        console.error('Error response:', errorText)
        throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.message,
        timestamp: new Date()
      }
      
      setMessages(prev => [...prev, botMessage])
      haptic.success()
    } catch (error: any) {
      console.error('Weather Buddy error:', error)
      
      let errorContent = "Oops! 😅 I'm having trouble thinking right now. Try asking again!"
      
      // Check if it's an API configuration error
      if (error.message?.includes('Failed to fetch')) {
        // Try to get more details from the response
        try {
          const response = await fetch('/api/weather-buddy', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              weather, 
              location,
              userMessage: 'test',
              conversationHistory: []
            })
          })
          const data = await response.json()
          if (data.error) {
            if (data.error.includes('not configured')) {
              errorContent = "🔧 Gemini API not configured yet!\n\nTo enable me, add your API key to `.env.local`:\n```\nGEMINI_API_KEY=your_key_here\n```\n\nGet your key at:\n✨ Google AI Studio: https://aistudio.google.com/app/apikey"
            } else {
              errorContent = `❌ Error: ${data.error}\n\n${data.details || 'Please check your API keys and try again.'}`
            }
          }
        } catch {
          errorContent = "🔌 Network error! Please check your internet connection and try again."
        }
      }
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: errorContent,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
      haptic.warning()
    } finally {
      setLoading(false)
    }
  }

  const detectCommand = (message: string): string | null => {
    const lower = message.toLowerCase()
    if (lower.includes('what can you do') || lower.includes('help') || lower.includes('commands')) {
      return 'help'
    }
    if (lower.includes('joke') || lower.includes('funny')) {
      return 'joke'
    }
    if (lower.includes('fact') || lower.includes('did you know')) {
      return 'fact'
    }
    if (lower.includes('advice') || lower.includes('tip')) {
      return 'advice'
    }
    return null
  }

  const handleCommand = (command: string): string => {
    if (command === 'help') {
      return `🤖 **I'm your AI weather companion!**\n\nI can:\n• Answer weather questions\n• Give outfit advice\n• Share weather facts\n• Tell weather jokes\n• Explain forecast details\n• Suggest activities\n\n💡 **Try asking:**\n"What should I wear today?"\n"Will it rain?"\n"Tell me a weather joke"\n"Why is it so cold?"\n"Best activities today?"\n\nJust chat naturally! 😊`
    }

    if (command === 'joke') {
      const jokes = [
        "Why did the weather report go to school? To improve its forecast! 📚",
        "What's a weather reporter's favorite type of music? Rain-drops! 🎵",
        "Why don't weather forecasters ever get lost? They always know which way the wind blows! 🧭",
        "What did one raindrop say to the other? Two's company, three's a cloud! ☁️",
        "Why was the weather app always calm? It knew how to stay cool under pressure! 😎"
      ]
      return jokes[Math.floor(Math.random() * jokes.length)]
    }

    if (command === 'fact') {
      const facts = [
        `💡 **Weather Fact:** A single thunderstorm can contain enough energy to power a small city for a year! ⚡`,
        `💡 **Weather Fact:** Raindrops can fall at speeds up to 20 mph! 💧`,
        `💡 **Weather Fact:** The coldest temperature ever recorded was -128.6°F in Antarctica! 🥶`,
        `💡 **Weather Fact:** Wind can carry rain sideways, creating "horizontal rain"! 🌬️`,
        `💡 **Weather Fact:** Lightning strikes Earth about 100 times every second! ⚡`
      ]
      return facts[Math.floor(Math.random() * facts.length)]
    }

    if (command === 'advice') {
      const temp = weather.temp
      const conditions = weather.description.toLowerCase()

      if (temp > 30) {
        return `🥵 **Hot Weather Advice:** Stay hydrated, wear light clothing, avoid direct sun between 11 AM - 3 PM, and consider indoor activities during peak heat!`
      } else if (temp > 25) {
        return `😎 **Warm Weather Advice:** Perfect for outdoor activities! Wear sunscreen, stay hydrated, and enjoy the nice weather while it lasts!`
      } else if (temp > 15) {
        return `😊 **Mild Weather Advice:** Great weather for most activities! Layer your clothing since temperatures might vary throughout the day.`
      } else if (temp > 5) {
        return `🙂 **Cool Weather Advice:** Perfect for cozy activities! Wear layers and enjoy warm drinks. Great weather for indoor-outdoor transitions.`
      } else if (temp > 0) {
        return `🥶 **Cold Weather Advice:** Bundle up! Wear thermal layers, protect your extremities, and limit outdoor exposure. Perfect for winter sports if properly dressed!`
      } else {
        return `🧊 **Freezing Weather Advice:** Extreme cold! Stay indoors when possible, wear multiple layers including thermal underwear, and protect exposed skin from frostbite.`
      }
    }

    return 'I can help with that! 😊'
  }

  const handleOpen = () => {
    setIsOpen(true)
    haptic.tap()
    
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: `Hey! ${getWeatherEmoji()} I'm your AI weather buddy!\n\nIt's ${weather.temp}°${weather.unit} and ${weather.description.toLowerCase()} in ${location} right now.\n\nAsk me anything about the weather! Type "help" to see what I can do. 😊`,
        timestamp: new Date()
      }
      setMessages([welcomeMessage])
    }
  }

  const handleClearChat = () => {
    setMessages([])
    haptic.light()
  }

  const handleQuickQuestion = (question: string) => {
    sendMessage(question)
  }

  const getWeatherEmoji = () => {
    if (weather.weatherCode < 3) return '☀️'
    if (weather.weatherCode < 50) return '⛅'
    if (weather.weatherCode < 70) return '🌧️'
    if (weather.weatherCode < 80) return '❄️'
    return '🌪️'
  }

  const getBuddyMood = () => {
    if (weather.temp > 30) return '🥵'
    if (weather.temp > 25) return '😎'
    if (weather.temp > 15) return '😊'
    if (weather.temp > 5) return '🙂'
    if (weather.temp > 0) return '🥶'
    return '🧊'
  }

  const quickQuestions = [
    "What should I wear?",
    "Will it rain today?",
    "Tell me a weather joke",
    "Best activities today?",
    "Weather fact please",
    "Give me advice",
    "What's the forecast?"
  ]

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleOpen}
        className="fixed bottom-4 right-4 z-40 w-16 h-16 bg-gradient-to-br from-purple-500 via-pink-600 to-orange-500 rounded-full shadow-2xl flex items-center justify-center"
        title="Chat with Weather Buddy"
      >
        <motion.div
          animate={{
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3
          }}
        >
          <span className="text-3xl">{getBuddyMood()}</span>
        </motion.div>

        {/* Pulse Effect */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity
          }}
          className="absolute inset-0 bg-purple-400 rounded-full"
        />
      </motion.button>

      {/* Chat Modal */}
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

            {/* Chat Window */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none"
            >
              <div className="glass rounded-3xl shadow-2xl w-full max-w-lg h-[600px] flex flex-col pointer-events-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{getBuddyMood()}</div>
                    <div>
                      <h3 className="text-lg font-bold text-white">Weather Buddy</h3>
                      <p className="text-white/60 text-xs">✨ Gemini AI Assistant</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleClearChat}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      title="Clear chat"
                    >
                      <Trash2 className="w-4 h-4 text-white/60" />
                    </button>
                    <button
                      onClick={() => setIsOpen(false)}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>

                {/* AI Provider Badge */}
                <div className="flex items-center justify-center p-2 border-b border-white/10">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-600 text-white text-xs font-semibold py-1.5 px-4 rounded-full flex items-center gap-2">
                    ✨ Powered by Gemini 2.5 Flash
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                          msg.role === 'user'
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                            : 'bg-white/10 text-white'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                      </div>
                    </motion.div>
                  ))}

                  {loading && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="bg-white/10 rounded-2xl px-4 py-3 flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <Sparkles className="w-4 h-4 text-purple-400" />
                        </motion.div>
                        <span className="text-white/60 text-sm">Thinking...</span>
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Questions */}
                {messages.length <= 1 && (
                  <div className="px-4 py-2 border-t border-white/10">
                    <p className="text-white/40 text-xs mb-2">Quick questions:</p>
                    <div className="flex flex-wrap gap-2">
                      {quickQuestions.map((question, i) => (
                        <button
                          key={i}
                          onClick={() => handleQuickQuestion(question)}
                          className="text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-full transition-colors"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Input Area */}
                <div className="p-4 border-t border-white/10">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      sendMessage(inputValue)
                    }}
                    className="flex gap-2"
                  >
                    <input
                      ref={inputRef}
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Ask me anything about the weather..."
                      disabled={loading}
                      className="flex-1 bg-white/10 text-white placeholder-white/40 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="submit"
                      disabled={loading || !inputValue.trim()}
                      className="bg-gradient-to-r from-purple-500 to-pink-600 text-white p-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5" />
                    </motion.button>
                  </form>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
