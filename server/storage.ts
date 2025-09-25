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
      description: 'Galvanised to BS EN ISO 1461:1999. 1.25 metre pole without stays. 76Ø support pole standard. Lightweight construction. Concrete ballast not supplied Foot print 1200 x 1200. Assembled from easily handled parts the frame is ideal when installation prohibits fixing. Comprising of an extruded polystyrene foam base and an integral mesh support for concrete block ballast. The frame can be supplied with the top support pole.',
      priceGBP: 108500, // £1,085.00 in pence
      imageUrl: '/attached_assets/b3c2a5dedee54ca3fe5ef3c40db1d431_1758759849566.png',
      loadCapacity: 'Heavy Duty Load Capacity',
      material: 'Premium Galvanised Construction',
      size: '1.25m Professional Kit',
      inStock: true,
    },
    {
      id: 19,
      slug: 'professional-25m-roof-mount-kit',
      name: 'Professional 2.5M Roof Mount Kit',
      sku: 'PRMK-250',
      description: 'Galvanised to BS EN ISO 1461:1999. 2.5 metre pole as illustrated. 76Ø support pole standard. Lightweight construction. Concrete ballast not supplied Foot print 1200 x 1200. Assembled from easily handled parts the frame is ideal when installation prohibits fixing. Comprising of an extruded polystyrene foam base and an integral mesh support for concrete block ballast. The frame can be supplied with the top support pole.',
      priceGBP: 143000, // £1,430.00 in pence
      imageUrl: '/attached_assets/b3c2a5dedee54ca3fe5ef3c40db1d431_1758759849566.png',
      loadCapacity: 'Heavy Duty Load Capacity',
      material: 'Premium Steel Construction',
      size: '2.5m Professional Kit',
      inStock: true,
    },
    {
      id: 20,
      slug: 'compact-mini-mount-kit',
      name: 'Compact Mini Mount Kit',
      sku: 'CMK-MINI',
      description: 'Compact Design • Lightweight Construction • Mini Mount Kit • 60mm Mounting Pole • Complete Installation Hardware • No Drilling Required • Space-efficient mounting solution perfect for residential and light commercial applications.',
      priceGBP: 59000, // £590.00 in pence
      imageUrl: '/attached_assets/d65808fd5fbb8c057970a1be9b129d2c_1758759861632.png',
      loadCapacity: 'Compact Design',
      material: 'Lightweight Construction',
      size: 'Mini Mount Kit',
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