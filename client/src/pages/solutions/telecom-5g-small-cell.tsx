import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useSEO } from "@/hooks/useSEO";
import { CheckCircle, ArrowRight, Radio, Building2, ShieldCheck, Gauge } from "lucide-react";

import roofMount25mImage from "@assets/Generated_Image_November_25_2025_-_2_06AM_1764030714520.jpeg";
import roofMount125Image from "@assets/Generated_Image_November_25_2025_-_3_42AM_1764036937861.jpeg";

export default function Telecom5gSmallCell() {
  useSEO({
    title: "Telecom & 5G Small Cell Roof Mounts - Non-Penetrating | The Roof Mount Shop",
    description: "Heavy-duty non-penetrating roof mounts for 5G small cells, telecom antennas, and wireless infrastructure. Galvanised steel, UK manufactured. Designed for MNO and ISP deployments.",
    keywords: "5G small cell mount, telecom roof mount, non-penetrating antenna mount, small cell installation, wireless infrastructure mount, MNO roof mount, ISP antenna mount, 5G deployment UK",
    canonicalUrl: "https://www.roofmountshop.co.uk/solutions/telecom-5g-small-cell",
    ogTitle: "Telecom & 5G Small Cell Roof Mounts | The Roof Mount Shop",
    ogDescription: "Heavy-duty non-penetrating roof mounts for 5G small cells and telecom antennas. UK manufactured. Galvanised to BS EN ISO 1461.",
    ogUrl: "https://www.roofmountshop.co.uk/solutions/telecom-5g-small-cell"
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
                  High Value Sector
                </Badge>
                <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-6 leading-tight text-navy">
                  Telecom & 5G Small Cell Roof Mounts
                </h1>
                <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                  Heavy-duty, non-penetrating roof mounting systems engineered for the UK telecoms industry. 
                  Deploy 5G small cells, sector antennas, and wireless backhaul equipment on flat roofs 
                  without structural modifications.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/product/professional-25m-roof-mount-kit">
                    <Button size="lg" className="bg-safety-orange hover:bg-safety-orange/90 text-white font-semibold text-lg px-8 py-6">
                      View RMS-250 Heavy Duty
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
                  src={roofMount25mImage}
                  alt="RMS-250 heavy duty roof mount for telecom and 5G small cell installations"
                  className="rounded-xl shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Industry Context */}
        <section className="py-20">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-navy mb-6">
                Built for UK Telecom Deployments
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                The rollout of 5G and densification of wireless networks requires thousands of new 
                antenna sites across the UK. Rooftops are prime real estate — but building owners 
                and landlords demand zero-penetration installations that protect their roof membrane 
                and building warranty.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Radio className="h-7 w-7 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-3">5G Small Cells</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Support 5G small cell radios, mmWave panels, and integrated antenna units. 
                    Heavy-duty S355 steel construction weighing up to 174kg.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Building2 className="h-7 w-7 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-3">Landlord Approved</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Non-penetrating design satisfies landlord requirements and building management 
                    companies. No structural survey required.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck className="h-7 w-7 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-3">Standards Compliant</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Galvanised to BS EN ISO 1461. Designed to support equipment in accordance with 
                    standard telecom deployment practices.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Gauge className="h-7 w-7 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-3">Rapid Deployment</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Flat-pack delivery. Two-person assembly on site. No crane, no hot works, 
                    no roof penetration permit needed.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <h2 className="font-heading text-3xl font-bold text-navy mb-12 text-center">
              Telecom Applications
            </h2>
            <div className="grid lg:grid-cols-3 gap-8">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <h3 className="font-heading text-xl font-semibold text-navy mb-4">5G Small Cell Sites</h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    Mount 5G small cell radios and integrated antennas on commercial rooftops. The RMS-250 
                    provides a 2.5m mast height for optimal signal propagation while the ballasted base 
                    eliminates the need for roof penetrations.
                  </p>
                  <p className="text-sm text-slate-500">Recommended: RMS-250 Heavy Duty</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <h3 className="font-heading text-xl font-semibold text-navy mb-4">Wireless ISP (WISP) Links</h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    Point-to-point and point-to-multipoint wireless links for ISP backhaul and last-mile 
                    delivery. Our mounts support sector antennas, dish antennas, and CPE equipment at 
                    heights up to 2.5m above the roof line.
                  </p>
                  <p className="text-sm text-slate-500">Recommended: RMS-125 or RMS-250</p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8">
                  <h3 className="font-heading text-xl font-semibold text-navy mb-4">Private LTE / CBRS</h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    Enterprise private networks, warehouse connectivity, and campus-wide wireless coverage. 
                    Deploy CBRS radios and private LTE base stations on warehouse and office rooftops 
                    with zero structural impact.
                  </p>
                  <p className="text-sm text-slate-500">Recommended: RMS-125 Standard</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Product Recommendations */}
        <section className="py-20 bg-slate-100">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <h2 className="font-heading text-3xl font-bold text-navy mb-12 text-center">
              Recommended Mounts for Telecom
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="border-0 shadow-xl overflow-hidden">
                <div className="bg-slate-50 p-6">
                  <img src={roofMount25mImage} alt="RMS-250 Heavy Duty Mount" className="w-full rounded-lg" />
                </div>
                <CardContent className="p-6">
                  <Badge className="mb-3 bg-safety-orange text-white">Best for 5G</Badge>
                  <h3 className="font-heading text-xl font-bold text-navy mb-2">RMS-250 Heavy Duty</h3>
                  <p className="text-sm text-slate-600 mb-4">2.5m mast height, 174kg frame weight, 1200x1200mm footprint</p>
                  <p className="text-sm font-medium text-navy mb-4">Price on Application</p>
                  <Link href="/product/professional-25m-roof-mount-kit">
                    <Button className="w-full bg-safety-orange hover:bg-safety-orange/90 text-white">
                      View Details <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-xl overflow-hidden">
                <div className="bg-slate-50 p-6">
                  <img src={roofMount125Image} alt="RMS-125 Standard Mount" className="w-full rounded-lg" />
                </div>
                <CardContent className="p-6">
                  <Badge className="mb-3 bg-navy text-white">Versatile</Badge>
                  <h3 className="font-heading text-xl font-bold text-navy mb-2">RMS-125 Standard</h3>
                  <p className="text-sm text-slate-600 mb-4">1.25m mast height, 123kg frame weight, 1200x1200mm footprint</p>
                  <p className="text-sm font-medium text-navy mb-4">Price on Application</p>
                  <Link href="/product/professional-125m-roof-mount-kit">
                    <Button className="w-full bg-safety-orange hover:bg-safety-orange/90 text-white">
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
                  What is the maximum equipment load these mounts can support?
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  The RMS-250 weighs 174kg and provides a robust, heavy-duty platform for most 5G small cell 
                  radios, sector antennas, and associated cabling. The RMS-125 weighs 123kg, 
                  ideal for lighter WISP and CPE installations.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-navy mb-3">
                  Do I need planning permission to install a telecom roof mount?
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  Planning requirements depend on the installation type, equipment size, and local authority 
                  regulations. Many small cell installations fall under permitted development rights. We 
                  recommend consulting with your planning team or local authority before installation.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-navy mb-3">
                  Can these mounts be used for temporary installations?
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  Yes. Because the mounts are non-penetrating and ballast-weighted, they can be installed 
                  and removed without any permanent modification to the roof. This makes them ideal for 
                  temporary event coverage, trial deployments, and pop-up network sites.
                </p>
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-navy mb-3">
                  Do you offer bulk pricing for multi-site rollouts?
                </h3>
                <p className="text-slate-700 leading-relaxed">
                  Yes. For MNO rollouts, WISP deployments, and orders of 10+ units, please contact 
                  us at sales@roofmountshop.co.uk for volume pricing and lead time information.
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
