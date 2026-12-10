import { 
  type Product, 
  type Order, 
  type QuoteRequest,
  type InsertProduct, 
  type InsertOrder,
  type InsertQuoteRequest
} from "@shared/schema";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  getProductById(id: number): Promise<Product | undefined>;
  getProductsByCategory(category: "kit" | "spare"): Promise<Product[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  getOrderByStripeSessionId(stripeSessionId: string): Promise<Order | undefined>;
  createQuoteRequest(quote: InsertQuoteRequest): Promise<QuoteRequest>;
  getQuoteRequests(): Promise<QuoteRequest[]>;
}

export class MemStorage implements IStorage {
  private orders: Map<string, Order> = new Map();
  private quoteRequests: QuoteRequest[] = [];
  private quoteIdCounter = 1;

  private readonly PRODUCTS: Product[] = [
    {
      id: 20,
      slug: 'compact-mini-mount-kit',
      name: 'Compact Mini Roof Mount (Low Profile)',
      sku: 'RMS-MINI',
      description: 'Space-saving rectangular design. Ideal for tight roof spaces, Starlink, and lightweight antennas. Uses 2x standard concrete blocks. Manufactured from S355 structural grade steel with full material traceability. Galvanised to BS EN ISO 1461. Quick and easy to install, no drilling required. Built-in trays for additional ballast if required. Polystyrene foam base construction. 60mm tube diameter.',
      priceGBP: 59000,
      imageUrl: '/attached_assets/Generated_Image_November_25_2025_-_4_08AM_1764036937860.jpeg',
      loadCapacity: 'Approx. 95 kg (frame only, excl. ballast)',
      material: 'S355 Structural Grade Steel — Galvanised to BS EN ISO 1461',
      size: 'Rectangular (Compact), 2x Standard Blocks',
      inStock: true,
      category: 'kit',
      whatsInTheBox: [
        '1x Compact non-penetrating roof frame',
        '1x Galvanised antenna pole (60mm OD)',
        '2x Extruded polystyrene foam base pads',
        '2x Integral mesh supports for concrete block ballast',
        '1x Complete fastener set (bolts, nuts, washers)',
        'Assembly instructions',
      ],
    },
    {
      id: 18,
      slug: 'professional-125m-roof-mount-kit',
      name: '1.25m Non-Penetrating Roof Mount (Standard)',
      sku: 'RMS-125',
      description: 'The industry standard square-footprint mount. Provides maximum stability for terrestrial and satellite antennas. Manufactured from S355 structural grade steel with full material traceability. Galvanised to BS EN ISO 1461. 1.25 metre pole without stays, 76mm support poles standard. Assembled from easily handled parts, the frame is ideal when installation prohibits fixing. Comprising of an extruded polystyrene foam base and an integral mesh support for concrete block ballast.',
      priceGBP: 108500,
      imageUrl: '/attached_assets/Generated_Image_November_25_2025_-_3_42AM_1764036937861.jpeg',
      loadCapacity: 'Approx. 123 kg (frame only, excl. ballast)',
      material: 'S355 Structural Grade Steel — Galvanised to BS EN ISO 1461',
      size: '1200mm x 1200mm (Square), 4x Standard Blocks',
      inStock: true,
      category: 'kit',
      whatsInTheBox: [
        '1x Non-penetrating roof frame (1200 x 1200mm)',
        '1x 1.25m galvanised antenna pole (76mm OD)',
        '4x Extruded polystyrene foam base pads',
        '4x Integral mesh supports for concrete block ballast',
        '1x Complete fastener set (bolts, nuts, washers)',
        'Assembly instructions',
      ],
    },
    {
      id: 19,
      slug: 'professional-25m-roof-mount-kit',
      name: '2.5m Non-Penetrating Roof Mount (Heavy Duty)',
      sku: 'RMS-250',
      description: 'Heavy-duty roof mount for larger antenna installations. Manufactured from S355 structural grade steel with full material traceability. Galvanised to BS EN ISO 1461. 2.5 metre pole with stays, 76mm support poles standard. Square footprint 1200 x 1200mm. Assembled from easily handled parts, the frame is ideal when installation prohibits fixing. Comprising of an extruded polystyrene foam base and an integral mesh support for concrete block ballast.',
      priceGBP: 143000,
      imageUrl: '/attached_assets/Generated_Image_November_25_2025_-_2_06AM_1764030714520.jpeg',
      loadCapacity: 'Approx. 174 kg (frame only, excl. ballast)',
      material: 'S355 Structural Grade Steel — Galvanised to BS EN ISO 1461',
      size: '1200mm x 1200mm (Square), 4x Standard Blocks',
      inStock: true,
      category: 'kit',
      whatsInTheBox: [
        '1x Non-penetrating roof frame (1200 x 1200mm)',
        '1x 2.5m galvanised antenna pole (76mm OD)',
        '3x Guy wire stays with turnbuckles',
        '4x Extruded polystyrene foam base pads',
        '4x Integral mesh supports for concrete block ballast',
        '1x Complete fastener set (bolts, nuts, washers)',
        'Assembly instructions',
      ],
    },
    {
      id: 21,
      slug: 'hd-3m-roof-mount-kit',
      name: '3.3m HD Non-Penetrating Roof Mount (Extra Heavy Duty)',
      sku: 'RMS-HD',
      description: 'The largest mount in the RMS range. Designed for heavy payloads and tall antenna arrays requiring maximum clear pole length. Manufactured from S355 structural grade steel with full material traceability. Galvanised to BS EN ISO 1461. 3.1 metre pole, 114.3mm diameter support poles standard. 2000 x 2000mm footprint. Assembled from easily handled parts, the frame is ideal when installation prohibits fixing. Comprising of an extruded polystyrene foam base and an integral mesh support for concrete block ballast. The frame can be supplied with the top support pole to customer requirements. Concrete ballast not supplied.',
      priceGBP: 0,
      imageUrl: '/attached_assets/image-dc45711d-44ce-41c4-836d-6bc0abaad5d7_1772667192613.avif',
      loadCapacity: 'Approx. 350 kg (frame only, excl. ballast)',
      material: 'S355 Structural Grade Steel — Galvanised to BS EN ISO 1461',
      size: '2000mm x 2000mm (Square), Standard Concrete Blocks',
      inStock: true,
      category: 'kit',
      whatsInTheBox: [
        '1x Non-penetrating roof frame (2000 x 2000mm)',
        '1x 3.1m galvanised antenna pole (114.3mm OD)',
        '114.3mm diameter support poles',
        'Extruded polystyrene foam base pads',
        'Integral mesh supports for concrete block ballast',
        '1x Complete fastener set (bolts, nuts, washers)',
        'Assembly instructions',
      ],
    },
    {
      id: 30,
      slug: 'u-bolt-48mm-kit',
      name: 'U-Bolt Kit — 48.3mm',
      sku: '20UB005',
      description: 'Heavy-duty U-bolt kit for 48.3mm OD tubes. Supplied complete with 4 nuts and 2 sets of washers. S355 grade steel, galvanised to BS EN ISO 1461. Designed for secure antenna pole and crossover plate connections on non-penetrating roof mount systems.',
      priceGBP: 0,
      imageUrl: '',
      material: 'S355 Grade Steel — Galvanised to BS EN ISO 1461',
      inStock: true,
      category: 'spare',
    },
    {
      id: 31,
      slug: 'u-bolt-60mm-kit',
      name: 'U-Bolt Kit — 60.3mm',
      sku: '20UB006',
      description: 'Heavy-duty U-bolt kit for 60.3mm OD tubes. Supplied complete with 4 nuts and 2 sets of washers. S355 grade steel, galvanised to BS EN ISO 1461. Designed for secure antenna pole and crossover plate connections on non-penetrating roof mount systems.',
      priceGBP: 0,
      imageUrl: '',
      material: 'S355 Grade Steel — Galvanised to BS EN ISO 1461',
      inStock: true,
      category: 'spare',
    },
    {
      id: 32,
      slug: 'crossover-plate-profile',
      name: 'Crossover Plate (Profile Plate)',
      sku: 'COP-S355',
      description: 'Heavy-duty crossover plate manufactured from S355 structural grade steel. Available in 6mm and 8mm plate thickness for heavy-duty applications. Enables pole-to-pole connections at 90° angles. Galvanised to BS EN ISO 1461. Full material traceability. Designed to work with all RMS non-penetrating roof mount kits.',
      priceGBP: 0,
      imageUrl: '',
      material: 'S355 Structural Grade Steel (6mm / 8mm plate)',
      inStock: true,
      category: 'spare',
    },
    {
      id: 33,
      slug: 'antenna-tube-48mm',
      name: 'Galvanised Antenna Tube — 48.3mm OD',
      sku: 'TUBE-48',
      description: '48.3mm OD x 3.2mm wall thickness galvanised antenna tube. Hot-formed CHS S355J2H to BS EN 10210. Galvanised to BS EN ISO 1461. Available in lengths from 1m to 4m in 500mm increments. Standard scaffolding tube diameter compatible with all industry-standard clamps and fittings.',
      priceGBP: 0,
      imageUrl: '',
      material: 'S355J2H CHS — Galvanised to BS EN ISO 1461',
      size: '48.3mm OD x 3.2mm wall thickness',
      inStock: true,
      category: 'spare',
    },
  ];

  async getProducts(): Promise<Product[]> {
    return [...this.PRODUCTS];
  }

  async getProductsByCategory(category: "kit" | "spare"): Promise<Product[]> {
    return this.PRODUCTS.filter(p => p.category === category);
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

  async createQuoteRequest(quoteData: InsertQuoteRequest): Promise<QuoteRequest> {
    const quote: QuoteRequest = {
      id: this.quoteIdCounter++,
      ...quoteData,
      createdAt: new Date().toISOString(),
    };
    this.quoteRequests.push(quote);
    console.log('=== NEW QUOTE REQUEST ===');
    console.log('Name:', quote.name);
    console.log('Company:', quote.company);
    console.log('Email:', quote.email);
    console.log('Postcode:', quote.projectPostcode);
    console.log('Products:', quote.productsOfInterest);
    console.log('Quantity:', quote.quantity);
    console.log('Technical Requirements:', quote.technicalRequirements || 'None specified');
    console.log('===========================');
    return quote;
  }

  async getQuoteRequests(): Promise<QuoteRequest[]> {
    return [...this.quoteRequests];
  }
}

export const storage = new MemStorage();
