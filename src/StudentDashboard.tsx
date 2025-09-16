"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Upload,
  Share2,
  CheckCircle,
  Clock,
  XCircle,
  FileText,
  Award,
  Trophy,
  Target,
  Briefcase,
  TrendingUp,
  MapPin,
  Calendar,
  ExternalLink,
} from "lucide-react"
import Header from "./components/Header"

export default function StudentDashboard() {
  const [uploadFile, setUploadFile] = useState<File | null>(null)

  // Mock data for demonstration
  const studentData = {
    name: "Ajay Shahstri",
    university: "Mumbai University",
    id: "ABC2024001",
    branch: "Information Technology",
    division: "C",
    avatar: "public/student-avatar.png",
  }

  const careerSuggestions = [
    {
      role: "Software Developer",
      match: 92,
      description: "Based on your IT background and programming skills",
      skills: ["JavaScript", "React", "Node.js", "Database Management"],
      avgSalary: "₹6-12 LPA",
      growth: "High",
    },
    {
      role: "Data Analyst",
      match: 85,
      description: "Your analytical skills and technical background align well",
      skills: ["Python", "SQL", "Data Visualization", "Statistics"],
      avgSalary: "₹5-10 LPA",
      growth: "Very High",
    },
    {
      role: "UI/UX Designer",
      match: 78,
      description: "Creative potential with technical understanding",
      skills: ["Design Thinking", "Figma", "User Research", "Prototyping"],
      avgSalary: "₹4-8 LPA",
      growth: "High",
    },
  ]

  const internshipRecommendations = [
    {
      id: 1,
      company: "TechCorp Solutions",
      role: "Frontend Developer Intern",
      location: "Mumbai, Maharashtra",
      duration: "3 months",
      stipend: "₹15,000/month",
      skills: ["React", "JavaScript", "CSS"],
      deadline: "2024-03-15",
      type: "Remote",
    },
    {
      id: 2,
      company: "DataFlow Analytics",
      role: "Data Science Intern",
      location: "Pune, Maharashtra",
      duration: "6 months",
      stipend: "₹20,000/month",
      skills: ["Python", "Machine Learning", "SQL"],
      deadline: "2024-03-20",
      type: "Hybrid",
    },
    {
      id: 3,
      company: "InnovateLab",
      role: "Full Stack Developer Intern",
      location: "Bangalore, Karnataka",
      duration: "4 months",
      stipend: "₹18,000/month",
      skills: ["Node.js", "React", "MongoDB"],
      deadline: "2024-03-25",
      type: "On-site",
    },
  ]

  const certificates = [
    {
      id: 1,
      title: "Computer Science Degree",
      category: "Academic",
      status: "verified",
      uploadDate: "2024-01-15",
      verifiedDate: "2024-01-20",
    },
    {
      id: 2,
      title: "Basketball Championship",
      category: "Sports",
      status: "pending",
      uploadDate: "2024-02-10",
    },
    {
      id: 3,
      title: "Cultural Fest Winner",
      category: "Cultural",
      status: "rejected",
      uploadDate: "2024-02-05",
      rejectionReason: "Document quality insufficient",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "verified":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            <CheckCircle className="w-3 h-3 mr-1" />
            Verified
          </Badge>
        )
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            <Clock className="w-3 h-3 mr-1" />
            Pending
          </Badge>
        )
      case "rejected":
        return (
          <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
            <XCircle className="w-3 h-3 mr-1" />
            Rejected
          </Badge>
        )
      default:
        return null
    }
  }

  const getStatusProgress = (status: string) => {
    switch (status) {
      case "verified":
        return 100
      case "pending":
        return 50
      case "rejected":
        return 25
      default:
        return 0
    }
  }

  return (
    <><Header />
        <div className="min-h-screen bg-gradient-to-r from-amber-50 to-fuchsia-200  p-3 sm:p-4 lg:p-6">
        
      <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">
        {/* Profile Header */}
        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Avatar className="w-16 h-16 sm:w-20 sm:h-20 mx-auto sm:mx-0">
                <AvatarImage src={studentData.avatar || "/placeholder.svg"} alt={studentData.name} />
                <AvatarFallback className="text-base sm:text-lg font-semibold bg-purple-100 text-purple-700">
                  {studentData.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{studentData.name}</h1>
                <p className="text-sm sm:text-base text-gray-600">{studentData.university}</p>
                <p className="text-xs sm:text-sm text-gray-600">Degree: Bachelor of Engineering</p>
                <p className="text-xs sm:text-sm text-gray-500">
                  Branch: {studentData.branch} | Div: {studentData.division}
                </p>
                <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-2 sm:space-y-0 sm:space-x-2 mt-2">
                  <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                    University Student
                  </Badge>
                  <span className="text-xs sm:text-sm text-gray-500">ABC ID: {studentData.id}</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 w-full sm:w-auto">
                <Button className="bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-700 hover:to-purple-500 text-white text-sm">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Certificate
                </Button>
                <Button
                  variant="outline"
                  className="border-purple-200 text-purple-700 hover:bg-purple-50 bg-transparent text-sm"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Portfolio
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs Section */}
        <Tabs defaultValue="portfolio" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5 h-auto">
            <TabsTrigger value="portfolio" className="text-xs sm:text-sm py-2">
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="career" className="text-xs sm:text-sm py-2">
              Career Guide
            </TabsTrigger>
            <TabsTrigger value="internships" className="text-xs sm:text-sm py-2">
              Internships
            </TabsTrigger>
            <TabsTrigger value="upload" className="text-xs sm:text-sm py-2">
              Upload
            </TabsTrigger>
            <TabsTrigger value="status" className="text-xs sm:text-sm py-2">
              Status
            </TabsTrigger>
          </TabsList>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {certificates
                .filter((cert) => cert.status === "verified")
                .map((cert) => (
                  <Card key={cert.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <Award className="w-8 h-8 text-purple-600" />
                        {getStatusBadge(cert.status)}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <h3 className="font-semibold text-gray-900 mb-2">{cert.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">Category: {cert.category}</p>
                      <p className="text-xs text-gray-500">Verified: {cert.verifiedDate}</p>
                    </CardContent>
                  </Card>
                ))}
              {certificates.filter((cert) => cert.status === "verified").length === 0 && (
                <div className="col-span-full text-center py-12">
                  <Trophy className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">
                    No verified certificates yet. Upload your achievements to get started!
                  </p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Career Guidance Tab */}
          <TabsContent value="career" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl flex items-center">
                  <Target className="w-5 h-5 mr-2 text-purple-600" />
                  Career Guidance
                </CardTitle>
                <CardDescription className="text-sm">
                  Personalized career recommendations based on your profile and skills
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {careerSuggestions.map((career, index) => (
                    <Card key={index} className="border-l-4 border-l-purple-500">
                      <CardContent className="p-4">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between space-y-3 sm:space-y-0">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">{career.role}</h3>
                              <Badge className="bg-green-100 text-green-800">{career.match}% Match</Badge>
                            </div>
                            <p className="text-sm text-gray-600 mb-3">{career.description}</p>
                            <div className="space-y-2">
                              <div className="flex flex-wrap gap-2">
                                {career.skills.map((skill, skillIndex) => (
                                  <Badge key={skillIndex} variant="outline" className="text-xs">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                              <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 text-sm text-gray-600">
                                <span className="flex items-center">
                                  <TrendingUp className="w-4 h-4 mr-1" />
                                  Growth: {career.growth}
                                </span>
                                <span>Avg Salary: {career.avgSalary}</span>
                              </div>
                            </div>
                          </div>
                          <Button className="bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-700 hover:to-purple-500 text-white text-sm">
                            Learn More
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Internship Recommendations Tab */}
          <TabsContent value="internships" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl flex items-center">
                  <Briefcase className="w-5 h-5 mr-2 text-purple-600" />
                  Recommended Internships
                </CardTitle>
                <CardDescription className="text-sm">
                  Internship opportunities matching your skills and interests
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {internshipRecommendations.map((internship) => (
                    <Card key={internship.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-900">{internship.role}</h3>
                              <p className="text-sm text-gray-600">{internship.company}</p>
                            </div>
                            <Badge
                              variant="outline"
                              className={
                                internship.type === "Remote"
                                  ? "bg-green-50 text-green-700"
                                  : internship.type === "Hybrid"
                                    ? "bg-blue-50 text-blue-700"
                                    : "bg-orange-50 text-orange-700"
                              }
                            >
                              {internship.type}
                            </Badge>
                          </div>

                          <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex items-center">
                              <MapPin className="w-4 h-4 mr-2" />
                              {internship.location}
                            </div>
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2" />
                              {internship.duration} • {internship.stipend}
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {internship.skills.map((skill, skillIndex) => (
                              <Badge key={skillIndex} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <span className="text-xs text-red-600">Deadline: {internship.deadline}</span>
                            <Button
                              size="sm"
                              className="bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-700 hover:to-purple-500 text-white"
                            >
                              <ExternalLink className="w-3 h-3 mr-1" />
                              Apply
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Upload Certificate Tab */}
          <TabsContent value="upload">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Upload New Certificate</CardTitle>
                <CardDescription className="text-sm">
                  Upload your achievement documents for verification
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="certificate-title">Certificate Title</Label>
                    <Input id="certificate-title" placeholder="e.g., Computer Science Degree" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="academic">Academic</SelectItem>
                        <SelectItem value="sports">Sports</SelectItem>
                        <SelectItem value="cultural">Cultural</SelectItem>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="volunteer">Volunteer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="file-upload">Upload Document</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center hover:border-purple-400 transition-colors">
                    <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-xs sm:text-sm text-gray-600 mb-2">
                      Drag and drop your file here, or click to browse
                    </p>
                    <p className="text-xs text-gray-500">Supports PDF, JPG, PNG (Max 10MB)</p>
                    <Input
                      id="file-upload"
                      type="file"
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                    />
                    <Button
                      variant="outline"
                      className="mt-2 bg-transparent"
                      onClick={() => document.getElementById("file-upload")?.click()}
                    >
                      Choose File
                    </Button>
                  </div>
                  {uploadFile && <p className="text-sm text-green-600">Selected: {uploadFile.name}</p>}
                </div>
                <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-700 hover:to-purple-500 text-white">
                  <Upload className="w-4 h-4 mr-2" />
                  Submit for Verification
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Status Tracker Tab */}
          <TabsContent value="status">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Certificate Status Tracker</CardTitle>
                <CardDescription className="text-sm">
                  Track the verification progress of your uploaded documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 sm:space-y-6">
                  {certificates.map((cert) => (
                    <div key={cert.id} className="border rounded-lg p-3 sm:p-4 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                        <h3 className="font-semibold text-gray-900 text-sm sm:text-base">{cert.title}</h3>
                        {getStatusBadge(cert.status)}
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>Progress</span>
                          <span>
                            {cert.status === "verified"
                              ? "Complete"
                              : cert.status === "pending"
                                ? "Under Review"
                                : "Needs Attention"}
                          </span>
                        </div>
                        <Progress value={getStatusProgress(cert.status)} className="h-2" />
                      </div>
                      <div className="flex flex-col sm:flex-row sm:justify-between text-xs text-gray-500 space-y-1 sm:space-y-0">
                        <span>Uploaded: {cert.uploadDate}</span>
                        {cert.verifiedDate && <span>Verified: {cert.verifiedDate}</span>}
                      </div>
                      {cert.status === "rejected" && cert.rejectionReason && (
                        <div className="bg-red-50 border border-red-200 rounded p-3">
                          <p className="text-sm text-red-800">
                            <strong>Rejection Reason:</strong> {cert.rejectionReason}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
    </>

  )
}
