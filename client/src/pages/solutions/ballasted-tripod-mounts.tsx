import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useSEO } from "@/hooks/useSEO";
import { CheckCircle, ArrowRight, Layers, Weight, Ruler, RotateCcw } from "lucide-react";

import roofMount125Image from "@assets/Generated_Image_November_25_2025_-_3_42AM_1764036937861.jpeg";
import roofMount25mImage from "@assets/Generated_Image_November_25_2025_-_2_06AM_1764030714520.jpeg";
import miniMountImage from "@assets/Generated_Image_November_25_2025_-_4_08AM_1764036937860.jpeg";

export default function BallastedTripodMounts() {
  useSEO({
    title: "Ballasted Tripod Roof Mounts - Non-Penetrating Antenna Mounts | The Roof Mount Shop",
    description: "Ballasted non-penetrating tripod roof mounts for antennas, satellite dishes, and telecoms equipment. No drilling required. Hot-dip galvanised steel. UK manufactured.",
    keywords: "ballasted roof mount, tripod roof mount, non-penetrating tripod, antenna tripod mount, flat roof antenna mount, ballast mount UK, roof tripod stand",
    canonicalUrl: "https://roofmount.co.uk/solutions/ballasted-tripod-mounts",
    ogTitle: "Ballasted Tripod Roof Mounts | The Roof Mount Shop",
    ogDescription: "Non-penetrating ballasted roof mounts for antennas and telecoms. Hot-dip galvanised steel. UK manufactured.",
    ogUrl: "https://roofmount.co.uk/solutions/ballasted-tripod-mounts"
  });

  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50">
        {/* Hero */}
        <section className="bg-slate-100 border-b border-slate-200 py-20">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-safety-orange text-white hover:bg-safety-orange/90 text-sm px-4 py-1">
                  Industry Standard
                </Badge>
                <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-6 leading-tight text-navy">
                  Ballasted Tripod Roof Mounts
                </h1>
                <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                  The go-to solution for riggers and installers across the UK. Non-penetrating, 
                  ballast-weighted roof mounts that secure antennas and telecoms equipment to flat 
                  roofs without a single bolt hole.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/products">
                    <Button size="lg" className="bg-safety-orange hover:bg-safety-orange/90 text-white font-semibold text-lg px-8 py-6">
                      View All Mounts
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="hidden lg:block">
                <img
                  src={roofMount125Image}
                  alt="RMS ballasted roof mount system with concrete block ballast"
                  className="rounded-xl shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-navy mb-6">
                How Ballasted Mounts Work
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                A ballasted roof mount uses dead weight — typically concrete blocks or slabs — instead 
                of mechanical fixings to resist wind uplift and overturning forces. The mount frame sits 
                on protective pads that distribute the load across the roof surface without penetrating 
                the membrane.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Layers className="h-7 w-7 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-2">Step 1</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Place protective foam pads on the flat roof surface to cushion and distribute load.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Ruler className="h-7 w-7 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-2">Step 2</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Assemble the galvanised steel frame and mast on the pads. Bolt sections together 
                    using the included fixings.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Weight className="h-7 w-7 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-2">Step 3</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Load concrete blocks onto the integral ballast trays. Block quantity depends on 
                    local wind loading requirements.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <RotateCcw className="h-7 w-7 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-2">Step 4</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Mount your antenna or equipment to the mast. Fully relocatable — remove 
                    ballast and lift off when no longer needed.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Ballasted */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-heading text-3xl font-bold text-navy mb-6">
                  Why Choose Ballasted Over Fixed Mounts?
                </h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1">No Roof Penetrations</h4>
                      <p className="text-slate-600 text-sm">Eliminates the risk of water ingress and protects the roof membrane warranty from day one.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1">No Structural Survey Needed</h4>
                      <p className="text-slate-600 text-sm">Unlike fixed mounts, ballasted systems don't require structural analysis of the roof deck in most cases.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1">Faster Installation</h4>
                      <p className="text-slate-600 text-sm">No hot works permit, no drilling, no sealant curing time. Install and ballast in a single site visit.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1">Fully Relocatable</h4>
                      <p className="text-slate-600 text-sm">Equipment or site moves? Remove the ballast and lift the mount off. No repair work to the roof.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-1">Lower Total Cost</h4>
                      <p className="text-slate-600 text-sm">No specialist roofing contractors. No reinstatement costs at end of lease. Lower total cost of ownership.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <img src={roofMount25mImage} alt="Ballasted tripod mount with stays and mast" className="rounded-xl shadow-xl w-full" />
              </div>
            </div>
          </div>
        </section>

        {/* Full Range */}
        <section className="py-20 bg-slate-100">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <h2 className="font-heading text-3xl font-bold text-navy mb-4 text-center">
              Our Full Range
            </h2>
            <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">
              Three mount sizes to cover every application, from compact Starlink dishes to 
              heavy-duty telecom masts.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-0 shadow-xl overflow-hidden">
                <div className="bg-slate-50 p-6">
                  <img src={miniMountImage} alt="RMS-MINI" className="w-full rounded-lg" />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading text-lg font-bold text-navy mb-1">RMS-MINI</h3>
                  <p className="text-sm text-slate-500 mb-3">Compact Low Profile</p>
                  <ul className="space-y-1 mb-4 text-sm text-slate-600">
                    <li>• Rectangular compact footprint</li>
                    <li>• 2x ballast blocks</li>
                    <li>• 95kg load capacity</li>
                  </ul>
                  <p className="text-sm font-medium text-navy mb-4">Price on Application</p>
                  <Link href="/product/compact-mini-mount-kit">
                    <Button className="w-full bg-safety-orange hover:bg-safety-orange/90 text-white" size="sm">
                      View Details <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl overflow-hidden ring-2 ring-safety-orange">
                <div className="bg-slate-50 p-6">
                  <img src={roofMount125Image} alt="RMS-125" className="w-full rounded-lg" />
                </div>
                <CardContent className="p-6">
                  <Badge className="mb-2 bg-safety-orange text-white">Most Popular</Badge>
                  <h3 className="font-heading text-lg font-bold text-navy mb-1">RMS-125</h3>
                  <p className="text-sm text-slate-500 mb-3">Standard 1.25m</p>
                  <ul className="space-y-1 mb-4 text-sm text-slate-600">
                    <li>• 1200x1200mm square footprint</li>
                    <li>• 4x ballast blocks</li>
                    <li>• 123kg load capacity</li>
                  </ul>
                  <p className="text-sm font-medium text-navy mb-4">Price on Application</p>
                  <Link href="/product/professional-125m-roof-mount-kit">
                    <Button className="w-full bg-safety-orange hover:bg-safety-orange/90 text-white" size="sm">
                      View Details <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl overflow-hidden">
                <div className="bg-slate-50 p-6">
                  <img src={roofMount25mImage} alt="RMS-250" className="w-full rounded-lg" />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading text-lg font-bold text-navy mb-1">RMS-250</h3>
                  <p className="text-sm text-slate-500 mb-3">Heavy Duty 2.5m</p>
                  <ul className="space-y-1 mb-4 text-sm text-slate-600">
                    <li>• 1200x1200mm square footprint</li>
                    <li>• 4x ballast blocks</li>
                    <li>• 174kg load capacity</li>
                  </ul>
                  <p className="text-sm font-medium text-navy mb-4">Price on Application</p>
                  <Link href="/product/professional-25m-roof-mount-kit">
                    <Button className="w-full bg-safety-orange hover:bg-safety-orange/90 text-white" size="sm">
                      View Details <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="font-heading text-3xl font-bold text-navy mb-12 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-8">
              <div>
                <h3 className="font-heading text-lg font-semibold text-navy mb-3">
                  What type of ballast do I need?
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  Standard concrete blocks or paving slabs are used as ballast. The exact weight and number 
                  of blocks depends on your equipment wind load, roof height, and local wind exposure. 
                  Ballast is not included with the mount and should be sourced locally to reduce shipping costs.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-navy mb-3">
                  Will the mount damage my flat roof?
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  No. The mount frame sits on extruded polystyrene foam pads that distribute the load 
                  and prevent point-loading on the membrane. The foam pads also prevent abrasion from 
                  the steel frame. There are no fixings, adhesives, or penetrations into the roof surface.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-navy mb-3">
                  How many people are needed to install?
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  Two people can assemble and ballast an RMS mount in under an hour. The frame components 
                  are designed to be carried to the roof by hand — no crane or lifting equipment required 
                  for the mount itself. Ballast blocks may require a hoist depending on roof access.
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
