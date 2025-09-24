import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, ShoppingCart, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSEO } from "@/hooks/useSEO";
import { ProductStructuredData, BreadcrumbStructuredData } from "@/components/structured-data";
import type { ProductWithCategory } from "@shared/schema";

export default function ProductDetail() {
  const { slug } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data: product, isLoading, error } = useQuery<ProductWithCategory>({
    queryKey: [`/api/products/${slug}`],
  });

  // SEO optimization for product pages
  useSEO({
    title: product ? `${product.name} - Professional Roof Mounting | The Roof Mount Shop` : `Product Details - The Roof Mount Shop`,
    description: product ? `${product.description.slice(0, 150)}... Professional UK supplier with fast delivery and expert support. Price: ${product.price} + VAT.` : `Professional roof mounting systems with expert support and fast UK delivery.`,
    keywords: product ? `${product.name}, roof mount, ${product.sku}, professional mounting, UK supplier` : `roof mount, professional mounting, UK supplier`,
    ogTitle: product ? `${product.name} | The Roof Mount Shop` : `Product | The Roof Mount Shop`,
    ogDescription: product ? `${product.description.slice(0, 100)}... Price: ${product.price} + VAT. Fast UK delivery.` : `Professional roof mounting systems with fast UK delivery.`,
    ogUrl: `https://roofmount.co.uk/product/${slug}`,
    canonicalUrl: `https://roofmount.co.uk/product/${slug}`
  });

  const handleBuyNow = async () => {
    if (!product) return;
    
    console.log('🔵 [DEBUG] Buy Now clicked for product:', product.id, product.name);
    
    try {
      console.log('🔵 [DEBUG] Sending checkout request...');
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
      
      console.log('🔵 [DEBUG] Response status:', response.status);
      console.log('🔵 [DEBUG] Response ok:', response.ok);
      
      if (response.ok) {
        const responseData = await response.json();
        console.log('🔵 [DEBUG] Response data:', responseData);
        const { url } = responseData;
        console.log('🔵 [DEBUG] Redirecting to:', url);
        window.location.href = url; // Redirect to Stripe Checkout
      } else {
        const errorText = await response.text();
        console.error('🔴 [ERROR] Checkout failed:', response.status, errorText);
        throw new Error(`Failed to create checkout session: ${response.status}`);
      }
    } catch (error) {
      console.error('🔴 [ERROR] Checkout error:', error);
      toast({
        title: "Error",
        description: "Failed to start checkout. Please try again.",
        variant: "destructive",
      });
    }
  };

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

  return (
    <>
      {/* Structured Data for SEO */}
      {product && (
        <>
          <ProductStructuredData 
            product={product}
            url={`https://roofmount.co.uk/product/${product.slug}`}
          />
          <BreadcrumbStructuredData 
            items={[
              { name: "Home", url: "https://roofmount.co.uk/" },
              { name: "Products", url: "https://roofmount.co.uk/products" },
              { name: product.category.name, url: `https://roofmount.co.uk/products/${product.category.slug}` },
              { name: product.name, url: `https://roofmount.co.uk/product/${product.slug}` }
            ]}
          />
        </>
      )}
      
      <Header />
      
      <div className="min-h-screen bg-slate-50">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-600 mb-6">
            <button 
              onClick={() => setLocation("/")}
              className="hover:text-primary"
            >
              Home
            </button>
            <span>/</span>
            <button 
              onClick={() => setLocation("/products")}
              className="hover:text-primary"
            >
              Products
            </button>
            <span>/</span>
            <button 
              onClick={() => setLocation(`/products/${product.category.slug}`)}
              className="hover:text-primary"
            >
              {product.category.name}
            </button>
            <span>/</span>
            <span>{product.name}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <Badge variant="secondary" className="mb-2">
                  {product.category.name}
                </Badge>
                <h1 className="text-3xl font-bold text-slate-800 mb-2">
                  {product.name}
                </h1>
                <p className="text-sm text-slate-500 mb-4">SKU: {product.sku}</p>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-3xl font-bold text-primary">
                    £{product.price}
                    <span className="text-sm text-slate-500 ml-2">+ VAT</span>
                  </span>
                  {product.inStock && (
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span className="text-sm font-medium">In Stock</span>
                    </div>
                  )}
                </div>
                <p className="text-slate-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <Separator />

              {/* Specifications */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Specifications</h3>
                <div className="grid grid-cols-2 gap-4">
                  {product.loadCapacity && (
                    <div>
                      <span className="text-sm text-slate-600">Load Capacity</span>
                      <p className="font-medium">{product.loadCapacity}</p>
                    </div>
                  )}
                  {product.material && (
                    <div>
                      <span className="text-sm text-slate-600">Material</span>
                      <p className="font-medium">{product.material}</p>
                    </div>
                  )}
                  {product.size && (
                    <div>
                      <span className="text-sm text-slate-600">Size</span>
                      <p className="font-medium">{product.size}</p>
                    </div>
                  )}
                  {product.angleRange && (
                    <div>
                      <span className="text-sm text-slate-600">Angle Range</span>
                      <p className="font-medium">{product.angleRange}</p>
                    </div>
                  )}
                </div>
              </div>

              <Separator />

              {/* Add to Cart */}
              <div className="space-y-4">
                <Button 
                  size="lg" 
                  className="w-full"
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Buy Now
                </Button>
                
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Free shipping on orders over £100</span>
                    </div>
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
