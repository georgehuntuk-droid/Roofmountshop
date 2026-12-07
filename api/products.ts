import type { Request, Response } from "express";

interface Product {
  id: number;
  slug: string;
  name: string;
  sku: string;
  description: string;
  priceGBP: number;
  imageUrl: string;
  loadCapacity: string;
  material: string;
  size: string;
  inStock: boolean;
  category: "kit";
}

const products: Product[] = [
  {
    id: 20,
    slug: "compact-mini-mount-kit",
    name: "Compact Mini Roof Mount (Low Profile)",
    sku: "RMS-MINI",
    description: "Space-saving rectangular low-profile roof mount.",
    priceGBP: 59000,
    imageUrl: "/attached_assets/Generated_Image_November_25_2025_-_4_08AM_1764036937860.jpeg",
    loadCapacity: "Approx. 95 kg",
    material: "S355 structural grade steel",
    size: "Rectangular, 2x standard blocks",
    inStock: true,
    category: "kit",
  },
  {
    id: 18,
    slug: "professional-125m-roof-mount-kit",
    name: "1.25m Non-Penetrating Roof Mount (Standard)",
    sku: "RMS-125",
    description: "Standard square-footprint non-penetrating roof mount.",
    priceGBP: 108500,
    imageUrl: "/attached_assets/Generated_Image_November_25_2025_-_3_42AM_1764036937861.jpeg",
    loadCapacity: "Approx. 123 kg",
    material: "S355 structural grade steel",
    size: "1200mm x 1200mm",
    inStock: true,
    category: "kit",
  },
  {
    id: 19,
    slug: "professional-25m-roof-mount-kit",
    name: "2.5m Non-Penetrating Roof Mount (Heavy Duty)",
    sku: "RMS-250",
    description: "Heavy-duty square-footprint roof mount.",
    priceGBP: 143000,
    imageUrl: "/attached_assets/Generated_Image_November_25_2025_-_2_06AM_1764030714520.jpeg",
    loadCapacity: "Approx. 174 kg",
    material: "S355 structural grade steel",
    size: "1200mm x 1200mm",
    inStock: true,
    category: "kit",
  },
  {
    id: 21,
    slug: "hd-3m-roof-mount-kit",
    name: "3.3m HD Non-Penetrating Roof Mount (Extra Heavy Duty)",
    sku: "RMS-HD",
    description: "Extra-heavy-duty roof mount for tall antenna arrays.",
    priceGBP: 0,
    imageUrl: "/attached_assets/image-dc45711d-44ce-41c4-836d-6bc0abaad5d7_1772667192613.avif",
    loadCapacity: "Approx. 350 kg",
    material: "S355 structural grade steel",
    size: "2000mm x 2000mm",
    inStock: true,
    category: "kit",
  },
];

export default function handler(req: Request, res: Response) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ message: "Method not allowed" });
  }

  const slug = req.query.slug;
  if (slug !== undefined) {
    if (typeof slug !== "string" || !slug) {
      return res.status(400).json({ message: "Invalid product slug" });
    }

    const product = products.find((item) => item.slug === slug);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json(product);
  }

  const category = req.query.category;
  return res.status(200).json(category === "spare" ? [] : products);
}
