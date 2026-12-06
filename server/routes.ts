import type { Express } from "express";
import express from "express";
import path from "path";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuoteRequestSchema, invoicePaymentRequestSchema } from "@shared/schema";
import Stripe from "stripe";

function getStripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('Missing STRIPE_SECRET_KEY');
  }
  return new Stripe(process.env.STRIPE_SECRET_KEY!);
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.use('/attached_assets', express.static(path.resolve(import.meta.dirname, '..', 'attached_assets')));
  
  app.get("/api/health", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json({ 
        status: "healthy", 
        timestamp: new Date().toISOString(),
        productsCount: products.length,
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

  app.get("/api/products", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      let products;
      if (category === "kit" || category === "spare") {
        products = await storage.getProductsByCategory(category);
      } else {
        products = await storage.getProductsByCategory("kit");
      }
      console.log(`[API] /api/products - Found ${products.length} products (category: ${category || 'kit'})`);
      res.json(products);
    } catch (error) {
      console.error('[API] Error fetching products:', error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/spares", async (req, res) => {
    try {
      const spares = await storage.getProductsByCategory("spare");
      res.json(spares);
    } catch (error) {
      console.error('[API] Error fetching spares:', error);
      res.status(500).json({ message: "Failed to fetch spares" });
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

  app.post("/api/quote-request", async (req, res) => {
    try {
      const validated = insertQuoteRequestSchema.parse(req.body);
      const quote = await storage.createQuoteRequest(validated);
      res.json({ success: true, message: "Quote request submitted successfully", quoteId: quote.id });
    } catch (error) {
      console.error('[API] Error creating quote request:', error);
      if (error instanceof Error && error.name === 'ZodError') {
        return res.status(400).json({ message: "Invalid form data", error: (error as any).errors });
      }
      res.status(500).json({ message: "Failed to submit quote request" });
    }
  });

  app.post("/api/invoice-payment", async (req, res) => {
    try {
      const { invoiceReference, amountGBP, email } = invoicePaymentRequestSchema.parse(req.body);
      
      const stripe = getStripe();
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [{
          price_data: {
            currency: 'gbp',
            product_data: {
              name: `Invoice Payment — ${invoiceReference}`,
              description: `Payment for invoice ${invoiceReference}`,
            },
            unit_amount: amountGBP,
          },
          quantity: 1,
        }],
        mode: 'payment',
        customer_email: email,
        success_url: `${req.headers.origin || `https://${req.headers.host}`}/order-success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${req.headers.origin || `https://${req.headers.host}`}/pay`,
        metadata: {
          invoiceReference,
          type: 'invoice_payment',
        },
      });
      
      res.json({ url: session.url, sessionId: session.id });
    } catch (error) {
      console.error('[API] Error creating invoice payment session:', error);
      res.status(500).json({ 
        message: "Failed to create payment session",
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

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
        
        const orderData = {
          stripeSessionId: session.id,
          items: [{
            productId: 0,
            productName: session.metadata?.invoiceReference ? `Invoice Payment — ${session.metadata.invoiceReference}` : 'Payment',
            quantity: 1,
            unitPriceGBP: session.amount_total || 0,
          }],
          totalGBP: session.amount_total || 0,
          customerEmail: session.customer_details?.email || '',
          status: 'completed' as const,
        };
        
        const order = await storage.createOrder(orderData);
        
        console.log('=== PAYMENT RECEIVED ===');
        console.log('Order ID:', order.id);
        console.log('Customer:', session.customer_details?.name || 'N/A');
        console.log('Email:', session.customer_details?.email || 'N/A');
        console.log('Invoice:', session.metadata?.invoiceReference || 'N/A');
        console.log('Amount: £' + ((session.amount_total || 0) / 100).toFixed(2));
        console.log('========================');
      }

      res.json({received: true});
      
    } catch (error) {
      console.error('[Webhook] Error:', error);
      res.status(400).json({ error: 'Webhook error' });
    }
  });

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
