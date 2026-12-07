import Header from "@/components/header";
import Footer from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useSEO } from "@/hooks/useSEO";
import { AlertTriangle, Wind, MapPin, Building, ArrowUp, Download, FileText } from "lucide-react";
import QuoteRequestForm from "@/components/quote-request-form";

export default function WindLoadingCharts() {
  useSEO({
    title: "Wind Loading Charts for Roof Mounts - Ballast Calculation Guide | The Roof Mount Shop",
    description: "Wind loading reference charts for non-penetrating roof mounts. Understand ballast requirements based on UK wind zones, roof height, and equipment wind area. BS EN 1991 guidance.",
    keywords: "wind loading chart, roof mount ballast calculation, wind load antenna mount, BS 6399, BS EN 1991, ballast weight calculator, non-penetrating mount wind rating, UK wind zones",
    canonicalUrl: "https://www.roofmountshop.co.uk/technical/wind-loading-charts",
    ogTitle: "Wind Loading Charts for Roof Mounts | The Roof Mount Shop",
    ogDescription: "Reference charts for calculating ballast requirements on non-penetrating roof mounts. UK wind zone guidance.",
    ogUrl: "https://www.roofmountshop.co.uk/technical/wind-loading-charts"
  });

  return (
    <>
      <Header />
      <div className="min-h-screen bg-slate-50">
        <section className="bg-slate-100 border-b border-slate-200 py-16">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <div className="max-w-3xl">
              <Badge className="mb-4 bg-safety-orange text-white hover:bg-safety-orange/90 text-sm px-4 py-1">
                Technical Reference
              </Badge>
              <h1 className="font-heading text-4xl lg:text-5xl font-bold mb-6 text-navy">
                Wind Loading & Ballast Guide
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Reference information for estimating ballast requirements on non-penetrating 
                roof mounts. Use these charts as a starting point — always consult a structural 
                engineer for site-specific calculations.
              </p>
            </div>
          </div>
        </section>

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
                  <tr className="hover:bg-slate-50 bg-slate-50">
                    <td className="px-6 py-4 font-semibold text-navy">RMS-HD</td>
                    <td className="px-6 py-4 text-slate-700">3.3m</td>
                    <td className="px-6 py-4 text-slate-700">~300-500 kg</td>
                    <td className="px-6 py-4 text-slate-700">~500-800 kg</td>
                    <td className="px-6 py-4 text-slate-700">~800-1200 kg</td>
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

        <section className="py-16">
          <div className="container mx-auto px-4 max-w-[1400px]">
            <h2 className="font-heading text-3xl font-bold text-navy mb-4 text-center">
              Structural Calculation Data — RMS Roof Mount Frame
            </h2>
            <p className="text-center text-slate-600 mb-12 max-w-3xl mx-auto">
              The following data is extracted from The Roof Mount Shop's structural frame calculations. 
              Ballast requirements are given as number of 25kg sandbags for 300mm and 600mm diameter 
              microwave dishes at various design wind speeds. Factor of safety against overturning: 1.2.
            </p>

            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-heading text-lg font-semibold text-navy mb-4">Frame Self Weight Breakdown</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm border-b border-slate-100 pb-2">
                      <span className="text-slate-600">Dish support pole (114mm dia × 5.0mm CHS – 2.5m)</span>
                      <span className="font-medium text-navy">0.35 kN</span>
                    </div>
                    <div className="flex justify-between text-sm border-b border-slate-100 pb-2">
                      <span className="text-slate-600">Base plinth (4No. 160×60×4mm channel – 1.2m)</span>
                      <span className="font-medium text-navy">0.35 kN</span>
                    </div>
                    <div className="flex justify-between text-sm border-b border-slate-100 pb-2">
                      <span className="text-slate-600">Open steel flooring (2No. trays 1.18×0.5m)</span>
                      <span className="font-medium text-navy">0.28 kN</span>
                    </div>
                    <div className="flex justify-between text-sm border-b border-slate-100 pb-2">
                      <span className="text-slate-600">Diagonal brace members (4No. 45×45×5mm angle – 1.48m)</span>
                      <span className="font-medium text-navy">0.20 kN</span>
                    </div>
                    <div className="flex justify-between text-sm border-b border-slate-100 pb-2">
                      <span className="text-slate-600">Cross channels (2No. 156×76×4mm channel – 1.2m)</span>
                      <span className="font-medium text-navy">0.22 kN</span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold pt-2">
                      <span className="text-navy">Total Frame Self Weight</span>
                      <span className="text-safety-orange">1.40 kN</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-heading text-lg font-semibold text-navy mb-4">Design Wind Loads on Antennas</h3>
                  <p className="text-xs text-slate-500 mb-4">Horizontal loads from antenna manufacturer literature. Moment arm to point of rotation: 2.70m.</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b-2 border-navy">
                          <th className="py-2 text-left text-navy font-semibold">Wind Speed</th>
                          <th className="py-2 text-center text-navy font-semibold">300mm Dish</th>
                          <th className="py-2 text-center text-navy font-semibold">600mm Dish</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        <tr>
                          <td className="py-2 text-slate-700 font-medium">70 mph</td>
                          <td className="py-2 text-center text-slate-600">0.102 kN</td>
                          <td className="py-2 text-center text-slate-600">0.294 kN</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-700 font-medium">100 mph</td>
                          <td className="py-2 text-center text-slate-600">0.194 kN</td>
                          <td className="py-2 text-center text-slate-600">0.595 kN</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-700 font-medium">125 mph</td>
                          <td className="py-2 text-center text-slate-600">0.334 kN</td>
                          <td className="py-2 text-center text-slate-600">0.960 kN</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-slate-700 font-medium">150 mph</td>
                          <td className="py-2 text-center text-slate-600">0.481 kN</td>
                          <td className="py-2 text-center text-slate-600">1.382 kN</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-heading text-lg font-semibold text-navy mb-4">
                  Ballast Requirements — 25kg Sandbags Required
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Based on overturning analysis with FOS = 1.2. Ballast positioned symmetrically on base frame. 
                  Minimum 2 × 25kg bags in all cases.
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-navy text-white">
                        <th className="px-4 py-3 text-left text-sm font-heading" rowSpan={2}>Antenna Diameter</th>
                        <th className="px-4 py-3 text-center text-sm font-heading" colSpan={4}>Wind Speed</th>
                      </tr>
                      <tr className="bg-navy/90 text-white">
                        <th className="px-4 py-2 text-center text-xs font-normal">70 mph</th>
                        <th className="px-4 py-2 text-center text-xs font-normal">100 mph</th>
                        <th className="px-4 py-2 text-center text-xs font-normal">125 mph</th>
                        <th className="px-4 py-2 text-center text-xs font-normal">150 mph</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-semibold text-navy">300mm (1ft)</td>
                        <td className="px-4 py-3 text-center text-slate-700">2 bags<br /><span className="text-xs text-slate-400">50 kg</span></td>
                        <td className="px-4 py-3 text-center text-slate-700">2 bags<br /><span className="text-xs text-slate-400">50 kg</span></td>
                        <td className="px-4 py-3 text-center text-slate-700">2 bags<br /><span className="text-xs text-slate-400">50 kg</span></td>
                        <td className="px-4 py-3 text-center text-slate-700 font-medium">5 bags<br /><span className="text-xs text-slate-400">125 kg</span></td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-semibold text-navy">600mm (2ft)</td>
                        <td className="px-4 py-3 text-center text-slate-700">2 bags<br /><span className="text-xs text-slate-400">50 kg</span></td>
                        <td className="px-4 py-3 text-center text-slate-700 font-medium">8 bags<br /><span className="text-xs text-slate-400">200 kg</span></td>
                        <td className="px-4 py-3 text-center text-slate-700 font-medium">16 bags<br /><span className="text-xs text-slate-400">400 kg</span></td>
                        <td className="px-4 py-3 text-center text-slate-700 font-semibold text-safety-orange">25 bags<br /><span className="text-xs text-slate-400">625 kg</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-slate-500 mt-4">
                  Sandbags must be positioned as evenly as possible on the base frame to ensure ballast weight 
                  acts through the centre. Rigid insulation board provided to underside of base to protect roof membrane. 
                  Base frame dimensions: 1200mm × 1200mm.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="py-16 bg-white">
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

        <section className="py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="font-heading text-3xl font-bold text-navy mb-8 text-center">
              Relevant Standards
            </h2>
            <div className="space-y-6">
              <div className="p-6 bg-white rounded-xl shadow-md">
                <h3 className="font-heading font-semibold text-navy mb-2">BS EN 1991-1-4: Wind Actions</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  The Eurocode for wind loading on structures, used alongside the UK National Annex. 
                  Provides fundamental wind speed values, terrain categories, and pressure coefficients 
                  for calculating design wind forces on rooftop equipment.
                </p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-md">
                <h3 className="font-heading font-semibold text-navy mb-2">BS EN ISO 1461: Hot-Dip Galvanising</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  The standard governing hot-dip galvanised coatings applied to iron and steel articles. 
                  All RMS mounts are galvanised to this standard, providing long-term corrosion protection 
                  in outdoor environments across all UK climate zones.
                </p>
              </div>
              <div className="p-6 bg-white rounded-xl shadow-md">
                <h3 className="font-heading font-semibold text-navy mb-2">BS 8104: Code of Practice for Assessing Exposure to Wind</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Provides guidance on assessing wind-driven rain exposure, useful for understanding 
                  the environmental severity of a site when planning rooftop installations.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <FileText className="h-12 w-12 text-navy mx-auto mb-4" />
                <h3 className="font-heading text-xl font-semibold text-navy mb-2">
                  Download Full Structural Calculations
                </h3>
                <p className="text-slate-600 text-sm mb-6 max-w-lg mx-auto">
                  The full RMS roof mount frame structural calculation document is available for download. 
                  Includes detailed overturning analysis, bearing pressures, and ballast requirements 
                  for various wind speeds and antenna configurations.
                </p>
                <a 
                  href="/attached_assets/Roof_Mount_Frame_Calcs_1772667644536.pdf" 
                  download="RMS_Roof_Mount_Frame_Calculations.pdf"
                  className="inline-block"
                >
                  <Button className="bg-navy hover:bg-navy/90 text-white font-semibold px-8 py-4">
                    <Download className="mr-2 h-5 w-5" />
                    Download Calculations (PDF)
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="py-16 bg-navy text-white">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="font-heading text-3xl font-bold mb-4">Need Help with Wind Loading?</h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              If you need help specifying the correct mount and ballast for your site, 
              contact our technical team. We can provide guidance based on your location and equipment.
            </p>
            <QuoteRequestForm
              defaultProduct="Wind Loading Enquiry — Technical Support"
              trigger={
                <Button size="lg" className="bg-safety-orange hover:bg-safety-orange/90 text-white font-semibold text-lg px-8 py-4">
                  Contact Technical Support
                </Button>
              }
            />
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
