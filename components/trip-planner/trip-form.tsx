"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { MapPin, Calendar, IndianRupee, Users, ArrowRight, Shield } from "lucide-react"
import Image from "next/image"

interface TripData {
  source: string
  destination: string
  dates: string
  budget: number
  travelers: number
}

interface TripFormProps {
  onSubmit: (data: TripData) => void
  error?: string
}

export default function TripForm({ onSubmit, error }: TripFormProps) {
  const [source, setSource] = useState("")
  const [destination, setDestination] = useState("")
  const [dates, setDates] = useState("")
  const [budget, setBudget] = useState("50000")
  const [travelers, setTravelers] = useState("1")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!source || !destination || !dates) {
      return
    }
    onSubmit({
      source,
      destination,
      dates,
      budget: Number.parseInt(budget),
      travelers: Number.parseInt(travelers),
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Logo" width={32} height={32} className="rounded" />
            <span className="text-xl font-bold text-white">TWOWAY</span>
          </div>
        </div>
      </nav>

      <div className="max-w-2xl mx-auto px-4 py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="w-8 h-8 text-emerald-400" />
            <h1 className="text-4xl font-bold text-white">Plan Your Safe Trip</h1>
          </div>
          <p className="text-slate-400 text-lg">
            Let our AI optimize your journey with verified vendors and budget wisdom
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-lg mb-6">{error}</div>
        )}

        <Card className="bg-slate-900/50 border-slate-800 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Source */}
            <div>
              <label className="flex items-center gap-2 text-white font-medium mb-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                Where are you traveling from?
              </label>
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="e.g., Delhi, Mumbai, Bangalore"
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none transition"
                required
              />
            </div>

            {/* Destination */}
            <div>
              <label className="flex items-center gap-2 text-white font-medium mb-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                Where do you want to go?
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g., Goa, Kerala, Manali, Bali"
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none transition"
                required
              />
            </div>

            {/* Dates */}
            <div>
              <label className="flex items-center gap-2 text-white font-medium mb-2">
                <Calendar className="w-4 h-4 text-emerald-400" />
                Trip Duration (days)
              </label>
              <input
                type="number"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                placeholder="e.g., 7"
                className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none transition"
                min="1"
                max="30"
                required
              />
            </div>

            {/* Budget and Travelers */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-white font-medium mb-2">
                  <IndianRupee className="w-4 h-4 text-emerald-400" />
                  Total Budget
                </label>
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g., 50000"
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none transition"
                  min="5000"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-white font-medium mb-2">
                  <Users className="w-4 h-4 text-emerald-400" />
                  Number of Travelers
                </label>
                <input
                  type="number"
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                  placeholder="e.g., 1"
                  className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none transition"
                  min="1"
                  max="20"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 font-semibold flex items-center justify-center gap-2"
            >
              Generate Trip Plan <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </Card>

        {/* Trust Badge */}
        <div className="mt-8 text-center">
          <p className="text-slate-500 text-sm">
            🔒 Your data is never tracked. This is a hackathon demo with verified vendors from India's top services.
          </p>
        </div>
      </div>
    </div>
  )
}
