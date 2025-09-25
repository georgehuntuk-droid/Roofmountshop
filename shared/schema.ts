import { z } from "zod";

// === MINIMAL DATA MODEL FOR SIMPLE E-COMMERCE ===

// Product - just the essentials for roof mount products
export const productSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  sku: z.string(),
  description: z.string(),
  priceGBP: z.number(), // Price in pence (e.g., 108500 = £1,085.00)
  imageUrl: z.string(),
  loadCapacity: z.string().optional(),
  material: z.string().optional(),
  size: z.string().optional(),
  angleRange: z.string().optional(),
  inStock: z.boolean().default(true),
});

// Order - minimal tracking for Stripe webhooks
export const orderSchema = z.object({
  id: z.string(), // Use Stripe session ID as the order ID
  stripeSessionId: z.string(),
  items: z.array(z.object({
    productId: z.number(),
    productName: z.string(),
    quantity: z.number(),
    unitPriceGBP: z.number(), // Price in pence
  })),
  totalGBP: z.number(), // Total in pence
  customerEmail: z.string().optional(),
  status: z.enum(["pending", "completed", "failed"]).default("pending"),
  createdAt: z.string(), // ISO timestamp
});

// Insert schemas for validation
export const insertProductSchema = productSchema.omit({ id: true });
export const insertOrderSchema = orderSchema.omit({ id: true, createdAt: true });

// Types
export type Product = z.infer<typeof productSchema>;
export type Order = z.infer<typeof orderSchema>;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type InsertOrder = z.infer<typeof insertOrderSchema>;

// Checkout request validation
export const checkoutRequestSchema = z.object({
  productId: z.number(),
  quantity: z.number().min(1).max(10),
});

export type CheckoutRequest = z.infer<typeof checkoutRequestSchema>;