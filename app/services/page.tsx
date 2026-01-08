"use client"

import { useState } from "react"
import { Shield, Check } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import EnhancedServiceCard from "@/components/enhanced-service-card"

type ServiceType = "hotels" | "transport" | "guides"

const VERIFIED_SERVICES = {
  hotels: [
    {
      id: 1,
      name: "OYO Rooms",
      category: "Budget & Comfort",
      rating: 4.8,
      reviews: 5420,
      verified: true,
      price: "₹1,200-2,500/night",
      location: "500+ Cities in India",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop",
      badge: "Top Choice",
    },
    {
      id: 2,
      name: "MakeMyTrip Hotels",
      category: "Premium & Luxury",
      rating: 4.9,
      reviews: 8340,
      verified: true,
      price: "₹3,000-8,000/night",
      location: "Global Coverage",
      image: "https://images.unsplash.com/photo-1570129477492-45c003d96d3d?w=500&h=400&fit=crop",
      badge: "Premium",
    },
    {
      id: 3,
      name: "Local Guest Houses",
      category: "Authentic Stay",
      rating: 4.7,
      reviews: 3120,
      verified: true,
      price: "₹500-1,500/night",
      location: "Across All Regions",
      image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=500&h=400&fit=crop",
      badge: "Authentic",
    },
  ],
  transport: [
    {
      id: 4,
      name: "Uber & Ola Cabs",
      category: "City Transport",
      rating: 4.9,
      reviews: 45600,
      verified: true,
      price: "₹30-150/ride",
      location: "100+ Indian Cities",
      image: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=500&h=400&fit=crop",
      badge: "Top Rated",
    },
    {
      id: 5,
      name: "SpiceJet / GoAir",
      category: "Domestic Flights",
      rating: 4.6,
      reviews: 12340,
      verified: true,
      price: "₹2,000-6,000",
      location: "All Major Airports",
      image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=500&h=400&fit=crop",
      badge: "Trusted",
    },
    {
      id: 6,
      name: "Local Tour Buses",
      category: "Group Tours",
      rating: 4.5,
      reviews: 2920,
      verified: true,
      price: "₹800-2,000/person",
      location: "80+ Destinations",
      image: "https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=500&h=400&fit=crop",
      badge: "Popular",
    },
  ],
  guides: [
    {
      id: 7,
      name: "Expert Local Guides",
      category: "Cultural Tours",
      rating: 4.9,
      reviews: 6400,
      verified: true,
      price: "₹1,000-2,000/tour",
      location: "Heritage Sites",
      image: "https://images.unsplash.com/photo-1488761681033-6461ffad8d80?w=500&h=400&fit=crop",
      badge: "Certified",
    },
    {
      id: 8,
      name: "Adventure Tour Operators",
      category: "Adventure Sports",
      rating: 4.8,
      reviews: 3560,
      verified: true,
      price: "₹2,000-5,000/tour",
      location: "Mountain & Water Sports",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop",
      badge: "Adventure",
    },
    {
      id: 9,
      name: "Temple & Pilgrimage Tours",
      category: "Spiritual Journeys",
      rating: 4.7,
      reviews: 4890,
      verified: true,
      price: "₹1,500-3,500/tour",
      location: "Religious Hubs",
      image: "https://images.unsplash.com/photo-1548013146-72f785f38eaa?w=500&h=400&fit=crop",
      badge: "Spiritual",
    },
  ],
}

export default function ServicesPage() {
  const [selectedType, setSelectedType] = useState<ServiceType>("hotels")

  const services = VERIFIED_SERVICES[selectedType]

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pb-20">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Logo" width={32} height={32} className="rounded" />
            <span className="text-xl font-bold text-white">TWOWAY</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="w-8 h-8 text-emerald-400" />
            <h1 className="text-4xl font-bold text-white">Verified Services</h1>
          </div>
          <p className="text-slate-400 text-lg">Only trusted, verified vendors. No scams. No hidden costs.</p>
        </div>

        <div className="flex gap-3 mb-8 flex-wrap">
          {(["hotels", "transport", "guides"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-6 py-2 rounded-lg font-medium transition capitalize ${
                selectedType === type
                  ? "bg-emerald-500 text-white"
                  : "bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service) => (
            <EnhancedServiceCard key={service.id} {...service} />
          ))}
        </div>

        {/* Trust Statement */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8 mb-12">
          <div className="flex items-start gap-4">
            <Check className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Why You Can Trust These Services</h3>
              <ul className="text-slate-400 space-y-2">
                <li>✓ Background verified vendors only</li>
                <li>✓ Fixed pricing with no hidden costs</li>
                <li>✓ Safety protocols enforced</li>
                <li>✓ 24/7 Support & emergency contact</li>
                <li>✓ Trusted by thousands of travelers</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/guardian-mode"
            className="flex-1 max-w-xs bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold text-center transition"
          >
            Next: Guardian Mode Setup
          </Link>
          <Link
            href="/trip-planner"
            className="flex-1 max-w-xs border border-slate-700 hover:border-slate-600 text-white py-3 rounded-lg font-semibold text-center transition"
          >
            Back to Trip Planner
          </Link>
        </div>
      </div>
    </main>
  )
}
