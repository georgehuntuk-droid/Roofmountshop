import Header from "@/components/header";
import Footer from "@/components/footer";
import { useSEO } from "@/hooks/useSEO";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Award, Users, Zap, Shield, Clock } from "lucide-react";
import { Link } from "wouter";

export default function About() {
  useSEO({
    title: "About The Roof Mount Shop - Professional Mounting Solutions | UK Leader",
    description: "Learn about The Roof Mount Shop, the UK's leading supplier of professional roof mounting systems. Our story, mission, and commitment to quality mounting solutions.",
    keywords: "about roof mount shop, professional mounting company UK, roof mounting specialists, industrial mounting solutions, company history",
    ogTitle: "About The Roof Mount Shop - UK's Leading Mounting Solutions Provider",
    ogDescription: "Discover our story as the UK's premier supplier of professional roof mounting systems with over a decade of industry experience.",
    canonicalUrl: "https://roofmount.co.uk/about"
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
                About The Roof Mount Shop
              </h1>
              <p className="text-xl text-slate-300 mb-8">
                The UK's trusted partner for professional roof mounting solutions. 
                We've been helping businesses achieve secure, reliable installations for over a decade.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  <Award className="w-5 h-5 mr-2" />
                  Industry Leader
                </Badge>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  <Shield className="w-5 h-5 mr-2" />
                  Quality Assured
                </Badge>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  <Users className="w-5 h-5 mr-2" />
                  Expert Support
                </Badge>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-16">
          {/* Our Story */}
          <section className="mb-16">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Story</h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  From humble beginnings to becoming the UK's leading supplier of professional mounting solutions
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <p className="text-slate-700 mb-4 leading-relaxed">
                    The Roof Mount Shop was founded with a simple mission: to provide the most reliable, 
                    professional-grade mounting solutions for businesses across the UK. What started as a 
                    small engineering company has grown into the nation's premier supplier of roof mounting systems.
                  </p>
                  <p className="text-slate-700 mb-4 leading-relaxed">
                    Our journey began when we recognized the need for high-quality, non-penetrating mounting 
                    solutions that wouldn't damage roofs while providing maximum stability and load capacity. 
                    Today, we serve industries from telecommunications to security, helping thousands of 
                    installations stay secure and weather-resistant.
                  </p>
                </div>
                <Card className="bg-white shadow-lg">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold text-slate-900 mb-6">Why Choose Us</h3>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">No-penetration design protects your roof</span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">Professional-grade engineering and materials</span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">Complete installation kits with all hardware</span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">Expert technical support and guidance</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Mission & Values */}
          <section className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Mission & Values</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Committed to excellence, innovation, and customer success
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Shield className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Quality First</h3>
                  <p className="text-slate-600 leading-relaxed">
                    We never compromise on quality. Every product is engineered to the highest standards 
                    and rigorously tested for durability and performance.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Customer Success</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Your success is our success. We provide expert guidance, comprehensive support, 
                    and solutions tailored to your specific requirements.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-white shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Zap className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Innovation</h3>
                  <p className="text-slate-600 leading-relaxed">
                    We continuously innovate and improve our products, staying ahead of industry trends 
                    and customer needs with cutting-edge solutions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* What We Do */}
          <section className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">What We Do</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Comprehensive mounting solutions for diverse industrial and commercial applications
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="font-semibold text-slate-900 mb-2">Telecommunications</h3>
                <p className="text-slate-600 text-sm">
                  Antenna and satellite dish mounting systems for telecom installations
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="font-semibold text-slate-900 mb-2">Security Systems</h3>
                <p className="text-slate-600 text-sm">
                  Camera and monitoring equipment mounting for security applications
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="font-semibold text-slate-900 mb-2">Commercial Buildings</h3>
                <p className="text-slate-600 text-sm">
                  Professional mounting solutions for commercial and industrial facilities
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="font-semibold text-slate-900 mb-2">Custom Solutions</h3>
                <p className="text-slate-600 text-sm">
                  Bespoke mounting systems designed for specific project requirements
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="font-semibold text-slate-900 mb-2">Technical Support</h3>
                <p className="text-slate-600 text-sm">
                  Expert consultation and installation guidance from our technical team
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="font-semibold text-slate-900 mb-2">Training & Education</h3>
                <p className="text-slate-600 text-sm">
                  Installation training and best practices for optimal system performance
                </p>
              </div>
            </div>
          </section>

          {/* Contact CTA */}
          <section className="text-center">
            <Card className="bg-gradient-to-r from-slate-800 to-slate-700 text-white">
              <CardContent className="p-12">
                <Clock className="w-12 h-12 mx-auto mb-6 text-blue-300" />
                <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
                <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                  Our technical team is ready to help you find the perfect mounting solution 
                  for your specific requirements.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link 
                    href="/contact" 
                    className="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                    data-testid="button-get-quote"
                  >
                    Get Expert Quote
                  </Link>
                  <a 
                    href="mailto:sales@roofmount.co.uk" 
                    className="inline-flex items-center justify-center px-8 py-3 bg-white text-slate-800 font-semibold rounded-lg hover:bg-slate-100 transition-colors"
                    data-testid="button-email-direct"
                  >
                    Email Us Directly
                  </a>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
      
      <Footer />
    </>
  );
}