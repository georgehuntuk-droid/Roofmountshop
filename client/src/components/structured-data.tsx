import React from 'react';

interface OrganizationStructuredDataProps {
  name?: string;
  url?: string;
  logo?: string;
  description?: string;
  telephone?: string;
  email?: string;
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
  url = "https://roofmount.co.uk",
  logo = "https://roofmount.co.uk/logo.png",
  description = "UK manufacturer of industrial non-penetrating roof mounting systems",
  telephone = "+44 (0) 1234 567890",
  email = "sales@roofmount.co.uk",
  address = {
    addressCountry: "GB"
  }
}: OrganizationStructuredDataProps) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": name,
    "url": url,
    "logo": logo,
    "description": description,
    "telephone": telephone,
    "email": email,
    "address": {
      "@type": "PostalAddress",
      ...address
    },
    "sameAs": [
      url
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationSchema)
      }}
    />
  );
}

export function ProductStructuredData({ 
  product, 
  url = `https://roofmount.co.uk/product/${product.sku}` 
}: ProductStructuredDataProps) {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "sku": product.sku,
    "image": product.imageUrl,
    "url": url,
    "brand": {
      "@type": "Brand",
      "name": "RMS Roof Mount Systems"
    },
    "offers": {
      "@type": "Offer",
      "price": parseFloat(product.price),
      "priceCurrency": "GBP",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "RMS Engineering"
      }
    },
    "category": "Roof Mounting Systems"
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(productSchema)
      }}
    />
  );
}

export function WebsiteStructuredData() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "RMS | Roof Mount Systems",
    "url": "https://roofmount.co.uk",
    "description": "UK manufacturer of industrial non-penetrating roof mounting systems",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://roofmount.co.uk/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(websiteSchema)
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
        __html: JSON.stringify(breadcrumbSchema)
      }}
    />
  );
}