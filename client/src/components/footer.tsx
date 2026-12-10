import { Link } from "wouter";
import { MapPin } from "lucide-react";

const rmsLogo = "/rms-roof-mount-shop-logo.png";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-navy via-slate-800 to-navy text-slate-300">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          {/* Footer Logo - Large and prominent */}
          <div className="mb-8 flex justify-center">
            <img 
              src={rmsLogo} 
              alt="The Roof Mount Shop - RMS" 
              className="h-28 w-auto max-w-full rounded-lg bg-white p-3 object-contain shadow-2xl sm:h-32"
              data-testid="footer-logo"
            />
          </div>
          
          <p className="text-lg text-slate-300 mb-4 leading-relaxed">
            NPRM (non-penetrating roof mount) systems for the UK telecoms industry.
            <span className="block mt-2 text-slate-400">
              Non-Penetrating • Membrane Friendly • BS EN ISO 1461 Galvanised
            </span>
          </p>
          
          <div className="flex items-center justify-center gap-2 text-slate-400 mb-8">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">United Kingdom</span>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12 text-left">
            <div>
              <h4 className="text-white font-semibold mb-3">Solutions</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/solutions/starlink-roof-mounts" className="text-slate-400 hover:text-white transition-colors">Starlink Roof Mounts</Link></li>
                <li><Link href="/solutions/telecom-5g-small-cell" className="text-slate-400 hover:text-white transition-colors">Telecom & 5G Small Cell</Link></li>

                <li><Link href="/solutions/defence-tactical" className="text-slate-400 hover:text-white transition-colors">Defence & Tactical</Link></li>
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
              &copy; {new Date().getFullYear()} The Roof Mount Shop. All rights reserved.
            </p>
            <div className="text-slate-400 text-sm flex flex-col md:flex-row items-center gap-2 md:gap-4">
              <Link href="/terms" className="hover:text-white transition-colors" data-testid="link-terms">Terms & Conditions</Link>
              <span className="hidden md:inline">|</span>
              <Link href="/privacy" className="hover:text-white transition-colors" data-testid="link-privacy">Privacy Policy</Link>
              <span className="hidden md:inline">|</span>
              <a href="mailto:sales@roofmountshop.co.uk" className="font-medium text-safety-orange transition-colors hover:text-white">
                sales@roofmountshop.co.uk
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
