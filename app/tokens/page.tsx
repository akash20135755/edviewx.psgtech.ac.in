"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { QrCode, History, Search } from "lucide-react"

export default function TokensPage() {
  const [activeTab, setActiveTab] = useState("tokens")

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Token Management</h1>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Active QR</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Inactive QR</span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-8">
        <Button
          variant={activeTab === "tokens" ? "default" : "outline"}
          onClick={() => setActiveTab("tokens")}
          className="flex items-center gap-2"
        >
          <QrCode className="w-4 h-4" />
          List of Token
        </Button>
        <Button
          variant={activeTab === "history" ? "default" : "outline"}
          onClick={() => setActiveTab("history")}
          className="flex items-center gap-2"
        >
          <History className="w-4 h-4" />
          Token History
        </Button>
      </div>

      {/* Content */}
      <div className="glass-card rounded-2xl p-8">
        {activeTab === "tokens" && (
          <div className="text-center py-16">
            <div className="w-64 h-64 mx-auto mb-8 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl"></div>
              <div className="absolute inset-8 bg-white rounded-xl shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <div className="w-24 h-16 bg-purple-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <span className="text-purple-600 font-medium text-sm">NO DATA</span>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">!</span>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-2">No data to display</h3>
            <p className="text-gray-600 mb-6">You don't have any active tokens at the moment.</p>

            <Button className="bg-blue-600 hover:bg-blue-700">
              <QrCode className="w-4 h-4 mr-2" />
              Generate New Token
            </Button>
          </div>
        )}

        {activeTab === "history" && (
          <div className="text-center py-16">
            <div className="w-64 h-64 mx-auto mb-8 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl"></div>
              <div className="absolute inset-8 bg-white rounded-xl shadow-lg flex items-center justify-center">
                <div className="text-center">
                  <History className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <div className="w-24 h-16 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <span className="text-gray-600 font-medium text-sm">EMPTY</span>
                  </div>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-2">No history available</h3>
            <p className="text-gray-600 mb-6">Your token history will appear here once you start using tokens.</p>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-xl p-6 text-center">
          <QrCode className="w-8 h-8 text-blue-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Generate QR</h3>
          <p className="text-sm text-gray-600 mb-4">Create a new meal token</p>
          <Button size="sm" className="w-full">
            Generate
          </Button>
        </div>

        <div className="glass-card rounded-xl p-6 text-center">
          <History className="w-8 h-8 text-green-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">View History</h3>
          <p className="text-sm text-gray-600 mb-4">Check past transactions</p>
          <Button size="sm" variant="outline" className="w-full bg-transparent">
            View All
          </Button>
        </div>

        <div className="glass-card rounded-xl p-6 text-center">
          <Badge className="w-8 h-8 bg-purple-600 mx-auto mb-3 flex items-center justify-center">
            <span className="text-white font-bold">!</span>
          </Badge>
          <h3 className="font-semibold text-gray-900 mb-2">Help & Support</h3>
          <p className="text-sm text-gray-600 mb-4">Get assistance with tokens</p>
          <Button size="sm" variant="outline" className="w-full bg-transparent">
            Contact Support
          </Button>
        </div>
      </div>
    </div>
  )
}
