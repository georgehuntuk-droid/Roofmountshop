import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ProductGrid from "@/components/product-grid";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Grid, List } from "lucide-react";
import { useState } from "react";
import { SEOHead } from "@/components/seo-head";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SITE_URL } from "@/lib/seo";
import type { Product } from "@shared/schema";

export default function Products() {
  const [sortBy, setSortBy] = useState("popularity");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case "sku":
        return a.sku.localeCompare(b.sku);
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  return (
    <>
      <SEOHead
        title="NPRM Roof Mounts & Non-Penetrating Systems | RMS UK"
        description="Shop UK-made NPRM non-penetrating roof mounts: compact, standard and heavy-duty systems for telecoms and satellite equipment. Galvanised S355 steel."
        keywords="NPRM roof mounts, non-penetrating roof mount, non-penetrating roof mounts, industrial roof mount products, UK manufacturer, telecoms mounting, antenna mount, RMS"
        canonicalUrl={`${SITE_URL}/products`}
        ogTitle="NPRM Roof Mounts & Non-Penetrating Systems | RMS"
        ogDescription="Explore UK-manufactured NPRM roof mount systems for telecoms, satellite and antenna installations."
        ogUrl={`${SITE_URL}/products`}
      />
      <Header />
      
      <div className="min-h-screen bg-slate-50">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb Navigation */}
          <Breadcrumbs items={[{ name: "Products" }]} />
          
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="font-heading text-3xl font-bold text-navy mb-2">
              NPRM Roof Mounts & Products
            </h1>
            <p className="text-slate-600 text-lg">
              Browse our NPRM (non-penetrating roof mount) systems, made in the UK from galvanised S355 steel.
            </p>
          </div>

          {/* Controls */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              {isLoading ? "Loading products..." : `${products.length} products`}
            </p>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">Sort by Popularity</SelectItem>
                <SelectItem value="name">Sort by Name</SelectItem>
                <SelectItem value="sku">Sort by SKU</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex border rounded-md">
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-primary text-white" : "bg-white text-slate-600"}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                onClick={() => setViewMode("list")}
                className={`p-2 ${viewMode === "list" ? "bg-primary text-white" : "bg-white text-slate-600"}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Product Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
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