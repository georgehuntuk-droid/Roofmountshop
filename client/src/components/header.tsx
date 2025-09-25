import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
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
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-slate-200">
      {/* Top Bar */}
      <div className="border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-2 text-sm text-slate-600">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <Mail className="h-3 w-3 mr-2" />
                <span>sales@roofmount.co.uk</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <span>Professional UK supplier with fast delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Settings className="h-8 w-8 text-primary mr-2" />
            <span className="text-2xl font-bold text-primary">
              The Roof Mount Shop
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className={`font-medium transition-colors ${
                location === "/" ? "text-primary" : "text-slate-700 hover:text-primary"
              }`}
            >
              Home
            </Link>
            <Link 
              href="/products" 
              className={`font-medium transition-colors ${
                location.startsWith("/products") ? "text-primary" : "text-slate-700 hover:text-primary"
              }`}
            >
              Products
            </Link>
          </nav>

          {/* Search */}
          <div className="flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative hidden lg:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </form>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <nav className="flex flex-col space-y-4 mt-8">
                  <Link href="/" className="text-lg font-medium">Home</Link>
                  <Link href="/products" className="text-lg font-medium">Products</Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}