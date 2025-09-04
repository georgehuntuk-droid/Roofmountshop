import { db } from "./db";
import { categories, products } from "@shared/schema";

async function seed() {
  console.log("Seeding database...");

  // Clear existing data
  await db.delete(products);
  await db.delete(categories);

  // Seed categories
  const [roofMountsCategory] = await db.insert(categories).values({
    name: "Roof Mounts",
    slug: "roof-mounts",
    description: "Heavy-duty mounting systems designed for rooftop installations with exceptional load-bearing capacity."
  }).returning();

  const [cornerMountsCategory] = await db.insert(categories).values({
    name: "Corner Mounts", 
    slug: "corner-mounts",
    description: "Precision-engineered corner mounting solutions for secure and stable angular installations."
  }).returning();

  const [miniMountsCategory] = await db.insert(categories).values({
    name: "Mini Mounts",
    slug: "mini-mounts", 
    description: "Compact mounting systems perfect for space-constrained applications without compromising strength."
  }).returning();

  // Seed roof mount products
  await db.insert(products).values([
    {
      name: "Professional 1.25M Roof Mount Kit",
      slug: "professional-125m-roof-mount-kit",
      sku: "RMK-125-PRO",
      description: "Galvanized to BS ENISO 1461:1999. 1.25 metre pole without stays, 76Ø support poles standard. Lightweight construction with foot print 1200 x 1200. Assembled from easily handled parts, the frame is ideal when installation prohibits fixing. Comprising of an extruded polystyrene foam base and an integral mesh support for concrete block ballast. Concrete ballast not supplied.",
      price: "1010.00",
      categoryId: roofMountsCategory.id,
      loadCapacity: "Heavy Duty - 123kg",
      material: "Galvanized to BS ENISO 1461:1999",
      size: "1.25M Height, 76mm Pole",
      inStock: true,
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "Professional 2.5M Roof Mount Kit",
      slug: "professional-25m-roof-mount-kit",
      sku: "RMK-250-PRO",
      description: "Galvanized to BS ENISO 1461:1999. 2.5 metre pole as illustrated, 76Ø support poles standard. Lightweight construction with foot print 1200 x 1200. Assembled from easily handled parts, the frame is ideal when installation prohibits fixing. Comprising of an extruded polystyrene foam base and an integral mesh support for concrete block ballast. Concrete ballast not supplied.",
      price: "1340.00",
      categoryId: roofMountsCategory.id,
      loadCapacity: "Heavy Duty - 174kg",
      material: "Galvanized to BS ENISO 1461:1999",
      size: "2.5M Height, 76mm Pole",
      inStock: true,
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    }
  ]);



  // Seed mini mount products  
  await db.insert(products).values([
    {
      name: "Compact Mini Mount Kit",
      slug: "compact-mini-mount-kit",
      sku: "MMK-COMPACT",
      description: "Galvanized to BS ENISO 1461:1999. Quick and easy to install, ideal for restricted roof space. No drilling required with foot print 1200 x 600. Built in trays for additional ballast if required. Polystyrene foam base construction. 60mm tube diameter.",
      price: "500.00",
      categoryId: miniMountsCategory.id,
      loadCapacity: "Light Duty - 95kg",
      material: "Galvanized to BS ENISO 1461:1999",
      size: "1200 x 600 Footprint",
      inStock: true,
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    }
  ]);

  // Update category product counts
  await db.update(categories).set({ productCount: 2 }).where(eq(categories.id, roofMountsCategory.id));
  await db.update(categories).set({ productCount: 0 }).where(eq(categories.id, cornerMountsCategory.id));
  await db.update(categories).set({ productCount: 1 }).where(eq(categories.id, miniMountsCategory.id));

  console.log("Database seeded successfully!");
}

// Import eq function
import { eq } from "drizzle-orm";

export { seed };

// Run seed if this file is executed directly
seed().catch(console.error).finally(() => process.exit());