import { Mail, Phone, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Request a Quote
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Get professional advice and competitive pricing for your mounting requirements.
            Contact us directly for fast, expert service.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-white shadow-lg">
            <CardContent className="p-12 text-center">
              <div className="mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                  <Mail className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-4">
                  Contact Us for Your Quote
                </h3>
                <p className="text-slate-600 mb-8 text-lg">
                  Professional mounting solutions with expert guidance and competitive pricing.
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-8 mb-8">
                <div className="text-center">
                  <p className="text-sm text-slate-500 uppercase tracking-wide font-semibold mb-2">
                    Email Us For Quotes
                  </p>
                  <a 
                    href="mailto:sales@roofmount.co.uk" 
                    className="text-3xl font-bold text-primary hover:text-primary/80 transition-colors"
                  >
                    sales@roofmount.co.uk
                  </a>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div className="flex flex-col items-center">
                  <Phone className="h-6 w-6 text-primary mb-2" />
                  <span className="font-medium text-slate-800">Fast Response</span>
                  <span className="text-sm text-slate-600">Within 24 hours</span>
                </div>
                <div className="flex flex-col items-center">
                  <MapPin className="h-6 w-6 text-primary mb-2" />
                  <span className="font-medium text-slate-800">UK Coverage</span>
                  <span className="text-sm text-slate-600">Nationwide delivery</span>
                </div>
                <div className="flex flex-col items-center">
                  <Mail className="h-6 w-6 text-primary mb-2" />
                  <span className="font-medium text-slate-800">Expert Support</span>
                  <span className="text-sm text-slate-600">Professional guidance</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}