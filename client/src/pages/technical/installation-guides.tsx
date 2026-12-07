import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useSEO } from "@/hooks/useSEO";
import { FileText, Download, ArrowRight, CheckCircle, AlertTriangle, HardHat, Wrench } from "lucide-react";

import roofMount125Image from "@assets/Generated_Image_November_25_2025_-_3_42AM_1764036937861.jpeg";
import roofMount25mImage from "@assets/Generated_Image_November_25_2025_-_2_06AM_1764030714520.jpeg";

export default function InstallationGuides() {
  useSEO({
    title: "Installation Guides - Roof Mount Assembly Instructions | The Roof Mount Shop",
    description: "Step-by-step installation guides for RMS non-penetrating roof mounts. Download assembly instructions for the RMS-125 and RMS-250. Safety guidance and best practices for flat roof installations.",
    keywords: "roof mount installation guide, non-penetrating mount assembly, RMS-125 instructions, RMS-250 assembly guide, flat roof antenna installation, roof mount setup guide",
    canonicalUrl: "https://www.roofmountshop.co.uk/technical/installation-guides",
    ogTitle: "Installation Guides | The Roof Mount Shop",
    ogDescription: "Download assembly instructions for RMS non-penetrating roof mounts. Step-by-step guides with safety information.",
    ogUrl: "https://www.roofmountshop.co.uk/technical/installation-guides"
  });

  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50">
        {/* Hero */}
        <section className="bg-slate-100 border-b border-slate-200 py-16">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="max-w-3xl">
              <Badge className="mb-4 bg-safety-orange text-white hover:bg-safety-orange/90 text-sm px-4 py-1">
                Technical Documentation
              </Badge>
              <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-6 text-navy">
                Installation Guides
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Step-by-step assembly instructions and safety guidance for all RMS non-penetrating 
                roof mounts. Download, print, and take to site.
              </p>
            </div>
          </div>
        </section>

        {/* Downloadable Guides */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <h2 className="font-heading text-3xl font-bold text-navy mb-12 text-center">
              Assembly Guides by Product
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="border-0 shadow-xl overflow-hidden">
                <div className="bg-slate-50 p-6">
                  <img src={roofMount125Image} alt="RMS-125 Standard Mount" className="w-full rounded-lg" />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading text-xl font-bold text-navy mb-2">
                    RMS-125 Assembly Guide
                  </h3>
                  <p className="text-sm text-slate-500 mb-2">1.25m Non-Penetrating Roof Mount (Standard)</p>
                  <p className="text-sm text-slate-600 mb-6">
                    Complete assembly instructions for the RMS-125 standard mount including frame 
                    assembly, mast installation, foam pad placement, and ballast loading.
                  </p>
                  <a href="/manual-125.html" target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-navy hover:bg-navy/90 text-white">
                      <Download className="mr-2 h-4 w-4" />
                      View Assembly Guide
                    </Button>
                  </a>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl overflow-hidden">
                <div className="bg-slate-50 p-6">
                  <img src={roofMount25mImage} alt="RMS-250 Heavy Duty Mount" className="w-full rounded-lg" />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading text-xl font-bold text-navy mb-2">
                    RMS-250 Assembly Guide
                  </h3>
                  <p className="text-sm text-slate-500 mb-2">2.5m Non-Penetrating Roof Mount (Heavy Duty)</p>
                  <p className="text-sm text-slate-600 mb-6">
                    Complete assembly instructions for the RMS-250 heavy duty mount including frame 
                    assembly, 2.5m mast with stays, foam pad placement, and ballast loading.
                  </p>
                  <a href="/manual-250.html" target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-navy hover:bg-navy/90 text-white">
                      <Download className="mr-2 h-4 w-4" />
                      View Assembly Guide
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* General Installation Procedure */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <h2 className="font-heading text-3xl font-bold text-navy mb-4 text-center">
              General Installation Procedure
            </h2>
            <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
              The following steps apply to all RMS non-penetrating roof mounts. Refer to the 
              product-specific assembly guide for detailed instructions.
            </p>

            <div className="max-w-3xl mx-auto">
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-navy rounded-full flex items-center justify-center text-white font-bold text-lg">
                    1
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-navy mb-2">Site Survey & Preparation</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Inspect the roof surface for damage, debris, and drainage obstacles. Confirm the 
                      installation location provides clear line-of-sight for the antenna. Check that the 
                      roof structure can support the combined weight of the mount, ballast, and equipment. 
                      Clear the area and mark the mount position.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-navy rounded-full flex items-center justify-center text-white font-bold text-lg">
                    2
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-navy mb-2">Place Protective Pads</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Position the extruded polystyrene foam pads on the roof membrane at the mount 
                      foot positions. These pads distribute the load and prevent the steel frame from 
                      abrading or puncturing the roof surface. Ensure the pads are correctly aligned 
                      and flat against the roof.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-navy rounded-full flex items-center justify-center text-white font-bold text-lg">
                    3
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-navy mb-2">Assemble the Frame</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Bolt the galvanised steel frame sections together on the foam pads. All fixings 
                      are included. Use a standard socket set or spanner. Ensure all bolts are tightened 
                      to finger-tight plus one full turn — do not over-torque.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-navy rounded-full flex items-center justify-center text-white font-bold text-lg">
                    4
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-navy mb-2">Install the Mast</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Insert the mast pole into the central bracket and secure with the provided 
                      U-bolts. For the RMS-250, attach the guy stays to the mast top and frame 
                      corners. Adjust the mast to vertical using a spirit level.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-navy rounded-full flex items-center justify-center text-white font-bold text-lg">
                    5
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-navy mb-2">Load Ballast</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Place concrete blocks or slabs onto the integral ballast trays. Distribute the 
                      weight evenly across all trays. The required ballast weight depends on your 
                      equipment, location, and wind exposure — refer to our 
                      <Link href="/technical/wind-loading-charts" className="text-safety-orange hover:underline ml-1">
                        wind loading guide
                      </Link> for reference values.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-navy rounded-full flex items-center justify-center text-white font-bold text-lg">
                    6
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-navy mb-2">Mount Equipment & Commission</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Attach your antenna, dish, or equipment to the mast using appropriate clamps 
                      and brackets (not included). Route cables down the mast and secure with cable 
                      ties. Perform a final check of all fixings, ballast placement, and mast alignment 
                      before commissioning the equipment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Safety Section */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <h2 className="font-heading text-3xl font-bold text-navy mb-12 text-center">
              Safety Guidance
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="border-0 shadow-lg border-t-4 border-t-amber-500">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <HardHat className="h-6 w-6 text-amber-600" />
                    <h3 className="font-heading text-lg font-semibold text-navy">Working at Height</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      All roof work must comply with the Work at Height Regulations 2005
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      Use appropriate fall protection — harness, guardrails, or safety nets as required
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      Never work on a roof alone. Minimum two persons for all rooftop installations
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      Do not work in high winds (sustained winds above 25 mph / 40 km/h)
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      Wear appropriate PPE: hard hat, safety boots, gloves, hi-vis vest
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg border-t-4 border-t-navy">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Wrench className="h-6 w-6 text-navy" />
                    <h3 className="font-heading text-lg font-semibold text-navy">Tools Required</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      Socket set or adjustable spanner (13mm, 17mm, 19mm typical)
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      Spirit level (600mm minimum)
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      Tape measure
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      Cable ties for cable management
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      Appropriate antenna/equipment mounting brackets and clamps
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-navy text-white">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="font-heading text-3xl font-bold mb-4">Need Technical Assistance?</h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              If you need help with installation planning, mount selection, or ballast calculations, 
              our technical team is here to help.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a 
                href="mailto:sales@roofmountshop.co.uk"
                className="inline-flex items-center px-8 py-4 bg-safety-orange hover:bg-safety-orange/90 text-white font-semibold rounded-lg text-lg transition-colors"
              >
                Contact Technical Support
              </a>
              <Link href="/technical/wind-loading-charts">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-semibold text-lg px-8 py-4">
                  Wind Loading Guide
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
