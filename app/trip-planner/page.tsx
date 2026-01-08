"use client"

import { useState } from "react"
import { Loader2 } from "lucide-react"
import TripForm from "@/components/trip-planner/trip-form"
import TripResults from "@/components/trip-planner/trip-results"
import { generateTripPlan } from "@/lib/ai-trip-planner"

interface TripData {
  source: string
  destination: string
  dates: string
  budget: number
  travelers: number
}

interface TripPlan {
  title: string
  totalCost: number
  itinerary: Array<{
    day: number
    activities: string[]
    cost: number
  }>
  accommodation: {
    type: string
    price: number
    nights: number
  }
  transport: {
    type: string
    price: number
  }
  breakdown: {
    accommodation: number
    transport: number
    activities: number
    buffer: number
  }
}

export default function TripPlannerPage() {
  const [tripData, setTripData] = useState<TripData | null>(null)
  const [tripPlan, setTripPlan] = useState<TripPlan | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handlePlanTrip = async (data: TripData) => {
    setTripData(data)
    setLoading(true)
    setError("")

    try {
      const plan = await generateTripPlan(data)
      setTripPlan(plan)
    } catch (err) {
      setError("Failed to generate trip plan. Please try again.")
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-emerald-400 animate-spin mx-auto mb-4" />
          <p className="text-white text-lg">Generating your personalized trip plan...</p>
        </div>
      </main>
    )
  }

  if (tripPlan && tripData) {
    return <TripResults plan={tripPlan} tripData={tripData} onNewPlan={() => setTripPlan(null)} />
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <TripForm onSubmit={handlePlanTrip} error={error} />
    </main>
  )
}
