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
      name: '1.25m Non-Penetrating Roof Mount (Standard)',
      sku: 'RMS-125',
      description: 'The industry standard square-footprint mount. Provides maximum stability for terrestrial and satellite antennas. Galvanised to BS EN ISO 1461. 1.25 metre pole without stays, 76mm support poles standard. Assembled from easily handled parts, the frame is ideal when installation prohibits fixing. Comprising of an extruded polystyrene foam base and an integral mesh support for concrete block ballast.',
      priceGBP: 108500, // £1,085.00 in pence
      imageUrl: '/attached_assets/Generated_Image_November_25_2025_-_3_42AM_1764036937861.jpeg',
      loadCapacity: 'Heavy Duty - 123kg',
      material: 'Galvanised to BS EN ISO 1461',
      size: '1200mm x 1200mm (Square), 4x Standard Blocks',
      inStock: true,
    },
    {
      id: 19,
      slug: 'professional-25m-roof-mount-kit',
      name: '2.5m Non-Penetrating Roof Mount (Heavy Duty)',
      sku: 'RMS-250',
      description: 'Heavy-duty roof mount for larger antenna installations. Galvanised to BS EN ISO 1461. 2.5 metre pole with stays, 76mm support poles standard. Square footprint 1200 x 1200mm. Assembled from easily handled parts, the frame is ideal when installation prohibits fixing. Comprising of an extruded polystyrene foam base and an integral mesh support for concrete block ballast.',
      priceGBP: 143000, // £1,430.00 in pence
      imageUrl: '/attached_assets/Generated_Image_November_25_2025_-_2_06AM_1764030714520.jpeg',
      loadCapacity: 'Heavy Duty - 174kg',
      material: 'Galvanised to BS EN ISO 1461',
      size: '1200mm x 1200mm (Square), 4x Standard Blocks',
      inStock: true,
    },
    {
      id: 20,
      slug: 'compact-mini-mount-kit',
      name: 'Compact Mini Roof Mount (Low Profile)',
      sku: 'RMS-MINI',
      description: 'Space-saving rectangular design. Ideal for tight roof spaces, Starlink, and lightweight antennas. Uses 2x standard concrete blocks. Galvanised to BS EN ISO 1461. Quick and easy to install, no drilling required. Built in trays for additional ballast if required. Polystyrene foam base construction. 60mm tube diameter.',
      priceGBP: 59000, // £590.00 in pence
      imageUrl: '/attached_assets/Generated_Image_November_25_2025_-_4_08AM_1764036937860.jpeg',
      loadCapacity: 'Light Duty - 95kg',
      material: 'Galvanised to BS EN ISO 1461',
      size: 'Rectangular (Compact), 2x Standard Blocks',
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