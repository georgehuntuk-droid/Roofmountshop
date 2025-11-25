import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@shared/schema";

// Import your actual roof mount product images
import roofMount125Image from "@assets/Generated_Image_November_25_2025_-_3_42AM_1764036937861.jpeg";
import roofMount25mImage from "@assets/Generated_Image_November_25_2025_-_2_06AM_1764030714520.jpeg";
import miniMountImage from "@assets/Generated_Image_November_25_2025_-_4_08AM_1764036937860.jpeg";

// Map products to their correct images
const getProductImage = (product: Product): string => {
  switch (product.slug) {
    case "professional-125m-roof-mount-kit":
      return roofMount125Image;
    case "professional-25m-roof-mount-kit":
      return roofMount25mImage;
    case "compact-mini-mount-kit":
      return miniMountImage;
    default:
      return product.imageUrl; // fallback
  }
};

interface ProductCardProps {
  product: Product;
  variant?: "grid" | "list";
}

export default function ProductCard({ product, variant = "grid" }: ProductCardProps) {
  const { toast } = useToast();

  const handleBuyNow = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      const response = await fetch('/api/checkout/session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: product.id,
          quantity: 1
        }),
      });
      
      if (response.ok) {
        const { url } = await response.json();
        window.location.href = url; // Redirect to Stripe Checkout
      } else {
        throw new Error('Failed to create checkout session');
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to start checkout. Please try again.",
        variant: "destructive",
      });
    }
  };

  if (variant === "list") {
    return (
      <Link href={`/product/${product.slug}`}>
        <Card className="hover:shadow-md transition-shadow duration-300 cursor-pointer">
          <CardContent className="p-4">
            <div className="flex gap-4">
              <div className="w-24 h-24 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={getProductImage(product)}
                  alt={`${product.name} - Professional roof mounting system for industrial and commercial applications. SKU: ${product.sku}`}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-800 mb-1">{product.name}</h3>
                <p className="text-xs text-slate-500 mb-2">SKU: {product.sku}</p>
                <p className="text-sm text-slate-600 mb-3 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-primary">£{(product.priceGBP / 100).toFixed(2)}</span>
                  {product.inStock && (
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircle className="h-3 w-3" />
                      <span className="text-xs">In Stock</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center">
                <Button 
                  size="sm"
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    );
  }

  return (
    <Link href={`/product/${product.slug}`}>
      <Card className="group bg-white hover:shadow-2xl hover:shadow-slate-900/10 transition-all duration-500 cursor-pointer overflow-hidden border-0 ring-1 ring-slate-200 hover:ring-navy/20">
        <div className="relative h-48 bg-gradient-to-br from-slate-50 to-slate-100 overflow-hidden">
          <img
            src={getProductImage(product)}
            alt={`${product.name} - Industrial non-penetrating roof mounting system. UK manufactured. SKU: ${product.sku}`}
            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {product.inStock && (
            <div className="absolute top-4 right-4">
              <Badge className="bg-green-600 hover:bg-green-700 text-white border-0 shadow-lg">
                <CheckCircle className="h-3 w-3 mr-1" />
                In Stock
              </Badge>
            </div>
          )}
        </div>
        
        <CardContent className="p-6">
          <div className="mb-4">
            <h3 className="font-heading font-bold text-xl text-navy mb-2 group-hover:text-safety-orange transition-colors duration-300">{product.name}</h3>
            <p className="text-sm text-slate-500 font-medium tracking-wide">SKU: {product.sku}</p>
          </div>
          
          <p className="text-slate-600 mb-6 line-clamp-3 leading-relaxed">{product.description}</p>
          
          <div className="flex justify-between items-center mb-6">
            <div>
              <span className="text-2xl font-bold text-navy">£{(product.priceGBP / 100).toFixed(2)}</span>
              <span className="text-sm text-slate-500 ml-2">+ VAT</span>
            </div>
          </div>
          
          <Button 
            className="w-full bg-safety-orange hover:bg-safety-orange/90 text-white py-3 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105"
            onClick={handleBuyNow}
            disabled={!product.inStock}
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Order Direct
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}
