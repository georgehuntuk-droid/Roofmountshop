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
      name: "Heavy Duty Roof Mount RHD-150",
      slug: "heavy-duty-roof-mount-rhd-150",
      sku: "RHD-150-HD",
      description: "High-strength aluminum alloy construction with corrosion-resistant coating. Professional grade mounting solution for heavy commercial applications.",
      price: "129.99",
      categoryId: roofMountsCategory.id,
      loadCapacity: "250kg",
      material: "Steel Reinforced",
      size: "200x200mm",
      inStock: true,
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "Standard Roof Mount SRM-100",
      slug: "standard-roof-mount-srm-100", 
      sku: "SRM-100-ST",
      description: "Reliable aluminum construction perfect for standard rooftop installations. Weather-resistant and durable.",
      price: "79.99",
      categoryId: roofMountsCategory.id,
      loadCapacity: "150kg",
      material: "Aluminum Alloy",
      size: "150x150mm",
      inStock: true,
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "Pro Series Roof Mount PSR-200",
      slug: "pro-series-roof-mount-psr-200",
      sku: "PSR-200-PRO",
      description: "Professional grade with integrated safety features and load indicators. Premium choice for critical installations.",
      price: "149.99",
      categoryId: roofMountsCategory.id,
      loadCapacity: "300kg",
      material: "Reinforced Steel",
      size: "225x225mm",
      inStock: true,
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1460317442991-0ec209397118?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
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
    }
  ]);

  // Seed mini mount products  
  await db.insert(products).values([
    {
      name: "Mini Mount Pro MMP-30",
      slug: "mini-mount-pro-mmp-30",
      sku: "MMP-30-PRO",
      description: "Compact design with maximum holding power in minimal space. Perfect for lightweight applications.",
      price: "34.99",
      categoryId: miniMountsCategory.id,
      loadCapacity: "25kg",
      material: "Aluminum Alloy",
      size: "75x75mm",
      inStock: true,
      featured: true,
      imageUrl: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    },
    {
      name: "Heavy Mini Mount HMM-50", 
      slug: "heavy-mini-mount-hmm-50",
      sku: "HMM-50-HVY",
      description: "Maximum strength in compact size. Heavy-duty mini mounting solution.",
      price: "59.99",
      categoryId: miniMountsCategory.id,
      loadCapacity: "45kg",
      material: "Steel Reinforced",
      size: "125x125mm",
      inStock: true,
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    }
  ]);

  // Update category product counts
  await db.update(categories).set({ productCount: 3 }).where(eq(categories.id, roofMountsCategory.id));
  await db.update(categories).set({ productCount: 3 }).where(eq(categories.id, cornerMountsCategory.id));
  await db.update(categories).set({ productCount: 2 }).where(eq(categories.id, miniMountsCategory.id));

  console.log("Database seeded successfully!");
}

// Import eq function
import { eq } from "drizzle-orm";

export { seed };

// Run seed if this file is executed directly
seed().catch(console.error).finally(() => process.exit());