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
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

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
      const customerId = (req as any).customer?.id;
      const orderData = insertOrderSchema.parse(req.body);
      
      const order = await storage.createOrderFromCart(sessionId, customerId, orderData);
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

  // Create Order (with PaymentIntent verification) - SECURE VERSION
  app.post("/api/orders", optionalCustomerAuth, async (req, res) => {
    try {
      const sessionId = req.sessionID;
      const customerId = (req as any).customer?.id;
      const { customerName, customerEmail, customerPhone, customerCompany, shippingAddress, billingAddress, paymentIntentId } = req.body;
      
      // Validate required fields including paymentIntentId
      if (!customerName || !customerEmail || !shippingAddress || !paymentIntentId) {
        return res.status(400).json({ message: "Missing required order information or payment verification" });
      }
      
      console.log(`[API] Creating order with PaymentIntent verification: ${paymentIntentId}`);
      
      // CRITICAL SECURITY: Verify payment status with Stripe before creating order
      let paymentIntent;
      try {
        paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      } catch (stripeError) {
        console.error('[API] Failed to retrieve PaymentIntent:', stripeError);
        return res.status(400).json({ message: "Invalid payment intent ID" });
      }
      
      // Verify payment was successful
      if (paymentIntent.status !== 'succeeded') {
        console.warn(`[API] PaymentIntent ${paymentIntentId} status is ${paymentIntent.status}, not succeeded`);
        return res.status(400).json({ 
          message: "Payment not completed successfully",
          paymentStatus: paymentIntent.status 
        });
      }
      
      // Verify the payment matches this session/customer (additional security)
      const paymentSessionId = paymentIntent.metadata?.sessionId;
      const paymentCustomerId = paymentIntent.metadata?.customerId;
      
      if (paymentSessionId !== sessionId || paymentCustomerId !== (customerId?.toString() || 'anonymous')) {
        console.warn(`[API] PaymentIntent ${paymentIntentId} metadata mismatch. Expected session: ${sessionId}, got: ${paymentSessionId}`);
        return res.status(403).json({ message: "Payment verification failed - session mismatch" });
      }
      
      // Get cart items from database to create order (server-side verification)
      const cartItems = await storage.getCartItems(sessionId, customerId);
      
      if (cartItems.length === 0) {
        return res.status(400).json({ message: "No cart items found for order creation" });
      }
      
      // Calculate and verify total matches PaymentIntent amount
      let subtotal = 0;
      for (const item of cartItems) {
        const price = parseFloat(item.product.price);
        subtotal += price * item.quantity;
      }
      const totalWithVAT = subtotal * 1.2;
      const expectedAmount = Math.round(totalWithVAT * 100); // Convert to pence
      
      if (Math.abs(paymentIntent.amount - expectedAmount) > 1) { // Allow 1 pence tolerance for rounding
        console.warn(`[API] PaymentIntent amount ${paymentIntent.amount} doesn't match calculated ${expectedAmount}`);
        return res.status(400).json({ message: "Payment amount verification failed" });
      }
      
      console.log(`[API] Payment verified successfully: £${(paymentIntent.amount / 100).toFixed(2)} for ${cartItems.length} items`);
      
      // Create order with verified payment information
      const orderData = {
        customerName,
        customerEmail,
        customerPhone: customerPhone || "",
        customerCompany: customerCompany || "",
        shippingAddress,
        billingAddress: billingAddress || shippingAddress,
        status: 'confirmed', // Payment is verified as successful
        paymentIntentId, // Store the payment reference
        items: cartItems.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: parseFloat(item.product.price) // Use actual database price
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
      await storage.clearCart(sessionId, customerId);
      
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

  // Stripe payment route for one-time payments - SECURE VERSION
  app.post("/api/create-payment-intent", optionalCustomerAuth, async (req, res) => {
    try {
      // Get cart items from server-side session/customer, not from client
      if (!req.session) {
        return res.status(500).json({ message: "Session not available" });
      }
      
      const sessionId = req.sessionID;
      const customerId = (req as any).customer?.id;
      
      // Get cart items from database to calculate total server-side
      const cartItems = await storage.getCartItems(sessionId, customerId);
      
      if (cartItems.length === 0) {
        return res.status(400).json({ message: "Cart is empty" });
      }
      
      // Calculate total server-side based on actual product prices from database
      let subtotal = 0;
      for (const item of cartItems) {
        const price = parseFloat(item.product.price);
        subtotal += price * item.quantity;
      }
      
      // Add VAT (20%)
      const total = subtotal * 1.2;
      
      // Convert to pence for Stripe (amounts must be integers)
      const amountInPence = Math.round(total * 100);
      
      console.log(`[API] Creating payment intent for ${cartItems.length} items, total: £${total.toFixed(2)} (${amountInPence} pence)`);
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amountInPence,
        currency: "gbp",
        automatic_payment_methods: {
          enabled: true,
        },
        metadata: {
          sessionId: sessionId,
          customerId: customerId?.toString() || 'anonymous',
          itemCount: cartItems.length.toString()
        }
      });
      
      res.json({ 
        clientSecret: paymentIntent.client_secret,
        amount: total,
        itemCount: cartItems.length
      });
    } catch (error: any) {
      console.error('[API] Error creating payment intent:', error);
      res.status(500).json({ 
        message: "Error creating payment intent: " + error.message 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
