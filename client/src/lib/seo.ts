export const SITE_URL = "https://www.roofmountshop.co.uk";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/rms-roof-mount-shop-logo.png`;

export interface SEOData {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
  ogType?: "website" | "product";
  robots?: string;
}

function setMetaTag(attribute: "name" | "property", key: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);

  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }

  meta.content = content;
}

export function updateSEO({
  title,
  description,
  keywords,
  canonicalUrl,
  ogTitle,
  ogDescription,
  ogImage,
  ogUrl,
  ogType = "website",
  robots = "index, follow",
}: SEOData) {
  const canonical = canonicalUrl || new URL(window.location.pathname, SITE_URL).href;
  const shareImage = ogImage || DEFAULT_OG_IMAGE;
  const shareTitle = ogTitle || title;
  const shareDescription = ogDescription || description;

  document.title = title;
  setMetaTag("name", "description", description);
  setMetaTag("name", "keywords", keywords || "");
  setMetaTag("name", "robots", robots);

  let canonicalTag = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalTag) {
    canonicalTag = document.createElement("link");
    canonicalTag.rel = "canonical";
    document.head.appendChild(canonicalTag);
  }
  canonicalTag.href = canonical;

  setMetaTag("property", "og:type", ogType);
  setMetaTag("property", "og:site_name", "The Roof Mount Shop | RMS");
  setMetaTag("property", "og:locale", "en_GB");
  setMetaTag("property", "og:title", shareTitle);
  setMetaTag("property", "og:description", shareDescription);
  setMetaTag("property", "og:url", ogUrl || canonical);
  setMetaTag("property", "og:image", shareImage);
  setMetaTag("property", "og:image:alt", "UK-manufactured NPRM non-penetrating roof mount systems");

  setMetaTag("name", "twitter:card", "summary_large_image");
  setMetaTag("name", "twitter:title", shareTitle);
  setMetaTag("name", "twitter:description", shareDescription);
  setMetaTag("name", "twitter:image", shareImage);
}
