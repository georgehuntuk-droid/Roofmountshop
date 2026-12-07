import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useSEO } from "@/hooks/useSEO";
import { CheckCircle, ArrowRight, Shield, Zap, Target, FileText, Crosshair, Radio, Satellite, Camera } from "lucide-react";
import QuoteRequestForm from "@/components/quote-request-form";

export default function DefenceTactical() {
  useSEO({
    title: "Defence & Tactical Infrastructure - Non-Penetrating Roof Mounts | The Roof Mount Shop",
    description: "Tactical communication and surveillance mounting solutions for defence and security applications. Rapid deployment, zero-footprint non-penetrating mounts built from S355 structural steel with full material traceability.",
    keywords: "defence roof mount, tactical antenna mount, military roof mount, rapid deployment mount, surveillance mount, CCTV roof mount, tactical communications, non-penetrating mount defence",
    canonicalUrl: "https://www.roofmountshop.co.uk/solutions/defence-tactical",
    ogTitle: "Defence & Tactical Infrastructure - Non-Penetrating Mounts | The Roof Mount Shop",
    ogDescription: "Tactical communication and surveillance mounting solutions. Rapid deployment, zero-footprint, S355 steel. Full material traceability for defence procurement.",
    ogUrl: "https://www.roofmountshop.co.uk/solutions/defence-tactical"
  });

  return (
    <>
      <Header />
      <div className="min-h-screen">
        <section className="relative bg-[#1a1f25] border-b border-[#3d4a3e] py-24 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(79,93,71,0.3),transparent_60%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(61,74,62,0.2),transparent_60%)]"></div>
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)' }}></div>

          <div className="container mx-auto px-4 max-w-[1400px] relative z-10">
            <div className="max-w-3xl">
              <Badge className="mb-6 bg-[#4f5d47] text-[#c8d4bc] hover:bg-[#4f5d47]/90 text-sm px-4 py-1.5 border border-[#6b7a5e] font-mono uppercase tracking-widest">
                Defence & Security Sector
              </Badge>
              <h1 className="font-heading text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight text-white">
                Tactical Communication & Surveillance Mounting Solutions
              </h1>
              <p className="text-xl text-[#a0a8b0] mb-10 leading-relaxed max-w-2xl">
                Non-penetrating, rapidly deployable roof mounting systems built from S355 structural grade steel. 
                Designed for temporary and permanent tactical infrastructure where zero building modification is critical.
              </p>
              <div className="flex flex-wrap gap-4">
                <QuoteRequestForm
                  defaultProduct="Defence & Tactical Infrastructure"
                  trigger={
                    <Button size="lg" className="bg-[#4f5d47] hover:bg-[#5d6e53] text-white font-semibold text-lg px-8 py-6 border border-[#6b7a5e]">
                      <FileText className="mr-2 h-5 w-5" />
                      Request Capability Statement
                    </Button>
                  }
                />
                <Link href="/products">
                  <Button size="lg" variant="outline" className="border-[#4a5568] text-[#c8d4bc] hover:bg-[#2d3748] hover:text-white font-semibold text-lg px-8 py-6 bg-transparent">
                    View All Mounts
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#22272e]">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white mb-4">
                Purpose-Built for Tactical Operations
              </h2>
              <p className="text-lg text-[#8a929a] max-w-2xl mx-auto">
                When speed, discretion, and structural integrity matter — our mounts deliver without compromising the host building.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-[#3d4a3e] bg-[#1a1f25] shadow-xl">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-[#4f5d47]/20 border border-[#4f5d47]/40 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Zap className="h-8 w-8 text-[#8fa87e]" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-white mb-3">Rapid Deployment</h3>
                  <p className="text-[#8a929a] leading-relaxed">
                    Flat-pack delivery, no specialist tools. Assemble on-site in under one hour with a two-person team. 
                    Relocate without trace.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-[#3d4a3e] bg-[#1a1f25] shadow-xl">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-[#4f5d47]/20 border border-[#4f5d47]/40 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Shield className="h-8 w-8 text-[#8fa87e]" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-white mb-3">Zero Footprint</h3>
                  <p className="text-[#8a929a] leading-relaxed">
                    Non-penetrating design leaves no permanent modification to the host structure. No drilling, 
                    no bolts, no trace left on removal.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-[#3d4a3e] bg-[#1a1f25] shadow-xl">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-[#4f5d47]/20 border border-[#4f5d47]/40 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Target className="h-8 w-8 text-[#8fa87e]" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-white mb-3">S355 Structural Steel</h3>
                  <p className="text-[#8a929a] leading-relaxed">
                    High-yield structural grade steel with full material traceability. Hot-dip galvanised to 
                    BS EN ISO 1461 for extended field life.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#1a1f25]">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white mb-4">
                Tactical Applications
              </h2>
              <p className="text-lg text-[#8a929a] max-w-2xl mx-auto">
                Proven mounting solutions for communication, surveillance, and detection systems deployed on flat roof structures.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-[#22272e] border border-[#3d4a3e] rounded-xl p-8 hover:border-[#4f5d47] transition-colors">
                <div className="w-12 h-12 bg-[#4f5d47]/20 rounded-lg flex items-center justify-center mb-6">
                  <Satellite className="h-6 w-6 text-[#8fa87e]" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-white mb-3">
                  Starlink & Satellite Terminals
                </h3>
                <p className="text-[#8a929a] text-sm leading-relaxed mb-4">
                  Rapidly establish satellite connectivity on any flat roof. Supports Starlink Standard, Business, 
                  and VSAT terminals for field communications.
                </p>
                <ul className="space-y-2 text-sm text-[#8a929a]">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    Remote site connectivity
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    Redundant comms links
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    Forward operating bases
                  </li>
                </ul>
              </div>

              <div className="bg-[#22272e] border border-[#3d4a3e] rounded-xl p-8 hover:border-[#4f5d47] transition-colors">
                <div className="w-12 h-12 bg-[#4f5d47]/20 rounded-lg flex items-center justify-center mb-6">
                  <Radio className="h-6 w-6 text-[#8fa87e]" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-white mb-3">
                  Temporary 5G / LTE Mesh Networks
                </h3>
                <p className="text-[#8a929a] text-sm leading-relaxed mb-4">
                  Deploy small cell and mesh networking equipment at height without permanent installation. 
                  Ideal for temporary operational infrastructure.
                </p>
                <ul className="space-y-2 text-sm text-[#8a929a]">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    Event & incident coverage
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    Tactical mesh backhaul
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    Portable LTE/5G cells
                  </li>
                </ul>
              </div>

              <div className="bg-[#22272e] border border-[#3d4a3e] rounded-xl p-8 hover:border-[#4f5d47] transition-colors">
                <div className="w-12 h-12 bg-[#4f5d47]/20 rounded-lg flex items-center justify-center mb-6">
                  <Camera className="h-6 w-6 text-[#8fa87e]" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-white mb-3">
                  CCTV & Drone Detection Systems
                </h3>
                <p className="text-[#8a929a] text-sm leading-relaxed mb-4">
                  Mount surveillance cameras, RF detection equipment, and counter-UAS sensors at elevated positions 
                  on existing flat roof structures.
                </p>
                <ul className="space-y-2 text-sm text-[#8a929a]">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    Perimeter surveillance
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    Counter-UAS / drone detection
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    Temporary security operations
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#22272e]">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="font-heading text-3xl font-bold text-white mb-8">
                  Defence Procurement Ready
                </h2>
                <p className="text-[#8a929a] mb-8 leading-relaxed">
                  Our mounting systems are supported by full documentation packs suitable for MOD and defence 
                  contractor procurement processes. Every mount ships with traceable materials and comprehensive 
                  technical drawings.
                </p>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#4f5d47]/20 border border-[#4f5d47]/40 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="h-5 w-5 text-[#8fa87e]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Full Material Traceability</h4>
                      <p className="text-[#8a929a] text-sm leading-relaxed">
                        Every steel component traced from mill certificate to finished product. S355 structural grade steel 
                        with documented heat numbers and test certificates.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#4f5d47]/20 border border-[#4f5d47]/40 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Crosshair className="h-5 w-5 text-[#8fa87e]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">Technical Drawings & GA Packs</h4>
                      <p className="text-[#8a929a] text-sm leading-relaxed">
                        Full general arrangement drawings, assembly instructions, and load calculation data available 
                        for inclusion in capability statements and tender submissions.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#4f5d47]/20 border border-[#4f5d47]/40 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Shield className="h-5 w-5 text-[#8fa87e]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">BS EN ISO 1461 Galvanisation</h4>
                      <p className="text-[#8a929a] text-sm leading-relaxed">
                        Hot-dip galvanised to British Standard for long-term corrosion resistance in exposed and 
                        demanding operational environments.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#1a1f25] border border-[#3d4a3e] rounded-xl p-10">
                <h3 className="font-heading text-2xl font-bold text-white mb-6">
                  Operational Advantages
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    <p className="text-[#a0a8b0]">Deploys in under 60 minutes with a two-person team</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    <p className="text-[#a0a8b0]">Zero modification to host building — no planning permission required</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    <p className="text-[#a0a8b0]">Fully relocatable — disassemble and redeploy at a new location</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    <p className="text-[#a0a8b0]">Flat-pack for transport — fits standard military logistics</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    <p className="text-[#a0a8b0]">Frame weight from 95kg to 350kg depending on mount configuration</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    <p className="text-[#a0a8b0]">Ballasted design — no anchors, no fixings, no chemical adhesives</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-[#8fa87e] flex-shrink-0 mt-0.5" />
                    <p className="text-[#a0a8b0]">UK manufactured with full supply chain visibility</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#1a1f25]">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white mb-4">
                Recommended Configurations
              </h2>
              <p className="text-lg text-[#8a929a]">
                Select a mount based on your payload weight and deployment requirements.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <Card className="border-[#3d4a3e] bg-[#22272e] overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-[#4f5d47]/20 border-b border-[#3d4a3e] px-6 py-4">
                    <Badge className="bg-[#4f5d47] text-[#c8d4bc] border-[#6b7a5e] font-mono text-xs">LIGHTWEIGHT</Badge>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold text-white mb-1">RMS-MINI</h3>
                    <p className="text-[#8a929a] text-sm mb-4">Compact Low Profile Mount</p>
                    <ul className="space-y-2 text-sm text-[#a0a8b0] mb-6">
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#8fa87e]" /> 95kg frame weight</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#8fa87e]" /> 2x ballast blocks</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#8fa87e]" /> Compact footprint</li>
                    </ul>
                    <p className="text-xs text-[#6b7a5e] mb-4">Starlink, lightweight cameras</p>
                    <Link href="/product/compact-mini-mount-kit">
                      <Button className="w-full bg-[#4f5d47] hover:bg-[#5d6e53] text-white border border-[#6b7a5e] text-sm">
                        View Specs <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#3d4a3e] bg-[#22272e] overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-[#4f5d47]/20 border-b border-[#3d4a3e] px-6 py-4">
                    <Badge className="bg-[#4f5d47] text-[#c8d4bc] border-[#6b7a5e] font-mono text-xs">STANDARD</Badge>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold text-white mb-1">RMS-125</h3>
                    <p className="text-[#8a929a] text-sm mb-4">1.25m Standard Mount</p>
                    <ul className="space-y-2 text-sm text-[#a0a8b0] mb-6">
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#8fa87e]" /> 123kg frame weight</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#8fa87e]" /> 4x ballast blocks</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#8fa87e]" /> 1200x1200mm footprint</li>
                    </ul>
                    <p className="text-xs text-[#6b7a5e] mb-4">Small cells, CCTV arrays, RF sensors</p>
                    <Link href="/product/professional-125m-roof-mount-kit">
                      <Button className="w-full bg-[#4f5d47] hover:bg-[#5d6e53] text-white border border-[#6b7a5e] text-sm">
                        View Specs <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#3d4a3e] bg-[#22272e] overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-[#4f5d47]/20 border-b border-[#3d4a3e] px-6 py-4">
                    <Badge className="bg-[#4f5d47] text-[#c8d4bc] border-[#6b7a5e] font-mono text-xs">HEAVY DUTY</Badge>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold text-white mb-1">RMS-250</h3>
                    <p className="text-[#8a929a] text-sm mb-4">2.5m Heavy Duty Mount</p>
                    <ul className="space-y-2 text-sm text-[#a0a8b0] mb-6">
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#8fa87e]" /> 174kg frame weight</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#8fa87e]" /> 4x ballast blocks</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#8fa87e]" /> 1200x1200mm footprint</li>
                    </ul>
                    <p className="text-xs text-[#6b7a5e] mb-4">Multi-antenna arrays, heavy payloads</p>
                    <Link href="/product/professional-25m-roof-mount-kit">
                      <Button className="w-full bg-[#4f5d47] hover:bg-[#5d6e53] text-white border border-[#6b7a5e] text-sm">
                        View Specs <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-[#4f5d47] bg-[#22272e] overflow-hidden ring-1 ring-[#4f5d47]">
                <CardContent className="p-0">
                  <div className="bg-[#4f5d47]/30 border-b border-[#4f5d47] px-6 py-4">
                    <Badge className="bg-[#4f5d47] text-white border-[#6b7a5e] font-mono text-xs">EXTRA HEAVY DUTY</Badge>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold text-white mb-1">RMS-HD</h3>
                    <p className="text-[#8a929a] text-sm mb-4">3.3m HD Mount</p>
                    <ul className="space-y-2 text-sm text-[#a0a8b0] mb-6">
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#8fa87e]" /> 350kg frame weight</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#8fa87e]" /> 114.3mm pole diameter</li>
                      <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#8fa87e]" /> 2000x2000mm footprint</li>
                    </ul>
                    <p className="text-xs text-[#6b7a5e] mb-4">Major infrastructure, tall arrays</p>
                    <Link href="/product/hd-3m-roof-mount-kit">
                      <Button className="w-full bg-[#4f5d47] hover:bg-[#5d6e53] text-white border border-[#6b7a5e] text-sm">
                        View Specs <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#22272e] border-t border-[#3d4a3e]">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <div className="bg-[#1a1f25] border border-[#3d4a3e] rounded-xl p-12">
              <h2 className="font-heading text-3xl font-bold text-white mb-4">
                Request a Capability Statement
              </h2>
              <p className="text-[#8a929a] mb-8 leading-relaxed">
                Contact our team for a full capability statement, technical specifications, and quotation 
                tailored to your defence or security application. We support MOD procurement processes and 
                can provide all required documentation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <QuoteRequestForm
                  defaultProduct="Defence & Tactical Infrastructure — Capability Statement"
                  trigger={
                    <Button size="lg" className="bg-[#4f5d47] hover:bg-[#5d6e53] text-white font-semibold text-lg px-8 py-6 border border-[#6b7a5e]">
                      <FileText className="mr-2 h-5 w-5" />
                      Request Capability Statement / Technical Quote
                    </Button>
                  }
                />
              </div>
              <p className="text-xs text-[#6b7a5e] mt-6">
                Or email directly: <a href="mailto:sales@roofmountshop.co.uk" className="text-[#8fa87e] hover:text-white transition-colors">sales@roofmountshop.co.uk</a>
              </p>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
