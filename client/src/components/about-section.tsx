import { Wrench, Factory, Shield, Award } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-navy mb-4">
              About TRMS Manufacturing
            </h2>
            <div className="w-20 h-1 bg-safety-orange mx-auto mb-6"></div>
          </div>

          <div className="prose prose-slate max-w-none text-center mb-12">
            <p className="text-lg text-slate-700 leading-relaxed">
              Founded in 2019, The Roof Mount Shop (trading as TRMS Manufacturing) specialises 
              in non-penetrating mounting solutions for the Telecoms and ISP sectors. We design 
              and fabricate our galvanised steel mounts in-house to ensure industrial-grade quality.
            </p>
            <p className="text-sm text-slate-500 mt-4">
              UK Sole Trader • Established 2019
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-navy/10 rounded-full mb-4">
                <Factory className="h-7 w-7 text-navy" />
              </div>
              <h3 className="font-heading font-semibold text-navy mb-2">UK Manufactured</h3>
              <p className="text-sm text-slate-600">
                All products designed and fabricated in the United Kingdom
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-navy/10 rounded-full mb-4">
                <Wrench className="h-7 w-7 text-navy" />
              </div>
              <h3 className="font-heading font-semibold text-navy mb-2">In-House Engineering</h3>
              <p className="text-sm text-slate-600">
                Bespoke fabrication and custom solutions available
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-navy/10 rounded-full mb-4">
                <Shield className="h-7 w-7 text-navy" />
              </div>
              <h3 className="font-heading font-semibold text-navy mb-2">Industrial Quality</h3>
              <p className="text-sm text-slate-600">
                Hot-dip galvanised to BS EN ISO 1461 for durability
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-navy/10 rounded-full mb-4">
                <Award className="h-7 w-7 text-navy" />
              </div>
              <h3 className="font-heading font-semibold text-navy mb-2">Since 2019</h3>
              <p className="text-sm text-slate-600">
                Serving the UK Telecoms industry for over 5 years
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}