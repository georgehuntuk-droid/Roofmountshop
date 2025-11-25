import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Menu, 
  Mail,
  Phone
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

// === TRMS INDUSTRIAL HEADER ===

export default function Header() {
  const [location] = useLocation();

  return (
    <header className="bg-white shadow-lg border-b border-slate-200 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-navy text-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3 text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-safety-orange" />
                <a href="tel:01612345678" className="font-medium hover:text-safety-orange transition-colors">0161 234 5678</a>
              </div>
              <div className="hidden sm:flex items-center">
                <Mail className="h-4 w-4 mr-2 text-safety-orange" />
                <a href="mailto:sales@roofmount.co.uk" className="font-medium hover:text-safety-orange transition-colors">sales@roofmount.co.uk</a>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <span className="text-slate-300">UK Manufacturer • Est. 2019 • Fast Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-5">
          {/* Logo - Text Based TRMS */}
          <Link href="/" className="flex items-center group">
            <div className="flex items-baseline">
              <span className="font-heading text-3xl font-bold text-primary tracking-tight group-hover:text-primary/80 transition-colors duration-300">
                TRMS
              </span>
              <span className="text-2xl font-heading text-slate-400 mx-2">|</span>
              <span className="font-heading text-xl font-medium text-slate-600 tracking-wide">
                Manufacturing
              </span>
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
                <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-safety-orange"></div>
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
                <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-safety-orange"></div>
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
                    <div className="flex items-baseline mb-4">
                      <span className="font-heading text-2xl font-bold text-primary">TRMS</span>
                      <span className="text-xl text-slate-400 mx-2">|</span>
                      <span className="font-heading text-lg text-slate-600">Manufacturing</span>
                    </div>
                    <p className="text-sm text-slate-600">UK Industrial Roof Mount Manufacturer</p>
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