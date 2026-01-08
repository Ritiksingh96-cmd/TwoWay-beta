"use client"

import { useState } from "react"
import { AlertTriangle, Phone, MapPin, Clock } from "lucide-react"
import Link from "next/link"
import Navigation from "@/components/navigation"

interface EmergencyAlert {
  timestamp: string
  location: string
  status: "active" | "sent"
  type: string
}

export default function SOSEmergencyPage() {
  const [sosTriggered, setSOSTriggered] = useState(false)
  const [alert, setAlert] = useState<EmergencyAlert | null>(null)

  const triggerSOS = () => {
    const newAlert: EmergencyAlert = {
      timestamp: new Date().toLocaleTimeString(),
      location: "Paris, France",
      status: "sent",
      type: "Medical Emergency",
    }
    setAlert(newAlert)
    setSOSTriggered(true)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pb-20">
      <Navigation />
      <div className="max-w-4xl mx-auto px-4 py-12 pt-24">
        {/* Header */}
        <div className="text-center mb-12">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-white mb-2">SOS Emergency Response</h1>
          <p className="text-slate-400 text-lg">One-click emergency assistance</p>
        </div>

        {!sosTriggered ? (
          <>
            <div className="bg-red-500/5 border border-red-500/30 rounded-xl p-12 mb-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-6">In an Emergency?</h2>
              <button
                onClick={triggerSOS}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-8 rounded-lg text-3xl transition shadow-lg shadow-red-500/50 mb-6 hover:shadow-red-500/70 active:scale-95"
              >
                TAP SOS
              </button>
              <p className="text-slate-400 text-sm">
                Your location will be shared with emergency services and authorities.
              </p>
            </div>

            {/* Emergency Types */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-bold text-white mb-4">What's Your Emergency?</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {["Medical", "Theft/Loss", "Lost", "Dangerous Situation"].map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      const newAlert: EmergencyAlert = {
                        timestamp: new Date().toLocaleTimeString(),
                        location: "Paris, France",
                        status: "sent",
                        type: type,
                      }
                      setAlert(newAlert)
                      setSOSTriggered(true)
                    }}
                    className="p-4 border border-slate-700 hover:border-red-500 rounded-lg text-white text-left transition hover:bg-slate-800 font-medium"
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Info */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Before You Tap SOS</h3>
              <ul className="text-slate-400 space-y-2 text-sm">
                <li>✓ Ensure your location is enabled</li>
                <li>✓ Your contacts will be notified immediately</li>
                <li>✓ Emergency services will be contacted in your area</li>
                <li>✓ A support team will monitor your situation</li>
              </ul>
            </div>
          </>
        ) : (
          alert && (
            <>
              {/* Emergency Alert Sent */}
              <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-8 mb-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                    <AlertTriangle className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-red-400 mb-2">EMERGENCY ALERT SENT</h2>
                  <p className="text-slate-400 mb-6">Authorities have been notified of your emergency</p>
                </div>
              </div>

              {/* Alert Details */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 mb-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Clock className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                    <div>
                      <p className="text-slate-400 text-sm">Alert Time</p>
                      <p className="text-white font-semibold">{alert.timestamp}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <MapPin className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                    <div>
                      <p className="text-slate-400 text-sm">Location</p>
                      <p className="text-white font-semibold">{alert.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="w-6 h-6 text-emerald-400 flex-shrink-0" />
                    <div>
                      <p className="text-slate-400 text-sm">Type</p>
                      <p className="text-white font-semibold">{alert.type}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency Contacts */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 mb-8">
                <h3 className="text-lg font-bold text-white mb-4">Direct Emergency Numbers</h3>
                <div className="space-y-2">
                  {[
                    { service: "Paris Emergency", number: "112" },
                    { service: "US Embassy Paris", number: "+33 1 4755 6666" },
                    { service: "Medical Services", number: "+33 1 5551 5555" },
                  ].map((contact, i) => (
                    <button
                      key={i}
                      className="w-full bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-lg p-4 flex items-center justify-between text-left transition"
                    >
                      <div>
                        <p className="text-slate-400 text-sm">{contact.service}</p>
                        <p className="text-white font-bold text-lg">{contact.number}</p>
                      </div>
                      <Phone className="w-5 h-5 text-red-500" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Recovery Options */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 mb-8">
                <h3 className="text-lg font-bold text-white mb-4">What Happens Next</h3>
                <ol className="space-y-3 text-slate-400">
                  <li className="flex gap-3">
                    <span className="text-emerald-400 font-bold">1.</span> Emergency services dispatch to your location
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-400 font-bold">2.</span> Registered authorities are notified
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-400 font-bold">3.</span> Your guardian contacts are alerted
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-400 font-bold">4.</span> Real-time support team monitors situation
                  </li>
                </ol>
              </div>
            </>
          )
        )}

        {/* Navigation */}
        <Link
          href="/digital-vault"
          className="block bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold text-center transition"
        >
          Next: Digital Vault
        </Link>
      </div>
    </main>
  )
}
