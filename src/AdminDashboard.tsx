"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Users, Clock, CheckCircle, XCircle, Search, Eye, Check, X, Bell, GraduationCap } from "lucide-react"
import { Footer } from "./components/Footer"

// Mock data for demonstration
const mockRequests = [
  {
    id: 1,
    studentName: "Rahul Sharma",
    studentId: "ABC2024001",
    documentType: "Degree Certificate",
    uploadDate: "2024-01-15",
    status: "pending",
    department: "Information Technology",
    year: "Final Year",
  },
  {
    id: 2,
    studentName: "Priya Patel",
    studentId: "ABC2024002",
    documentType: "Transcript",
    uploadDate: "2024-01-14",
    status: "verified",
    department: "Computer Science",
    year: "Third Year",
  },
  {
    id: 3,
    studentName: "Amit Kumar",
    studentId: "ABC2024003",
    documentType: "ID Card",
    uploadDate: "2024-01-13",
    status: "rejected",
    department: "Electronics",
    year: "Second Year",
  },
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")
  type Request = {
    id: number
    studentName: string
    studentId: string
    documentType: string
    uploadDate: string
    status: string
    department: string
    year: string
  }
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const stats = {
    total: 156,
    pending: 23,
    verified: 120,
    rejected: 13,
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>
      case "verified":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Verified</Badge>
      case "rejected":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Rejected</Badge>
      default:
        return <Badge>Unknown</Badge>
    }
  }

  const filteredRequests = mockRequests.filter((request) => {
    const matchesSearch =
      request.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || request.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="min-h-screen bg-gradient-to-r from-amber-50 to-fuchsia-200">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b bg-gradient-to-r from-purple-300 to-fuchsia-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and College Name */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900">Thakur College Of Engineering</h1>
                <p className="text-sm text-gray-600">Admin Portal</p>
              </div>
            </div>

            {/* Admin Profile */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2 p-2">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src="/admin-avatar.png" alt="Admin" />
                      <AvatarFallback className="bg-purple-100 text-purple-700">AD</AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:block text-sm font-medium">Admin</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuItem>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-8 border-t border-purple-100 pt-4 pb-4">
            {[
              { id: "dashboard", label: "Dashboard" },
              { id: "verification", label: "Verification Requests" },
              { id: "verified", label: "Verified" },
              { id: "rejected", label: "Rejected" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === tab.id ? "bg-purple-100 text-purple-700" : "text-gray-600 hover:text-purple-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-white/80 backdrop-blur-sm border-purple-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Requests</CardTitle>
                  <Users className="w-4 h-4 text-purple-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
                  <p className="text-xs text-gray-600 mt-1">All time submissions</p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-purple-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Pending Requests</CardTitle>
                  <Clock className="w-4 h-4 text-yellow-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
                  <p className="text-xs text-gray-600 mt-1">Awaiting review</p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-purple-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Verified Requests</CardTitle>
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{stats.verified}</div>
                  <p className="text-xs text-gray-600 mt-1">Successfully approved</p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-purple-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Rejected Requests</CardTitle>
                  <XCircle className="w-4 h-4 text-red-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">{stats.rejected}</div>
                  <p className="text-xs text-gray-600 mt-1">Declined submissions</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Requests Table */}
            <Card className="bg-white/80 backdrop-blur-sm border-purple-200">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">Recent Verification Requests</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Search and Filters */}
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search by name or ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="verified">Verified</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>

                {/* Desktop Table */}
                <div className="hidden md:block overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Student ID</TableHead>
                        <TableHead>Document Type</TableHead>
                        <TableHead>Upload Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRequests.map((request) => (
                        <TableRow key={request.id}>
                          <TableCell className="font-medium">{request.studentName}</TableCell>
                          <TableCell>{request.studentId}</TableCell>
                          <TableCell>{request.documentType}</TableCell>
                          <TableCell>{request.uploadDate}</TableCell>
                          <TableCell>{getStatusBadge(request.status)}</TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button variant="outline" size="sm" onClick={() => setSelectedRequest(request)}>
                                    <Eye className="w-4 h-4 mr-1" />
                                    View
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-2xl">
                                  <DialogHeader>
                                    <DialogTitle>Request Details</DialogTitle>
                                  </DialogHeader>
                                  {selectedRequest && (
                                    <div className="space-y-4">
                                      <Card>
                                        <CardHeader>
                                          <CardTitle className="text-lg">Student Information</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-2">
                                          <p>
                                            <strong>Name:</strong> {selectedRequest.studentName}
                                          </p>
                                          <p>
                                            <strong>Student ID:</strong> {selectedRequest.studentId}
                                          </p>
                                          <p>
                                            <strong>Department:</strong> {selectedRequest.department}
                                          </p>
                                          <p>
                                            <strong>Year:</strong> {selectedRequest.year}
                                          </p>
                                          <p>
                                            <strong>Document Type:</strong> {selectedRequest.documentType}
                                          </p>
                                          <p>
                                            <strong>Upload Date:</strong> {selectedRequest.uploadDate}
                                          </p>
                                          <p>
                                            <strong>Status:</strong> {getStatusBadge(selectedRequest.status)}
                                          </p>
                                        </CardContent>
                                      </Card>

                                      <Card>
                                        <CardHeader>
                                          <CardTitle className="text-lg">Document Preview</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                          <div className="w-full h-40 bg-gray-100 rounded-lg flex items-center justify-center">
                                            <p className="text-gray-500">Document preview would appear here</p>
                                          </div>
                                        </CardContent>
                                      </Card>

                                      {selectedRequest.status === "pending" && (
                                        <div className="flex space-x-4">
                                          <Button className="flex-1 bg-green-600 hover:bg-green-700">
                                            <Check className="w-4 h-4 mr-2" />
                                            Approve
                                          </Button>
                                          <Button variant="destructive" className="flex-1">
                                            <X className="w-4 h-4 mr-2" />
                                            Reject
                                          </Button>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </DialogContent>
                              </Dialog>

                              {request.status === "pending" && (
                                <>
                                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                    <Check className="w-4 h-4" />
                                  </Button>
                                  <Button size="sm" variant="destructive">
                                    <X className="w-4 h-4" />
                                  </Button>
                                </>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Mobile Cards */}
                <div className="md:hidden space-y-4">
                  {filteredRequests.map((request) => (
                    <Card key={request.id} className="border-purple-200">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-gray-900">{request.studentName}</h3>
                            <p className="text-sm text-gray-600">{request.studentId}</p>
                          </div>
                          {getStatusBadge(request.status)}
                        </div>
                        <div className="space-y-1 text-sm text-gray-600 mb-4">
                          <p>
                            <strong>Document:</strong> {request.documentType}
                          </p>
                          <p>
                            <strong>Uploaded:</strong> {request.uploadDate}
                          </p>
                          <p>
                            <strong>Department:</strong> {request.department}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                className="flex-1 bg-transparent"
                                onClick={() => setSelectedRequest(request)}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Request Details</DialogTitle>
                              </DialogHeader>
                              {selectedRequest && (
                                <div className="space-y-4">
                                  <Card>
                                    <CardHeader>
                                      <CardTitle className="text-lg">Student Information</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-2">
                                      <p>
                                        <strong>Name:</strong> {selectedRequest.studentName}
                                      </p>
                                      <p>
                                        <strong>Student ID:</strong> {selectedRequest.studentId}
                                      </p>
                                      <p>
                                        <strong>Department:</strong> {selectedRequest.department}
                                      </p>
                                      <p>
                                        <strong>Year:</strong> {selectedRequest.year}
                                      </p>
                                      <p>
                                        <strong>Document Type:</strong> {selectedRequest.documentType}
                                      </p>
                                      <p>
                                        <strong>Upload Date:</strong> {selectedRequest.uploadDate}
                                      </p>
                                      <p>
                                        <strong>Status:</strong> {getStatusBadge(selectedRequest.status)}
                                      </p>
                                    </CardContent>
                                  </Card>

                                  <Card>
                                    <CardHeader>
                                      <CardTitle className="text-lg">Document Preview</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                      <div className="w-full h-40 bg-gray-100 rounded-lg flex items-center justify-center">
                                        <p className="text-gray-500">Document preview would appear here</p>
                                      </div>
                                    </CardContent>
                                  </Card>

                                  {selectedRequest.status === "pending" && (
                                    <div className="flex space-x-4">
                                      <Button className="flex-1 bg-green-600 hover:bg-green-700">
                                        <Check className="w-4 h-4 mr-2" />
                                        Approve
                                      </Button>
                                      <Button variant="destructive" className="flex-1">
                                        <X className="w-4 h-4 mr-2" />
                                        Reject
                                      </Button>
                                    </div>
                                  )}
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>

                          {request.status === "pending" && (
                            <>
                              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                <Check className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="destructive">
                                <X className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Other tab content would go here */}
        {activeTab !== "dashboard" && (
          <div className="text-center py-12">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Section
            </h2>
            <p className="text-gray-600">Content for {activeTab} tab will be implemented here.</p>
          </div>
        )}
      </main>
      <Footer   />
    </div>
  )
}
