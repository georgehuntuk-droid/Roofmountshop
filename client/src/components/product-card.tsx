import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, CheckCircle } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  variant?: "grid" | "list";
}

export default function ProductCard({ product, variant = "grid" }: ProductCardProps) {
  const { addToCart, isAdding } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    console.log('🟢 [DEBUG] Product card add to cart clicked:', { productId: product.id, event: e });
    e.preventDefault();
    e.stopPropagation();
    
    addToCart(
      { productId: product.id, quantity: 1 },
      {
        onSuccess: () => {
          toast({
            title: "Added to cart",
            description: `${product.name} has been added to your cart.`,
          });
        },
        onError: () => {
          toast({
            title: "Error",
            description: "Failed to add product to cart. Please try again.",
            variant: "destructive",
          });
        },
      }
    );
  };

  if (variant === "list") {
    return (
      <Link href={`/product/${product.slug}`}>
        <Card className="hover:shadow-md transition-shadow duration-300 cursor-pointer">
          <CardContent className="p-4">
            <div className="flex gap-4">
              <div className="w-24 h-24 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-800 mb-1">{product.name}</h3>
                <p className="text-xs text-slate-500 mb-2">SKU: {product.sku}</p>
                <div className="text-sm text-slate-600 mb-2">
                  {product.loadCapacity && (
                    <div>Load Capacity: <span className="font-medium">{product.loadCapacity}</span></div>
                  )}
                  {product.material && (
                    <div>Material: <span className="font-medium">{product.material}</span></div>
                  )}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-primary">£{product.price}</span>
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
                  onClick={handleAddToCart}
                  disabled={!product.inStock || isAdding}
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
      <Card className="bg-white hover:shadow-md transition-shadow duration-300 cursor-pointer overflow-hidden">
        <div className="h-48 bg-slate-100 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-slate-800 mb-1">{product.name}</h3>
          <p className="text-xs text-slate-500 mb-2">SKU: {product.sku}</p>
          
          <div className="text-sm text-slate-600 mb-3">
            {product.loadCapacity && (
              <div>Load Capacity: <span className="font-medium">{product.loadCapacity}</span></div>
            )}
            {product.material && (
              <div>Material: <span className="font-medium">{product.material}</span></div>
            )}
          </div>
          
          <div className="flex justify-between items-center mb-3">
            <span className="text-lg font-bold text-primary">£{product.price}<span className="text-xs text-slate-500 ml-1">+ VAT</span></span>
            {product.inStock ? (
              <Badge variant="secondary" className="text-green-600">
                In Stock
              </Badge>
            ) : (
              <Badge variant="outline">
                Out of Stock
              </Badge>
            )}
          </div>
          
          <Button 
            className="w-full"
            size="sm"
            onClick={handleAddToCart}
            disabled={!product.inStock || isAdding}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            {isAdding ? "Adding..." : "Add to Cart"}
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}
