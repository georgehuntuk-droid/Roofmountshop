import Header from "@/components/header";
import Footer from "@/components/footer";
import ContactSection from "@/components/contact-section";
import { useSEO } from "@/hooks/useSEO";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Clock, MessageSquare } from "lucide-react";

export default function Contact() {
  useSEO({
    title: "Contact The Roof Mount Shop - Expert Mounting Solutions Support | UK",
    description: "Contact The Roof Mount Shop for expert advice on professional roof mounting systems. Get quotes, technical support, and professional guidance from our UK team.",
    keywords: "contact roof mount shop, mounting solutions support, technical advice UK, professional mounting quote, roof mounting consultation",
    ogTitle: "Contact The Roof Mount Shop - Professional Mounting Solutions UK",
    ogDescription: "Get expert advice and professional quotes for your roof mounting project. Contact our UK technical team for comprehensive support.",
    canonicalUrl: "https://roofmount.co.uk/contact"
  });

  return (
    <>
      <Header />
      
      <div className="min-h-screen bg-slate-50">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Contact Our Expert Team
              </h1>
              <p className="text-xl text-slate-300 mb-8">
                Ready to discuss your mounting project? Our technical specialists are here to help 
                you find the perfect solution for your specific requirements.
              </p>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-16">
          {/* Contact Information */}
          <section className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Get In Touch</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Multiple ways to reach our professional team for quotes, technical support, and project consultation
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Mail className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Email Sales</h3>
                  <p className="text-slate-600 mb-4">Get quotes and product information</p>
                  <a 
                    href="mailto:sales@roofmount.co.uk" 
                    className="text-blue-600 hover:text-blue-800 font-medium"
                    data-testid="link-email-sales"
                  >
                    sales@roofmount.co.uk
                  </a>
                </CardContent>
              </Card>
              
              <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Phone className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Phone Support</h3>
                  <p className="text-slate-600 mb-4">Speak directly with our experts</p>
                  <a 
                    href="tel:+441234567890" 
                    className="text-green-600 hover:text-green-800 font-medium"
                    data-testid="link-phone-support"
                  >
                    +44 (0) 123 456 7890
                  </a>
                </CardContent>
              </Card>
              
              <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Clock className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Business Hours</h3>
                  <p className="text-slate-600 mb-2">Monday - Friday</p>
                  <p className="text-purple-600 font-medium">8:00 AM - 6:00 PM GMT</p>
                </CardContent>
              </Card>
              
              <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <MessageSquare className="w-8 h-8 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Quick Response</h3>
                  <p className="text-slate-600 mb-2">Typical response time</p>
                  <p className="text-orange-600 font-medium">Within 24 hours</p>
                </CardContent>
              </Card>
            </div>

            {/* Additional Contact Information */}
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-white shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Technical Support</h3>
                  <div className="space-y-4">
                    <p className="text-slate-700 leading-relaxed">
                      Need technical assistance with product selection, installation guidance, or project planning? 
                      Our experienced engineers are available to provide expert consultation.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center text-slate-600">
                        <Mail className="w-4 h-4 mr-2 text-slate-400" />
                        <span className="text-sm">technical@roofmount.co.uk</span>
                      </div>
                      <div className="flex items-center text-slate-600">
                        <Clock className="w-4 h-4 mr-2 text-slate-400" />
                        <span className="text-sm">Mon-Fri: 8:00 AM - 6:00 PM GMT</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-white shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">Project Consultation</h3>
                  <div className="space-y-4">
                    <p className="text-slate-700 leading-relaxed">
                      Planning a large installation or need custom mounting solutions? 
                      Schedule a consultation with our project specialists for detailed planning and bulk pricing.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center text-slate-600">
                        <Phone className="w-4 h-4 mr-2 text-slate-400" />
                        <span className="text-sm">+44 (0) 123 456 7891</span>
                      </div>
                      <div className="flex items-center text-slate-600">
                        <Mail className="w-4 h-4 mr-2 text-slate-400" />
                        <span className="text-sm">projects@roofmount.co.uk</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Quick answers to common questions about our mounting solutions
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h3 className="font-semibold text-slate-900 mb-2">Do I need planning permission?</h3>
                  <p className="text-slate-600 text-sm">
                    Our non-penetrating systems typically don't require planning permission as they don't alter the roof structure. 
                    However, we recommend checking local regulations for your specific area.
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h3 className="font-semibold text-slate-900 mb-2">How long does installation take?</h3>
                  <p className="text-slate-600 text-sm">
                    Most installations can be completed in 2-4 hours depending on the system size. 
                    Our complete kits include all hardware and detailed instructions.
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h3 className="font-semibold text-slate-900 mb-2">What's the weight capacity?</h3>
                  <p className="text-slate-600 text-sm">
                    Our Professional kits support heavy-duty loads, while Compact kits are ideal for lighter equipment. 
                    Contact us for specific load calculations for your project.
                  </p>
                </div>
                
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <h3 className="font-semibold text-slate-900 mb-2">Do you offer delivery nationwide?</h3>
                  <p className="text-slate-600 text-sm">
                    Yes, we deliver across the UK with fast shipping options. 
                    Delivery times and costs vary by location - contact us for specific quotes.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Contact Form Section */}
        <ContactSection />
      </div>
      
      <Footer />
    </>
  );
}