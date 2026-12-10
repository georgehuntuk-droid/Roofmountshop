import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import { ArrowLeft, CheckCircle, Download, FileText, ZoomIn, X } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { ProductStructuredData, BreadcrumbStructuredData } from "@/components/product-structured-data";
import { Breadcrumbs } from "@/components/breadcrumbs";
import QuoteRequestForm from "@/components/quote-request-form";
import { SITE_URL } from "@/lib/seo";
import type { Product } from "@shared/schema";

import roofMount125Image from "@assets/Generated_Image_November_25_2025_-_3_42AM_1764036937861.jpeg";
import roofMount25mImage from "@assets/Generated_Image_November_25_2025_-_2_06AM_1764030714520.jpeg";
import miniMountImage from "@assets/Generated_Image_November_25_2025_-_4_08AM_1764036937860.jpeg";
import hdRoofMountImage from "@assets/image-dc45711d-44ce-41c4-836d-6bc0abaad5d7_1772667192613.avif";

import roofMount25mVideo from "@assets/generated-video-9a2a640d-631d-41d7-a7a6-c3baca09c36f_1764031902151.mp4";

const getProductImage = (product: Product): string => {
  switch (product.slug) {
    case "professional-125m-roof-mount-kit":
      return roofMount125Image;
    case "professional-25m-roof-mount-kit":
      return roofMount25mImage;
    case "compact-mini-mount-kit":
      return miniMountImage;
    case "hd-3m-roof-mount-kit":
      return hdRoofMountImage;
    default:
      return product.imageUrl;
  }
};

const getAllProductImages = (product: Product): string[] => {
  const mainImage = getProductImage(product);
  return [mainImage];
};

export default function ProductDetail() {
  const { slug } = useParams();
  const [, setLocation] = useLocation();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { data: product, isLoading, error } = useQuery<Product>({
    queryKey: [`/api/products/${slug}`],
  });

  useSEO({
    title: product ? `${product.name} | NPRM Roof Mount | RMS` : "NPRM Roof Mounts | RMS UK",
    description: product
      ? `${product.description.slice(0, 115).trim()} UK-made NPRM non-penetrating roof mount. Request a technical quote.`
      : "UK-made NPRM non-penetrating roof mounting systems. Browse industrial mounts for telecoms, satellite and antenna installations.",
    keywords: product
      ? `${product.name}, ${product.sku}, NPRM roof mount, non-penetrating roof mount, UK-made telecoms mount`
      : "NPRM roof mount, non-penetrating roof mount, UK manufacturer, RMS",
    ogTitle: product ? `${product.name} | NPRM Roof Mount | RMS` : "NPRM Roof Mounts | RMS UK",
    ogDescription: product
      ? `${product.name}: UK-manufactured NPRM non-penetrating roof mount. Request a technical quote.`
      : "UK-made NPRM non-penetrating roof mounts for professional installations.",
    ogUrl: `${SITE_URL}/product/${slug}`,
    canonicalUrl: `${SITE_URL}/product/${slug}`,
    ogType: "product",
  });

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-slate-600">Loading product...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-slate-800 mb-4">Product Not Found</h1>
            <p className="text-slate-600 mb-4">The product you're looking for doesn't exist.</p>
            <Button onClick={() => setLocation("/products")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Products
            </Button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const productImages = getAllProductImages(product);

  return (
    <>
      <ProductStructuredData 
        product={product} 
        productUrl={`${SITE_URL}/product/${slug}`}
        productImageUrl={getProductImage(product)}
      />
      <BreadcrumbStructuredData 
        items={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Products", url: `${SITE_URL}/products` },
          { name: product.name, url: `${SITE_URL}/product/${slug}` }
        ]}
      />
      
      <Header />
      
      <div className="min-h-screen bg-slate-50">
        {/* Wider Container - 1400px max or 90vw */}
        <div className="w-full max-w-[1400px] mx-auto px-4 lg:px-8 py-8">
          <Breadcrumbs
            items={[
              { name: "Products", href: "/products" },
              { name: product.name }
            ]}
          />

          {/* Grid with 60/40 split for desktop */}
          <div className="grid lg:grid-cols-[60fr_40fr] gap-8 lg:gap-12">
            {/* Product Media Column - 60% width on desktop */}
            <div className="space-y-4">
              {product.slug === "professional-25m-roof-mount-kit" ? (
                /* Video for 2.5m mount - Full width */
                <div className="w-full bg-white rounded-xl overflow-hidden shadow-lg">
                  <video
                    src={roofMount25mVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-auto object-contain"
                    data-testid="product-video"
                  />
                </div>
              ) : (
                /* Image with Lightbox for other products */
                <>
                  <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
                    <DialogTrigger asChild>
                      <button
                        type="button"
                        aria-label={`View full-size image of ${product.name}`}
                        className="w-full p-0 text-left bg-white rounded-xl overflow-hidden shadow-lg cursor-zoom-in group relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety-orange focus-visible:ring-offset-2"
                        data-testid="product-image-container"
                      >
                        <img
                          src={productImages[selectedImageIndex]}
                          alt={product.name}
                          className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                          data-testid="product-main-image"
                        />
                        {/* Zoom indicator overlay */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 rounded-full p-3 shadow-lg">
                            <ZoomIn className="h-6 w-6 text-navy" />
                          </div>
                        </div>
                      </button>
                    </DialogTrigger>
                    
                    {/* Lightbox Modal - Full screen image view */}
                    <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-black/95 border-none" aria-describedby={undefined}>
                      <DialogTitle className="sr-only">{product.name} - Full Size Image</DialogTitle>
                      <button 
                        type="button"
                        aria-label="Close image preview"
                        onClick={() => setLightboxOpen(false)}
                        className="absolute top-4 right-4 z-50 bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
                        data-testid="lightbox-close"
                      >
                        <X className="h-6 w-6 text-white" />
                      </button>
                      <div className="flex items-center justify-center w-full h-full p-4">
                        <img
                          src={productImages[selectedImageIndex]}
                          alt={product.name}
                          className="max-w-full max-h-[90vh] object-contain"
                          data-testid="lightbox-image"
                        />
                      </div>
                    </DialogContent>
                  </Dialog>

                  {/* Thumbnail Gallery - 100x100px thumbnails */}
                  {productImages.length > 1 && (
                    <div className="flex gap-3 justify-start flex-wrap">
                      {productImages.map((image, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImageIndex(index)}
                          className={`w-[100px] h-[100px] rounded-lg overflow-hidden border-2 transition-all ${
                            selectedImageIndex === index 
                              ? 'border-safety-orange shadow-lg' 
                              : 'border-slate-200 hover:border-navy/50'
                          }`}
                          data-testid={`thumbnail-${index}`}
                        >
                          <img
                            src={image}
                            alt={`${product.name} view ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Click to enlarge hint */}
                  <p className="text-sm text-slate-500 text-center">
                    <ZoomIn className="h-4 w-4 inline mr-1" />
                    Click image to view full size
                  </p>
                </>
              )}
            </div>

            {/* Product Info Column - 40% width on desktop */}
            <div className="space-y-6">
              <div>
                <Badge className="mb-2 bg-safety-orange text-white hover:bg-safety-orange/90">
                  UK Manufactured
                </Badge>
                <h1 className="font-heading text-3xl lg:text-4xl font-bold text-navy mb-2">
                  {product.name}
                </h1>
                <p className="text-sm text-slate-500 mb-4">SKU: {product.sku}</p>
                {product.inStock && (
                  <div className="flex items-center gap-1 text-green-600 mb-4">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">In Stock — Request Quote for Pricing</span>
                  </div>
                )}
                <p className="text-slate-700 leading-relaxed text-base lg:text-lg">
                  {product.description}
                </p>
              </div>

              <Separator />

              {/* What's in the Box Section */}
              {product.whatsInTheBox && product.whatsInTheBox.length > 0 && (
                <>
                  <Card>
                    <CardContent className="p-5">
                      <h3 className="font-heading text-lg font-semibold mb-3 text-navy">What's in the Box</h3>
                      <ul className="space-y-2">
                        {product.whatsInTheBox.map((item, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                            <span className="text-slate-700 text-sm">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                  <Separator />
                </>
              )}

              {/* Technical Specifications Table */}
              <div>
                <h3 className="font-heading text-lg font-semibold mb-4 text-navy">Technical Specifications</h3>
                <div className="border border-slate-200 rounded-lg overflow-x-auto">
                  <table className="w-full text-sm min-w-[300px]">
                    <tbody className="divide-y divide-slate-200">
                      {product.loadCapacity && (
                        <tr>
                          <td className="px-4 py-3 bg-slate-50 font-medium text-slate-700 w-1/2">Weight</td>
                          <td className="px-4 py-3 text-slate-900">{product.loadCapacity}</td>
                        </tr>
                      )}
                      {product.material && (
                        <tr>
                          <td className="px-4 py-3 bg-slate-50 font-medium text-slate-700">Material</td>
                          <td className="px-4 py-3 text-slate-900">{product.material}</td>
                        </tr>
                      )}
                      {product.size && (
                        <tr>
                          <td className="px-4 py-3 bg-slate-50 font-medium text-slate-700">Size</td>
                          <td className="px-4 py-3 text-slate-900">{product.size}</td>
                        </tr>
                      )}
                      {product.angleRange && (
                        <tr>
                          <td className="px-4 py-3 bg-slate-50 font-medium text-slate-700">Angle Range</td>
                          <td className="px-4 py-3 text-slate-900">{product.angleRange}</td>
                        </tr>
                      )}
                      <tr>
                        <td className="px-4 py-3 bg-slate-50 font-medium text-slate-700">Finish</td>
                        <td className="px-4 py-3 text-slate-900">Hot-dip galvanised to BS EN ISO 1461</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 bg-slate-50 font-medium text-slate-700">Origin</td>
                        <td className="px-4 py-3 text-slate-900">UK Manufactured</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 bg-slate-50 font-medium text-slate-700">Traceability</td>
                        <td className="px-4 py-3 text-slate-900">Full Material Traceability — S355 Structural Grade Steel</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                {/* Ballast Note */}
                <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-800">
                    <strong>Note:</strong> Ballast (concrete blocks/slabs) not included. 
                    Ballast weight requirements depend on local wind loading conditions and equipment specifications.
                  </p>
                </div>
              </div>

              {/* Downloads Section */}
              {(product.slug === "professional-125m-roof-mount-kit" || product.slug === "professional-25m-roof-mount-kit") && (
                <>
                  <Separator />
                  <div>
                    <h3 className="font-heading text-lg font-semibold mb-4 text-navy flex items-center gap-2">
                      <Download className="h-5 w-5" />
                      Downloads
                    </h3>
                    <div className="space-y-2">
                      {product.slug === "professional-125m-roof-mount-kit" && (
                        <a
                          href="/manual-125.html"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-navy/30 transition-colors group"
                          data-testid="download-assembly-guide"
                        >
                          <FileText className="h-5 w-5 text-navy group-hover:text-safety-orange transition-colors" />
                          <div>
                            <span className="font-medium text-slate-800">Assembly Guide (1.25m)</span>
                            <span className="text-xs text-slate-500 block">Digital assembly instructions - printable PDF</span>
                          </div>
                        </a>
                      )}
                      {product.slug === "professional-25m-roof-mount-kit" && (
                        <a
                          href="/manual-250.html"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-navy/30 transition-colors group"
                          data-testid="download-assembly-guide"
                        >
                          <FileText className="h-5 w-5 text-navy group-hover:text-safety-orange transition-colors" />
                          <div>
                            <span className="font-medium text-slate-800">Assembly Guide (2.5m)</span>
                            <span className="text-xs text-slate-500 block">Digital assembly instructions - printable PDF</span>
                          </div>
                        </a>
                      )}
                    </div>
                  </div>
                </>
              )}

              <Separator />

              {/* Request Technical Quote */}
              <div className="space-y-4">
                <QuoteRequestForm
                  trigger={
                    <Button
                      size="lg"
                      className="w-full bg-safety-orange hover:bg-safety-orange/90 text-white font-semibold text-lg py-6"
                    >
                      <FileText className="mr-2 h-5 w-5" />
                      Request Technical Quote
                    </Button>
                  }
                  defaultProduct={product.sku + " - " + product.name}
                />
                
                <Card className="border-navy/20">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Quote includes freight calculation & technical validation</span>
                    </div>
                    <p className="text-xs text-slate-500">
                      Pallet delivery across mainland UK. Our team will confirm lead times and shipping costs in your quotation.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
