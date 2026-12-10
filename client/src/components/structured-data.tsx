import { SITE_URL } from "@/lib/seo";

interface OrganizationStructuredDataProps {
  name?: string;
  url?: string;
  logo?: string;
  description?: string;
  email?: string;
  sameAs?: string[];
  address?: {
    streetAddress?: string;
    addressLocality?: string;
    postalCode?: string;
    addressCountry?: string;
  };
}

interface ProductStructuredDataProps {
  product: {
    name: string;
    description: string;
    price: string;
    sku: string;
    imageUrl?: string;
  };
  url?: string;
}

export function OrganizationStructuredData({
  name = "RMS Roof Mount Systems",
  url = SITE_URL,
  logo = `${SITE_URL}/rms-roof-mount-shop-logo.png`,
  description = "UK manufacturer of NPRM non-penetrating roof mounting systems",
  email = "sales@roofmountshop.co.uk",
  address,
  sameAs = [],
}: OrganizationStructuredDataProps) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": name,
    "url": url || SITE_URL,
    "logo": logo,
    "description": description,
    "email": email,
    ...(address && {
      "address": {
      "@type": "PostalAddress",
      ...address
      }
    }),
    ...(sameAs.length > 0 && { sameAs })
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c")
      }}
    />
  );
}

export function ProductStructuredData({ 
  product, 
  url = `${SITE_URL}/product/${product.sku}`
}: ProductStructuredDataProps) {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "sku": product.sku,
    ...(product.imageUrl && { "image": new URL(product.imageUrl, SITE_URL).href }),
    "url": url,
    "brand": {
      "@type": "Brand",
      "name": "RMS Roof Mount Systems"
    },
    "category": "Roof Mounting Systems"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(productSchema).replace(/</g, "\\u003c")
      }}
    />
  );
}

export function WebsiteStructuredData() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "RMS | Roof Mount Systems",
    "url": SITE_URL,
    "description": "UK manufacturer of NPRM non-penetrating roof mounting systems",
    "inLanguage": "en-GB"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c")
      }}
    />
  );
}

export function BreadcrumbStructuredData({ 
  items 
}: { 
  items: Array<{ name: string; url: string }> 
}) {
  const breadcrumbSchema = {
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
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c")
      }}
    />
  );
}