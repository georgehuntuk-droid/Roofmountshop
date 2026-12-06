import ProductCard from "@/components/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@shared/schema";

interface ProductGridProps {
  products: Product[];
  isLoading: boolean;
  viewMode?: "grid" | "list";
}

export default function ProductGrid({ products, isLoading, viewMode = "grid" }: ProductGridProps) {
  if (isLoading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <Skeleton key={i} className="h-80 rounded-lg" />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">No products found</h3>
        <p className="text-slate-600">Try adjusting your search or filter criteria.</p>
      </div>
    );
  }

  const gridClass = viewMode === "grid" 
    ? "grid md:grid-cols-2 lg:grid-cols-4 gap-6"
    : "grid grid-cols-1 gap-4";

  return (
    <div className={gridClass}>
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          variant={viewMode}
        />
      ))}
    </div>
  );
}
