"use client"
import { Shield, MapPin, AlertCircle, Lock, Zap, Globe } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import Hero3D from "@/components/3d-hero"

export default function Home() {
  const destinations = [
    {
      name: "India",
      image: "/cultural-guide-ancient-temple-architecture.jpg",
      travelers: "12.4K",
      region: "South Asia",
    },
    {
      name: "Southeast Asia",
      image: "/premium-resort-with-pool-and-ocean-view.jpg",
      travelers: "8.1K",
      region: "Popular",
    },
    {
      name: "Europe",
      image: "/adventure-tour-mountain-landscape-hiking.jpg",
      travelers: "6.8K",
      region: "Adventure",
    },
    {
      name: "East Asia",
      image: "/comfortable-hotel-room-cozy.jpg",
      travelers: "9.3K",
      region: "Modern",
    },
  ]

  const features = [
    {
      icon: Globe,
      title: "AI Trip Planner",
      desc: "Smart itineraries tailored to your budget, preferences, and safety needs",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: Shield,
      title: "Verified Services",
      desc: "Trusted partnerships with Uber, local airlines, and premium vendors",
      color: "from-emerald-400 to-emerald-600",
    },
    {
      icon: MapPin,
      title: "Guardian Mode",
      desc: "Share live location with trusted contacts for real-time peace of mind",
      color: "from-purple-400 to-purple-600",
    },
    {
      icon: AlertCircle,
      title: "Emergency SOS",
      desc: "One-click access to local authorities and embassy support 24/7",
      color: "from-red-400 to-red-600",
    },
    {
      icon: Lock,
      title: "Digital Vault",
      desc: "Securely store and access all travel documents anytime, anywhere",
      color: "from-indigo-400 to-indigo-600",
    },
    {
      icon: Zap,
      title: "Smart Alerts",
      desc: "Real-time notifications on destination safety updates and travel advisories",
      color: "from-yellow-400 to-yellow-600",
    },
  ]

  return (
    <main className="min-h-screen bg-white overflow-hidden">
      <nav className="border-b border-emerald-100 bg-white/95 backdrop-blur fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="TWOWAY Connect Logo" width={40} height={40} className="rounded-lg" />
            <div>
              <span className="text-lg font-bold bg-gradient-to-r from-red-500 to-emerald-600 bg-clip-text text-transparent">
                TWOWAY
              </span>
              <p className="text-xs text-slate-600">Trip Manager</p>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="text-slate-600 hover:text-emerald-600 transition font-medium">
              About
            </Link>
            <Link href="/help-centre" className="text-slate-600 hover:text-emerald-600 transition font-medium">
              Help
            </Link>
            <a href="#features" className="text-slate-600 hover:text-emerald-600 transition font-medium">
              Features
            </a>
            <a href="#destinations" className="text-slate-600 hover:text-emerald-600 transition font-medium">
              Destinations
            </a>
            <div className="flex gap-3">
              <Link
                href="/login"
                className="border-2 border-slate-300 hover:border-emerald-500 text-slate-700 hover:text-emerald-600 px-4 py-2 rounded-lg font-semibold transition"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-6 py-2 rounded-lg font-semibold transition shadow-lg hover:shadow-xl"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* 3D Hero Section */}
      <section className="pt-20">
        <Hero3D />
      </section>



      {/* Vision Section */}
      <section id="vision" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Our Vision</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-6 leading-tight">
              Travel the World,<span className="text-emerald-600"> Safe & Secure</span>
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              At TWOWAY, we believe wanderlust shouldn't be compromised by worry. We're building the world's most
              trusted travel safety ecosystem where millions of travelers explore confidently, supported by verified
              services, real-time protection, and instant emergency access.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our mission:{" "}
              <span className="font-semibold text-slate-900">
                Empower every traveler to discover the world's wonders while maintaining peace of mind through
                innovative technology and trusted partnerships.
              </span>
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link
                href="/signup"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-semibold transition shadow-lg hover:shadow-xl"
              >
                Start Your Journey
              </Link>
              <button className="border-2 border-slate-300 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 px-8 py-3 rounded-xl font-semibold transition">
                Learn More
              </button>
            </div>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/experienced-tour-guide-leading-group-historical-si.jpg"
              alt="Travelers exploring the world"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-gradient-to-b from-emerald-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Core Features</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2">Everything You Need for Safe Travel</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-white border border-emerald-100 rounded-2xl p-8 hover:shadow-2xl transition duration-300 group hover:border-emerald-400"
              >
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Partnerships */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-emerald-400 font-semibold text-sm uppercase tracking-wider">Trusted Partners</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">Verified & Partnered Services</h2>
            <p className="text-slate-300 text-lg">
              Seamless integration with leading regional services you already trust
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Uber", service: "Safe Rides Globally", icon: "🚗", region: "150+ Countries" },
              { name: "SpiceJet", service: "Domestic Flights", icon: "✈️", region: "India" },
              { name: "GoAir", service: "Budget Flights", icon: "🛫", region: "India" },
              { name: "OYO Rooms", service: "Budget Hotels", icon: "🏨", region: "Asia" },
              { name: "MakeMyTrip", service: "Hotels & Tours", icon: "🏩", region: "India" },
              { name: "Skyscanner", service: "Best Flight Fares", icon: "🎫", region: "Global" },
              { name: "Local Guides", service: "Expert Tours", icon: "👨‍🏫", region: "All Regions" },
              { name: "24/7 Support", service: "Emergency Help", icon: "📞", region: "24/7 Available" },
            ].map((partner, i) => (
              <div
                key={i}
                className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-emerald-500 transition hover:shadow-lg"
              >
                <div className="text-emerald-400 mb-3 text-4xl">
                  {partner.icon}
                </div>
                <h3 className="text-white font-bold mb-1">{partner.name}</h3>
                <p className="text-emerald-400 text-sm mb-2">{partner.service}</p>
                <p className="text-slate-400 text-xs">Available in {partner.region}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section id="destinations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Popular Destinations</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2">Explore Safe Travel Routes</h2>
          <p className="text-slate-600 mt-4 text-lg">
            Join thousands of travelers using TWOWAY in these popular destinations
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((dest, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative h-72 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition duration-300">
                <Image
                  src={dest.image || "/placeholder.svg"}
                  alt={dest.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold">{dest.name}</h3>
                    <p className="text-emerald-300 text-sm">
                      {dest.travelers} travelers | {dest.region}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-gradient-to-r from-emerald-600 to-emerald-700 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { stat: "₹0", label: "Hidden Charges" },
              { stat: "150+", label: "Countries" },
              { stat: "10K+", label: "Verified Services" },
              { stat: "24/7", label: "Emergency Support" },
            ].map((item, i) => (
              <div key={i}>
                <div className="text-5xl font-bold mb-2">{item.stat}</div>
                <p className="text-emerald-100">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">Simple Process</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2">Start Your Safe Trip in 4 Steps</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { num: "01", title: "Create Account", desc: "Sign up with your email and basic travel preferences" },
            { num: "02", title: "Plan Your Trip", desc: "Use AI to generate personalized itineraries" },
            { num: "03", title: "Book & Verify", desc: "Choose from verified services and book securely" },
            { num: "04", title: "Travel Safely", desc: "Activate Guardian Mode and enjoy your journey" },
          ].map((step, i) => (
            <div key={i} className="relative">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white w-16 h-16 rounded-full font-bold text-xl flex items-center justify-center mb-4 shadow-lg">
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed">{step.desc}</p>
              {i < 3 && (
                <div className="hidden md:block absolute top-8 -right-4 w-8 h-1 bg-gradient-to-r from-emerald-500 to-transparent" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Ready to Explore Fearlessly?</h2>
          <p className="text-xl text-slate-600 mb-8">Join the TWOWAY community and travel with confidence</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/signup"
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-10 py-4 rounded-xl font-bold transition shadow-lg hover:shadow-xl transform hover:scale-105 text-lg"
            >
              Start Traveling Now
            </Link>
            <button className="border-2 border-slate-300 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 px-10 py-4 rounded-xl font-semibold transition text-lg">
              Schedule a Demo
            </button>
          </div>
        </div>
      </section>



      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Image src="/twoway-logo.png" alt="Logo" width={32} height={32} className="rounded" />
                <span className="text-white font-bold">TWOWAY</span>
              </div>
              <p className="text-sm">Making world travel safe and accessible for everyone</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about" className="hover:text-emerald-400 transition">
                    About Us
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400 transition">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400 transition">
                    Blog
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/help-centre" className="hover:text-emerald-400 transition">
                    Help Centre
                  </Link>
                </li>
                <li>
                  <a href="tel:+918800123456" className="hover:text-emerald-400 transition">
                    +91 8800 123 456
                  </a>
                </li>
                <li>
                  <a href="mailto:2waySupport@gmail.com" className="hover:text-emerald-400 transition">
                    2waySupport@gmail.com
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-emerald-400 transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400 transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-emerald-400 transition">
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm">
            <p>&copy; 2026 TWOWAY Connect. All rights reserved. Your journey, our priority.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
