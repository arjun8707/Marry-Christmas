"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function HolidayGreeting() {
  const [name, setName] = useState("")
  const [isSpeaking, setIsSpeaking] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  // Text-to-Speech greeting
  const playGreeting = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
      return
    }

    const greeting = name ? `Merry Christmas, ${name}!` : "Merry Christmas!"
    utteranceRef.current = new SpeechSynthesisUtterance(greeting)
    utteranceRef.current.rate = 0.9
    utteranceRef.current.pitch = 1.2

    utteranceRef.current.onstart = () => setIsSpeaking(true)
    utteranceRef.current.onend = () => setIsSpeaking(false)

    window.speechSynthesis.speak(utteranceRef.current)
  }

  const downloadCard = async () => {
    if (!cardRef.current) return

    try {
      const canvas = document.createElement("canvas")
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      // Set canvas size based on card dimensions
      const rect = cardRef.current.getBoundingClientRect()
      const scale = 2
      canvas.width = rect.width * scale
      canvas.height = rect.height * scale

      ctx.scale(scale, scale)

      // Draw white background
      ctx.fillStyle = "white"
      ctx.fillRect(0, 0, rect.width, rect.height)

      // Render the card element to canvas
      const clonedCard = cardRef.current.cloneNode(true) as HTMLElement
      const svg = new XMLSerializer().serializeToString(cardRef.current)
      const img = new Image()

      // Fallback: Create a simple text-based download
      ctx.fillStyle = "#DC2626"
      ctx.font = "bold 48px Arial"
      ctx.textAlign = "center"
      ctx.fillText(name ? `Merry Christmas, ${name}!` : "Merry Christmas!", rect.width / 2, rect.height / 3)

      ctx.font = "24px Arial"
      ctx.fillStyle = "#FEF3C7"
      ctx.fillText("✨ Wishing you joy, laughter, and magic ✨", rect.width / 2, rect.height / 2)

      const link = document.createElement("a")
      link.href = canvas.toDataURL("image/png")
      link.download = `holiday-greeting-${name || "card"}.png`
      link.click()
    } catch (error) {
      console.error("Failed to download card:", error)
      alert("Download feature may require additional setup")
    }
  }

  // WhatsApp share
  const shareToWhatsApp = () => {
    const message = `🎄 ${name ? `Merry Christmas, ${name}!` : "Merry Christmas!"} Check out my festive greeting! 🎅✨`
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-600 via-red-500 to-green-700 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Snow Animation */}
      <SnowAnimation />

      <div className="w-full max-w-md space-y-6 relative z-10">
        {/* Name Input */}
        <div className="space-y-2">
          <label htmlFor="name" className="text-white font-semibold text-lg block">
            Enter your name:
          </label>
          <Input
            id="name"
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-white/90 text-gray-900 border-2 border-yellow-500 placeholder:text-gray-500"
          />
        </div>

        {/* Main Greeting Card */}
        <div
          ref={cardRef}
          className="bg-gradient-to-br from-red-700 to-green-800 rounded-2xl p-8 shadow-2xl border-4 border-yellow-400 relative overflow-hidden"
        >
          {/* Blinking Lights */}
          <BlinkingLights />

          <div className="relative z-10 text-center space-y-6">
            {/* Animated Santa */}
            <AnimatedSanta />

            {/* Greeting Text */}
            <h1 className="text-4xl font-bold text-white drop-shadow-lg text-balance">
              {name ? `Merry Christmas,\n${name}!` : "Merry Christmas!"}
            </h1>

            <p className="text-xl text-yellow-100 font-semibold drop-shadow">
              ✨ Wishing you joy, laughter, and magic ✨
            </p>

            {/* Decorative Elements */}
            <div className="flex justify-center gap-4 text-3xl">
              <span className="animate-bounce" style={{ animationDelay: "0s" }}>
                🎄
              </span>
              <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>
                🎁
              </span>
              <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>
                🎄
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <Button
            onClick={playGreeting}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 rounded-lg transition-all transform hover:scale-105 text-lg"
          >
            {isSpeaking ? "🎤 Stop" : "🎤 Hear Greeting"}
          </Button>

          <Button
            onClick={downloadCard}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-all transform hover:scale-105 text-lg"
          >
            📸 Download Card
          </Button>

          <Button
            onClick={shareToWhatsApp}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-all transform hover:scale-105 text-lg"
          >
            📩 Share on WhatsApp
          </Button>
        </div>

        {/* Footer */}
        <p className="text-center text-white text-sm drop-shadow">Made with ❤️ for the holidays</p>
      </div>
    </div>
  )
}

// Snow Animation Component
function SnowAnimation() {
  const snowflakes = Array.from({ length: 50 }, (_, i) => i)

  return (
    <div className="fixed inset-0 pointer-events-none">
      {snowflakes.map((i) => (
        <div
          key={i}
          className="absolute bg-white rounded-full opacity-80 animate-pulse"
          style={{
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
            left: `${Math.random() * 100}%`,
            top: `-10px`,
            animation: `snowfall ${Math.random() * 10 + 8}s linear infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}

      <style jsx>{`
        @keyframes snowfall {
          to {
            transform: translateY(100vh) translateX(${Math.random() * 100 - 50}px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}

// Blinking Lights Component
function BlinkingLights() {
  const lights = Array.from({ length: 12 }, (_, i) => i)
  const colors = ["bg-red-400", "bg-yellow-300", "bg-green-400", "bg-blue-400"]

  return (
    <div className="absolute top-0 left-0 right-0 flex justify-around px-4 py-2">
      {lights.map((i) => (
        <div
          key={i}
          className={`w-3 h-3 rounded-full ${colors[i % colors.length]} shadow-lg`}
          style={{
            animation: `blink ${0.6 + (i % 3) * 0.1}s infinite`,
            animationDelay: `${(i * 0.1) % 0.5}s`,
          }}
        />
      ))}

      <style jsx>{`
        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.3;
          }
        }
      `}</style>
    </div>
  )
}

// Animated Santa Component
function AnimatedSanta() {
  return (
    <div className="text-6xl animate-bounce" style={{ animationDuration: "2s" }}>
      🎅
    </div>
  )
}
