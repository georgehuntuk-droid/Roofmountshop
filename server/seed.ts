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
      name: "1.25m Non-Penetrating Roof Mount (Standard)",
      slug: "professional-125m-roof-mount-kit",
      sku: "RMS-125",
      description: "The industry standard square-footprint mount. Provides maximum stability for terrestrial and satellite antennas. Galvanized to BS EN ISO 1461. 1.25 metre pole without stays, 76mm support poles standard. Assembled from easily handled parts, the frame is ideal when installation prohibits fixing. Comprising of an extruded polystyrene foam base and an integral mesh support for concrete block ballast.",
      price: "995.00",
      categoryId: roofMountsCategory.id,
      loadCapacity: "Heavy Duty - 123kg",
      material: "Galvanized to BS EN ISO 1461",
      size: "1200mm x 1200mm (Square), 4x Standard Blocks",
      inStock: true,
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "2.5m Non-Penetrating Roof Mount (Heavy Duty)",
      slug: "professional-25m-roof-mount-kit",
      sku: "RMS-250",
      description: "Heavy-duty roof mount for larger antenna installations. Galvanized to BS EN ISO 1461. 2.5 metre pole with stays, 76mm support poles standard. Square footprint 1200 x 1200mm. Assembled from easily handled parts, the frame is ideal when installation prohibits fixing. Comprising of an extruded polystyrene foam base and an integral mesh support for concrete block ballast.",
      price: "1340.00",
      categoryId: roofMountsCategory.id,
      loadCapacity: "Heavy Duty - 174kg",
      material: "Galvanized to BS EN ISO 1461",
      size: "1200mm x 1200mm (Square), 4x Standard Blocks",
      inStock: true,
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    }
  ]);



  // Seed mini mount products  
  await db.insert(products).values([
    {
      name: "Compact Mini Roof Mount (Low Profile)",
      slug: "compact-mini-mount-kit",
      sku: "RMS-MINI",
      description: "Space-saving rectangular design. Ideal for tight roof spaces, Starlink, and lightweight antennas. Uses 2x standard concrete blocks. Galvanized to BS EN ISO 1461. Quick and easy to install, no drilling required. Built in trays for additional ballast if required. Polystyrene foam base construction. 60mm tube diameter.",
      price: "500.00",
      categoryId: miniMountsCategory.id,
      loadCapacity: "Light Duty - 95kg",
      material: "Galvanized to BS EN ISO 1461",
      size: "Rectangular (Compact), 2x Standard Blocks",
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