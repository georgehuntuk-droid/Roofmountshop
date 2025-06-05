import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="relative bg-slate-800 text-white">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600')"
        }}
      />
      <div className="relative container mx-auto px-4 py-24">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold mb-6">
            Professional Mounting Solutions
          </h1>
          <p className="text-xl mb-8 text-slate-200">
            Specialized in roof mounts, corner mounts, and mini mount systems for 
            industrial and commercial applications. Quality engineering meets reliable performance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href="/products">View Products</Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-slate-800"
            >
              <Link href="/contact">Request Quote</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
