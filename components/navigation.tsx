"use client"

import Link from "next/link"
import { Shield } from "lucide-react"

export default function Navigation() {
  return (
    <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-emerald-400" />
          <span className="text-xl font-bold text-white">TWOWAY</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <Link href="/services" className="text-slate-400 hover:text-white transition">
            Services
          </Link>
          <Link href="/trip-planner" className="text-slate-400 hover:text-white transition">
            Planner
          </Link>
          <Link href="/guardian-mode" className="text-slate-400 hover:text-white transition">
            Guardian
          </Link>
          <div className="flex gap-3">
            <Link
              href="/login"
              className="border border-slate-700 hover:border-slate-600 text-white px-4 py-2 rounded-lg font-medium transition"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
