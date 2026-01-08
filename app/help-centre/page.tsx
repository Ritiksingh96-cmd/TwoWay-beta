"use client"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronDown, Search, Phone, Mail, AlertCircle, HelpCircle } from "lucide-react"

export default function HelpCentrePage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const faqs = [
    {
      question: "How do I create an account on TWOWAY?",
      answer:
        "Visit our signup page, enter your email and password, and complete the verification. You can also sign up with Google for faster registration.",
    },
    {
      question: "Is my personal data safe?",
      answer:
        "Yes, we use bank-level encryption and comply with international data protection regulations. All your travel documents and personal information are securely stored in our digital vault.",
    },
    {
      question: "How does the AI Trip Planner work?",
      answer:
        "Our AI analyzes thousands of data points about your destination, budget, preferences, and travel dates to create personalized itineraries. It optimizes for cost, safety, and experience.",
    },
    {
      question: "What is Guardian Mode?",
      answer:
        "Guardian Mode allows you to share your real-time location with trusted contacts. It also enables government tracking for additional security during international travel.",
    },
    {
      question: "How do I access the SOS emergency feature?",
      answer:
        "You can access SOS from the main dashboard. It provides one-click connection to local authorities, embassy contacts, and your emergency guardians.",
    },
    {
      question: "Are there any hidden charges?",
      answer:
        "No, we operate with zero hidden charges. All pricing is transparent upfront. We partner directly with service providers for the best rates.",
    },
  ]

  const categories = [
    {
      title: "Getting Started",
      icon: "🚀",
      desc: "Learn how to set up your account and use basic features",
    },
    {
      title: "Trip Planning",
      icon: "🗺️",
      desc: "Tips for creating amazing itineraries with our AI",
    },
    {
      title: "Safety & Security",
      icon: "🛡️",
      desc: "Understand our safety features and best practices",
    },
    {
      title: "Bookings & Payments",
      icon: "💳",
      desc: "Questions about reservations and payment methods",
    },
    {
      title: "Emergency Support",
      icon: "🆘",
      desc: "What to do in case of emergencies while traveling",
    },
    {
      title: "Account Management",
      icon: "👤",
      desc: "Manage your profile, preferences, and settings",
    },
  ]

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  )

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
            <Link href="/about" className="text-slate-600 hover:text-emerald-600 transition font-medium">
              About
            </Link>
            <Link href="/help-centre" className="text-emerald-600 font-medium">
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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">Help Centre</h1>
          <p className="text-xl text-slate-600 mb-10">Find answers to your questions and get support from our team</p>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-emerald-200 focus:border-emerald-500 focus:outline-none text-lg"
            />
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Browse by Category</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="bg-white border-2 border-slate-200 rounded-xl p-6 hover:border-emerald-500 hover:shadow-lg transition cursor-pointer"
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{cat.title}</h3>
              <p className="text-slate-600">{cat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs Section */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {filteredFaqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-lg border border-slate-200 hover:border-emerald-500 transition">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition"
                >
                  <span className="text-lg font-semibold text-slate-900 text-left">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-emerald-600 transition transform ${expandedFaq === i ? "rotate-180" : ""}`}
                  />
                </button>
                {expandedFaq === i && (
                  <div className="px-6 pb-6 text-slate-600 border-t border-slate-200">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
          {filteredFaqs.length === 0 && (
            <div className="text-center py-12">
              <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-600">No results found for "{searchQuery}"</p>
            </div>
          )}
        </div>
      </section>

      {/* Emergency Support */}
      <section className="bg-gradient-to-r from-red-50 to-orange-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4 mb-8">
            <AlertCircle className="w-8 h-8 text-red-600 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Emergency Support</h2>
              <p className="text-slate-600">If you need immediate assistance, please contact us right away:</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8 bg-white rounded-2xl p-8 border-2 border-red-200">
            <div className="flex items-center gap-4">
              <Phone className="w-8 h-8 text-emerald-600 flex-shrink-0" />
              <div>
                <p className="text-sm text-slate-600 mb-1">Call Us 24/7</p>
                <a
                  href="tel:+918800123456"
                  className="text-2xl font-bold text-slate-900 hover:text-emerald-600 transition"
                >
                  +91 8800 123 456
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="w-8 h-8 text-emerald-600 flex-shrink-0" />
              <div>
                <p className="text-sm text-slate-600 mb-1">Email Us</p>
                <a
                  href="mailto:2waySupport@gmail.com"
                  className="text-lg font-bold text-slate-900 hover:text-emerald-600 transition"
                >
                  2waySupport@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Chat Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Need Live Support?</h2>
          <p className="text-emerald-100 mb-8 text-lg">
            Our support team is available 24/7 to answer your questions and help you get the most out of TWOWAY
          </p>
          <button className="bg-white text-emerald-600 hover:bg-slate-100 px-8 py-3 rounded-lg font-bold transition">
            Start Live Chat
          </button>
        </div>
      </section>

      {/* Resources Section */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Additional Resources</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-8 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-4">📖 User Guide</h3>
              <p className="text-slate-600 mb-4">Complete guide to using all TWOWAY features</p>
              <button className="text-emerald-600 hover:text-emerald-700 font-semibold">Download PDF →</button>
            </div>
            <div className="bg-white rounded-lg p-8 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-4">🎥 Video Tutorials</h3>
              <p className="text-slate-600 mb-4">Step-by-step videos on platform features</p>
              <button className="text-emerald-600 hover:text-emerald-700 font-semibold">View Videos →</button>
            </div>
            <div className="bg-white rounded-lg p-8 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-4">📞 Contact Support</h3>
              <p className="text-slate-600 mb-4">Reach out to our dedicated support team</p>
              <button className="text-emerald-600 hover:text-emerald-700 font-semibold">Get Help →</button>
            </div>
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
