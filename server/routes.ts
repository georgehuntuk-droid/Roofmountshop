import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCartItemSchema, insertQuoteRequestSchema, insertOrderSchema, insertOrderItemSchema, customerLoginSchema, customerRegisterSchema } from "@shared/schema";
import { authenticateCustomer, optionalCustomerAuth, registerCustomer, loginCustomer } from "./customer-auth";
import { sendOrderStatusEmail } from "./emailService";
import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-08-27.basil",
});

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

// Simple staff credentials (in production, use proper user management)
const STAFF_CREDENTIALS = {
  username: 'staff',
  password: 'roofmount2024' // Change this in production!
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
        userAgent: req.headers['user-agent'] || 'no-user-agent'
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

  // Customer Authentication Routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const customerData = customerRegisterSchema.parse(req.body);
      const customer = await registerCustomer(customerData);
      
      // Auto-login after registration
      (req.session as any).customerId = customer.id;
      
      res.status(201).json({
        id: customer.id,
        email: customer.email,
        firstName: customer.firstName,
        lastName: customer.lastName,
        phone: customer.phone,
        company: customer.company
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid registration data", errors: error.errors });
      }
      res.status(400).json({ message: error instanceof Error ? error.message : "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const loginData = customerLoginSchema.parse(req.body);
      const customer = await loginCustomer(loginData);
      
      // Store customer ID in session
      (req.session as any).customerId = customer.id;
      
      res.json({
        id: customer.id,
        email: customer.email,
        firstName: customer.firstName,
        lastName: customer.lastName,
        phone: customer.phone,
        company: customer.company
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid login data", errors: error.errors });
      }
      res.status(401).json({ message: error instanceof Error ? error.message : "Login failed" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    (req.session as any).customerId = undefined;
    res.json({ message: "Logged out successfully" });
  });

  app.get("/api/auth/me", authenticateCustomer, (req, res) => {
    const customer = (req as any).customer;
    res.json({
      id: customer.id,
      email: customer.email,
      firstName: customer.firstName,
      lastName: customer.lastName,
      phone: customer.phone,
      company: customer.company
    });
  });

  // Cart (now supports both anonymous and authenticated users)
  app.get("/api/cart", optionalCustomerAuth, async (req, res) => {
    try {
      // Ensure session is created if it doesn't exist
      if (!req.session) {
        return res.status(500).json({ message: "Session not available" });
      }
      
      const sessionId = req.sessionID;
      const customerId = (req as any).customer?.id;
      const cartItems = await storage.getCartItems(sessionId, customerId);
      console.log(`[API] /api/cart - Found ${cartItems.length} items for ${customerId ? `customer ${customerId}` : `session ${sessionId}`}`);
      res.json(cartItems);
    } catch (error) {
      console.error('[API] Error fetching cart items:', error);
      res.status(500).json({ 
        message: "Failed to fetch cart items",
        error: process.env.NODE_ENV === 'development' && error instanceof Error ? error.message : undefined
      });
    }
  });

  app.post("/api/cart", optionalCustomerAuth, async (req, res) => {
    try {
      // Ensure session is created if it doesn't exist
      if (!req.session) {
        console.log('[API] /api/cart POST - No session available');
        return res.status(500).json({ message: "Session not available" });
      }
      
      const sessionId = req.sessionID;
      const customerId = (req as any).customer?.id;
      
      console.log(`[API] /api/cart POST - Session ID: ${sessionId}, Customer ID: ${customerId}, Body:`, req.body);
      
      const cartItemData = insertCartItemSchema.parse({ 
        ...req.body, 
        sessionId: customerId ? null : sessionId,
        customerId: customerId || null
      });
      
      const cartItem = await storage.addToCart(cartItemData);
      console.log(`[API] /api/cart POST - Added item to cart for ${customerId ? `customer ${customerId}` : `session ${sessionId}`}:`, cartItem);
      
      // Ensure the session is saved
      req.session.save((err) => {
        if (err) {
          console.error('[API] Session save error:', err);
        }
      });
      
      res.status(201).json(cartItem);
    } catch (error) {
      console.error('[API] Error adding item to cart:', error);
      if (error instanceof z.ZodError) {
        console.log('[API] Validation error:', error.errors);
        return res.status(400).json({ message: "Invalid cart item data", errors: error.errors });
      }
      res.status(500).json({ 
        message: "Failed to add item to cart",
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  app.patch("/api/cart/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { quantity } = req.body;
      
      if (!quantity || quantity < 1) {
        return res.status(400).json({ message: "Invalid quantity" });
      }
      
      const updatedItem = await storage.updateCartItem(id, quantity);
      if (!updatedItem) {
        return res.status(404).json({ message: "Cart item not found" });
      }
      
      res.json(updatedItem);
    } catch (error) {
      res.status(500).json({ message: "Failed to update cart item" });
    }
  });

  app.delete("/api/cart/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const success = await storage.removeFromCart(id);
      
      if (!success) {
        return res.status(404).json({ message: "Cart item not found" });
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to remove cart item" });
    }
  });

  app.delete("/api/cart", optionalCustomerAuth, async (req, res) => {
    try {
      const sessionId = (req as any).sessionID || 'anonymous';
      const customerId = (req as any).customer?.id;
      await storage.clearCart(sessionId, customerId);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to clear cart" });
    }
  });

  // Checkout - Convert cart to order
  app.post("/api/checkout", async (req, res) => {
    try {
      const sessionId = (req as any).sessionID || 'anonymous';
      const orderData = insertOrderSchema.parse(req.body);
      
      const order = await storage.createOrderFromCart(sessionId, orderData);
      res.status(201).json(order);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid order data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create order" });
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

  // Create Order (from Stripe payment) - Public route
  app.post("/api/orders", async (req, res) => {
    try {
      const sessionId = (req as any).sessionID || 'anonymous';
      const { customerName, customerEmail, customerPhone, customerCompany, shippingAddress, billingAddress, items, total, status } = req.body;
      
      // Validate required fields
      if (!customerName || !customerEmail || !shippingAddress || !items || !total) {
        return res.status(400).json({ message: "Missing required order information" });
      }
      
      // Create order directly (not from cart since Stripe payment already processed)
      const orderData = {
        customerName,
        customerEmail,
        customerPhone: customerPhone || "",
        customerCompany: customerCompany || "",
        shippingAddress,
        billingAddress: billingAddress || shippingAddress,
        status: status || 'confirmed', // Stripe payments start as confirmed
        items: items.map((item: any) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price
        }))
      };
      
      const order = await storage.createOrder(orderData);
      
      // Send confirmation email
      try {
        await sendOrderStatusEmail(order, 'confirmed');
      } catch (emailError) {
        console.error('Failed to send confirmation email:', emailError);
        // Don't fail the order creation if email fails
      }
      
      // Clear the cart after successful order
      await storage.clearCart(sessionId);
      
      res.status(201).json(order);
    } catch (error) {
      console.error('Order creation error:', error);
      res.status(500).json({ message: "Failed to create order" });
    }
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

  // Stripe payment route for one-time payments
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount } = req.body;
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "gbp", // UK pounds
        automatic_payment_methods: {
          enabled: true,
        },
      });
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      res
        .status(500)
        .json({ message: "Error creating payment intent: " + error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
