import { PRODUCT_CATALOG } from "../../shared/product-catalog.js";

export default function handler(req: any, res: any) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ message: "Method not allowed" });
  }

  const product = PRODUCT_CATALOG.find((item) => item.slug === req.query.slug);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.status(200).json(product);
}
