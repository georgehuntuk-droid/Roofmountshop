import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle } from "lucide-react";
import type { Product } from "@shared/schema";

import roofMount125Image from "@assets/Generated_Image_November_25_2025_-_3_42AM_1764036937861.jpeg";
import roofMount25mImage from "@assets/Generated_Image_November_25_2025_-_2_06AM_1764030714520.jpeg";
import miniMountImage from "@assets/Generated_Image_November_25_2025_-_4_08AM_1764036937860.jpeg";
import hdRoofMountImage from "@assets/image-dc45711d-44ce-41c4-836d-6bc0abaad5d7_1772667192613.avif";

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

interface ProductCardProps {
  product: Product;
  variant?: "grid" | "list";
}

export default function ProductCard({ product, variant = "grid" }: ProductCardProps) {
  if (variant === "list") {
    return (
      <Link
        href={`/product/${product.slug}`}
        className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety-orange focus-visible:ring-offset-2"
      >
        <Card className="group cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-white sm:h-24 sm:w-24">
                <img
                  src={getProductImage(product)}
                  alt={`${product.name} - Professional roof mounting system for industrial and commercial applications. SKU: ${product.sku}`}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="mb-1 font-semibold text-slate-800">{product.name}</h3>
                <p className="text-xs text-slate-500 mb-2">SKU: {product.sku}</p>
                <p className="mb-3 line-clamp-2 text-sm text-slate-600">{product.description}</p>
                {product.inStock && (
                  <div className="flex items-center gap-1 text-green-600">
                    <CheckCircle className="h-3 w-3" />
                    <span className="text-xs">In Stock — Quote on Request</span>
                  </div>
                )}
              </div>
              <div className="flex items-center">
                <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground transition-colors duration-300 group-hover:bg-safety-orange">
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    );
  }

  return (
    <Link
      href={`/product/${product.slug}`}
      className="block h-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safety-orange focus-visible:ring-offset-2"
    >
      <Card className="group flex h-full cursor-pointer flex-col overflow-hidden border-0 bg-white ring-1 ring-slate-200 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10 hover:ring-navy/20">
        <div className="relative h-56 overflow-hidden border-b border-slate-100 bg-white">
          <img
            src={getProductImage(product)}
            alt={`${product.name} - Industrial non-penetrating roof mounting system. UK manufactured. SKU: ${product.sku}`}
            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
          
          {product.inStock && (
            <div className="absolute top-4 right-4">
              <Badge className="bg-green-600 hover:bg-green-700 text-white border-0 shadow-lg">
                <CheckCircle className="h-3 w-3 mr-1" />
                In Stock
              </Badge>
            </div>
          )}
        </div>
        
        <CardContent className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="mb-4">
            <h3 className="mb-2 min-h-14 font-heading text-xl font-bold text-navy transition-colors duration-300 group-hover:text-safety-orange">{product.name}</h3>
            <p className="text-sm text-slate-500 font-medium tracking-wide">SKU: {product.sku}</p>
          </div>
          
          <p className="text-slate-600 mb-6 line-clamp-3 leading-relaxed">{product.description}</p>
          
          <div className="mb-6 mt-auto min-h-10">
            <span className="text-sm font-medium text-navy">Price on Application — Includes Delivery</span>
          </div>
          
          <span className="inline-flex w-full items-center justify-center rounded-md bg-safety-orange px-4 py-3 text-base font-semibold text-white shadow-lg transition-all duration-300 group-hover:shadow-slate-900/10">
            View Details
            <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}
