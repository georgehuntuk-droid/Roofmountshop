import { Link } from "wouter";
import { Settings, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center text-2xl font-bold text-white mb-6">
            <div className="p-3 bg-primary/20 rounded-xl mr-4">
              <Settings className="h-8 w-8 text-primary" />
            </div>
            <div>
              <div>The Roof Mount Shop</div>
              <div className="text-sm text-slate-400 font-medium tracking-wider">
                PROFESSIONAL MOUNTING SOLUTIONS
              </div>
            </div>
          </div>
          
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            Engineering excellence in industrial mounting systems. 
            <span className="block mt-2 text-slate-400">
              Quality • Reliability • Expert Support • Fast UK Delivery
            </span>
          </p>
          
          <div className="flex justify-center space-x-6 mb-12">
            <Link href="#" className="group p-3 bg-slate-800 rounded-full hover:bg-primary transition-all duration-300">
              <Linkedin className="h-6 w-6 text-slate-400 group-hover:text-white transition-colors" />
            </Link>
            <Link href="#" className="group p-3 bg-slate-800 rounded-full hover:bg-primary transition-all duration-300">
              <Twitter className="h-6 w-6 text-slate-400 group-hover:text-white transition-colors" />
            </Link>
            <Link href="#" className="group p-3 bg-slate-800 rounded-full hover:bg-primary transition-all duration-300">
              <Facebook className="h-6 w-6 text-slate-400 group-hover:text-white transition-colors" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12 text-center">
            <div>
              <h4 className="text-white font-semibold mb-2">Quality Assured</h4>
              <p className="text-slate-400 text-sm">Premium materials and precision engineering</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Expert Support</h4>
              <p className="text-slate-400 text-sm">Technical guidance and installation assistance</p>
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
              &copy; 2024 The Roof Mount Shop. All rights reserved.
            </p>
            <div className="text-slate-400 text-sm">
              <span className="block md:inline">Company no: 13489009</span>
              <span className="hidden md:inline mx-2">|</span>
              <span className="block md:inline">VAT no: 388187050</span>
              <span className="hidden md:inline mx-2">|</span>
              <span className="block md:inline font-medium text-primary">sales@roofmount.co.uk</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}