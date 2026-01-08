"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Lock, Upload, FileText, Download, Plus, Eye, EyeOff } from "lucide-react"
import Link from "next/link"

interface Document {
  id: string
  name: string
  type: "passport" | "id" | "visa" | "insurance"
  uploadedAt: string
  encrypted: boolean
}

export default function DigitalVaultPage() {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: "1",
      name: "US Passport - John Doe",
      type: "passport",
      uploadedAt: "2024-01-08",
      encrypted: true,
    },
    {
      id: "2",
      name: "Travel Insurance Policy",
      type: "insurance",
      uploadedAt: "2024-01-08",
      encrypted: true,
    },
  ])
  const [showUploadForm, setShowUploadForm] = useState(false)
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null)
  const [showPassword, setShowPassword] = useState(false)

  const handleUpload = () => {
    setShowUploadForm(false)
  }

  const getDocTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      passport: "text-blue-400",
      id: "text-purple-400",
      visa: "text-pink-400",
      insurance: "text-orange-400",
    }
    return colors[type] || "text-slate-400"
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pb-20">
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Lock className="w-8 h-8 text-emerald-400" />
            <h1 className="text-4xl font-bold text-white">Digital Vault</h1>
          </div>
          <p className="text-slate-400 text-lg">Encrypted storage for your important travel documents</p>
        </div>

        {/* Security Notice */}
        <Card className="bg-emerald-500/10 border border-emerald-500/30 p-6 mb-8">
          <div className="flex items-start gap-3">
            <Lock className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-emerald-400 mb-2">Your Documents Are Encrypted</h3>
              <p className="text-slate-400 text-sm">
                All documents are encrypted and stored securely. Only you can access them.
              </p>
            </div>
          </div>
        </Card>

        {/* Stored Documents */}
        <Card className="bg-slate-900/50 border-slate-800 p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Stored Documents</h2>
            <button
              onClick={() => setShowUploadForm(true)}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Document
            </button>
          </div>

          {documents.length > 0 ? (
            <div className="space-y-3">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-slate-800/50 rounded-lg p-4 flex items-center justify-between hover:bg-slate-800 transition"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <FileText className={`w-6 h-6 ${getDocTypeColor(doc.type)} flex-shrink-0 mt-0.5`} />
                    <div className="flex-1">
                      <h4 className="font-semibold text-white">{doc.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs bg-slate-900 text-slate-400 px-2 py-1 rounded capitalize">
                          {doc.type}
                        </span>
                        <span className="text-xs text-slate-500">Uploaded {doc.uploadedAt}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {doc.encrypted && <Lock className="w-4 h-4 text-emerald-400" />}
                    <button className="text-slate-400 hover:text-slate-300 p-2 transition">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-slate-700 mx-auto mb-3" />
              <p className="text-slate-400">No documents yet. Add your first document to get started.</p>
            </div>
          )}
        </Card>

        {/* Upload Form */}
        {showUploadForm && (
          <Card className="bg-slate-900/50 border-emerald-500/50 p-6 mb-8">
            <h3 className="text-lg font-bold text-white mb-4">Upload New Document</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Document Type</label>
                <select className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:border-emerald-500 focus:outline-none">
                  <option>Passport</option>
                  <option>ID Card</option>
                  <option>Visa</option>
                  <option>Insurance</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Upload File</label>
                <div className="border-2 border-dashed border-slate-700 rounded-lg p-8 text-center hover:border-emerald-500 transition cursor-pointer">
                  <Upload className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                  <p className="text-slate-400">Click to upload or drag and drop</p>
                  <p className="text-xs text-slate-600">PDF, JPG, PNG up to 10MB</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleUpload}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg font-medium transition"
                >
                  Upload
                </button>
                <button
                  onClick={() => setShowUploadForm(false)}
                  className="flex-1 border border-slate-700 hover:border-slate-600 text-white py-2 rounded-lg font-medium transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </Card>
        )}

        {/* Recovery Section */}
        <Card className="bg-slate-900/50 border-slate-800 p-6 mb-8">
          <h3 className="text-lg font-bold text-white mb-4">Emergency Document Recovery</h3>
          <p className="text-slate-400 mb-4">
            If you lose access to your vault, you can recover your documents with your emergency recovery code.
          </p>

          <div className="bg-slate-800/50 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400 mb-1">Your Recovery Code</p>
                <p className={`font-mono text-lg ${showPassword ? "text-white" : "text-slate-500"}`}>
                  {showPassword ? "VAULT-2024-ABC123XYZ789" : "••••••••••••••••••••••"}
                </p>
              </div>
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="p-2 hover:bg-slate-700 rounded-lg transition text-slate-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-500 mb-4">
            Save this code in a secure location. You'll need it to recover your documents if you forget your password.
          </p>

          <button className="w-full border border-slate-700 hover:border-slate-600 text-white py-2 rounded-lg font-medium transition">
            Copy Recovery Code
          </button>
        </Card>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/"
            className="flex-1 border border-slate-700 hover:border-slate-600 text-white py-3 rounded-lg font-semibold text-center transition"
          >
            Back to Home
          </Link>
          <Link
            href="/trip-planner"
            className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold text-center transition"
          >
            Start New Trip
          </Link>
        </div>
      </div>
    </main>
  )
}
