import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ShieldCheck, Shield, Truck } from "lucide-react";
import QuoteRequestForm from "@/components/quote-request-form";
import heroImage from "@assets/image_1749130157937.png";

export default function Hero() {
  return (
    <section className="group relative bg-navy text-white overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40 transition-transform duration-1000 ease-out group-hover:scale-105"
        style={{
          backgroundImage: `url('${heroImage}')`
        }}
      />
      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-transparent"></div>
      
      <div className="relative container mx-auto px-4 py-28 lg:py-36">
        <div className="max-w-4xl">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-safety-orange text-white rounded-full text-sm font-semibold tracking-wide uppercase transition-transform duration-300 hover:scale-105">
              Direct from Manufacturer
            </span>
          </div>
          
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight">
            Precision-Engineered NPRM Roof Mounts
            <span className="text-safety-orange block">for UK Telecom & Satellite</span>
          </h1>
          
          <p className="text-xl lg:text-2xl mb-8 text-slate-200 leading-relaxed max-w-3xl font-body">
            Non-penetrating roof mount systems with full material traceability. S355 structural grade steel, galvanised to BS EN ISO 1461.
            <span className="text-slate-300 block mt-2">Trusted by telecoms riggers and installation contractors across the UK.</span>
          </p>
          
          {/* Key Benefits */}
          <div className="grid sm:grid-cols-3 gap-6 mb-10">
            <div className="group/benefit flex items-center gap-3 bg-white/10 rounded-lg px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white/15 hover:shadow-lg hover:shadow-black/10">
              <ShieldCheck className="h-8 w-8 text-safety-orange flex-shrink-0 transition-transform duration-300 group-hover/benefit:scale-110" />
              <div>
                <span className="font-semibold block text-white">No Drilling Required</span>
                <span className="text-sm text-slate-300">Protects Roof Warranty</span>
              </div>
            </div>
            <div className="group/benefit flex items-center gap-3 bg-white/10 rounded-lg px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white/15 hover:shadow-lg hover:shadow-black/10">
              <Shield className="h-8 w-8 text-safety-orange flex-shrink-0 transition-transform duration-300 group-hover/benefit:scale-110" />
              <div>
                <span className="font-semibold block text-white">Material Traceability</span>
                <span className="text-sm text-slate-300">S355 Structural Steel</span>
              </div>
            </div>
            <div className="group/benefit flex items-center gap-3 bg-white/10 rounded-lg px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white/15 hover:shadow-lg hover:shadow-black/10">
              <Truck className="h-8 w-8 text-safety-orange flex-shrink-0 transition-transform duration-300 group-hover/benefit:scale-110" />
              <div>
                <span className="font-semibold block text-white">In Stock</span>
                <span className="text-sm text-slate-300">Fast UK Delivery</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <Button 
              asChild 
              size="lg"
              className="bg-safety-orange hover:bg-safety-orange/90 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/20"
            >
              <Link href="/products">View Products</Link>
            </Button>
            
            <QuoteRequestForm trigger={<Button variant="outline" size="lg" className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-navy px-8 py-4 text-lg font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/20">Request Technical Quote</Button>} />
          </div>
        </div>
      </div>
      
      {/* Bottom gradient for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent"></div>
    </section>
  );
}
