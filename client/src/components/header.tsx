import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Menu, 
  Mail,
  ChevronDown,
  Satellite,
  Radio,
  Triangle,
  Wind,
  BookOpen,
  Shield
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import rmsLogo from "@assets/Generated_Image_November_25_2025_-_4_57AM_1764039725730.png";

export default function Header() {
  const [location] = useLocation();
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [technicalOpen, setTechnicalOpen] = useState(false);

  const isSolutionsActive = location.startsWith("/solutions");
  const isTechnicalActive = location.startsWith("/technical");
  const isProductsActive = location.startsWith("/products") || location.startsWith("/product/");

  return (
    <header className="bg-white shadow-lg border-b border-slate-200 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-navy text-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3 text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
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

      {/* Main Header */}
      <div className="container mx-auto px-4 relative">
        <div className="flex items-center justify-between py-2">
          {/* Oversized Logo */}
          <Link href="/" className="flex items-center group relative -mt-8 z-10">
            <img 
              src={rmsLogo} 
              alt="The Roof Mount Shop - RMS" 
              className="h-[120px] w-auto object-contain drop-shadow-xl"
              data-testid="header-logo"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/" 
              className={`relative font-semibold text-base transition-all duration-300 ${
                location === "/" ? "text-navy" : "text-slate-700 hover:text-navy"
              }`}
            >
              Home
              {location === "/" && <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-safety-orange"></div>}
            </Link>

            <Link 
              href="/products" 
              className={`relative font-semibold text-base transition-all duration-300 ${
                isProductsActive ? "text-navy" : "text-slate-700 hover:text-navy"
              }`}
            >
              Products
              {isProductsActive && <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-safety-orange"></div>}
            </Link>

            {/* Solutions Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setSolutionsOpen(true)}
              onMouseLeave={() => setSolutionsOpen(false)}
            >
              <button 
                className={`relative font-semibold text-base transition-all duration-300 flex items-center gap-1 py-4 ${
                  isSolutionsActive ? "text-navy" : "text-slate-700 hover:text-navy"
                }`}
              >
                Solutions
                <ChevronDown className={`h-4 w-4 transition-transform ${solutionsOpen ? 'rotate-180' : ''}`} />
                {isSolutionsActive && <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-safety-orange"></div>}
              </button>

              {solutionsOpen && (
                <div className="absolute top-full left-0 pt-0 w-72 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-slate-200 py-2">
                  <Link 
                    href="/solutions/starlink-roof-mounts"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors"
                  >
                    <Satellite className="h-5 w-5 text-safety-orange" />
                    <div>
                      <span className="font-semibold text-sm text-slate-800 block">Starlink Roof Mounts</span>
                      <span className="text-xs text-slate-500">Satellite dish mounting solutions</span>
                    </div>
                  </Link>
                  <Link 
                    href="/solutions/telecom-5g-small-cell"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors"
                  >
                    <Radio className="h-5 w-5 text-safety-orange" />
                    <div>
                      <span className="font-semibold text-sm text-slate-800 block">Telecom & 5G Small Cell</span>
                      <span className="text-xs text-slate-500">MNO and ISP deployments</span>
                    </div>
                  </Link>
                  <Link 
                    href="/solutions/ballasted-tripod-mounts"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors"
                  >
                    <Triangle className="h-5 w-5 text-safety-orange" />
                    <div>
                      <span className="font-semibold text-sm text-slate-800 block">Ballasted Tripod Mounts</span>
                      <span className="text-xs text-slate-500">Classic rigger solution</span>
                    </div>
                  </Link>
                  <Link 
                    href="/solutions/defence-tactical"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors"
                  >
                    <Shield className="h-5 w-5 text-safety-orange" />
                    <div>
                      <span className="font-semibold text-sm text-slate-800 block">Defence & Tactical</span>
                      <span className="text-xs text-slate-500">Tactical comms & surveillance</span>
                    </div>
                  </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Technical Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setTechnicalOpen(true)}
              onMouseLeave={() => setTechnicalOpen(false)}
            >
              <button 
                className={`relative font-semibold text-base transition-all duration-300 flex items-center gap-1 py-4 ${
                  isTechnicalActive ? "text-navy" : "text-slate-700 hover:text-navy"
                }`}
              >
                Technical
                <ChevronDown className={`h-4 w-4 transition-transform ${technicalOpen ? 'rotate-180' : ''}`} />
                {isTechnicalActive && <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-safety-orange"></div>}
              </button>

              {technicalOpen && (
                <div className="absolute top-full left-0 pt-0 w-72 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-slate-200 py-2">
                  <Link 
                    href="/technical/wind-loading-charts"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors"
                  >
                    <Wind className="h-5 w-5 text-safety-orange" />
                    <div>
                      <span className="font-semibold text-sm text-slate-800 block">Wind Loading Charts</span>
                      <span className="text-xs text-slate-500">Ballast calculation guidance</span>
                    </div>
                  </Link>
                  <Link 
                    href="/technical/installation-guides"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors"
                  >
                    <BookOpen className="h-5 w-5 text-safety-orange" />
                    <div>
                      <span className="font-semibold text-sm text-slate-800 block">Installation Guides</span>
                      <span className="text-xs text-slate-500">Assembly instructions & safety</span>
                    </div>
                  </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Menu */}
          <div className="flex items-center space-x-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="lg:hidden hover:bg-navy/10" data-testid="mobile-menu-button">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent className="w-80 overflow-y-auto">
                <div className="mt-8">
                  <div className="mb-8 flex justify-center">
                    <img 
                      src={rmsLogo} 
                      alt="The Roof Mount Shop - RMS" 
                      className="h-24 w-auto object-contain"
                    />
                  </div>
                  
                  <nav className="flex flex-col space-y-2">
                    <Link href="/" className="text-lg font-semibold text-slate-900 hover:text-navy transition-colors py-2">
                      Home
                    </Link>
                    <Link href="/products" className="text-lg font-semibold text-slate-900 hover:text-navy transition-colors py-2">
                      Products
                    </Link>

                    <div className="pt-3 pb-1">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Solutions</span>
                    </div>
                    <Link href="/solutions/starlink-roof-mounts" className="flex items-center gap-3 text-slate-700 hover:text-navy transition-colors py-2 pl-2">
                      <Satellite className="h-4 w-4 text-safety-orange" />
                      Starlink Roof Mounts
                    </Link>
                    <Link href="/solutions/telecom-5g-small-cell" className="flex items-center gap-3 text-slate-700 hover:text-navy transition-colors py-2 pl-2">
                      <Radio className="h-4 w-4 text-safety-orange" />
                      Telecom & 5G Small Cell
                    </Link>
                    <Link href="/solutions/ballasted-tripod-mounts" className="flex items-center gap-3 text-slate-700 hover:text-navy transition-colors py-2 pl-2">
                      <Triangle className="h-4 w-4 text-safety-orange" />
                      Ballasted Tripod Mounts
                    </Link>
                    <Link href="/solutions/defence-tactical" className="flex items-center gap-3 text-slate-700 hover:text-navy transition-colors py-2 pl-2">
                      <Shield className="h-4 w-4 text-safety-orange" />
                      Defence & Tactical
                    </Link>

                    <div className="pt-3 pb-1">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Technical</span>
                    </div>
                    <Link href="/technical/wind-loading-charts" className="flex items-center gap-3 text-slate-700 hover:text-navy transition-colors py-2 pl-2">
                      <Wind className="h-4 w-4 text-safety-orange" />
                      Wind Loading Charts
                    </Link>
                    <Link href="/technical/installation-guides" className="flex items-center gap-3 text-slate-700 hover:text-navy transition-colors py-2 pl-2">
                      <BookOpen className="h-4 w-4 text-safety-orange" />
                      Installation Guides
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
