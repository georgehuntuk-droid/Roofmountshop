import type { Request, Response } from "express";
import { PRODUCT_CATALOG } from "../shared/product-catalog";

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

    const product = PRODUCT_CATALOG.find((item) => item.slug === slug);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json(product);
  }

  const category = req.query.category;
  return res.status(200).json(category === "spare" ? [] : PRODUCT_CATALOG);
}
