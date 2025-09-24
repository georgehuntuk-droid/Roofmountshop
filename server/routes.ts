import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuoteRequestSchema, insertOrderSchema, insertOrderItemSchema } from "@shared/schema";
import { sendOrderStatusEmail } from "./emailService";
import Stripe from "stripe";

// Lazy Stripe initialization to prevent startup crashes in deployment
function getStripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY - Please configure this in your deployment environment');
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY!);
}

// Extend Express Request type to include session
declare module 'express-session' {
  interface SessionData {
    staffUser?: {
      username: string;
      isAuthenticated: boolean;
    };
    customerId?: number;
  }
}

// Authentication middleware
const requireStaffAuth = (req: any, res: any, next: any) => {
  if (req.session?.staffUser?.isAuthenticated) {
    return next();
  }
  return res.status(401).json({ message: 'Unauthorized - Staff login required' });
};

// Simple staff credentials (use environment variables in production)
const STAFF_CREDENTIALS = {
  username: process.env.STAFF_USERNAME || 'staff',
  password: process.env.STAFF_PASSWORD || (process.env.NODE_ENV === 'production' ? '' : 'roofmount2024')
};
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint for debugging production issues
  app.get("/api/health", async (req, res) => {
    try {
      const dbCheck = await storage.getProducts();
      res.json({ 
        status: "healthy", 
        timestamp: new Date().toISOString(),
        productsCount: dbCheck.length,
        environment: process.env.NODE_ENV || 'development',
        products: dbCheck.map(p => ({ id: p.id, name: p.name, slug: p.slug })),
        origin: req.headers.origin || 'no-origin',
        userAgent: req.headers['user-agent'] || 'no-user-agent',
        // Secret status (boolean only for security)
        hasStripeSecret: !!process.env.STRIPE_SECRET_KEY,
        hasWebhookSecret: !!process.env.STRIPE_WEBHOOK_SECRET,
        hasDatabaseUrl: !!process.env.DATABASE_URL
      });
    } catch (error) {
      console.error('[API] Health check failed:', error);
      res.status(500).json({ 
        status: "unhealthy", 
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      });
    }
  });

  // Simple debug endpoint that bypasses all complex logic
  app.get("/api/debug/products", async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    try {
      const products = await storage.getProducts();
      console.log('[DEBUG] Products endpoint called, returning:', products.length, 'products');
      res.json({
        success: true,
        count: products.length,
        products: products
      });
    } catch (error) {
      console.error('[DEBUG] Error in debug products endpoint:', error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.get("/api/categories/:slug", async (req, res) => {
    try {
      const category = await storage.getCategoryBySlug(req.params.slug);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch category" });
    }
  });

  // Products
  app.get("/api/products", async (req, res) => {
    try {
      const { category, search, featured } = req.query;
      
      let products;
      
      if (search) {
        products = await storage.searchProducts(search as string);
      } else if (featured === "true") {
        products = await storage.getFeaturedProducts();
      } else if (category) {
        const categoryData = await storage.getCategoryBySlug(category as string);
        if (!categoryData) {
          return res.status(404).json({ message: "Category not found" });
        }
        products = await storage.getProductsByCategory(categoryData.id);
      } else {
        products = await storage.getProducts();
      }
      
      // Add debug logging for production
      console.log(`[API] /api/products - Found ${products.length} products`);
      
      res.json(products);
    } catch (error) {
      console.error('[API] Error fetching products:', error);
      res.status(500).json({ 
        message: "Failed to fetch products",
        error: process.env.NODE_ENV === 'development' && error instanceof Error ? error.message : undefined
      });
    }
  });

  app.get("/api/products/:slug", async (req, res) => {
    try {
      const product = await storage.getProductBySlug(req.params.slug);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });








  // Staff Authentication
  app.post("/api/staff/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (username === STAFF_CREDENTIALS.username && password === STAFF_CREDENTIALS.password) {
        (req as any).session.staffUser = {
          username,
          isAuthenticated: true
        };
        res.json({ success: true, message: 'Login successful' });
      } else {
        res.status(401).json({ message: 'Invalid credentials' });
      }
    } catch (error) {
      res.status(500).json({ message: 'Login failed' });
    }
  });

  app.post("/api/staff/auth/logout", async (req, res) => {
    try {
      (req as any).session.destroy((err: any) => {
        if (err) {
          return res.status(500).json({ message: 'Logout failed' });
        }
        res.json({ success: true, message: 'Logout successful' });
      });
    } catch (error) {
      res.status(500).json({ message: 'Logout failed' });
    }
  });

  app.get("/api/staff/auth/check", async (req, res) => {
    const isAuthenticated = (req as any).session?.staffUser?.isAuthenticated || false;
    res.json({ isAuthenticated });
  });


  // Orders Management (for staff panel) - Protected routes
  app.get("/api/orders", requireStaffAuth, async (req, res) => {
    try {
      const { status, page = 1, limit = 20 } = req.query;
      const orders = await storage.getOrders({
        status: status as string,
        page: parseInt(page as string),
        limit: parseInt(limit as string)
      });
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  app.get("/api/orders/:id", requireStaffAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const order = await storage.getOrderById(id);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch order" });
    }
  });

  app.patch("/api/orders/:id/status", requireStaffAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { status, notes } = req.body;
      
      const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: "Invalid order status" });
      }
      
      const updatedOrder = await storage.updateOrderStatus(id, status, notes);
      if (!updatedOrder) {
        return res.status(404).json({ message: "Order not found" });
      }
      
      // Send email notification to customer
      try {
        await sendOrderStatusEmail(updatedOrder, status);
      } catch (emailError) {
        console.error('Failed to send status email:', emailError);
        // Don't fail the status update if email fails
      }
      
      res.json(updatedOrder);
    } catch (error) {
      res.status(500).json({ message: "Failed to update order status" });
    }
  });

  // Quote Requests
  app.post("/api/quote-requests", async (req, res) => {
    try {
      const quoteRequestData = insertQuoteRequestSchema.parse(req.body);
      const quoteRequest = await storage.createQuoteRequest(quoteRequestData);
      res.status(201).json(quoteRequest);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid quote request data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create quote request" });
    }
  });

  // Staff: Get all quote requests
  app.get("/api/staff/quote-requests", async (req, res) => {
    try {
      const quoteRequests = await storage.getAllQuoteRequests();
      res.json(quoteRequests);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quote requests" });
    }
  });

  // Staff: Get all customers with order statistics
  app.get("/api/staff/customers", requireStaffAuth, async (req, res) => {
    try {
      const customers = await storage.getAllCustomers();
      res.json(customers);
    } catch (error) {
      console.error('Error fetching customers:', error);
      res.status(500).json({ message: "Failed to fetch customers" });
    }
  });

  // Staff: Update customer information
  app.put("/api/staff/customers/:id", requireStaffAuth, async (req, res) => {
    try {
      const customerId = parseInt(req.params.id);
      const updateData = req.body;
      
      // Validate customer ID
      if (isNaN(customerId)) {
        return res.status(400).json({ message: "Invalid customer ID" });
      }

      const updatedCustomer = await storage.updateCustomer(customerId, updateData);
      if (!updatedCustomer) {
        return res.status(404).json({ message: "Customer not found" });
      }

      res.json(updatedCustomer);
    } catch (error) {
      console.error('Error updating customer:', error);
      res.status(500).json({ message: "Failed to update customer" });
    }
  });

  // Staff: Get customer order history  
  app.get("/api/staff/customers/:id/orders", requireStaffAuth, async (req, res) => {
    try {
      const customerId = parseInt(req.params.id);
      
      if (isNaN(customerId)) {
        return res.status(400).json({ message: "Invalid customer ID" });
      }

      const orders = await storage.getCustomerOrders(customerId);
      res.json(orders);
    } catch (error) {
      console.error('Error fetching customer orders:', error);
      res.status(500).json({ message: "Failed to fetch customer orders" });
    }
  });

  // Clean Stripe Checkout Session Creation (No Cart Required)
  app.post("/api/checkout/session", async (req, res) => {
    try {
      // Check for required deployment secrets first
      const requiredSecrets = ['STRIPE_SECRET_KEY', 'STRIPE_WEBHOOK_SECRET'];
      const missingSecrets = requiredSecrets.filter(key => !process.env[key]);
      
      if (missingSecrets.length > 0) {
        console.error('[API] Missing deployment secrets:', { missing: missingSecrets });
        return res.status(503).json({ 
          code: 'MISSING_DEPLOYMENT_SECRETS',
          message: 'Required deployment secrets not configured. Check Publishing → Manage tab in Replit.',
          missing: missingSecrets
        });
      }
      
      console.log('[API] Creating Stripe Checkout Session:', {
        hasStripeKey: !!process.env.STRIPE_SECRET_KEY,
        nodeEnv: process.env.NODE_ENV,
        origin: req.headers.origin,
        host: req.headers.host
      });
      
      // Zod validation schema for session request
      const sessionSchema = z.object({
        productId: z.number().positive(),
        quantity: z.number().int().min(1).max(10).default(1),
        productVariant: z.string().optional() // For size selection like "1.25m" or "2.5m"
      });
      
      const validationResult = sessionSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({ 
          message: "Invalid request data",
          errors: validationResult.error.errors
        });
      }
      
      const { productId, quantity, productVariant } = validationResult.data;
      
      // Get product from database
      const product = await storage.getProductById(productId);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      
      if (!product.inStock) {
        return res.status(400).json({ message: "Product is out of stock" });
      }
      
      // Calculate pricing (server-side validation)
      const unitPrice = parseFloat(product.price);
      const unitPriceWithVAT = unitPrice * 1.2; // 20% VAT included
      
      // Create product name with variant if specified
      const productName = productVariant ? `${product.name} (${productVariant})` : product.name;
      
      console.log(`[API] Creating session - ${productName} x${quantity} = £${(unitPriceWithVAT * quantity).toFixed(2)}`);
      
      // Create Stripe Checkout Session (server-managed pricing)
      const stripe = getStripe();
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [{
          price_data: {
            currency: 'gbp',
            product_data: {
              name: productName,
              description: product.description,
              images: product.imageUrl ? [product.imageUrl] : undefined,
            },
            unit_amount: Math.round(unitPriceWithVAT * 100), // Price in pence, VAT included
          },
          quantity: quantity,
        }],
        mode: 'payment',
        success_url: `${req.headers.origin || `https://${req.headers.host}`}/order-success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${req.headers.origin || `https://${req.headers.host}`}/`,
        metadata: {
          productId: productId.toString(),
          quantity: quantity.toString(),
          productName: product.name,
          productSku: product.sku,
          productVariant: productVariant || "",
          unitPrice: unitPrice.toString()
        },
      });
      
      res.json({
        url: session.url,
        sessionId: session.id
      });
    } catch (error) {
      console.error('[API] Error creating checkout session:', {
        hasStripe: !!process.env.STRIPE_SECRET_KEY,
        origin: req.headers.origin,
        host: req.headers.host,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      res.status(500).json({ 
        message: "Failed to create checkout session",
        details: errorMessage
      });
    }
  });

  // Stripe Webhook Handler (Secure Order Creation)
  app.post("/api/stripe/webhook", express.raw({type: 'application/json'}), async (req, res) => {
    const sig = req.headers['stripe-signature'] as string;
    let event;

    try {
      const stripe = getStripe();
      event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET || '');
    } catch (err: any) {
      console.error('[Webhook] Signature verification failed:', err?.message || err);
      return res.status(400).send(`Webhook signature verification failed: ${err?.message || 'Unknown error'}`);
    }

    console.log('[Webhook] Received event:', event.type);

    // Handle the checkout.session.completed event
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      
      try {
        console.log('[Webhook] Processing completed session:', session.id);
        
        // Get line items from the session
        const stripe = getStripe();
        const lineItems = await stripe.checkout.sessions.listLineItems(session.id);
        
        // Extract order data from session metadata and customer details
        if (!session.amount_total || !session.metadata) {
          throw new Error('Missing required session data');
        }
        
        const orderData = {
          totalAmount: session.amount_total / 100, // Convert from pence to pounds
          customerName: session.customer_details?.name || 'Customer',
          customerEmail: session.customer_details?.email || '',
          customerPhone: session.customer_details?.phone || '',
          customerCompany: '',
          shippingAddress: session.customer_details?.address ? 
            `${session.customer_details.address.line1}, ${session.customer_details.address.city}, ${session.customer_details.address.postal_code}` : 
            'Address to be provided',
          billingAddress: '', // Will default to shipping address in storage
          items: [{
            productId: parseInt(session.metadata.productId || '0'),
            quantity: parseInt(session.metadata.quantity || '1'),
            unitPrice: parseFloat(session.metadata.unitPrice || '0'),
            productVariant: session.metadata.productVariant || null
          }]
        };
        
        // Create order in database (idempotent)
        const order = await storage.createOrderFromStripe(session.id, orderData);
        
        if (order) {
          console.log('[Webhook] Order created successfully:', order.id);
          // TODO: Send confirmation email here
        }
        
      } catch (error) {
        console.error('[Webhook] Error processing session:', error);
        return res.status(500).json({ error: 'Failed to process order' });
      }
    }

    res.json({received: true});
  });

  // Get Order by Stripe Session ID (for success page)
  app.get("/api/checkout/session/:sessionId", async (req, res) => {
    try {
      const order = await storage.getOrderByStripeSessionId(req.params.sessionId);
      
      if (!order) {
        return res.status(404).json({ message: "Order not found for this session" });
      }
      
      res.json({
        order: order,
        sessionId: req.params.sessionId
      });
    } catch (error) {
      console.error('[API] Error retrieving order by session:', error);
      res.status(500).json({ message: "Failed to retrieve order" });
    }
  });


  const httpServer = createServer(app);
  return httpServer;
}
