import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Header from '@/components/Header'
import { Footer } from "@/components/Footer"
import { useNavigate } from "react-router-dom"

export default function LandingPage() {
  const Navigator = useNavigate()
  return (
    <div className="min-h-screen bg-background bg-gradient-to-r from-amber-50 to-fuchsia-200">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Centralized Student Activity & Achievement Record
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-balance">
              A trusted way to record, verify and showcase achievements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => Navigator("/auth")} className="px-8 py-3 text-lg font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-md transition-colors">
                Login 
              </button>
            </div>
          </div>
        </div>

        {/* Gradient decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-purple-200 via-purple-100 to-transparent rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-200 via-purple-100 to-transparent rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2"></div>
      </section>

      {/* Why this platform section */}
      <section id="features" className="py-24 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why this platform?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Students Card */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <CardTitle>Students</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Showcase your achievements, activities, and skills in a verified digital portfolio that employers
                  trust.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Colleges Card */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                <CardTitle>Colleges</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Streamline student record management and provide verified credentials that enhance your institution's
                  reputation.
                </CardDescription>
              </CardContent>
            </Card>

            {/* Employers Card */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6"
                    />
                  </svg>
                </div>
                <CardTitle>Employers</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Access verified student profiles and make informed hiring decisions with authentic achievement
                  records.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How it works section */}
      <section id="how-it-works" className="py-24 bg-gradient-to-r from-amber-50 to-fuchsia-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How it works</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1: Upload */}
            <div className="text-center">
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-400 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-px h-16 bg-gradient-to-b from-purple-400 to-transparent hidden md:block"></div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Upload</h3>
              <p className="text-muted-foreground">
                Students upload their achievements, certificates, and activity records to their profile.
              </p>
            </div>

            {/* Step 2: Verify */}
            <div className="text-center">
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-400 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-px h-16 bg-gradient-to-b from-purple-400 to-transparent hidden md:block"></div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Verify</h3>
              <p className="text-muted-foreground">
                College administrators review and verify the authenticity of submitted records and achievements.
              </p>
            </div>

            {/* Step 3: Share */}
            <div className="text-center">
              <div className="relative mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-400 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">Share</h3>
              <p className="text-muted-foreground">
                Verified profiles can be shared with employers, showcasing authentic achievements and skills.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
