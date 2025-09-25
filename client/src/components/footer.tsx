import { Link } from "wouter";
import { Settings, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center text-xl font-bold text-white mb-4">
            <Settings className="h-6 w-6 mr-2 text-primary" />
            The Roof Mount Shop
          </div>
          <p className="text-slate-400 mb-6">
            Professional mounting solutions for industrial and commercial applications. 
            Quality, reliability, and expert support.
          </p>
          <div className="flex justify-center space-x-4 mb-8">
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
        
        <div className="border-t border-slate-700 pt-8 text-center">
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