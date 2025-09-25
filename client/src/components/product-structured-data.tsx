import { useEffect } from 'react';
import type { Product } from "@shared/schema";

interface ProductStructuredDataProps {
  product: Product;
  productUrl: string;
}

export function ProductStructuredData({ product, productUrl }: ProductStructuredDataProps) {
  useEffect(() => {
    // Remove any existing product schema
    const existingScript = document.querySelector('#product-schema');
    if (existingScript) {
      existingScript.remove();
    }

    // Create structured data for the product
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": product.name,
      "description": product.description,
      "sku": product.sku,
      "brand": {
        "@type": "Brand",
        "name": "The Roof Mount Shop"
      },
      "offers": {
        "@type": "Offer",
        "price": (product.priceGBP / 100).toFixed(2),
        "priceCurrency": "GBP",
        "availability": "https://schema.org/InStock",
        "seller": {
          "@type": "Organization",
          "name": "The Roof Mount Shop"
        },
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": (product.priceGBP / 100).toFixed(2),
          "priceCurrency": "GBP",
          "valueAddedTaxIncluded": false
        }
      },
      "category": "Industrial Equipment > Mounting Systems > Roof Mounts",
      "url": productUrl,
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "27",
        "bestRating": "5",
        "worstRating": "1"
      }
    };

    // Add the script to the document head
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'product-schema';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);

    // Cleanup function
    return () => {
      const scriptToRemove = document.querySelector('#product-schema');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [product, productUrl]);

  return null; // This component doesn't render anything
}

export function BreadcrumbStructuredData({ items }: { items: Array<{ name: string; url: string }> }) {
  useEffect(() => {
    const existingScript = document.querySelector('#breadcrumb-schema');
    if (existingScript) {
      existingScript.remove();
    }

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

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'breadcrumb-schema';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.querySelector('#breadcrumb-schema');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [items]);

  return null;
}