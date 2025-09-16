import { Button } from "@/components/ui/button"

 function Header() {
  return (
    <nav className="border-b bg-gradient-to-r from-purple-200 to-purple-300 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-xl font-bold text-foreground">ValidEdge</h1>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#" className="text-foreground hover:text-purple-600 px-3 py-2 text-sm font-medium">
                Home
              </a>
              <a href="#features" className="text-muted-foreground hover:text-purple-600 px-3 py-2 text-sm font-medium">
                Features
              </a>
              <a
                href="#how-it-works"
                className="text-muted-foreground hover:text-purple-600 px-3 py-2 text-sm font-medium"
              >
                How it works
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-purple-600 px-3 py-2 text-sm font-medium">
                Contact
              </a>
            </div>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="text-sm">
              Login
            </Button>
            <button className="px-4 py-2 text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-md transition-colors">
              Register
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
export default Header;