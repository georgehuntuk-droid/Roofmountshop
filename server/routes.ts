import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { checkoutRequestSchema } from "@shared/schema";
import Stripe from "stripe";

// === CLEAN MINIMAL ROUTES - NO COMPLEXITY ===

// Lazy Stripe initialization
function getStripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('Missing STRIPE_SECRET_KEY');
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY!);
}

export async function registerRoutes(app: Express): Promise<Server> {
  
  // === HEALTH CHECK ===
  app.get("/api/health", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json({ 
        status: "healthy", 
        timestamp: new Date().toISOString(),
        productsCount: products.length,
        products: products.map(p => ({ id: p.id, name: p.name, slug: p.slug })),
        hasStripeSecret: !!process.env.STRIPE_SECRET_KEY,
        hasWebhookSecret: !!process.env.STRIPE_WEBHOOK_SECRET,
      });
    } catch (error) {
      console.error('[API] Health check failed:', error);
      res.status(500).json({ 
        status: "unhealthy", 
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // === PRODUCTS ===
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      console.log(`[API] /api/products - Found ${products.length} products`);
      res.json(products);
    } catch (error) {
      console.error('[API] Error fetching products:', error);
      res.status(500).json({ message: "Failed to fetch products" });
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
      console.error('[API] Error fetching product:', error);
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  // === STRIPE CHECKOUT ===
  app.post("/api/checkout/session", async (req, res) => {
    try {
      console.log('[API] Creating Stripe Checkout Session:', {
        hasStripeKey: !!process.env.STRIPE_SECRET_KEY,
        origin: req.headers.origin,
        host: req.headers.host
      });
      
      // Validate request
      const { productId, quantity } = checkoutRequestSchema.parse(req.body);
      
      // Get product
      const product = await storage.getProductById(productId);
      if (!product || !product.inStock) {
        return res.status(404).json({ message: "Product not found" });
      }
      
      // Calculate pricing (price is already in pence)
      const unitAmountPence = product.priceGBP;
      
      console.log(`[API] Creating session - ${product.name} x${quantity} = £${(unitAmountPence * quantity / 100).toFixed(2)}`);
      
      // Create Stripe session
      const stripe = getStripe();
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [{
          price_data: {
            currency: 'gbp',
            product_data: {
              name: product.name,
              description: product.description,
              images: [product.imageUrl],
            },
            unit_amount: unitAmountPence, // Already in pence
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
        },
      });
      
      res.json({
        url: session.url,
        sessionId: session.id
      });
      
    } catch (error) {
      console.error('[API] Error creating checkout session:', error);
      res.status(500).json({ 
        message: "Failed to create checkout session",
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // === STRIPE WEBHOOK ===
  app.post("/api/stripe/webhook", express.raw({type: 'application/json'}), async (req, res) => {
    const sig = req.headers['stripe-signature'] as string;
    
    try {
      const stripe = getStripe();
      const event = stripe.webhooks.constructEvent(
        req.body, 
        sig, 
        process.env.STRIPE_WEBHOOK_SECRET || ''
      );
      
      console.log('[Webhook] Received event:', event.type);

      if (event.type === 'checkout.session.completed') {
        const session = event.data.object;
        
        console.log('[Webhook] Processing completed session:', session.id);
        
        // Create order record
        const orderData = {
          stripeSessionId: session.id,
          items: [{
            productId: parseInt(session.metadata?.productId || '0'),
            productName: session.metadata?.productName || 'Unknown Product',
            quantity: parseInt(session.metadata?.quantity || '1'),
            unitPriceGBP: Math.round((session.amount_total || 0) / parseInt(session.metadata?.quantity || '1')),
          }],
          totalGBP: session.amount_total || 0,
          customerEmail: session.customer_details?.email || '',
          status: 'completed' as const,
        };
        
        const order = await storage.createOrder(orderData);
        console.log('[Webhook] Order created:', order.id);
      }

      res.json({received: true});
      
    } catch (error) {
      console.error('[Webhook] Error:', error);
      res.status(400).json({ error: 'Webhook error' });
    }
  });

  // === ORDER SUCCESS ===
  app.get("/api/orders/summary", async (req, res) => {
    try {
      const sessionId = req.query.session_id as string;
      if (!sessionId) {
        return res.status(400).json({ message: "Missing session_id" });
      }
      
      const order = await storage.getOrderByStripeSessionId(sessionId);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      
      res.json(order);
      
    } catch (error) {
      console.error('[API] Error getting order summary:', error);
      res.status(500).json({ message: "Failed to get order summary" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}