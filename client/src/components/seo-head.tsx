import { useEffect } from 'react';
import { updateSEO, type SEOData } from "@/lib/seo";

export function SEOHead(metadata: SEOData) {
  useEffect(() => {
    updateSEO(metadata);
  }, [
    metadata.title,
    metadata.description,
    metadata.keywords,
    metadata.canonicalUrl,
    metadata.ogTitle,
    metadata.ogDescription,
    metadata.ogImage,
    metadata.ogUrl,
    metadata.ogType,
    metadata.robots,
  ]);

  return null;
}