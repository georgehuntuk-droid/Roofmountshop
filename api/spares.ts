export default async function handler(req: any, res: any) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ message: "Method not allowed" });
  }

  const spares = [
    { id: 30, slug: "u-bolt-48mm-kit", name: "U-Bolt Kit — 48.3mm", sku: "20UB005", description: "Heavy-duty U-bolt kit with 4 nuts and 2 sets of washers.", priceGBP: 0, imageUrl: "", material: "S355 grade steel", inStock: true, category: "spare" },
    { id: 31, slug: "u-bolt-60mm-kit", name: "U-Bolt Kit — 60.3mm", sku: "20UB006", description: "Heavy-duty U-bolt kit with 4 nuts and 2 sets of washers.", priceGBP: 0, imageUrl: "", material: "S355 grade steel", inStock: true, category: "spare" },
    { id: 32, slug: "crossover-plate-profile", name: "Crossover Plate (Profile Plate)", sku: "COP-S355", description: "S355 crossover plate available in 6mm and 8mm thickness.", priceGBP: 0, imageUrl: "", material: "S355 structural grade steel", inStock: true, category: "spare" },
    { id: 33, slug: "antenna-tube-48mm", name: "Galvanised Antenna Tube — 48.3mm OD", sku: "TUBE-48", description: "48.3mm OD x 3.2mm wall galvanised antenna tube.", priceGBP: 0, imageUrl: "", material: "S355J2H CHS", size: "48.3mm OD x 3.2mm wall", inStock: true, category: "spare" },
  ];

  return res.status(200).json(spares);
}
