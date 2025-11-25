import { Link } from "wouter";
import { Linkedin, Twitter, Facebook, MapPin } from "lucide-react";

import rmsLogo from "@assets/Generated_Image_November_25_2025_-_4_23AM_1764037873325.jpeg";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-navy via-slate-800 to-navy text-slate-300">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          {/* Footer Logo */}
          <div className="flex justify-center mb-6">
            <div className="bg-white rounded-lg p-4 shadow-lg">
              <img 
                src={rmsLogo} 
                alt="RMS - Roof Mount Systems | The Roof Mount Shop" 
                className="h-[100px] w-auto object-contain"
                data-testid="footer-logo"
              />
            </div>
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
          
          <div className="grid md:grid-cols-3 gap-8 mb-12 text-center">
            <div>
              <h4 className="text-white font-semibold mb-2">UK Manufactured</h4>
              <p className="text-slate-400 text-sm">Hot-dip galvanised steel construction</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Technical Support</h4>
              <p className="text-slate-400 text-sm">Speak directly to our engineering team</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Fast Delivery</h4>
              <p className="text-slate-400 text-sm">Rapid dispatch across the UK</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <p className="text-slate-400 mb-4 md:mb-0">
              &copy; 2025 RMS Engineering. Roof Mount Systems.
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
