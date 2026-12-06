import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { Category } from "@shared/schema";

const categoryImages = {
  "roof-mounts": "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
  "corner-mounts": "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
  "mini-mounts": "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
};

export default function CategoryOverview() {
  const { data: categories = [], isLoading } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Skeleton className="h-8 w-64 mx-auto mb-4" />
            <Skeleton className="h-6 w-96 mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-80 rounded-xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Our Product Categories
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Discover our comprehensive range of mounting solutions designed for professional applications
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link key={category.id} href={`/products/${category.slug}`}>
              <Card className="group bg-slate-50 hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden">
                <div 
                  className="h-64 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${categoryImages[category.slug as keyof typeof categoryImages] || categoryImages["roof-mounts"]}')`
                  }}
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-slate-600 mb-4">
                    {category.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">
                      {category.productCount} Products
                    </span>
                    <span className="text-primary hover:text-primary/80 font-medium flex items-center">
                      View All
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
