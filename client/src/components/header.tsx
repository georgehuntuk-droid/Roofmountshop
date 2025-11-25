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

import rmsLogo from "@assets/Generated_Image_November_25_2025_-_4_23AM_1764037873325.jpeg";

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
              <span className="text-slate-300">UK Manufacturer • Fast Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header - White background for logo */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo Image */}
          <Link href="/" className="flex items-center group">
            <img 
              src={rmsLogo} 
              alt="RMS - Roof Mount Systems | The Roof Mount Shop" 
              className="h-[75px] w-auto object-contain"
              data-testid="header-logo"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-12">
            <Link 
              href="/" 
              className={`relative font-semibold text-lg transition-all duration-300 ${
                location === "/" 
                  ? "text-navy" 
                  : "text-slate-700 hover:text-navy"
              }`}
              data-testid="nav-home"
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
                  ? "text-navy" 
                  : "text-slate-700 hover:text-navy"
              }`}
              data-testid="nav-products"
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
                <Button variant="ghost" size="sm" className="md:hidden hover:bg-navy/10" data-testid="mobile-menu-button">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-80">
                <div className="mt-8">
                  <div className="mb-8">
                    <img 
                      src={rmsLogo} 
                      alt="RMS - Roof Mount Systems" 
                      className="h-16 w-auto object-contain mb-4"
                    />
                    <p className="text-sm text-slate-600">UK Industrial Roof Mount Manufacturer</p>
                  </div>
                  
                  <nav className="flex flex-col space-y-6">
                    <Link href="/" className="text-xl font-semibold text-slate-900 hover:text-navy transition-colors" data-testid="mobile-nav-home">
                      Home
                    </Link>
                    <Link href="/products" className="text-xl font-semibold text-slate-900 hover:text-navy transition-colors" data-testid="mobile-nav-products">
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
