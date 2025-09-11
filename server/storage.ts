import { 
  categories, 
  products, 
  cartItems, 
  quoteRequests,
  orders,
  orderItems,
  customers,
  type Category, 
  type Product, 
  type CartItem, 
  type QuoteRequest,
  type Order,
  type OrderItem,
  type Customer,
  type InsertCategory, 
  type InsertProduct, 
  type InsertCartItem, 
  type InsertQuoteRequest,
  type InsertOrder,
  type InsertOrderItem,
  type InsertCustomer,
  type CustomerLogin,
  type CustomerRegister,
  type ProductWithCategory,
  type CartItemWithProduct,
  type OrderWithItems
} from "@shared/schema";
import { db } from "./db";
import { eq, and, sql, desc } from "drizzle-orm";

export interface IStorage {
  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Products
  getProducts(): Promise<Product[]>;
  getProductsByCategory(categoryId: number): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<ProductWithCategory | undefined>;
  getProductById(id: number): Promise<Product | undefined>;
  searchProducts(query: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;

  // Customers
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  getCustomerByEmail(email: string): Promise<Customer | undefined>;
  getCustomerById(id: number): Promise<Customer | undefined>;
  updateCustomer(id: number, updates: Partial<InsertCustomer>): Promise<Customer | undefined>;
  getAllCustomers(): Promise<Customer[]>;
  getCustomerOrders(customerId: number): Promise<Order[]>;

  // Cart
  getCartItems(sessionId?: string, customerId?: number): Promise<CartItemWithProduct[]>;
  addToCart(cartItem: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: number, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: number): Promise<boolean>;
  clearCart(sessionId?: string, customerId?: number): Promise<void>;
  transferCartToCustomer(sessionId: string, customerId: number): Promise<void>;

  // Quote Requests
  createQuoteRequest(quoteRequest: InsertQuoteRequest): Promise<QuoteRequest>;
  getAllQuoteRequests(): Promise<QuoteRequest[]>;

  // Orders
  createOrder(orderData: any): Promise<Order>;
  createOrderFromCart(sessionId?: string, customerId?: number, orderData?: InsertOrder): Promise<Order>;
  getOrders(options: { status?: string; page: number; limit: number; customerId?: number }): Promise<Order[]>;
  getOrderById(id: number): Promise<OrderWithItems | undefined>;
  updateOrderStatus(id: number, status: string, notes?: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private categories: Map<number, Category>;
  private products: Map<number, Product>;
  private cartItems: Map<number, CartItem>;
  private quoteRequests: Map<number, QuoteRequest>;
  private currentCategoryId: number;
  private currentProductId: number;
  private currentCartItemId: number;
  private currentQuoteRequestId: number;

  constructor() {
    this.categories = new Map();
    this.products = new Map();
    this.cartItems = new Map();
    this.quoteRequests = new Map();
    this.currentCategoryId = 1;
    this.currentProductId = 1;
    this.currentCartItemId = 1;
    this.currentQuoteRequestId = 1;

    this.seedData();
  }

  private seedData() {
    // Seed categories
    const roofMountsCategory = this.createCategorySync({
      name: "Roof Mounts",
      slug: "roof-mounts",
      description: "Heavy-duty mounting systems designed for rooftop installations with exceptional load-bearing capacity."
    });

    const cornerMountsCategory = this.createCategorySync({
      name: "Corner Mounts", 
      slug: "corner-mounts",
      description: "Precision-engineered corner mounting solutions for secure and stable angular installations."
    });

    const miniMountsCategory = this.createCategorySync({
      name: "Mini Mounts",
      slug: "mini-mounts", 
      description: "Compact mounting systems perfect for space-constrained applications without compromising strength."
    });

    // Seed roof mount products
    this.createProductSync({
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
    });

    this.createProductSync({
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
    });

    this.createProductSync({
      name: "Weather Proof Mount WPM-120",
      slug: "weather-proof-mount-wpm-120",
      sku: "WPM-120-WR", 
      description: "Stainless steel construction designed for extreme weather conditions. Superior corrosion resistance.",
      price: "159.99",
      categoryId: roofMountsCategory.id,
      loadCapacity: "180kg",
      material: "Stainless Steel",
      size: "175x175mm",
      inStock: true,
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    });

    this.createProductSync({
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
    });

    this.createProductSync({
      name: "Adjustable Roof Mount ARM-90",
      slug: "adjustable-roof-mount-arm-90",
      sku: "ARM-90-ADJ",
      description: "Variable angle adjustment from 0° to 45°. Perfect for sloped roof installations.",
      price: "94.99",
      categoryId: roofMountsCategory.id,
      loadCapacity: "120kg",
      material: "Aluminum",
      size: "140x140mm",
      inStock: true,
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    });

    this.createProductSync({
      name: "Commercial Roof Mount CRM-180",
      slug: "commercial-roof-mount-crm-180",
      sku: "CRM-180-COM",
      description: "Heavy-duty commercial grade mounting system. Designed for large-scale installations.",
      price: "189.99",
      categoryId: roofMountsCategory.id,
      loadCapacity: "350kg",
      material: "Galvanized Steel",
      size: "250x250mm",
      inStock: true,
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    });

    // Seed corner mount products
    this.createProductSync({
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
    });

    this.createProductSync({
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
    });

    this.createProductSync({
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
    });

    this.createProductSync({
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
    });

    // Seed mini mount products  
    this.createProductSync({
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
    });

    this.createProductSync({
      name: "Micro Mount Basic MMB-20",
      slug: "micro-mount-basic-mmb-20",
      sku: "MMB-20-BS",
      description: "Ultra-compact mounting solution for space-constrained installations.",
      price: "19.99",
      categoryId: miniMountsCategory.id,
      loadCapacity: "15kg",
      material: "Steel",
      size: "50x50mm",
      inStock: true,
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    });

    this.createProductSync({
      name: "Adjustable Mini Mount AMM-40",
      slug: "adjustable-mini-mount-amm-40",
      sku: "AMM-40-ADJ",
      description: "Mini mount with tilt and rotation adjustment capabilities.",
      price: "44.99",
      categoryId: miniMountsCategory.id,
      loadCapacity: "30kg",
      material: "Aluminum",
      size: "100x100mm",
      inStock: true,
      featured: false,
      imageUrl: "https://images.unsplash.com/photo-1460317442991-0ec209397118?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
    });

    this.createProductSync({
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
    });

    // Update category product counts
    this.updateCategoryProductCount(roofMountsCategory.id);
    this.updateCategoryProductCount(cornerMountsCategory.id);
    this.updateCategoryProductCount(miniMountsCategory.id);
  }

  private createCategorySync(insertCategory: InsertCategory): Category {
    const id = this.currentCategoryId++;
    const category: Category = { ...insertCategory, id, productCount: 0 };
    this.categories.set(id, category);
    return category;
  }

  private createProductSync(insertProduct: InsertProduct): Product {
    const id = this.currentProductId++;
    const product: Product = { 
      ...insertProduct, 
      id,
      size: insertProduct.size || null,
      loadCapacity: insertProduct.loadCapacity || null,
      material: insertProduct.material || null,
      angleRange: insertProduct.angleRange || null,
      inStock: insertProduct.inStock !== undefined ? insertProduct.inStock : true,
      featured: insertProduct.featured !== undefined ? insertProduct.featured : false
    };
    this.products.set(id, product);
    return product;
  }

  private updateCategoryProductCount(categoryId: number) {
    const category = this.categories.get(categoryId);
    if (category) {
      const productCount = Array.from(this.products.values()).filter(p => p.categoryId === categoryId).length;
      this.categories.set(categoryId, { ...category, productCount });
    }
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(c => c.slug === slug);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = this.currentCategoryId++;
    const category: Category = { ...insertCategory, id, productCount: 0 };
    this.categories.set(id, category);
    return category;
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductsByCategory(categoryId: number): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.categoryId === categoryId);
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.featured);
  }

  async getProductBySlug(slug: string): Promise<ProductWithCategory | undefined> {
    const product = Array.from(this.products.values()).find(p => p.slug === slug);
    if (!product) return undefined;
    
    const category = this.categories.get(product.categoryId);
    if (!category) return undefined;
    
    return { ...product, category };
  }

  async getProductById(id: number): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async searchProducts(query: string): Promise<Product[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.products.values()).filter(p => 
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.sku.toLowerCase().includes(lowerQuery)
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = this.currentProductId++;
    const product: Product = { 
      ...insertProduct, 
      id,
      size: insertProduct.size || null,
      loadCapacity: insertProduct.loadCapacity || null,
      material: insertProduct.material || null,
      angleRange: insertProduct.angleRange || null,
      inStock: insertProduct.inStock !== undefined ? insertProduct.inStock : true,
      featured: insertProduct.featured !== undefined ? insertProduct.featured : false
    };
    this.products.set(id, product);
    this.updateCategoryProductCount(product.categoryId);
    return product;
  }

  // Cart
  async getCartItems(sessionId: string): Promise<CartItemWithProduct[]> {
    const items = Array.from(this.cartItems.values()).filter(item => item.sessionId === sessionId);
    const itemsWithProducts: CartItemWithProduct[] = [];
    
    for (const item of items) {
      const product = this.products.get(item.productId);
      if (product) {
        itemsWithProducts.push({ ...item, product });
      }
    }
    
    return itemsWithProducts;
  }

  async addToCart(insertCartItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existingItem = Array.from(this.cartItems.values()).find(
      item => item.sessionId === insertCartItem.sessionId && item.productId === insertCartItem.productId
    );

    if (existingItem) {
      // Update quantity
      const updatedItem = { ...existingItem, quantity: existingItem.quantity + (insertCartItem.quantity || 1) };
      this.cartItems.set(existingItem.id, updatedItem);
      return updatedItem;
    } else {
      // Create new item
      const id = this.currentCartItemId++;
      const cartItem: CartItem = { 
        ...insertCartItem, 
        id,
        quantity: insertCartItem.quantity || 1,
        customerId: insertCartItem.customerId || null,
        sessionId: insertCartItem.sessionId || null
      };
      this.cartItems.set(id, cartItem);
      return cartItem;
    }
  }

  async updateCartItem(id: number, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (!item) return undefined;

    const updatedItem = { ...item, quantity };
    this.cartItems.set(id, updatedItem);
    return updatedItem;
  }

  async removeFromCart(id: number): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<void> {
    const itemsToDelete = Array.from(this.cartItems.entries())
      .filter(([_, item]) => item.sessionId === sessionId)
      .map(([id, _]) => id);
    
    itemsToDelete.forEach(id => this.cartItems.delete(id));
  }

  // Quote Requests
  async createQuoteRequest(insertQuoteRequest: InsertQuoteRequest): Promise<QuoteRequest> {
    const id = this.currentQuoteRequestId++;
    const quoteRequest: QuoteRequest = { 
      ...insertQuoteRequest, 
      id, 
      company: insertQuoteRequest.company || null,
      createdAt: new Date().toISOString() 
    };
    this.quoteRequests.set(id, quoteRequest);
    return quoteRequest;
  }

  async getAllQuoteRequests(): Promise<QuoteRequest[]> {
    return Array.from(this.quoteRequests.values()).sort((a, b) => b.id - a.id);
  }

  // Orders - Stub implementations (not used in production)
  async createOrder(orderData: any): Promise<Order> {
    throw new Error("MemStorage order methods not implemented - use DatabaseStorage");
  }

  async createOrderFromCart(sessionId?: string, customerId?: number, orderData?: InsertOrder): Promise<Order> {
    throw new Error("MemStorage order methods not implemented - use DatabaseStorage");
  }

  async getOrders(options: { status?: string; page: number; limit: number }): Promise<Order[]> {
    return [];
  }

  async getOrderById(id: number): Promise<OrderWithItems | undefined> {
    return undefined;
  }

  async updateOrderStatus(id: number, status: string, notes?: string): Promise<Order | undefined> {
    return undefined;
  }

  // Customer management - Stub implementations (not used in production)
  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    throw new Error("MemStorage customer methods not implemented - use DatabaseStorage");
  }

  async getCustomerByEmail(email: string): Promise<Customer | undefined> {
    return undefined;
  }

  async getCustomerById(id: number): Promise<Customer | undefined> {
    return undefined;
  }

  async updateCustomer(id: number, updates: Partial<InsertCustomer>): Promise<Customer | undefined> {
    return undefined;
  }

  async getAllCustomers(): Promise<Customer[]> {
    return [];
  }

  async getCustomerOrders(customerId: number): Promise<Order[]> {
    return [];
  }

  async transferCartToCustomer(sessionId: string, customerId: number): Promise<void> {
    // No-op in memory storage
  }
}

export class DatabaseStorage implements IStorage {
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.slug, slug));
    return category || undefined;
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const [category] = await db
      .insert(categories)
      .values(insertCategory)
      .returning();
    return category;
  }

  async getProducts(): Promise<Product[]> {
    return await db.select().from(products);
  }

  async getProductsByCategory(categoryId: number): Promise<Product[]> {
    return await db.select().from(products).where(eq(products.categoryId, categoryId));
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return await db.select().from(products).where(eq(products.featured, true));
  }

  async getProductBySlug(slug: string): Promise<ProductWithCategory | undefined> {
    const [result] = await db
      .select({
        id: products.id,
        name: products.name,
        slug: products.slug,
        sku: products.sku,
        description: products.description,
        price: products.price,
        categoryId: products.categoryId,
        loadCapacity: products.loadCapacity,
        material: products.material,
        size: products.size,
        angleRange: products.angleRange,
        inStock: products.inStock,
        featured: products.featured,
        imageUrl: products.imageUrl,
        category: {
          id: categories.id,
          name: categories.name,
          slug: categories.slug,
          description: categories.description,
          productCount: categories.productCount,
        },
      })
      .from(products)
      .innerJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(products.slug, slug));

    return result || undefined;
  }

  async getProductById(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product || undefined;
  }

  async searchProducts(query: string): Promise<Product[]> {
    return await db.select().from(products).where(
      sql`${products.name} ILIKE ${`%${query}%`} OR ${products.description} ILIKE ${`%${query}%`} OR ${products.sku} ILIKE ${`%${query}%`}`
    );
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db
      .insert(products)
      .values(insertProduct)
      .returning();
    return product;
  }

  // Customer operations
  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const [newCustomer] = await db.insert(customers).values(customer).returning();
    return newCustomer;
  }

  async getCustomerByEmail(email: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.email, email));
    return customer;
  }

  async getCustomerById(id: number): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.id, id));
    return customer;
  }

  async updateCustomer(id: number, updates: Partial<InsertCustomer>): Promise<Customer | undefined> {
    const [customer] = await db.update(customers)
      .set(updates)
      .where(eq(customers.id, id))
      .returning();
    return customer;
  }

  async getCartItems(sessionId?: string, customerId?: number): Promise<CartItemWithProduct[]> {
    let query = db
      .select({
        id: cartItems.id,
        sessionId: cartItems.sessionId,
        customerId: cartItems.customerId,
        productId: cartItems.productId,
        quantity: cartItems.quantity,
        product: {
          id: products.id,
          name: products.name,
          slug: products.slug,
          sku: products.sku,
          description: products.description,
          price: products.price,
          categoryId: products.categoryId,
          loadCapacity: products.loadCapacity,
          material: products.material,
          size: products.size,
          angleRange: products.angleRange,
          inStock: products.inStock,
          featured: products.featured,
          imageUrl: products.imageUrl,
        },
      })
      .from(cartItems)
      .innerJoin(products, eq(cartItems.productId, products.id));

    if (customerId) {
      return await query.where(eq(cartItems.customerId, customerId));
    } else if (sessionId) {
      return await query.where(and(eq(cartItems.sessionId, sessionId), sql`${cartItems.customerId} IS NULL`));
    }

    return await query;
  }

  async addToCart(insertCartItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists
    const whereConditions = [eq(cartItems.productId, insertCartItem.productId)];
    
    if (insertCartItem.customerId) {
      whereConditions.push(eq(cartItems.customerId, insertCartItem.customerId));
    } else if (insertCartItem.sessionId) {
      whereConditions.push(eq(cartItems.sessionId, insertCartItem.sessionId));
    }

    const [existingItem] = await db
      .select()
      .from(cartItems)
      .where(and(...whereConditions));

    if (existingItem) {
      // Update quantity
      const [updatedItem] = await db
        .update(cartItems)
        .set({ quantity: existingItem.quantity + (insertCartItem.quantity || 1) })
        .where(eq(cartItems.id, existingItem.id))
        .returning();
      return updatedItem;
    } else {
      // Create new item
      const [cartItem] = await db
        .insert(cartItems)
        .values({
          ...insertCartItem,
          quantity: insertCartItem.quantity || 1
        })
        .returning();
      return cartItem;
    }
  }

  async updateCartItem(id: number, quantity: number): Promise<CartItem | undefined> {
    const [updatedItem] = await db
      .update(cartItems)
      .set({ quantity })
      .where(eq(cartItems.id, id))
      .returning();
    return updatedItem || undefined;
  }

  async removeFromCart(id: number): Promise<boolean> {
    const result = await db.delete(cartItems).where(eq(cartItems.id, id));
    return (result.rowCount || 0) > 0;
  }

  async clearCart(sessionId?: string, customerId?: number): Promise<void> {
    if (customerId) {
      await db.delete(cartItems).where(eq(cartItems.customerId, customerId));
    } else if (sessionId) {
      await db.delete(cartItems).where(eq(cartItems.sessionId, sessionId));
    }
  }

  async transferCartToCustomer(sessionId: string, customerId: number): Promise<void> {
    await db.update(cartItems)
      .set({ customerId, sessionId: null })
      .where(eq(cartItems.sessionId, sessionId));
  }

  async createQuoteRequest(insertQuoteRequest: InsertQuoteRequest): Promise<QuoteRequest> {
    const [quoteRequest] = await db
      .insert(quoteRequests)
      .values({
        ...insertQuoteRequest,
        createdAt: new Date().toISOString(),
      })
      .returning();
    return quoteRequest;
  }

  async getAllQuoteRequests(): Promise<QuoteRequest[]> {
    return await db.select().from(quoteRequests).orderBy(desc(quoteRequests.id));
  }

  async createOrderFromCart(sessionId?: string, customerId?: number, orderData?: InsertOrder): Promise<Order> {
    // Get cart items
    const cartItemsList = await this.getCartItems(sessionId, customerId);
    
    if (!orderData) {
      throw new Error('Order data is required');
    }
    
    if (cartItemsList.length === 0) {
      throw new Error('Cart is empty');
    }

    // Calculate amounts with VAT
    const subtotalAmount = cartItemsList.reduce((total, item) => {
      const itemTotal = parseFloat(item.product.price) * item.quantity;
      return total + itemTotal;
    }, 0);
    
    const vatRate = 20.00; // 20% VAT
    const vatAmount = (subtotalAmount * vatRate) / 100;
    const totalAmount = subtotalAmount + vatAmount;

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create order
    const [order] = await db
      .insert(orders)
      .values({
        ...orderData,
        orderNumber,
        subtotalAmount: subtotalAmount.toString(),
        vatRate: vatRate.toString(),
        vatAmount: vatAmount.toString(),
        totalAmount: totalAmount.toString(),
      })
      .returning();

    // Create order items
    for (const cartItem of cartItemsList) {
      await db.insert(orderItems).values({
        orderId: order.id,
        productId: cartItem.productId,
        productName: cartItem.product.name,
        productSku: cartItem.product.sku,
        unitPrice: cartItem.product.price,
        quantity: cartItem.quantity,
        totalPrice: (parseFloat(cartItem.product.price) * cartItem.quantity).toString(),
        productVariant: null, // Can be extended for size variants later
      });
    }

    // Clear cart
    await this.clearCart(sessionId);

    return order;
  }

  async createOrder(orderData: any): Promise<Order> {
    // Calculate amounts from items (VAT already included in total from Stripe)
    const subtotalAmount = orderData.total / 1.2; // Remove VAT to get subtotal
    const vatRate = 20.00; // 20% VAT
    const vatAmount = orderData.total - subtotalAmount;
    const totalAmount = orderData.total;

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create order
    const [order] = await db
      .insert(orders)
      .values({
        customerName: orderData.customerName,
        customerEmail: orderData.customerEmail,
        customerPhone: orderData.customerPhone || "",
        customerCompany: orderData.customerCompany || "",
        shippingAddress: orderData.shippingAddress,
        billingAddress: orderData.billingAddress || orderData.shippingAddress,
        status: orderData.status || 'confirmed',
        orderNumber,
        subtotalAmount: subtotalAmount.toString(),
        vatRate: vatRate.toString(),
        vatAmount: vatAmount.toString(),
        totalAmount: totalAmount.toString(),
      })
      .returning();

    // Create order items from provided items data
    for (const item of orderData.items) {
      // Get product details for name and SKU
      const product = await this.getProductById(item.productId);
      if (product) {
        await db.insert(orderItems).values({
          orderId: order.id,
          productId: item.productId,
          productName: product.name,
          productSku: product.sku,
          unitPrice: item.price.toString(),
          quantity: item.quantity,
          totalPrice: (item.price * item.quantity).toString(),
          productVariant: null,
        });
      }
    }

    return order;
  }

  async getOrders(options: { status?: string; page: number; limit: number }): Promise<Order[]> {
    const offset = (options.page - 1) * options.limit;
    
    let query = db.select().from(orders);
    
    if (options.status) {
      return await query
        .where(eq(orders.status, options.status))
        .orderBy(desc(orders.createdAt))
        .limit(options.limit)
        .offset(offset);
    }
    
    return await query
      .orderBy(desc(orders.createdAt))
      .limit(options.limit)
      .offset(offset);
  }

  async getOrderById(id: number): Promise<OrderWithItems | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    
    if (!order) return undefined;

    const orderItemsResult = await db
      .select()
      .from(orderItems)
      .where(eq(orderItems.orderId, id));

    const items = [];
    for (const orderItem of orderItemsResult) {
      const product = await this.getProductById(orderItem.productId);
      if (product) {
        items.push({
          ...orderItem,
          product
        });
      }
    }

    return {
      ...order,
      items: items,
    };
  }

  async updateOrderStatus(id: number, status: string, notes?: string): Promise<Order | undefined> {
    const updateData: any = { status, updatedAt: new Date() };
    if (notes) {
      updateData.notes = notes;
    }

    const [updatedOrder] = await db
      .update(orders)
      .set(updateData)
      .where(eq(orders.id, id))
      .returning();
    
    return updatedOrder || undefined;
  }

  // Customer management methods
  async getAllCustomers(): Promise<Customer[]> {
    return await db.select().from(customers).orderBy(desc(customers.createdAt));
  }

  async getCustomerOrders(customerId: number): Promise<Order[]> {
    return await db.select().from(orders)
      .where(eq(orders.customerId, customerId))
      .orderBy(desc(orders.createdAt));
  }
}

export const storage = new DatabaseStorage();
