import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Menu, 
  Mail, 
  Settings
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

// === CLEAN MINIMAL HEADER - NO AUTH COMPLEXITY ===

export default function Header() {
  const [location] = useLocation();

  return (
    <header className="bg-white shadow-lg border-b border-slate-200 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3 text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-primary" />
                <span className="font-medium">sales@roofmount.co.uk</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <span className="text-slate-300">Professional UK supplier • Fast delivery • Expert support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-5">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <div className="p-2 bg-primary/10 rounded-lg mr-3 group-hover:bg-primary/20 transition-colors duration-300">
              <Settings className="h-8 w-8 text-primary" />
            </div>
            <div>
              <span className="text-2xl font-bold text-slate-900 group-hover:text-primary transition-colors duration-300">
                The Roof Mount Shop
              </span>
              <div className="text-xs text-slate-500 font-medium tracking-wide">
                PROFESSIONAL MOUNTING SOLUTIONS
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-12">
            <Link 
              href="/" 
              className={`relative font-semibold text-lg transition-all duration-300 ${
                location === "/" 
                  ? "text-primary" 
                  : "text-slate-700 hover:text-primary"
              }`}
            >
              Home
              {location === "/" && (
                <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-primary"></div>
              )}
            </Link>
            <Link 
              href="/products" 
              className={`relative font-semibold text-lg transition-all duration-300 ${
                location.startsWith("/products") 
                  ? "text-primary" 
                  : "text-slate-700 hover:text-primary"
              }`}
            >
              Products
              {location.startsWith("/products") && (
                <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-primary"></div>
              )}
            </Link>
          </nav>

          {/* Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden hover:bg-primary/10">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-80">
                <div className="mt-8">
                  <div className="mb-8">
                    <div className="flex items-center mb-4">
                      <Settings className="h-6 w-6 text-primary mr-2" />
                      <span className="text-lg font-bold text-slate-900">The Roof Mount Shop</span>
                    </div>
                    <p className="text-sm text-slate-600">Professional mounting solutions</p>
                  </div>
                  
                  <nav className="flex flex-col space-y-6">
                    <Link href="/" className="text-xl font-semibold text-slate-900 hover:text-primary transition-colors">
                      Home
                    </Link>
                    <Link href="/products" className="text-xl font-semibold text-slate-900 hover:text-primary transition-colors">
                      Products
                    </Link>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}