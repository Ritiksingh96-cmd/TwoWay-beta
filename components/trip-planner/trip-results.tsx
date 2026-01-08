"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Hotel, Car, ArrowRight, CheckCircle2, Shield, AlertCircle } from "lucide-react"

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

interface TripResultsProps {
  plan: TripPlan
  tripData: TripData
  onNewPlan: () => void
}

export default function TripResults({ plan, tripData, onNewPlan }: TripResultsProps) {
  const [selectedService, setSelectedService] = useState<"accommodation" | "transport" | null>(null)
  const budgetStatus = plan.totalCost <= tripData.budget ? "within" : "over"
  const remaining = tripData.budget - plan.totalCost

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pb-20">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Logo" width={32} height={32} className="rounded" />
            <span className="text-xl font-bold text-white">TWOWAY</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-emerald-400" />
            <h1 className="text-4xl font-bold text-white">{plan.title}</h1>
          </div>
          <p className="text-slate-400">
            {tripData.source} → {tripData.destination} • {tripData.dates} days • {tripData.travelers} traveler
            {tripData.travelers > 1 ? "s" : ""}
          </p>
        </div>

        {/* Budget Summary */}
        <Card className="bg-slate-900/50 border-slate-800 p-8 mb-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <p className="text-slate-400 mb-2">Total Estimated Cost</p>
              <p className="text-3xl font-bold text-emerald-400">₹{plan.totalCost.toLocaleString("en-IN")}</p>
            </div>
            <div>
              <p className="text-slate-400 mb-2">Your Budget</p>
              <p className="text-3xl font-bold text-white">₹{tripData.budget.toLocaleString("en-IN")}</p>
            </div>
            <div>
              <p className="text-slate-400 mb-2">Status</p>
              <div className="flex items-center gap-2">
                <CheckCircle2
                  className={`w-6 h-6 ${budgetStatus === "within" ? "text-emerald-400" : "text-amber-400"}`}
                />
                <p
                  className={`text-2xl font-bold ${budgetStatus === "within" ? "text-emerald-400" : "text-amber-400"}`}
                >
                  {budgetStatus === "within"
                    ? `₹${remaining.toLocaleString("en-IN")} left`
                    : `₹${Math.abs(remaining).toLocaleString("en-IN")} over`}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Cost Breakdown */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <h2 className="text-xl font-bold text-white mb-6">Cost Breakdown</h2>
            <div className="space-y-3">
              {Object.entries(plan.breakdown).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center">
                  <span className="text-slate-400 capitalize">{key}</span>
                  <span className="font-semibold text-white">₹{value.toLocaleString("en-IN")}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Key Metrics */}
          <Card className="bg-slate-900/50 border-slate-800 p-6">
            <h2 className="text-xl font-bold text-white mb-6">Trip Highlights</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Hotel className="w-5 h-5 text-emerald-400 mt-1" />
                <div>
                  <p className="text-slate-400 text-sm">Accommodation</p>
                  <p className="text-white font-medium">{plan.accommodation.type}</p>
                  <p className="text-emerald-400 text-sm">
                    ₹{plan.accommodation.price.toLocaleString("en-IN")}/night × {plan.accommodation.nights} nights
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Car className="w-5 h-5 text-emerald-400 mt-1" />
                <div>
                  <p className="text-slate-400 text-sm">Transportation</p>
                  <p className="text-white font-medium">{plan.transport.type}</p>
                  <p className="text-emerald-400 text-sm">₹{plan.transport.price.toLocaleString("en-IN")}</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Itinerary */}
        <Card className="bg-slate-900/50 border-slate-800 p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Your Itinerary</h2>
          <div className="space-y-4">
            {plan.itinerary.map((day) => (
              <div key={day.day} className="border-l-2 border-emerald-400 pl-6 py-2">
                <h3 className="text-lg font-semibold text-white mb-2">Day {day.day}</h3>
                <ul className="space-y-1 mb-2">
                  {day.activities.map((activity, i) => (
                    <li key={i} className="text-slate-400 flex items-start gap-2">
                      <span className="text-emerald-400 mt-1">•</span>
                      {activity}
                    </li>
                  ))}
                </ul>
                <p className="text-emerald-400 text-sm font-medium">Est. Cost: ₹{day.cost.toLocaleString("en-IN")}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Next Steps */}
        <Card className="bg-slate-900/50 border-slate-800 p-8 mb-8">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Next Steps</h3>
              <p className="text-slate-400 mb-4">
                Book verified vendors and enable Guardian Mode to track your trip in real-time with emergency response
                ready.
              </p>
              <div className="space-y-2">
                <Link
                  href="/services"
                  className="block text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-2"
                >
                  Browse Verified Services <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/guardian-mode"
                  className="block text-emerald-400 hover:text-emerald-300 font-medium flex items-center gap-2"
                >
                  Activate Guardian Mode <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/services"
            className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold text-center transition flex items-center justify-center gap-2"
          >
            Book Verified Services <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            onClick={onNewPlan}
            className="flex-1 border border-slate-700 hover:border-slate-600 text-white py-3 rounded-lg font-semibold transition"
          >
            Plan Another Trip
          </button>
        </div>
      </div>
    </main>
  )
}
