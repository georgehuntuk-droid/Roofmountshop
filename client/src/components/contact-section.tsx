import { Mail, Wrench, MapPin, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold text-navy mb-4">
            Trade & Bulk Enquiries
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Need a custom fabrication or bulk pricing for a large project? 
            Speak directly to our engineering team.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-white shadow-lg border-t-4 border-safety-orange">
            <CardContent className="p-12 text-center">
              <div className="mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-navy/10 rounded-full mb-6">
                  <Mail className="h-8 w-8 text-navy" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-navy mb-4">
                  Speak to Our Engineering Team
                </h3>
                <p className="text-slate-600 mb-8 text-lg">
                  Custom fabrication, bulk orders, and technical specifications. 
                  Direct manufacturer pricing with no middlemen.
                </p>
              </div>

              <div className="bg-navy/5 rounded-lg p-8 mb-8">
                <div className="text-center">
                  <p className="text-sm text-slate-500 uppercase tracking-wide font-semibold mb-2">
                    Email Our Engineering Team
                  </p>
                  <a 
                    href="mailto:sales@roofmountshop.co.uk"
                    className="group inline-flex items-center gap-2 text-3xl font-bold text-navy transition-colors duration-300 hover:text-safety-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety-orange focus-visible:ring-offset-4"
                  >
                    sales@roofmountshop.co.uk
                    <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="flex flex-col items-center">
                  <Wrench className="h-6 w-6 text-safety-orange mb-2" />
                  <span className="font-medium text-slate-800">Custom Fabrication</span>
                  <span className="text-sm text-slate-600">Bespoke solutions available</span>
                </div>
                <div className="flex flex-col items-center">
                  <MapPin className="h-6 w-6 text-safety-orange mb-2" />
                  <span className="font-medium text-slate-800">UK Wide Delivery</span>
                  <span className="text-sm text-slate-600">Fast nationwide dispatch</span>
                </div>
                <div className="flex flex-col items-center">
                  <Mail className="h-6 w-6 text-safety-orange mb-2" />
                  <span className="font-medium text-slate-800">Trade Pricing</span>
                  <span className="text-sm text-slate-600">Bulk order discounts</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}