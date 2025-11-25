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
    <header className="sticky top-0 z-50">
      {/* Top Bar - Contact info - Normal slim bar */}
      <div className="bg-navy text-white relative z-10">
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

      {/* Main Header - White bar with overlapping logo */}
      <div className="bg-white shadow-lg border-b border-slate-200 relative">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="flex items-end justify-between py-3 min-h-[80px] lg:min-h-[100px]">
            
            {/* Oversized Logo - Overlaps the navy bar above */}
            <Link href="/" className="relative z-20 -mt-[140px] sm:-mt-[180px] lg:-mt-[200px] ml-4 lg:ml-8">
              <img 
                src={rmsLogo} 
                alt="The Roof Mount Shop - RMS" 
                className="h-[180px] sm:h-[240px] lg:h-[280px] w-auto object-contain drop-shadow-2xl"
                data-testid="header-logo"
              />
            </Link>
            
            {/* Desktop Navigation - Right side */}
            <nav className="hidden md:flex items-center space-x-10 pb-2">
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

            {/* Mobile Menu */}
            <div className="md:hidden pb-2">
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
        </div>
      </div>
    </header>
  );
}
