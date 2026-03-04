import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useSEO } from "@/hooks/useSEO";
import { AlertTriangle, Wind, MapPin, Building, ArrowUp } from "lucide-react";

export default function WindLoadingCharts() {
  useSEO({
    title: "Wind Loading Charts for Roof Mounts - Ballast Calculation Guide | The Roof Mount Shop",
    description: "Wind loading reference charts for non-penetrating roof mounts. Understand ballast requirements based on UK wind zones, roof height, and equipment wind area. BS 6399 / BS EN 1991 guidance.",
    keywords: "wind loading chart, roof mount ballast calculation, wind load antenna mount, BS 6399, BS EN 1991, ballast weight calculator, non-penetrating mount wind rating, UK wind zones",
    canonicalUrl: "https://roofmount.co.uk/technical/wind-loading-charts",
    ogTitle: "Wind Loading Charts for Roof Mounts | The Roof Mount Shop",
    ogDescription: "Reference charts for calculating ballast requirements on non-penetrating roof mounts. UK wind zone guidance.",
    ogUrl: "https://roofmount.co.uk/technical/wind-loading-charts"
  });

  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50">
        {/* Hero */}
        <section className="bg-gradient-to-br from-navy via-slate-800 to-navy text-white py-16">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="max-w-3xl">
              <Badge className="mb-4 bg-safety-orange text-white hover:bg-safety-orange/90 text-sm px-4 py-1">
                Technical Reference
              </Badge>
              <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
                Wind Loading & Ballast Guide
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed">
                Reference information for estimating ballast requirements on non-penetrating 
                roof mounts. Use these charts as a starting point — always consult a structural 
                engineer for site-specific calculations.
              </p>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="py-8">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="bg-amber-50 border border-amber-300 rounded-xl p-6 flex gap-4">
              <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-amber-800 mb-2">Engineering Disclaimer</h3>
                <p className="text-amber-700 text-sm leading-relaxed">
                  The information on this page is provided for general guidance only and does not constitute 
                  professional engineering advice. Actual ballast requirements must be calculated by a 
                  qualified structural engineer based on site-specific conditions including exact wind 
                  exposure, building height, equipment specifications, and local topography. The Roof Mount Shop 
                  accepts no liability for installations based solely on these reference charts.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Factors */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <h2 className="font-heading text-3xl font-bold text-navy mb-12 text-center">
              Factors Affecting Ballast Requirements
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center mb-4">
                    <MapPin className="h-6 w-6 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-3">Geographic Location</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    The UK is divided into wind zones. Coastal and northern regions experience higher 
                    basic wind speeds than sheltered inland areas. BS EN 1991-1-4 provides the 
                    fundamental wind speed map for the UK.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center mb-4">
                    <Building className="h-6 w-6 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-3">Building Height</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Wind speed increases with height above ground. A mount on a 30m tower block 
                    experiences significantly higher wind forces than the same mount on a single-storey 
                    warehouse. Height factor is critical.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center mb-4">
                    <Wind className="h-6 w-6 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-3">Equipment Wind Area</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    The wind force on the mount depends on the projected area and shape of the 
                    equipment mounted on it. A large sector antenna catches more wind than a 
                    small dish. Manufacturers publish EPA (Effective Projected Area) values.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center mb-4">
                    <ArrowUp className="h-6 w-6 text-navy" />
                  </div>
                  <h3 className="font-heading font-semibold text-navy mb-3">Terrain Category</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Surrounding terrain affects wind turbulence and speed. Open countryside, suburban, 
                    and dense urban areas each have different terrain roughness categories that 
                    modify the design wind pressure.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Reference Table */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <h2 className="font-heading text-3xl font-bold text-navy mb-4 text-center">
              Indicative Ballast Reference Table
            </h2>
            <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
              The following table provides rough guidance for ballast weight. These are indicative 
              only — a qualified engineer must confirm the design for each specific installation.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white rounded-xl shadow-lg overflow-hidden">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="px-6 py-4 text-left font-heading text-sm">Mount Model</th>
                    <th className="px-6 py-4 text-left font-heading text-sm">Mast Height</th>
                    <th className="px-6 py-4 text-left font-heading text-sm">Sheltered Inland<br /><span className="font-normal text-slate-300">(Low rise, suburban)</span></th>
                    <th className="px-6 py-4 text-left font-heading text-sm">Moderate Exposure<br /><span className="font-normal text-slate-300">(Town centre, medium rise)</span></th>
                    <th className="px-6 py-4 text-left font-heading text-sm">Exposed / Coastal<br /><span className="font-normal text-slate-300">(High rise, open coast)</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-navy">RMS-MINI</td>
                    <td className="px-6 py-4 text-slate-700">Up to 1m</td>
                    <td className="px-6 py-4 text-slate-700">~40-60 kg</td>
                    <td className="px-6 py-4 text-slate-700">~60-100 kg</td>
                    <td className="px-6 py-4 text-slate-700">~100-150 kg</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-navy">RMS-125</td>
                    <td className="px-6 py-4 text-slate-700">1.25m</td>
                    <td className="px-6 py-4 text-slate-700">~80-120 kg</td>
                    <td className="px-6 py-4 text-slate-700">~120-200 kg</td>
                    <td className="px-6 py-4 text-slate-700">~200-300 kg</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-navy">RMS-250</td>
                    <td className="px-6 py-4 text-slate-700">2.5m</td>
                    <td className="px-6 py-4 text-slate-700">~150-250 kg</td>
                    <td className="px-6 py-4 text-slate-700">~250-400 kg</td>
                    <td className="px-6 py-4 text-slate-700">~400-600 kg</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-sm text-slate-500 mt-6 text-center">
              Values assume a single antenna with moderate wind area (EPA ≤ 0.3 m²). 
              Heavier or larger antennas will require additional ballast. Always verify with a structural calculation.
            </p>
          </div>
        </section>

        {/* Wind Zones */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <h2 className="font-heading text-3xl font-bold text-navy mb-12 text-center">
              UK Wind Speed Zones (BS EN 1991-1-4)
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Card className="border-0 shadow-lg border-l-4 border-l-green-500">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-navy mb-2">Zone 1 — Low</h3>
                  <p className="text-sm text-slate-500 mb-3">V<sub>b</sub> ≈ 21-23 m/s</p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Sheltered inland areas of England. Most of the Midlands, South East, East Anglia 
                    (away from coast). Generally the lowest ballast requirements.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg border-l-4 border-l-amber-500">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-navy mb-2">Zone 2 — Moderate</h3>
                  <p className="text-sm text-slate-500 mb-3">V<sub>b</sub> ≈ 23-26 m/s</p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Coastal areas of England and Wales, Northern England, parts of the South West. 
                    Moderate ballast requirements — the most common installation scenario.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg border-l-4 border-l-red-500">
                <CardContent className="p-6">
                  <h3 className="font-heading font-semibold text-navy mb-2">Zone 3 — High</h3>
                  <p className="text-sm text-slate-500 mb-3">V<sub>b</sub> ≈ 26-30+ m/s</p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Scotland, Scottish Highlands, Western Isles, Northern Ireland, exposed coastal 
                    and hilltop sites. Highest ballast requirements — structural engineer input essential.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Standards Reference */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="font-heading text-3xl font-bold text-navy mb-8 text-center">
              Relevant Standards
            </h2>
            <div className="space-y-6">
              <div className="p-6 bg-slate-50 rounded-xl">
                <h3 className="font-heading font-semibold text-navy mb-2">BS EN 1991-1-4: Wind Actions</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  The Eurocode for wind loading on structures, used alongside the UK National Annex. 
                  Provides fundamental wind speed values, terrain categories, and pressure coefficients 
                  for calculating design wind forces on rooftop equipment.
                </p>
              </div>
              <div className="p-6 bg-slate-50 rounded-xl">
                <h3 className="font-heading font-semibold text-navy mb-2">BS EN ISO 1461: Hot-Dip Galvanising</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  The standard governing hot-dip galvanised coatings applied to iron and steel articles. 
                  All RMS mounts are galvanised to this standard, providing long-term corrosion protection 
                  in outdoor environments across all UK climate zones.
                </p>
              </div>
              <div className="p-6 bg-slate-50 rounded-xl">
                <h3 className="font-heading font-semibold text-navy mb-2">BS 8104: Code of Practice for Assessing Exposure to Wind</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Provides guidance on assessing wind-driven rain exposure, useful for understanding 
                  the environmental severity of a site when planning rooftop installations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-navy text-white">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="font-heading text-3xl font-bold mb-4">Need Help with Wind Loading?</h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              If you need help specifying the correct mount and ballast for your site, 
              contact our technical team. We can provide guidance based on your location and equipment.
            </p>
            <a 
              href="mailto:sales@roofmount.co.uk" 
              className="inline-flex items-center px-8 py-4 bg-safety-orange hover:bg-safety-orange/90 text-white font-semibold rounded-lg text-lg transition-colors"
            >
              Contact Technical Support
            </a>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
