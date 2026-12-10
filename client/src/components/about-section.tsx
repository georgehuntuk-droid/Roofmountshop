import { Wrench, Factory, Shield, Award } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-navy mb-4">
              About RMS Engineering
            </h2>
            <div className="w-20 h-1 bg-safety-orange mx-auto mb-6"></div>
          </div>

          <div className="prose prose-slate max-w-none text-center mb-12">
            <p className="text-lg text-slate-700 leading-relaxed">
              RMS Engineering specialises in non-penetrating mounting solutions for the 
              Telecoms and ISP sectors. We design and fabricate our galvanised steel mounts 
              in-house to ensure industrial-grade quality.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-slate-50 hover:shadow-lg">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-navy/10 transition-colors duration-300 group-hover:bg-safety-orange/15">
                <Factory className="h-7 w-7 text-navy transition-transform duration-300 group-hover:scale-110 group-hover:text-safety-orange" />
              </div>
              <h3 className="font-heading font-semibold text-navy mb-2">UK Manufactured</h3>
              <p className="text-sm text-slate-600">
                All products designed and fabricated in the United Kingdom
              </p>
            </div>

            <div className="group rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-slate-50 hover:shadow-lg">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-navy/10 transition-colors duration-300 group-hover:bg-safety-orange/15">
                <Wrench className="h-7 w-7 text-navy transition-transform duration-300 group-hover:scale-110 group-hover:text-safety-orange" />
              </div>
              <h3 className="font-heading font-semibold text-navy mb-2">In-House Engineering</h3>
              <p className="text-sm text-slate-600">
                Bespoke fabrication and custom solutions available
              </p>
            </div>

            <div className="group rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-slate-50 hover:shadow-lg">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-navy/10 transition-colors duration-300 group-hover:bg-safety-orange/15">
                <Shield className="h-7 w-7 text-navy transition-transform duration-300 group-hover:scale-110 group-hover:text-safety-orange" />
              </div>
              <h3 className="font-heading font-semibold text-navy mb-2">Industrial Quality</h3>
              <p className="text-sm text-slate-600">
                Hot-dip galvanised to BS EN ISO 1461 for durability
              </p>
            </div>

            <div className="group rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-slate-50 hover:shadow-lg">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-navy/10 transition-colors duration-300 group-hover:bg-safety-orange/15">
                <Award className="h-7 w-7 text-navy transition-transform duration-300 group-hover:scale-110 group-hover:text-safety-orange" />
              </div>
              <h3 className="font-heading font-semibold text-navy mb-2">Material Traceability</h3>
              <p className="text-sm text-slate-600">
                Full traceability on all S355 structural grade steel components
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}