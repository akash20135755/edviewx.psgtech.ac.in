import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Home, CreditCard, CheckCircle } from "lucide-react"

export default function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="glass-card rounded-2xl p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
          <div className="relative">
            <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/placeholder.svg?height=96&width=96"
                alt="Student Profile"
                width={96}
                height={96}
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white shadow-lg flex items-center justify-center">
              <CheckCircle className="w-3 h-3 text-white" />
            </div>
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">Akash K</h1>
              <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                <CheckCircle className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-gray-600">
              <div className="flex items-center gap-1">
                <span className="font-medium">22Z306</span>
              </div>
              <div className="flex items-center gap-1">
                <Home className="w-4 h-4" />
                <span>Main Hostel</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>Room No: G3-506</span>
              </div>
            </div>
          </div>
        </div>

        {/* Financial Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-0 bg-gradient-to-br from-blue-50 to-blue-100">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold text-blue-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Establishment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-700">₹60,000</div>
              <p className="text-sm text-blue-600 mt-1">Initial fee paid</p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-green-50 to-green-100">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold text-green-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Deposit
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-700">₹5,000</div>
              <p className="text-sm text-green-600 mt-1">Security deposit</p>
            </CardContent>
          </Card>

          <Card className="border-0 bg-gradient-to-br from-purple-50 to-purple-100">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold text-purple-900 flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Balance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-purple-700">₹69,606</div>
              <p className="text-sm text-purple-600 mt-1">Current balance</p>
            </CardContent>
          </Card>
        </div>

        {/* Additional Information */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-0 glass-card">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Student ID</span>
                <span className="font-medium">22Z306</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status</span>
                <Badge className="bg-green-100 text-green-800">Active</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Academic Year</span>
                <span className="font-medium">2024-25</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Department</span>
                <span className="font-medium">Computer Science</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 glass-card">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900">Hostel Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Hostel</span>
                <span className="font-medium">Main Hostel</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Block</span>
                <span className="font-medium">G3 Block</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Room</span>
                <span className="font-medium">G3-506</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Floor</span>
                <span className="font-medium">Fourth Floor</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
