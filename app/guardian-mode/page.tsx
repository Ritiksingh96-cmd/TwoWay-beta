"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Shield, MapPin, AlertCircle, CheckCircle2, Phone, Globe, Lock, Activity } from "lucide-react"
import Link from "next/link"
import Navigation from "@/components/navigation"

interface GuardianStatus {
  enabled: boolean
  location: string
  lastUpdate: string
  authorities: string[]
  emergencyContacts: string[]
}

export default function GuardianModePage() {
  const [guardianActive, setGuardianActive] = useState(false)
  const [status, setStatus] = useState<GuardianStatus>({
    enabled: false,
    location: "Paris, France",
    lastUpdate: "Just now",
    authorities: ["Paris Police", "US Embassy Paris", "Local Medical Services"],
    emergencyContacts: ["+33 1 4755 6666", "+1 202 495 1100"],
  })

  const toggleGuardian = () => {
    setGuardianActive(!guardianActive)
    setStatus({ ...status, enabled: !guardianActive })
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pb-20">
      <Navigation />
      <div className="max-w-4xl mx-auto px-4 py-12 pt-24">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="w-8 h-8 text-emerald-400" />
            <h1 className="text-4xl font-bold text-white">Guardian Mode</h1>
          </div>
          <p className="text-slate-400 text-lg">Real-time trip tracking with emergency response ready</p>
        </div>

        {/* Main Guardian Card */}
        <Card
          className={`${guardianActive ? "border-emerald-500 bg-emerald-500/5" : "border-slate-800 bg-slate-900/50"} p-8 mb-8 transition`}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Your Trip Status</h2>
              <p className={`text-lg font-semibold ${guardianActive ? "text-emerald-400" : "text-slate-400"}`}>
                {guardianActive ? "✓ Guardian Mode Active" : "Guardian Mode Inactive"}
              </p>
            </div>
            <button
              onClick={toggleGuardian}
              className={`relative inline-flex h-16 w-32 items-center rounded-full transition shadow-lg ${
                guardianActive ? "bg-emerald-500 shadow-emerald-500/50" : "bg-slate-700 shadow-slate-700/50"
              }`}
            >
              <span
                className={`inline-block h-14 w-14 transform rounded-full bg-white shadow-lg transition ${
                  guardianActive ? "translate-x-16" : "translate-x-1"
                }`}
              />
              <span
                className={`absolute inset-0 flex items-center justify-center text-sm font-bold ${guardianActive ? "text-white" : "text-white"}`}
              >
                {guardianActive ? "ON" : "OFF"}
              </span>
            </button>
          </div>

          {guardianActive && (
            <div className="grid md:grid-cols-2 gap-6">
              {/* Live Location */}
              <div className="bg-slate-800/50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm text-slate-400">Live Location</span>
                </div>
                <p className="text-xl font-bold text-white">{status.location}</p>
                <p className="text-xs text-slate-500 mt-1">Updated {status.lastUpdate}</p>
              </div>

              {/* Safety Status */}
              <div className="bg-slate-800/50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Activity className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm text-slate-400">Safety Status</span>
                </div>
                <p className="text-xl font-bold text-emerald-400">All Clear</p>
                <p className="text-xs text-slate-500 mt-1">No alerts in your area</p>
              </div>
            </div>
          )}
        </Card>

        {guardianActive && (
          <>
            {/* Authority Notification */}
            <Card className="bg-slate-900/50 border border-slate-800 p-6 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-white mb-2">Authorities Notified</h3>
                  <p className="text-slate-400 mb-4">
                    These authorities have been notified of your active trip and location:
                  </p>
                  <div className="grid md:grid-cols-2 gap-2">
                    {status.authorities.map((auth, i) => (
                      <div key={i} className="bg-slate-800/50 rounded p-3 flex items-center gap-2">
                        <Globe className="w-4 h-4 text-emerald-400" />
                        <span className="text-white text-sm">{auth}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Emergency Contacts */}
            <Card className="bg-slate-900/50 border border-slate-800 p-6 mb-8">
              <div className="flex items-start gap-3">
                <Phone className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-white mb-4">One-Click Emergency Contacts</h3>
                  <div className="space-y-2">
                    {status.emergencyContacts.map((contact, i) => (
                      <button
                        key={i}
                        className="w-full bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-lg p-3 text-red-400 font-medium transition text-left flex items-center justify-between"
                      >
                        <span>{contact}</span>
                        <Phone className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </>
        )}

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {[
            { icon: MapPin, title: "Live Tracking", desc: "City-level location tracking" },
            { icon: Globe, title: "Authority Alerts", desc: "Notified government agencies" },
            { icon: AlertCircle, title: "SOS Button", desc: "1-click emergency response" },
            { icon: Lock, title: "Privacy First", desc: "No real-time surveillance" },
          ].map((feature, i) => (
            <Card key={i} className="bg-slate-900/50 border border-slate-800 p-4">
              <div className="flex items-start gap-3">
                <feature.icon className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                  <p className="text-sm text-slate-400">{feature.desc}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Privacy Notice */}
        <Card className="bg-amber-500/10 border border-amber-500/30 p-6 mb-8">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-amber-400 mb-2">Hackathon Demo</h3>
              <p className="text-slate-400 text-sm">
                Guardian Mode uses simulated location data and authority notifications. In production, real GPS tracking
                and government APIs would be integrated.
              </p>
            </div>
          </div>
        </Card>

        {/* Next Steps */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/digital-vault"
            className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold text-center transition"
          >
            Next: Digital Vault
          </Link>
          <Link
            href="/sos-emergency"
            className="flex-1 border border-red-500/50 hover:border-red-500 text-red-400 py-3 rounded-lg font-semibold text-center transition"
          >
            Emergency SOS →
          </Link>
        </div>
      </div>
    </main>
  )
}
