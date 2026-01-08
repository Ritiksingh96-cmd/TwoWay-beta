"use client"
import Image from "next/image"
import Link from "next/link"
import { Globe, Shield, Users, Zap, Heart, CheckCircle } from "lucide-react"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Ritik Singh",
      role: "Founder & CEO",
      bio: "Vision leader and founder driving TWOWAY's mission for safe global travel",
      image: "",
      gradient: "from-emerald-600 to-teal-600",
      initials: "RS",
    },
    {
      name: "Deepak",
      role: "Co-Founder",
      bio: "Operations and partnerships expert building critical integrations",
      image: "",
      gradient: "from-blue-600 to-emerald-600",
      initials: "DK",
    },
    {
      name: "Mayank Somvanshi",
      role: "Co-Founder",
      bio: "Tech strategist and product innovator with deep travel industry expertise",
      image: "",
      gradient: "from-purple-600 to-emerald-600",
      initials: "MS",
    },
    {
      name: "Nand Kishore Soni",
      role: "Co-Founder",
      bio: "Business development and expansion leader for regional growth",
      image: "",
      gradient: "from-red-600 to-emerald-600",
      initials: "NK",
    },
  ]

  const values = [
    {
      icon: Shield,
      title: "Safety First",
      desc: "Every decision prioritizes traveler security and peace of mind",
    },
    {
      icon: Users,
      title: "Trust & Transparency",
      desc: "We vet every vendor and maintain complete transparency in pricing",
    },
    {
      icon: Globe,
      title: "Accessibility",
      desc: "Making world-class travel experiences available to everyone",
    },
    {
      icon: Zap,
      title: "Innovation",
      desc: "Continuously evolving our AI to serve travelers better",
    },
    {
      icon: Heart,
      title: "Human-Centric",
      desc: "Behind every feature is genuine care for our travelers",
    },
    {
      icon: CheckCircle,
      title: "Reliability",
      desc: "24/7 support and always available when you need us",
    },
  ]

  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-emerald-100 bg-white/95 backdrop-blur fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/twoway-logo.png" alt="TWOWAY Connect Logo" width={40} height={40} className="rounded-lg" />
            <div>
              <span className="text-lg font-bold bg-gradient-to-r from-red-500 to-emerald-600 bg-clip-text text-transparent">
                TWOWAY
              </span>
              <p className="text-xs text-slate-600">Trip Manager</p>
            </div>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="text-emerald-600 font-medium">
              About
            </Link>
            <Link href="/help-centre" className="text-slate-600 hover:text-emerald-600 transition font-medium">
              Help
            </Link>
            <Link href="/#features" className="text-slate-600 hover:text-emerald-600 transition font-medium">
              Features
            </Link>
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

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">About TWOWAY Connect</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Redefining the Way You Travel - Building a platform where every traveler can explore the world with
            confidence, safety, and ease.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Vision</h2>
            <p className="text-lg text-slate-600 mb-4 leading-relaxed">
              TWOWAY Connect: Redefining the Way You Travel. Tired of fragmented services and the stress of trip
              management? We're the ultimate solution for travelers who demand excellence and ease.
            </p>
            <p className="text-lg text-slate-600 mb-4 leading-relaxed">
              We bridge the gap between you and the highest-quality services in any region, transforming the way you
              plan, schedule, and experience your journeys.
            </p>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=600&fit=crop"
              alt="Our Vision"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* AI & Intelligence Section */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1677442d019cecc4d75f2b51d19a0647?w=600&h=600&fit=crop"
                alt="AI Technology"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6">Intelligent Planning for Every Budget</h2>
              <p className="text-lg text-emerald-100 mb-4 leading-relaxed">
                Our proprietary Smart AI takes the guesswork out of travel. By analyzing thousands of data points, our
                AI computes your total trip cost and crafts a bespoke itinerary tailored to you.
              </p>
              <p className="text-lg text-emerald-100 mb-6 leading-relaxed">
                Whether you're traveling on a modest budget or seeking a luxury escape, our system identifies the best
                available services to ensure you get the maximum value for every cent spent.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-emerald-400" />
                  <span>Real-time price optimization across 10K+ services</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-emerald-400" />
                  <span>Personalized recommendations based on your preferences</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-emerald-400" />
                  <span>Budget-aware itinerary planning</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-slate-900 mb-6 text-center">End-to-End Seamless Integration</h2>
        <p className="text-xl text-slate-600 mb-12 text-center max-w-3xl mx-auto">
          From the moment you leave your front door to the second you return, TWOWAY Connect handles it all
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Logistics</h3>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-center gap-2">
                <span className="text-emerald-600">✓</span> Seamless flight bookings
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600">✓</span> Reliable cab services
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600">✓</span> Real-time tracking
              </li>
            </ul>
          </div>
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Comfort</h3>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-center gap-2">
                <span className="text-emerald-600">✓</span> Hand-picked hotels
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600">✓</span> Curated dining experiences
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600">✓</span> Premium accommodations
              </li>
            </ul>
          </div>
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Exploration</h3>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-center gap-2">
                <span className="text-emerald-600">✓</span> Professional tour guides
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600">✓</span> National destinations
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600">✓</span> International adventures
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section className="bg-gradient-to-r from-red-50 to-emerald-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Unrivaled Safety & Security</h2>
          <p className="text-xl text-slate-600 mb-12 text-center max-w-3xl mx-auto">
            Your peace of mind is our highest priority. We go beyond simple bookings by providing comprehensive
            protection.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border-2 border-red-200 rounded-2xl p-8">
              <Shield className="w-12 h-12 text-red-500 mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Anti-Scam Protection</h3>
              <p className="text-slate-600">
                We vet every vendor so you never have to worry about fraud or unreliable services.
              </p>
            </div>
            <div className="bg-white border-2 border-emerald-200 rounded-2xl p-8">
              <Heart className="w-12 h-12 text-emerald-600 mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Comprehensive Insurance</h3>
              <p className="text-slate-600">
                Safety assurance and coverage for the unexpected, so you're protected 24/7.
              </p>
            </div>
            <div className="bg-white border-2 border-blue-200 rounded-2xl p-8">
              <Globe className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Government-Linked Guardian Mode</h3>
              <p className="text-slate-600">
                For maximum protection, our Guardian Mode allows authorized government tracking for both domestic and
                international trips.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Our Core Values</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition">
              <value.icon className="w-12 h-12 text-emerald-600 mb-4" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">{value.title}</h3>
              <p className="text-slate-600">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-slate-900 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center">Meet Our Founders & Team</h2>
          <p className="text-xl text-emerald-100 mb-12 text-center max-w-3xl mx-auto">
            TWOWAY Connect was founded by passionate travel enthusiasts and tech innovators dedicated to making travel
            safer and more accessible for everyone.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <div
                key={i}
                className="bg-slate-800 rounded-2xl overflow-hidden hover:shadow-2xl transition border border-emerald-500/30"
              >
                {member.image ? (
                  <div className="relative h-64 w-full">
                    <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                  </div>
                ) : (
                  <div
                    className="relative h-64 w-full bg-gradient-to-br"
                    style={{ backgroundImage: member.gradient }}
                    className="flex items-center justify-center"
                  >
                    <div className="text-6xl font-bold text-white/20">{member.initials}</div>
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-emerald-400 font-semibold text-sm mb-3">{member.role}</p>
                  <p className="text-slate-300 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-emerald-900/30 border border-emerald-500/50 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Get In Touch With Our Team</h3>
            <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
              <a
                href="tel:+919315908389"
                className="flex items-center gap-3 text-emerald-300 hover:text-emerald-100 transition"
              >
                <span className="text-2xl">📱</span>
                <span className="font-semibold">+91 9315908389</span>
              </a>
              <a
                href="mailto:2waySupport@gmail.com"
                className="flex items-center gap-3 text-emerald-300 hover:text-emerald-100 transition"
              >
                <span className="text-2xl">📧</span>
                <span className="font-semibold">2waySupport@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Ready to Travel Smarter & Safer?</h2>
          <p className="text-xl text-slate-600 mb-8">
            Don't just take a trip. Experience a journey managed by intelligence and secured by experts.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/signup"
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-10 py-4 rounded-xl font-bold transition shadow-lg hover:shadow-xl transform hover:scale-105 text-lg"
            >
              Start Your Journey
            </Link>
            <button className="border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50 px-10 py-4 rounded-xl font-semibold transition text-lg">
              Contact Us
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
