import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@assets/image_1749130157937.png";

export default function Hero() {
  return (
    <section className="relative bg-slate-900 text-white overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{
          backgroundImage: `url('${heroImage}')`
        }}
      />
      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-800/60 to-transparent"></div>
      
      <div className="relative container mx-auto px-4 py-32 lg:py-40">
        <div className="max-w-3xl">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-primary/20 text-primary-foreground rounded-full text-sm font-semibold tracking-wide uppercase">
              Professional Grade Equipment
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            Industrial 
            <span className="text-primary block">Mounting Solutions</span>
          </h1>
          
          <p className="text-xl lg:text-2xl mb-10 text-slate-100 leading-relaxed max-w-2xl">
            Engineered roof mounting systems for demanding commercial and industrial applications. 
            <span className="text-slate-300 block mt-2">Premium materials • Expert engineering • Reliable performance</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <Button 
              asChild 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold"
            >
              <Link href="/products">View Products</Link>
            </Button>
            
            <Button 
              asChild 
              variant="outline" 
              size="lg"
              className="border-2 border-white text-white bg-transparent hover:bg-white hover:text-slate-900 px-8 py-4 text-lg font-semibold transition-all duration-300"
            >
              <Link href="#contact">Request Quote</Link>
            </Button>
          </div>
        </div>
      </div>
      
      {/* Bottom gradient for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent"></div>
    </section>
  );
}
