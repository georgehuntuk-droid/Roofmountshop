import { Link } from "wouter";
import { Linkedin, Twitter, Facebook, MapPin } from "lucide-react";

import rmsLogo from "@assets/Generated_Image_November_25_2025_-_4_57AM_1764039725730.png";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-navy via-slate-800 to-navy text-slate-300">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          {/* Footer Logo - Large and prominent */}
          <div className="flex justify-center mb-8">
            <img 
              src={rmsLogo} 
              alt="The Roof Mount Shop - RMS" 
              className="h-[140px] w-auto object-contain drop-shadow-2xl"
              data-testid="footer-logo"
            />
          </div>
          
          <p className="text-lg text-slate-300 mb-4 leading-relaxed">
            Non-Penetrating Roof Mounting Systems for the UK Telecoms Industry.
            <span className="block mt-2 text-slate-400">
              Non-Penetrating • Membrane Friendly • BS EN ISO 1461 Galvanised
            </span>
          </p>
          
          <div className="flex items-center justify-center gap-2 text-slate-400 mb-8">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">United Kingdom</span>
          </div>
          
          <div className="flex justify-center space-x-6 mb-12">
            <Link href="#" className="group p-3 bg-slate-800 rounded-full hover:bg-safety-orange transition-all duration-300" data-testid="social-linkedin">
              <Linkedin className="h-6 w-6 text-slate-400 group-hover:text-white transition-colors" />
            </Link>
            <Link href="#" className="group p-3 bg-slate-800 rounded-full hover:bg-safety-orange transition-all duration-300" data-testid="social-twitter">
              <Twitter className="h-6 w-6 text-slate-400 group-hover:text-white transition-colors" />
            </Link>
            <Link href="#" className="group p-3 bg-slate-800 rounded-full hover:bg-safety-orange transition-all duration-300" data-testid="social-facebook">
              <Facebook className="h-6 w-6 text-slate-400 group-hover:text-white transition-colors" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12 text-left">
            <div>
              <h4 className="text-white font-semibold mb-3">Solutions</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/solutions/starlink-roof-mounts" className="text-slate-400 hover:text-white transition-colors">Starlink Roof Mounts</Link></li>
                <li><Link href="/solutions/telecom-5g-small-cell" className="text-slate-400 hover:text-white transition-colors">Telecom & 5G Small Cell</Link></li>
                <li><Link href="/solutions/ballasted-tripod-mounts" className="text-slate-400 hover:text-white transition-colors">Ballasted Tripod Mounts</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Technical</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/technical/wind-loading-charts" className="text-slate-400 hover:text-white transition-colors">Wind Loading Charts</Link></li>
                <li><Link href="/technical/installation-guides" className="text-slate-400 hover:text-white transition-colors">Installation Guides</Link></li>
                <li><Link href="/products" className="text-slate-400 hover:text-white transition-colors">All Products</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><span className="text-slate-400">UK Manufactured</span></li>
                <li><span className="text-slate-400">Hot-dip Galvanised Steel</span></li>
                <li><span className="text-slate-400">Fast UK Delivery</span></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <p className="text-slate-400 mb-4 md:mb-0">
              &copy; 2025 The Roof Mount Shop. All rights reserved.
            </p>
            <div className="text-slate-400 text-sm flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <Link href="/terms" className="hover:text-white transition-colors" data-testid="link-terms">Terms & Conditions</Link>
              <span className="hidden md:inline">|</span>
              <Link href="/privacy" className="hover:text-white transition-colors" data-testid="link-privacy">Privacy Policy</Link>
              <span className="hidden md:inline">|</span>
              <span className="font-medium text-safety-orange">sales@roofmount.co.uk</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
