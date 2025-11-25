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

import rmsLogo from "@assets/Generated_Image_November_25_2025_-_4_57AM_1764039725730.png";

export default function Header() {
  const [location] = useLocation();

  return (
    <header className="bg-white shadow-lg border-b border-slate-200 sticky top-0 z-50">
      {/* Top Bar - Contact info */}
      <div className="bg-navy text-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-end items-center py-2 text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-safety-orange" />
                <a href="tel:01612345678" className="font-medium hover:text-safety-orange transition-colors">0161 234 5678</a>
              </div>
              <div className="hidden sm:flex items-center">
                <Mail className="h-4 w-4 mr-2 text-safety-orange" />
                <a href="mailto:sales@theroofmountshop.co.uk" className="font-medium hover:text-safety-orange transition-colors">sales@theroofmountshop.co.uk</a>
              </div>
              <div className="hidden lg:flex items-center">
                <span className="text-slate-300">UK Manufacturer • Fast Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header - Logo and Navigation as unified unit */}
      <div className="container mx-auto px-4 lg:px-12">
        <div className="flex flex-col items-start py-4">
          {/* Oversized Logo - Double size, positioned left with padding */}
          <Link href="/" className="block mb-2">
            <img 
              src={rmsLogo} 
              alt="The Roof Mount Shop - RMS" 
              className="h-[200px] sm:h-[260px] lg:h-[300px] w-auto object-contain drop-shadow-xl"
              data-testid="header-logo"
            />
          </Link>
          
          {/* Desktop Navigation - Positioned underneath logo, slightly indented */}
          <nav className="hidden md:flex items-center space-x-8 pl-4">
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
                <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-safety-orange"></div>
              )}
            </Link>
            <Link 
              href="/products" 
              className={`relative font-semibold text-lg transition-all duration-300 ${
                location.startsWith("/products") || location.startsWith("/product/")
                  ? "text-navy" 
                  : "text-slate-700 hover:text-navy"
              }`}
              data-testid="nav-products"
            >
              Products
              {(location.startsWith("/products") || location.startsWith("/product/")) && (
                <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-safety-orange"></div>
              )}
            </Link>
          </nav>
        </div>

        {/* Mobile Menu - Absolute positioned top right */}
        <div className="absolute top-16 right-4 md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="hover:bg-navy/10 border-navy" data-testid="mobile-menu-button">
                <Menu className="h-6 w-6 text-navy" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-80">
              <div className="mt-8">
                <div className="mb-8 flex justify-center">
                  <img 
                    src={rmsLogo} 
                    alt="The Roof Mount Shop - RMS" 
                    className="h-32 w-auto object-contain"
                  />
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
    </header>
  );
}
