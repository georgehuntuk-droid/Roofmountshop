import type { Product } from "@shared/schema";
import { SITE_URL } from "@/lib/seo";

interface ProductStructuredDataProps {
  product: Product;
  productUrl: string;
  productImageUrl?: string;
}

export function ProductStructuredData({ product, productUrl, productImageUrl }: ProductStructuredDataProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "sku": product.sku,
    "brand": {
      "@type": "Brand",
      "name": "RMS Roof Mount Systems"
    },
    "category": "Industrial Equipment > Mounting Systems > Roof Mounts",
    "url": productUrl,
    ...((productImageUrl || product.imageUrl) && {
      image: new URL(productImageUrl || product.imageUrl || "", SITE_URL).href
    })
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
    />
  );
}

export function BreadcrumbStructuredData({ items }: { items: Array<{ name: string; url: string }> }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
    />
  );
}
