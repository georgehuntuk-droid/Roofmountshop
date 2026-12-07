import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useSEO } from "@/hooks/useSEO";
import { CheckCircle, ArrowRight, Shield, Zap, Wind, Wrench } from "lucide-react";

import miniMountImage from "@assets/Generated_Image_November_25_2025_-_4_08AM_1764036937860.jpeg";

export default function StarlinkRoofMounts() {
  useSEO({
    title: "Starlink Roof Mounts - Non-Penetrating Satellite Mounts | The Roof Mount Shop",
    description: "Purpose-built non-penetrating roof mounts for Starlink satellite dishes. No drilling, no roof damage. Galvanised steel, ballasted design. UK manufactured and shipped direct.",
    keywords: "starlink roof mount, starlink dish mount, starlink flat roof mount, non-penetrating starlink mount, starlink antenna mount, satellite roof mount UK",
    canonicalUrl: "https://www.roofmountshop.co.uk/solutions/starlink-roof-mounts",
    ogTitle: "Starlink Roof Mounts - Non-Penetrating | The Roof Mount Shop",
    ogDescription: "Purpose-built non-penetrating roof mounts for Starlink satellite dishes. No drilling required. UK manufactured.",
    ogUrl: "https://www.roofmountshop.co.uk/solutions/starlink-roof-mounts"
  });

  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50">
        {/* Hero Section */}
        <section className="bg-slate-100 border-b border-slate-200 py-20">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-safety-orange text-white hover:bg-safety-orange/90 text-sm px-4 py-1">
                  High Demand Solution
                </Badge>
                <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-6 leading-tight text-navy">
                  Starlink Roof Mounts
                </h1>
                <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                  Non-penetrating, ballasted roof mounts designed for Starlink satellite dishes. 
                  Install on flat roofs without drilling a single hole. Protect your roof membrane 
                  and maintain your building warranty.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/product/compact-mini-mount-kit">
                    <Button size="lg" className="bg-safety-orange hover:bg-safety-orange/90 text-white font-semibold text-lg px-8 py-6">
                      View RMS-MINI Mount
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/products">
                    <Button size="lg" variant="outline" className="border-navy text-navy hover:bg-navy/10 font-semibold text-lg px-8 py-6">
                      All Products
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="hidden lg:block">
                <img
                  src={miniMountImage}
                  alt="RMS-MINI compact roof mount ideal for Starlink satellite dish installations"
                  className="rounded-xl shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Why Starlink Needs a Proper Mount */}
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-navy mb-6">
                Why Starlink Needs a Dedicated Roof Mount
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Starlink dishes require a clear, unobstructed view of the sky. Flat roofs are the 
                ideal location, but drilling into a commercial roof membrane creates leak paths and 
                voids your roof warranty. A non-penetrating mount solves both problems.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-7 w-7 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-3">Protects Roof Warranty</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Zero penetration means zero risk to your flat roof membrane. No drilling, no sealants, 
                    no voided warranties.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-7 w-7 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-3">Quick Installation</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    The RMS-MINI assembles in under 30 minutes with basic hand tools. No specialist 
                    roofing contractors required.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Wind className="h-7 w-7 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-3">Wind Rated</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Ballasted design withstands UK wind conditions. Concrete block ballast keeps the 
                    mount secure without fixings.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Wrench className="h-7 w-7 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-3">Relocatable</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Need to move your Starlink dish? Simply lift, move, and re-ballast. No damage 
                    left behind on the roof surface.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* The Problem / Solution Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="font-heading text-3xl font-bold text-navy mb-6">
                  The Problem with Standard Starlink Mounts
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-lg mt-0.5">✗</span>
                    <p className="text-slate-700">Standard pole mounts require drilling into the roof structure, creating potential leak points</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-lg mt-0.5">✗</span>
                    <p className="text-slate-700">Wall-mounted brackets place the dish too low, obstructing the satellite signal</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-lg mt-0.5">✗</span>
                    <p className="text-slate-700">DIY solutions using sandbags or timber frames are not rated for UK wind conditions</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-lg mt-0.5">✗</span>
                    <p className="text-slate-700">Penetrating the roof membrane voids the manufacturer warranty on flat roof systems</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-heading text-3xl font-bold text-navy mb-6">
                  The RMS Solution
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-700">Hot-dip galvanised steel frame sits on protective foam pads — zero roof penetration</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-700">Compact RMS-MINI design fits tight roof spaces and lightweight dish installations</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-700">Ballasted with standard concrete blocks — rated for typical UK wind loading</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-700">Galvanised to BS EN ISO 1461 — built to last in UK weather conditions</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-700">Suitable for Starlink Standard, Starlink Business, and similar flat-panel satellite antennas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recommended Product */}
        <section className="py-20 bg-slate-100">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-navy mb-4">
                Recommended for Starlink
              </h2>
              <p className="text-lg text-slate-600">
                Our compact RMS-MINI is the ideal mount for Starlink and lightweight satellite dishes.
              </p>
            </div>

            <Card className="max-w-3xl mx-auto border-0 shadow-xl overflow-hidden">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2">
                  <div className="bg-slate-50 p-8 flex items-center justify-center">
                    <img src={miniMountImage} alt="RMS-MINI Compact Roof Mount" className="w-full max-w-sm rounded-lg" />
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <Badge className="w-fit mb-3 bg-green-600 text-white">In Stock</Badge>
                    <h3 className="font-heading text-2xl font-bold text-navy mb-2">RMS-MINI</h3>
                    <p className="text-sm text-slate-500 mb-4">Compact Mini Roof Mount (Low Profile)</p>
                    <ul className="space-y-2 mb-6 text-sm text-slate-700">
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> Compact rectangular footprint</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> 2x standard ballast blocks</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> 95kg frame weight</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> Galvanised to BS EN ISO 1461</li>
                    </ul>
                    <p className="text-lg font-medium text-navy mb-6">Price on Application — Request a Quote</p>
                    <Link href="/product/compact-mini-mount-kit">
                      <Button className="w-full bg-safety-orange hover:bg-safety-orange/90 text-white font-semibold py-6 text-lg">
                        View Product Details
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ Section for SEO */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="font-heading text-3xl font-bold text-navy mb-12 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-8">
              <div>
                <h3 className="font-heading text-lg font-semibold text-navy mb-3">
                  Can I mount a Starlink dish on a flat roof without drilling?
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  Yes. Our non-penetrating roof mounts use ballast weight (concrete blocks) to secure the 
                  mount to the roof surface. No drilling, no bolts, no adhesives. The mount sits on protective 
                  foam pads that prevent damage to the roof membrane.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-navy mb-3">
                  Which RMS mount fits a Starlink dish?
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  The RMS-MINI is our recommended mount for Starlink Standard and Starlink Business dishes. 
                  Its compact, low-profile design is purpose-built for lightweight flat-panel satellite antennas. 
                  For heavier installations or multiple dishes, the RMS-125 offers a larger footprint with 
                  higher load capacity.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-navy mb-3">
                  Will the mount blow over in strong winds?
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  When properly ballasted with the recommended concrete blocks, our mounts are designed to 
                  withstand typical UK wind conditions. The ballast weight required depends on your specific 
                  location, roof height, and local wind exposure. We recommend consulting a structural engineer 
                  for exposed or high-altitude sites.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-navy mb-3">
                  How long does the mount last outdoors?
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  All RMS mounts are hot-dip galvanised to BS EN ISO 1461, providing decades of corrosion 
                  protection in UK weather conditions. This is the same galvanisation standard used on motorway 
                  barriers and electrical transmission towers.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
