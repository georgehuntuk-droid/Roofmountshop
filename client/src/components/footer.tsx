import { Link } from "wouter";
import { Settings, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center text-xl font-bold text-white mb-4">
              <Settings className="h-6 w-6 mr-2 text-primary" />
              The Roof Mount Shop
            </div>
            <p className="text-slate-400 mb-4">
              Professional mounting solutions for industrial and commercial applications. 
              Quality, reliability, and expert support.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Products</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/products/roof-mounts" className="hover:text-white transition-colors">
                  Roof Mounts
                </Link>
              </li>
              <li>
                <Link href="/products/corner-mounts" className="hover:text-white transition-colors">
                  Corner Mounts
                </Link>
              </li>
              <li>
                <Link href="/products/mini-mounts" className="hover:text-white transition-colors">
                  Mini Mounts
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Custom Solutions
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Installation Guides
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Technical Specs
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Warranty Info
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Trade Accounts
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Bulk Pricing
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-700 mt-8 pt-8 text-center">
          <p className="text-slate-400">
            &copy; 2024 The Roof Mount Shop. All rights reserved.
          </p>
          <p className="text-slate-400 mt-2">
            Company no: 13489009 | Vat no: 388187050 | sales@roofmount.co.uk
          </p>
        </div>
      </div>
    </footer>
  );
}
