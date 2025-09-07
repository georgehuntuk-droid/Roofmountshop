import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/lib/cart-store";
import { useCustomerAuth } from "@/hooks/useCustomerAuth";
import { 
  Search, 
  ShoppingCart, 
  Menu, 
  Phone, 
  Mail, 
  Settings,
  ChevronDown,
  User,
  LogIn,
  UserPlus
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Header() {
  const [location] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const { toggleCart, getTotalItems } = useCartStore();
  const { customer, isLoggedIn } = useCustomerAuth();
  const totalItems = getTotalItems();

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
                <Phone className="h-3 w-3 mr-2" />
                <span>+44 (0) 123 456 7890</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-3 w-3 mr-2" />
                <span>sales@roofmount.co.uk</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              {isLoggedIn ? (
                <>
                  <Link href="/account" className="hover:text-primary transition-colors flex items-center">
                    <User className="h-3 w-3 mr-1" />
                    {customer?.firstName}
                  </Link>
                  <span>|</span>
                </>
              ) : (
                <>
                  <Link href="/login" className="hover:text-primary transition-colors flex items-center">
                    <LogIn className="h-3 w-3 mr-1" />
                    Login
                  </Link>
                  <Link href="/register" className="hover:text-primary transition-colors flex items-center">
                    <UserPlus className="h-3 w-3 mr-1" />
                    Register
                  </Link>
                  <span>|</span>
                </>
              )}
              <Link href="#" className="hover:text-primary transition-colors">
                Trade Account
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Support
              </Link>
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
            
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center text-slate-700 hover:text-primary font-medium transition-colors">
                Products
                <ChevronDown className="ml-1 h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href="/products/roof-mounts">Roof Mounts</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/products/corner-mounts">Corner Mounts</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/products/mini-mounts">Mini Mounts</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link 
              href="/about" 
              className="text-slate-700 hover:text-primary font-medium transition-colors"
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className="text-slate-700 hover:text-primary font-medium transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Search and Cart */}
          <div className="flex items-center space-x-4">
            {/* Search */}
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

            {/* Cart */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="relative"
              onClick={toggleCart}
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge 
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  variant="default"
                >
                  {totalItems}
                </Badge>
              )}
            </Button>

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
                  <Link href="/products" className="text-lg font-medium">All Products</Link>
                  <Link href="/products/roof-mounts" className="text-lg font-medium">Roof Mounts</Link>
                  <Link href="/products/corner-mounts" className="text-lg font-medium">Corner Mounts</Link>
                  <Link href="/products/mini-mounts" className="text-lg font-medium">Mini Mounts</Link>
                  <Link href="/about" className="text-lg font-medium">About</Link>
                  <Link href="/contact" className="text-lg font-medium">Contact</Link>
                  {isLoggedIn ? (
                    <Link href="/account" className="text-lg font-medium flex items-center border-t pt-4">
                      <User className="h-4 w-4 mr-2" />
                      My Account
                    </Link>
                  ) : (
                    <>
                      <Link href="/login" className="text-lg font-medium flex items-center border-t pt-4">
                        <LogIn className="h-4 w-4 mr-2" />
                        Login
                      </Link>
                      <Link href="/register" className="text-lg font-medium flex items-center">
                        <UserPlus className="h-4 w-4 mr-2" />
                        Register
                      </Link>
                    </>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
