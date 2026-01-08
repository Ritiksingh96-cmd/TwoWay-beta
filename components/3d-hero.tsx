"use client"
import { Sphere } from "@react-three/drei"
import { useRef, useEffect } from "react"
import * as THREE from "three"
import Image from "next/image"

function EarthGlobe() {
  const meshRef = useRef(null)

  useEffect(() => {
    if (meshRef.current) {
      const canvas = document.createElement("canvas")
      canvas.width = 2048
      canvas.height = 1024

      const ctx = canvas.getContext("2d")
      if (ctx) {
        // Draw ocean
        ctx.fillStyle = "#1a4d6d"
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        // Draw land masses with gradient
        ctx.fillStyle = "#2d5a3d"
        const landPattern = ctx.createLinearGradient(0, 0, canvas.width, 0)
        landPattern.addColorStop(0, "#1a4d6d")
        landPattern.addColorStop(0.25, "#2d5a3d")
        landPattern.addColorStop(0.5, "#4a7c59")
        landPattern.addColorStop(0.75, "#2d5a3d")
        landPattern.addColorStop(1, "#1a4d6d")
        ctx.fillStyle = landPattern

        // Simulate continents
        ctx.beginPath()
        ctx.arc(200, 300, 150, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.arc(800, 250, 200, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.arc(1400, 300, 120, 0, Math.PI * 2)
        ctx.fill()

        // Add glow effect
        ctx.fillStyle = "rgba(16, 185, 129, 0.3)"
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }

      const texture = new THREE.CanvasTexture(canvas)
      if (meshRef.current) {
        meshRef.current.material.map = texture
        meshRef.current.material.needsUpdate = true
      }
    }
  }, [])

  return (
    <Sphere ref={meshRef} args={[2.5, 128, 128]} position={[0, 0, 0]}>
      <meshPhongMaterial emissive="#10b981" emissiveIntensity={0.3} shininess={100} wireframe={false} />
    </Sphere>
  )
}

export default function Hero3D() {
  return (
    <div className="w-full h-screen relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Background world map image */}
      <Image
        src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&h=900&fit=crop"
        alt="World map travel background"
        fill
        className="object-cover opacity-40"
        priority
      />

      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-900/40 to-slate-950/70" />

      {/* Animated background grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 via-transparent to-transparent" />
      </div>

      {/* Centered content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <h1 className="text-5xl md:text-7xl font-bold text-white text-center mb-6 drop-shadow-2xl max-w-5xl">
          Travel with{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500">
            Verified Safety
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-200 text-center max-w-2xl drop-shadow-lg mb-8">
          AI-powered trip planning with live tracking, verified vendors, and 24/7 emergency response
        </p>
        <div className="flex gap-4 flex-wrap justify-center pointer-events-auto">
          {/* @ts-ignore - Link is available in next.js, simple fix for missing import in component if needed, but likely needs import */}
          <a href="/trip-planner" className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-8 py-3 rounded-xl font-semibold transition shadow-lg hover:shadow-emerald-500/50 whitespace-nowrap decoration-0">
            Plan Your Safe Trip
          </a>
          <button className="border-2 border-emerald-400 text-emerald-300 hover:bg-emerald-400/10 px-8 py-3 rounded-xl font-semibold transition whitespace-nowrap">
            Watch Demo
          </button>
        </div>
      </div>
    </div>
  )
}
