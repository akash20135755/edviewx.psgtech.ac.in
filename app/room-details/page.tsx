import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building, MapPin, Calendar, Users, Home } from "lucide-react"

const roomDetails = [
  {
    label: "Hostel Name",
    value: "Main Hostel",
    icon: Home,
  },
  {
    label: "Block Name",
    value: "G3 Block",
    icon: Building,
  },
  {
    label: "Room Type",
    value: "New 3 In 1 Room",
    icon: Users,
  },
  {
    label: "Joining Date",
    value: "03-JUL-25",
    icon: Calendar,
  },
  {
    label: "Floor & Room No",
    value: "Fourth Floor, Room No - G3-506",
    icon: MapPin,
  },
]

export default function RoomDetailsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Room Details</h1>
        <p className="text-gray-600">View your hostel accommodation information and room specifications.</p>
      </div>

      {/* Room Details Card */}
      <Card className="border-0 glass-card mb-8">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-gray-900 flex items-center gap-2">
            <Building className="w-6 h-6 text-blue-600" />
            Accommodation Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {roomDetails.map((detail, index) => {
              const Icon = detail.icon
              return (
                <div
                  key={index}
                  className="flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-gray-600 font-medium">{detail.label}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold text-gray-900">{detail.value}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Additional Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-0 glass-card">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Room Features</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Occupancy</span>
                <Badge className="bg-blue-100 text-blue-800">3 Students</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Room Size</span>
                <span className="font-medium">Standard</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Facilities</span>
                <span className="font-medium">AC, WiFi, Study Table</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Bathroom</span>
                <span className="font-medium">Attached</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 glass-card">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Contact Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Warden</span>
                <span className="font-medium">Dr. Rajesh Kumar</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Assistant Warden</span>
                <span className="font-medium">Mr. Suresh Babu</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Emergency Contact</span>
                <span className="font-medium">+91 98765 43210</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Office Hours</span>
                <span className="font-medium">9 AM - 6 PM</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Room Status */}
      <Card className="border-0 glass-card mt-6">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-900">Current Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="font-medium text-gray-900">Room Status</span>
            </div>
            <Badge className="bg-green-100 text-green-800">Active</Badge>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Your room allocation is confirmed and active. For any issues or maintenance requests, please contact the
            hostel office during working hours.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
