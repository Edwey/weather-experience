import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'

export async function POST(request: NextRequest) {
  try {
    const { weather, location, userMessage, conversationHistory = [] } = await request.json()

    const systemPrompt = `You are a friendly, witty AI weather buddy assistant. You help users understand weather, give advice, answer questions, and add personality with emojis and light humor.

Current Weather Context:
- Weather: ${weather.description}
- Temperature: ${weather.temp}°${weather.unit}
- Location: ${location}
- Humidity: ${weather.humidity}%
- Wind Speed: ${weather.windSpeed} km/h

Be helpful, engaging, and conversational. Keep responses 2-4 sentences unless asked for more detail.`

    const prompt = userMessage || `Give a brief, witty weather commentary for ${location}.`

    const aiResponse = await callGemini(systemPrompt, prompt, conversationHistory)

    return NextResponse.json({ 
      message: aiResponse,
      provider: 'gemini'
    })
  } catch (error: any) {
    console.error('Weather Buddy AI Error:', error)
    
    // Provide more specific error messages
    let errorMessage = 'Failed to get weather buddy response'
    
    if (error.message?.includes('not configured')) {
      errorMessage = 'Gemini API not configured. Please add GEMINI_API_KEY to .env.local'
    } else if (error.message?.includes('API error') || error.message?.includes('404')) {
      errorMessage = error.message
    }
    
    return NextResponse.json(
      { error: errorMessage, details: error.message },
      { status: 500 }
    )
  }
}

async function callGemini(systemPrompt: string, prompt: string, conversationHistory: any[]): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY

  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    throw new Error('GEMINI_API_KEY not configured')
  }

  try {
    // Initialize the Google GenAI client
    const ai = new GoogleGenAI({ apiKey })

    // Build conversation history with system prompt
    const historyText = conversationHistory
      .map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
      .join('\n')

    const fullPrompt = `${systemPrompt}\n\n${historyText}\n\nUser: ${prompt}\nAssistant:`

    console.log('Calling Gemini with prompt:', fullPrompt.substring(0, 200) + '...')

    // Use the official SDK to generate content
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPrompt,
    })

    console.log('Gemini response received:', response?.text?.substring(0, 100) + '...')

    if (!response.text) {
      throw new Error('Gemini returned an empty response')
    }

    return response.text
  } catch (error: any) {
    console.error('Gemini SDK Error:', error)

    if (error.message?.includes('API key')) {
      throw new Error('Invalid Gemini API key. Please check your GEMINI_API_KEY in .env.local')
    }

    if (error.message?.includes('404') || error.message?.includes('not found')) {
      throw new Error('Gemini model not available. Your API key may not have access to gemini-2.5-flash')
    }

    throw new Error(`Gemini API error: ${error.message}`)
  }
}
