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

  // Seed roof mount products based on FLA specifications
  await db.insert(products).values([
    {
      name: "FLA Roof Mount Assembly 1 Corner (3.0M Pole)",
      slug: "fla-roof-mount-assembly-1-corner-3m",
      sku: "3/RMA/001-COMPLETE",
      description: "Professional single corner roof mount assembly with 3 metre 114.3mm heavy duty gantry pole. Complete kit includes frame sections, bracing plates, diagonal supports and all fixings. Designed for permanent rooftop installations requiring single point mounting.",
      price: "485.00",
      categoryId: roofMountsCategory.id,
      loadCapacity: "Heavy duty commercial",
      material: "Galvanized Steel Frame",
      size: "Complete Assembly Kit",
      inStock: true,
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "FLA Roof Mount Assembly 2 Corner (3.0M Pole)",
      slug: "fla-roof-mount-assembly-2-corner-3m",
      sku: "36RMA001-COMPLETE", 
      description: "Heavy duty dual corner roof mount assembly with twin 3 metre 114.3mm gantry poles. Enhanced stability with horizontal and diagonal bracing. Complete professional installation kit with all fixings and roof mate boards.",
      price: "685.00",
      categoryId: roofMountsCategory.id,
      loadCapacity: "Extra heavy duty",
      material: "Galvanized Steel Frame",
      size: "Twin Pole Assembly",
      inStock: true,
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "FLA Pallet Mount 1.25M Pole",
      slug: "fla-pallet-mount-125m",
      sku: "3/PMA/011-125M",
      description: "Compact pallet mount system with 1.25 metre pole. Frame channel construction with wire grillage for additional ballast stability. Includes roof mate boards and complete fixing kit. Ideal for smaller installations.",
      price: "295.00",
      categoryId: roofMountsCategory.id,
      loadCapacity: "Standard duty",
      material: "Steel Frame Channels",
      size: "1.25M Pole Height",
      inStock: true,
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1460317442991-0ec209397118?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "FLA Pallet Mount 2.50M Pole",
      slug: "fla-pallet-mount-250m",
      sku: "3/PMA/002-250M",
      description: "Extended height pallet mount with 2.5 metre sectional pole (base + top sections). Enhanced with stay angles for superior stability. Wire grillage ballast system with roof mate board protection.",
      price: "395.00",
      categoryId: roofMountsCategory.id,
      loadCapacity: "Medium duty",
      material: "Steel Frame with Stay Angles",
      size: "2.50M Pole Height",
      inStock: true,
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    }
  ]);

  // Seed corner mount products
  await db.insert(products).values([
    {
      name: "Adjustable Corner Mount ACM-75",
      slug: "adjustable-corner-mount-acm-75",
      sku: "ACM-75-ADJ",
      description: "Versatile corner mounting with 360° adjustment capability. Perfect for complex installations.",
      price: "64.99",
      categoryId: cornerMountsCategory.id,
      material: "Aluminum",
      angleRange: "0°-360°",
      size: "75x75mm",
      inStock: true,
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "Standard Corner Mount SCM-60",
      slug: "standard-corner-mount-scm-60",
      sku: "SCM-60-ST",
      description: "Reliable steel construction for standard corner mounting applications.",
      price: "49.99",
      categoryId: cornerMountsCategory.id,
      material: "Steel",
      angleRange: "45°-135°",
      size: "60x60mm",
      inStock: true,
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "Heavy Corner Mount HCM-100",
      slug: "heavy-corner-mount-hcm-100",
      sku: "HCM-100-HD",
      description: "Reinforced steel construction for heavy-duty corner installations.",
      price: "79.99",
      categoryId: cornerMountsCategory.id,
      material: "Reinforced Steel",
      angleRange: "30°-150°",
      size: "100x100mm",
      inStock: true,
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "Precision Corner Mount PCM-85",
      slug: "precision-corner-mount-pcm-85",
      sku: "PCM-85-PRE",
      description: "CNC machined precision corner mount for critical applications.",
      price: "89.99",
      categoryId: cornerMountsCategory.id,
      material: "CNC Machined",
      angleRange: "15°-165°",
      size: "85x85mm",
      inStock: true,
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1460317442991-0ec209397118?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    }
  ]);

  // Seed mini mount products based on FLA specifications
  await db.insert(products).values([
    {
      name: "FLA Mini Mount Assembly (0.48M Pole)",
      slug: "fla-mini-mount-assembly-048m",
      sku: "3/MM/048-COMPLETE",
      description: "Compact mini mount system with 0.48 metre base pole. Features channel side sections with cross channels and angles for secure ballast retention. Complete kit includes roof mate board and all M12 fixings. Perfect for lightweight installations.",
      price: "145.00",
      categoryId: miniMountsCategory.id,
      loadCapacity: "Light duty",
      material: "Steel Channel Construction",
      size: "0.48M Pole Height",
      inStock: true,
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "FLA Mini Mount Assembly (0.60M Pole)",
      slug: "fla-mini-mount-assembly-060m",
      sku: "3/MM/060-COMPLETE",
      description: "Extended mini mount with 0.60 metre base pole for increased height. Steel channel frame with cross angles for enhanced stability. Includes paving slab guides and ballast system with roof mate board protection.",
      price: "165.00",
      categoryId: miniMountsCategory.id,
      loadCapacity: "Light-medium duty",
      material: "Steel Channel with Cross Angles",
      size: "0.60M Pole Height",
      inStock: true,
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    }
  ]);

  // Update category product counts
  await db.update(categories).set({ productCount: 4 }).where(eq(categories.id, roofMountsCategory.id));
  await db.update(categories).set({ productCount: 4 }).where(eq(categories.id, cornerMountsCategory.id));
  await db.update(categories).set({ productCount: 2 }).where(eq(categories.id, miniMountsCategory.id));

  console.log("Database seeded successfully!");
}

// Import eq function
import { eq } from "drizzle-orm";

export { seed };

// Run seed if this file is executed directly
seed().catch(console.error).finally(() => process.exit());