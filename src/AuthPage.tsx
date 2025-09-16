"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, Upload } from "lucide-react"
import { useNavigate } from "react-router-dom"

interface UserProfile {
  _id: string
  role: "student" | "faculty" | "company"
  profile: {
    name: string
    email: string
    phone: string
    institution: string | null
    department: string | null
    company_name: string | null
    designation: string | null
    bio: string
    profile_picture: string
  }
  settings: {
    language: string
    notifications: boolean
    resume_visibility: string
  }
  created_at: string
  updated_at: string
}

export default function AuthPage() {
  const Navigator = useNavigate()
  const [activeTab, setActiveTab] = useState("login")
  const [registrationStep, setRegistrationStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "",
    institution: "",
    department: "",
    company_name: "",
    designation: "",
    bio: "",
    profile_picture: "",
  })
  const [generatedUser, setGeneratedUser] = useState<UserProfile | null>(null)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock authentication - redirect based on email domain or role
    if (formData.email.includes("admin") || formData.email.includes("college")) {
      Navigator("/admin/dashboard")
    } else {
      Navigator("/student/dashboard")
    }
  }

  const handleNextStep = () => {
    if (registrationStep < 3) {
      setRegistrationStep(registrationStep + 1)
    }
  }

  const handlePrevStep = () => {
    if (registrationStep > 1) {
      setRegistrationStep(registrationStep - 1)
    }
  }

  const handleRegistrationSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Generate user object
    const newUser: UserProfile = {
      _id: `user_${Date.now()}`,
      role: formData.role as "student" | "faculty" | "company",
      profile: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        institution: formData.role !== "company" ? formData.institution : null,
        department: formData.role !== "company" ? formData.department : null,
        company_name: formData.role === "company" ? formData.company_name : null,
        designation: formData.role === "company" ? formData.designation : null,
        bio: formData.bio,
        profile_picture: formData.profile_picture || "/placeholder.svg",
      },
      settings: {
        language: "en",
        notifications: true,
        resume_visibility: "public",
      },
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    setGeneratedUser(newUser)
  }

  const isStep1Valid = formData.name && formData.email && formData.phone && formData.password && formData.role
  const isStep2Valid =
    formData.role === "company"
      ? formData.company_name && formData.designation
      : formData.institution && formData.department

  return (
    <div className="min-h-screen bg-gradient-to-r from-amber-50 to-fuchsia-200 flex items-center justify-center p-4">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Welcome
          </CardTitle>
          <CardDescription>Sign in to your account or create a new one</CardDescription>
        </CardHeader>
        <CardContent>
          {!generatedUser ? (
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="register">Register</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email or Phone</Label>
                    <Input
                      id="email"
                      type="text"
                      placeholder="Enter your email or phone"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => handleInputChange("password", e.target.value)}
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                  >
                    Login
                  </Button>
                  <p className="text-center text-sm text-gray-600">
                    New here?{" "}
                    <button
                      type="button"
                      onClick={() => setActiveTab("register")}
                      className="text-purple-600 hover:underline"
                    >
                      Register
                    </button>
                  </p>
                </form>
              </TabsContent>

              <TabsContent value="register" className="space-y-4">
                <div className="mb-4">
                  <Progress value={(registrationStep / 3) * 100} className="w-full" />
                  <p className="text-sm text-gray-600 mt-2">Step {registrationStep} of 3</p>
                </div>

                <form onSubmit={registrationStep === 3 ? handleRegistrationSubmit : (e) => e.preventDefault()}>
                  {registrationStep === 1 && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reg-email">Email</Label>
                        <Input
                          id="reg-email"
                          type="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Enter your phone number"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reg-password">Password</Label>
                        <Input
                          id="reg-password"
                          type="password"
                          placeholder="Create a password"
                          value={formData.password}
                          onChange={(e) => handleInputChange("password", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="role">Role</Label>
                        <Select value={formData.role} onValueChange={(value) => handleInputChange("role", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="student">Student</SelectItem>
                            <SelectItem value="faculty">Faculty</SelectItem>
                            <SelectItem value="company">Company</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  )}

                  {registrationStep === 2 && (
                    <div className="space-y-4">
                      {formData.role === "company" ? (
                        <>
                          <div className="space-y-2">
                            <Label htmlFor="company_name">Company Name</Label>
                            <Input
                              id="company_name"
                              type="text"
                              placeholder="Enter company name"
                              value={formData.company_name}
                              onChange={(e) => handleInputChange("company_name", e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="designation">Designation</Label>
                            <Input
                              id="designation"
                              type="text"
                              placeholder="Enter your designation"
                              value={formData.designation}
                              onChange={(e) => handleInputChange("designation", e.target.value)}
                              required
                            />
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="space-y-2">
                            <Label htmlFor="institution">Institution</Label>
                            <Input
                              id="institution"
                              type="text"
                              placeholder="Enter your institution"
                              value={formData.institution}
                              onChange={(e) => handleInputChange("institution", e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="department">Department</Label>
                            <Input
                              id="department"
                              type="text"
                              placeholder="Enter your department"
                              value={formData.department}
                              onChange={(e) => handleInputChange("department", e.target.value)}
                              required
                            />
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {registrationStep === 3 && (
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="profile_picture">Profile Picture</Label>
                        <div className="flex items-center space-x-2">
                          <Input
                            id="profile_picture"
                            type="url"
                            placeholder="Enter image URL"
                            value={formData.profile_picture}
                            onChange={(e) => handleInputChange("profile_picture", e.target.value)}
                          />
                          <Button type="button" variant="outline" size="icon">
                            <Upload className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bio">Short Bio</Label>
                        <Textarea
                          id="bio"
                          placeholder="Tell us about yourself..."
                          value={formData.bio}
                          onChange={(e:any) => handleInputChange("bio", e.target.value)}
                          rows={3}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between mt-6">
                    {registrationStep > 1 && (
                      <Button type="button" variant="outline" onClick={handlePrevStep}>
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Previous
                      </Button>
                    )}
                    {registrationStep < 3 ? (
                      <Button
                        type="button"
                        onClick={handleNextStep}
                        disabled={registrationStep === 1 ? !isStep1Valid : !isStep2Valid}
                        className="ml-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                      >
                        Next
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        className="ml-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                      >
                        Complete Registration
                      </Button>
                    )}
                  </div>
                </form>
              </TabsContent>
            </Tabs>
          ) : (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-green-600 mb-2">Registration Successful!</h3>
                <p className="text-sm text-gray-600 mb-4">Here's your generated user profile:</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <pre className="text-xs overflow-auto max-h-64">{JSON.stringify(generatedUser, null, 2)}</pre>
              </div>
              <Button
                onClick={() => {
                  if (generatedUser.role === "student") {
                    Navigator("/student/dashboard")
                  } else {
                    Navigator("/admin/dashboard")
                  }
                }}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                Continue to Dashboard
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
