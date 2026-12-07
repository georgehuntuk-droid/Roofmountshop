import { useEffect } from "react";
import { updateSEO, type SEOData } from "@/lib/seo";

export function SEOHead(metadata: SEOData) {
  const { title, description, keywords, canonicalUrl, ogTitle, ogDescription, ogImage, ogUrl, ogType, robots } = metadata;

  useEffect(() => {
    updateSEO(metadata);
  }, [title, description, keywords, canonicalUrl, ogTitle, ogDescription, ogImage, ogUrl, ogType, robots]);

  return null;
}
