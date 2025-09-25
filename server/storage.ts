import { 
  type Product, 
  type Order, 
  type InsertProduct, 
  type InsertOrder
} from "@shared/schema";

// === CLEAN IN-MEMORY STORAGE - NO DATABASE COMPLEXITY ===

export interface IStorage {
  // Products
  getProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  getProductById(id: number): Promise<Product | undefined>;
  
  // Orders (for webhook tracking)
  createOrder(order: InsertOrder): Promise<Order>;
  getOrderByStripeSessionId(stripeSessionId: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private orders: Map<string, Order> = new Map(); // Key: stripe session ID

  // HARDCODED PRODUCTS - No database sync issues!
  private readonly PRODUCTS: Product[] = [
    {
      id: 18,
      slug: 'professional-125m-roof-mount-kit',
      name: 'Professional 1.25M Roof Mount Kit',
      sku: 'PRMK-125',
      description: 'Heavy-duty roof mounting system designed for professional installations. Engineered for maximum durability and load-bearing capacity.',
      priceGBP: 108500, // £1,085.00 in pence
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      loadCapacity: '150kg maximum',
      material: 'Anodized Aluminum',
      size: '1.25m x 0.8m',
      angleRange: '5° to 45°',
      inStock: true,
    },
    {
      id: 19,
      slug: 'professional-25m-roof-mount-kit',
      name: 'Professional 2.5M Roof Mount Kit',
      sku: 'PRMK-250',
      description: 'Extended professional mounting system for larger installations. Premium materials and engineering for demanding commercial applications.',
      priceGBP: 143000, // £1,430.00 in pence
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      loadCapacity: '300kg maximum',
      material: 'Anodized Aluminum',
      size: '2.5m x 1.2m',
      angleRange: '5° to 60°',
      inStock: true,
    },
    {
      id: 20,
      slug: 'compact-mini-mount-kit',
      name: 'Compact Mini Mount Kit',
      sku: 'CMK-MINI',
      description: 'Space-efficient mounting solution for smaller installations. Perfect for residential and light commercial applications.',
      priceGBP: 59000, // £590.00 in pence
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      loadCapacity: '75kg maximum',
      material: 'Powder-coated Steel',
      size: '0.6m x 0.4m',
      angleRange: '10° to 30°',
      inStock: true,
    },
  ];

  async getProducts(): Promise<Product[]> {
    return [...this.PRODUCTS]; // Return copy
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    return this.PRODUCTS.find(p => p.slug === slug);
  }

  async getProductById(id: number): Promise<Product | undefined> {
    return this.PRODUCTS.find(p => p.id === id);
  }

  async createOrder(orderData: InsertOrder): Promise<Order> {
    const order: Order = {
      id: orderData.stripeSessionId,
      ...orderData,
      createdAt: new Date().toISOString(),
    };
    
    this.orders.set(orderData.stripeSessionId, order);
    return order;
  }

  async getOrderByStripeSessionId(stripeSessionId: string): Promise<Order | undefined> {
    return this.orders.get(stripeSessionId);
  }
}

// Single storage instance - no database complexity!
export const storage = new MemStorage();