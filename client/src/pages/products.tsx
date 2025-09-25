import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProductGrid from "@/components/product-grid";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Grid, List } from "lucide-react";
import { useState } from "react";
import { SEOHead } from "@/components/seo-head";
import { Breadcrumbs } from "@/components/breadcrumbs";
import type { Product } from "@shared/schema";

// === CLEAN PRODUCTS PAGE - SIMPLE WITH 3 PRODUCTS ===

export default function Products() {
  const [sortBy, setSortBy] = useState("popularity");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.priceGBP - b.priceGBP;
      case "price-high":
        return b.priceGBP - a.priceGBP;
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <>
      <SEOHead
        title="Professional Roof Mount Products | Browse Our Complete Collection"
        description="Browse our complete collection of professional roof mounting solutions. Professional 1.25M & 2.5M Roof Mount Kits, Compact Mini Mount Kits. Detailed specifications, competitive pricing, fast UK delivery."
        keywords="professional roof mount products, roof mounting kits, industrial mounting systems, commercial roof mounts, UK roof mount supplier, mounting solutions catalog"
        canonicalUrl="https://roofmount.co.uk/products"
        ogTitle="Professional Roof Mount Products | The Roof Mount Shop"
        ogDescription="Browse our complete collection of professional roof mounting solutions with fast UK delivery."
        ogUrl="https://roofmount.co.uk/products"
      />
      <Header />
      
      <div className="min-h-screen bg-slate-50">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb Navigation */}
          <Breadcrumbs items={[{ name: "Products" }]} />
          
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-800 mb-2">
              Professional Roof Mount Products
            </h1>
            <p className="text-slate-600 text-lg">
              Browse our complete collection of professional mounting solutions. Each product features detailed specifications, competitive pricing, and fast UK delivery.
            </p>
            <div className="mt-4 space-y-2">
              <h2 className="text-xl font-semibold text-slate-700">Available Products:</h2>
              <ul className="text-slate-600 space-y-1">
                <li>• Professional 1.25M Roof Mount Kit - Compact industrial mounting solution</li>
                <li>• Professional 2.5M Roof Mount Kit - Heavy-duty commercial mounting system</li>
                <li>• Compact Mini Mount Kit - Space-saving mounting for smaller applications</li>
              </ul>
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-end items-center gap-4 mb-8">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">Sort by Popularity</SelectItem>
                <SelectItem value="name">Sort by Name</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex border rounded-md">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-primary text-white" : "bg-white text-slate-600"}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${viewMode === "list" ? "bg-primary text-white" : "bg-white text-slate-600"}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Product Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg p-4 animate-pulse">
                  <div className="h-48 bg-slate-200 rounded mb-4"></div>
                  <div className="h-4 bg-slate-200 rounded mb-2"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <ProductGrid products={sortedProducts} viewMode={viewMode} isLoading={false} />
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}