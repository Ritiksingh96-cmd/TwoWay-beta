"use client"

import { Star, MapPin, Shield } from "lucide-react"

interface ServiceCardProps {
  id: string
  name: string
  category: string
  image: string
  rating: number
  reviews: number
  price: string
  location: string
  verified: boolean
  badge?: string
}

export default function EnhancedServiceCard({
  name,
  category,
  image,
  rating,
  reviews,
  price,
  location,
  verified,
  badge,
}: ServiceCardProps) {
  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-lg overflow-hidden hover:border-emerald-500/50 transition group">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-slate-800">
        <img
          src={image || "/placeholder.svg"}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        {badge && (
          <div className="absolute top-3 left-3 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {badge}
          </div>
        )}
        {verified && (
          <div className="absolute top-3 right-3 bg-blue-500/90 backdrop-blur-sm text-white px-2 py-1 rounded-full flex items-center gap-1">
            <Shield className="w-3.5 h-3.5" />
            <span className="text-xs font-semibold">Verified</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-1 truncate">{name}</h3>
        <p className="text-slate-400 text-sm mb-3">{category}</p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-slate-600"}`}
              />
            ))}
          </div>
          <span className="text-sm text-slate-400">
            {rating} ({reviews} reviews)
          </span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 mb-3 text-slate-400 text-sm">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{location}</span>
        </div>

        {/* Price */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
          <span className="text-emerald-400 font-semibold text-lg">{price}</span>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
            Book Now
          </button>
        </div>
      </div>
    </div>
  )
}
