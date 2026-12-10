import { PRODUCT_CATALOG } from "../shared/product-catalog.js";

export default async function handler(req: any, res: any) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ message: "Method not allowed" });
  }

  if (req.query.slug !== undefined) {
    if (typeof req.query.slug !== "string" || !req.query.slug) {
      return res.status(400).json({ message: "Invalid product slug" });
    }

    const product = PRODUCT_CATALOG.find((item) => item.slug === req.query.slug);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json(product);
  }

  const category = req.query.category;
  const result =
    category === "spare"
      ? []
      : category === "kit"
        ? PRODUCT_CATALOG
        : PRODUCT_CATALOG;

  return res.status(200).json(result);
}
